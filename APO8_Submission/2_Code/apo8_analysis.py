"""
APO8 · Kashi toll plaza study — complete analysis workflow
==========================================================

One command rebuilds every number in the report and the slide deck:

    python apo8_analysis.py

What it does, in order
  1. Runs the forecast evaluation (evaluate.py) on a fresh copy of the dataset and
     checks that its five output files match the reference outputs byte for byte.
  2. Data cleaning checks on all 590 plaza-month rows.
  3. Exploratory analysis: Kashi traffic, the nine opening comparisons, the
     revenue split (traffic / mix / rate), the money-per-car-crossing break,
     the network check, the pass-share link and the before/after growth swing.
  4. Model results: all methods, before vs after, plus our own stress test
     (sign test on wins, largest past over-forecast, non-overlapping windows).
  5. Writes outputs/apo8_results.json, outputs/apo8_summary.txt and
     ../4_Presentation/data.js (the numbers the slides draw).

Inputs (in ../3_Dataset):
  Clean_plaza_month.csv      590 plaza-months, 12 plazas, IHMCL FASTag reports
  Kashi_predictions.csv      stored traffic forecasts for the course models
  Revenue_predictions_cr.csv stored revenue forecasts for the course models
  reference_outputs/         the evaluation outputs supplied with the project

Requirements: see requirements.txt (numpy, pandas, scikit-learn, matplotlib).
"""
from __future__ import annotations

import filecmp
import json
import shutil
import subprocess
import sys
from math import comb
from pathlib import Path

import numpy as np
import pandas as pd

HERE = Path(__file__).resolve().parent
DATA = HERE.parent / "3_Dataset"
OUT = HERE / "outputs"
DECK = HERE.parent / "4_Presentation" / "data.js"
CLASSES = ["cars", "lcv", "bus_truck", "axle3", "axle46", "osv"]
EVAL_FILES = ["Performance_metrics.csv", "Window_errors.csv", "Event_check.csv",
              "traffic_forecasts.csv", "receipts_cr_forecasts.csv"]
log_lines: list[str] = []


def log(msg: str = "") -> None:
    print(msg)
    log_lines.append(msg)


def pct_change(new: float, old: float) -> float:
    return 100.0 * (new / old - 1.0)


# ---------------------------------------------------------------------------
# 1. Forecast evaluation (runs the project's evaluate.py unchanged)
# ---------------------------------------------------------------------------
def run_evaluation() -> Path:
    run_dir = OUT / "eval_run"
    if run_dir.exists():
        shutil.rmtree(run_dir)
    run_dir.mkdir(parents=True)
    for f in ["Clean_plaza_month.csv", "Kashi_predictions.csv", "Revenue_predictions_cr.csv"]:
        shutil.copy(DATA / f, run_dir / f)
    shutil.copy(HERE / "evaluate.py", run_dir / "evaluate.py")
    log("1. Forecast evaluation")
    res = subprocess.run([sys.executable, "evaluate.py"], cwd=run_dir, capture_output=True, text=True)
    if res.returncode != 0:
        print(res.stdout, res.stderr)
        raise SystemExit("evaluate.py failed; install requirements.txt first")
    for f in EVAL_FILES:
        same = filecmp.cmp(run_dir / f, DATA / "reference_outputs" / f, shallow=False)
        log(f"   {f:28s} {'identical to reference' if same else 'DIFFERENT from reference'}")
    return run_dir


# ---------------------------------------------------------------------------
# 2. Data cleaning checks
# ---------------------------------------------------------------------------
def cleaning_checks(d: pd.DataFrame) -> dict:
    log("\n2. Data cleaning checks")
    months = pd.PeriodIndex(d.month, freq="M")
    checks = {
        "rows": len(d),
        "plazas": d.plaza.nunique(),
        "duplicate_plaza_month": int(d.duplicated(["plaza", "month"]).sum()),
        "exact_duplicate_rows": int(d.duplicated().sum()),
        "class_count_mismatch": int((d[[c + "_n" for c in CLASSES]].sum(axis=1) != d.transactions).sum()),
        "class_rupee_mismatch": int((d[[c + "_rs" for c in CLASSES]].sum(axis=1) != d.rupees).sum()),
        "days_mismatch": int((months.days_in_month != d.days).sum()),
        "daily_formula_mismatch": int((~np.isclose(d.daily, d.transactions / d.days)).sum()),
        "per_txn_formula_mismatch": int((~np.isclose(d.per_txn, d.rupees / d.transactions)).sum()),
        "negative_counts_or_rupees": int((d[["transactions", "rupees"] + [c + s for c in CLASSES for s in ("_n", "_rs")]] < 0).sum().sum()),
        "missing_source_url": int(d.source.isna().sum()),
        "missing_archive_member": int(d.member.isna().sum()),
        "rows_flagged_review": int(d.review.astype(str).str.lower().eq("true").sum()),
        "pass_status": d.pass_status.value_counts().to_dict(),
        "totals_method": d.totals_method.value_counts().to_dict(),
    }
    missing = []
    for p, g in d.groupby("plaza"):
        span = pd.period_range(g.month.min(), g.month.max(), freq="M").astype(str)
        missing += [(p, m) for m in sorted(set(span) - set(g.month))]
    checks["internal_missing_months"] = missing
    # year-on-year screen: same plaza, same month a year earlier
    x = d[["plaza", "month", "transactions"]].copy()
    x["prev"] = (pd.PeriodIndex(x.month, freq="M") - 12).astype(str)
    y = x.merge(x[["plaza", "month", "transactions"]].rename(columns={"month": "prev", "transactions": "t_prev"}), on=["plaza", "prev"])
    y["yoy"] = pct_change(y.transactions, y.t_prev)
    checks["extreme_rows"] = y[y.yoy <= -80][["plaza", "month", "transactions", "t_prev", "yoy"]].round(1).to_dict("records")
    for k, v in checks.items():
        log(f"   {k}: {v}")
    return checks


# ---------------------------------------------------------------------------
# 3. Exploratory analysis
# ---------------------------------------------------------------------------
def window(d, plaza, a, b, col):
    g = d[d.plaza == plaza].set_index("month")
    s = g.loc[a:b, col]
    return s.sum() if len(s) == 6 else None


def yoy_window(d, plaza, a, b, a0, b0, col="transactions"):
    x, y = window(d, plaza, a, b, col), window(d, plaza, a0, b0, col)
    return None if x is None or y is None else round(pct_change(x, y), 1)


def eda(d: pd.DataFrame) -> dict:
    log("\n3. Exploratory analysis")
    out: dict = {}
    k = d[d.plaza == "kashi"].sort_values("month")
    out["kashi"] = [dict(m=r.month, t=int(r.transactions), daily=round(r.daily, 1), cr=round(r.rupees / 1e7, 3),
                         pt=round(r.per_txn, 2), car=round(r.cars_rs / r.cars_n, 2), ax=round(r.axle46_rs / r.axle46_n, 2),
                         carshare=round(100 * r.cars_n / r.transactions, 2)) for r in k.itertuples()]
    log(f"   Kashi months: {len(k)} ({k.month.min()} to {k.month.max()}); median per day {k.daily.median():,.0f}; "
        f"middle half {k.daily.quantile(.25):,.0f}-{k.daily.quantile(.75):,.0f}")

    # coverage grid for the slide
    months = [str(p) for p in pd.period_range(d.month.min(), d.month.max(), freq="M")]
    order = ["kashi", "dasna", "bhojpur", "ganeshpur", "rajadhok", "sikandra", "bhandaraj", "bagrana",
             "arjunalli", "ghoti", "shahjahanpur", "manoharpura"]
    have = set(zip(d.plaza, d.month))
    extreme = {("manoharpura", "2026-07"), ("shahjahanpur", "2026-08")}
    rows = []
    for p in order:
        g = d[d.plaza == p]
        lo, hi = g.month.min(), g.month.max()
        code = "".join("a" if (p, m) in extreme else "1" if (p, m) in have else "m" if lo < m < hi else "0" for m in months)
        rows.append(dict(p=p, corr=g.corridor.iloc[0], n=len(g), row=code))
    out["coverage"] = dict(months=months, rows=rows)

    # nine opening comparisons: six full months after vs the same months a year earlier
    events = [("Delhi–Dehradun", "Apr 2026", "kashi", "2026-05", "2026-10", "2025-05", "2025-10"),
              ("Delhi–Dehradun", "Apr 2026", "dasna", "2026-05", "2026-10", "2025-05", "2025-10"),
              ("Delhi–Dehradun", "Apr 2026", "bhojpur", "2026-05", "2026-10", "2025-05", "2025-10"),
              ("Jaipur–Bandikui", "Jul 2025", "rajadhok", "2025-08", "2026-01", "2024-08", "2025-01"),
              ("Jaipur–Bandikui", "Jul 2025", "sikandra", "2025-08", "2026-01", "2024-08", "2025-01"),
              ("Samruddhi final link", "Jun 2025", "arjunalli", "2025-07", "2025-12", "2024-07", "2024-12"),
              ("Samruddhi final link", "Jun 2025", "ghoti", "2025-07", "2025-12", "2024-07", "2024-12"),
              ("Delhi–Dausa–Lalsot", "Feb 2023", "shahjahanpur", "2023-03", "2023-08", "2022-03", "2022-08"),
              ("Delhi–Dausa–Lalsot", "Feb 2023", "manoharpura", "2023-03", "2023-08", "2022-03", "2022-08")]
    out["events"] = [dict(ev=e, date=dt, p=p, t=yoy_window(d, p, a, b, a0, b0), r=yoy_window(d, p, a, b, a0, b0, "rupees"))
                     for e, dt, p, a, b, a0, b0 in events]
    for e in out["events"]:
        log(f"   {e['p']:13s} crossings {e['t']:+6.1f}%  money {e['r']:+6.1f}%")

    # before vs after growth swing (six months before / after the April 2026 opening)
    out["prepost"] = [dict(p=p, pre=yoy_window(d, p, "2025-10", "2026-03", "2024-10", "2025-03"),
                           post=yoy_window(d, p, "2026-05", "2026-10", "2025-05", "2025-10"))
                      for p in ["kashi", "dasna", "bhojpur", "sikandra", "rajadhok"]]
    for r in out["prepost"]:
        log(f"   growth before/after: {r['p']:9s} {r['pre']:+.1f}% -> {r['post']:+.1f}%")
    out["kashi_pre_money"] = yoy_window(d, "kashi", "2025-10", "2026-03", "2024-10", "2025-03", "rupees")
    kk = k.set_index("month")
    out["kashi_nov_yoy"] = round(pct_change(kk.loc["2026-11", "transactions"], kk.loc["2025-11", "transactions"]), 1)

    # revenue split May-Oct 2025 -> May-Oct 2026 (each step holds the rest at last year's level)
    A, B = kk.loc["2025-05":"2025-10"], kk.loc["2026-05":"2026-10"]
    n0 = np.array([A[c + "_n"].sum() for c in CLASSES]); r0 = np.array([A[c + "_rs"].sum() for c in CLASSES])
    n1 = np.array([B[c + "_n"].sum() for c in CLASSES]); r1 = np.array([B[c + "_rs"].sum() for c in CLASSES])
    p0, p1, avg0 = r0 / n0, r1 / n1, r0.sum() / n0.sum()
    vol = (n1.sum() - n0.sum()) * avg0 / 1e7
    mix = ((n1 - n0) * p0).sum() / 1e7 - vol
    car_rate = n1[0] * (p1[0] - p0[0]) / 1e7
    other_rate = (n1[1:] * (p1[1:] - p0[1:])).sum() / 1e7
    out["decomp"] = dict(start=round(r0.sum() / 1e7, 4), vol=round(vol, 4), mix=round(mix, 4), carrate=round(car_rate, 4),
                         otherrate=round(other_rate, 4), end=round(r1.sum() / 1e7, 4),
                         check=round(r0.sum() / 1e7 + vol + mix + car_rate + other_rate - r1.sum() / 1e7, 9),
                         cars=[int(n0[0]), int(n1[0])], tot=[int(n0.sum()), int(n1.sum())],
                         carp=[round(p0[0], 2), round(p1[0], 2)], pt=[round(avg0, 2), round(r1.sum() / n1.sum(), 2)],
                         car_share=[round(100 * n0[0] / n0.sum(), 1), round(100 * n1[0] / n1.sum(), 1)],
                         car_share_of_decline=round(100 * (n0[0] - n1[0]) / (n0.sum() - n1.sum()), 1))
    dc = out["decomp"]
    log(f"   revenue split (Rs cr): start {dc['start']:.2f}, fewer crossings {dc['vol']:+.2f}, mix {dc['mix']:+.2f}, "
        f"car rate {dc['carrate']:+.2f}, other rates {dc['otherrate']:+.2f}, end {dc['end']:.2f}, residual {dc['check']}")
    log(f"   cars: Rs {dc['carp'][0]} -> Rs {dc['carp'][1]} per crossing; cars = {dc['car_share_of_decline']}% of the fall in crossings")

    # money per car crossing vs 4-6 axle trucks, Sep 2024-Jul 2025 vs Sep 2025-Jul 2026
    cy = []
    for p in order:
        g = d[d.plaza == p].set_index("month")
        a, b = g.loc["2024-09":"2025-07"], g.loc["2025-09":"2026-07"]
        if len(a) < 11 or len(b) < 10:
            continue
        cy.append(dict(p=p, car=round(pct_change(b.cars_rs.sum() / b.cars_n.sum(), a.cars_rs.sum() / a.cars_n.sum()), 1),
                       ax=round(pct_change(b.axle46_rs.sum() / b.axle46_n.sum(), a.axle46_rs.sum() / a.axle46_n.sum()), 1), nb=len(b)))
    out["caryield"] = cy
    for r in cy:
        log(f"   money per crossing change {r['p']:13s} cars {r['car']:+6.1f}%  4-6 axle {r['ax']:+6.1f}%")

    # pass share vs money per car crossing (plazas with a continuous pass series)
    fits = []
    for p in ["shahjahanpur", "manoharpura"]:
        g = d[(d.plaza == p) & d.pass_count.notna() & (d.cars_n > 10000)]  # drops the extreme Jul 2026 Manoharpura row
        share = g.pass_count / g.cars_n * 100
        rate = g.cars_rs / g.cars_n
        slope, icpt = np.polyfit(share / 100, rate, 1)
        r = float(np.corrcoef(share, rate)[0, 1])
        pre = d[(d.plaza == p) & (d.month >= "2024-09") & (d.month <= "2025-07")]
        fits.append(dict(p=p, pts=[[round(a, 2), round(c, 2), m] for a, c, m in zip(share, rate, g.month)],
                         slope=round(slope, 1), icpt=round(icpt, 1), r=round(r, 3), n=len(g),
                         pre=round(pre.cars_rs.sum() / pre.cars_n.sum(), 1)))
        log(f"   pass share link {p}: r = {r:.3f} over {len(g)} months; line hits Rs {icpt:.1f} at 0% pass "
            f"(pre-pass average Rs {fits[-1]['pre']}); Rs {icpt + slope:.1f} at 100% pass")
    out["passfit"] = fits

    # how much pass use would explain Kashi's car fall? Pass price = Rs 3,000 / 200 trips = Rs 15 per trip (PIB)
    pre_car = d[(d.plaza == "kashi") & (d.month >= "2024-09") & (d.month <= "2025-07")]
    pre_rate = pre_car.cars_rs.sum() / pre_car.cars_n.sum()
    needed = (pre_rate - dc["carp"][1]) / (pre_rate - 15.0)
    kp = d[(d.plaza == "kashi") & d.pass_count.notna()]
    out["pass_needed"] = dict(pre_rate=round(pre_rate, 2), needed_share=round(100 * needed, 1),
                              kashi_matched=[dict(m=r.month, share=round(100 * r.pass_count / r.cars_n, 1)) for r in kp.itertuples()],
                              ganeshpur_share=[round(100 * r.pass_count / r.cars_n, 1) for r in d[(d.plaza == "ganeshpur") & d.pass_count.notna()].itertuples()])
    log(f"   share of Kashi car crossings on the pass needed to explain the fall: {100 * needed:.1f}% "
        f"(matched records: {[x['share'] for x in out['pass_needed']['kashi_matched']]}%)")
    return out


# ---------------------------------------------------------------------------
# 4. Model results and stress test
# ---------------------------------------------------------------------------
def sign_test_two_sided(wins: int, n: int) -> float:
    lo = min(wins, n - wins)
    return min(1.0, sum(comb(n, i) for i in range(n + 1) if min(i, n - i) <= lo) / 2 ** n)


def models(run_dir: Path) -> dict:
    log("\n4. Model results")
    out: dict = {}
    pm = pd.read_csv(run_dir / "Performance_metrics.csv")
    w = pd.read_csv(run_dir / "Window_errors.csv")
    ev = pd.read_csv(run_dir / "Event_check.csv")
    tf = pd.read_csv(run_dir / "traffic_forecasts.csv")
    rf = pd.read_csv(run_dir / "receipts_cr_forecasts.csv")
    out["metrics"] = pm.drop(columns=["monthly_MSE"]).to_dict("records")
    out["windows"] = w.round(4).to_dict("records")
    out["event"] = ev.round(4).to_dict("records")
    out["evmonthly"] = tf[tf.phase == "event"][["target", "actual", "Ridge", "Blend", "Seasonal", "ANN", "Growth"]].round(0).to_dict("records")

    # all seven stored course methods, six-month MAE by phase
    p = pd.read_csv(DATA / "Kashi_predictions.csv")
    p = p[p.phase != "event"]
    labels = [("Seasonal", "Same month last year"), ("Growth", "Last year × recent growth"), ("Linear", "Linear regression"),
              ("Lasso", "Lasso regression"), ("ElasticNet", "Elastic Net"), ("ANN", "Neural network (ANN)"), ("Ridge", "Ridge regression")]
    rows = []
    for col, label in labels:
        r = {"m": label}
        for key, phases in [("sel", ["selection"]), ("chk", ["check"]), ("all", ["selection", "buffer", "check"])]:
            x = p[p.phase.isin(phases)]
            r[key] = float((x[col] - x.actual).groupby(x.as_of).sum().abs().mean())
        rows.append(r)
    out["models"] = rows
    for r in sorted(rows, key=lambda r: r["all"]):
        log(f"   {r['m']:28s} first12 {r['sel']:>10,.0f}  last6 {r['chk']:>10,.0f}  all24 {r['all']:>10,.0f}")

    # stress test
    stats = {}
    for task, base, new in [("traffic", "Ridge", "Blend"), ("traffic", "Seasonal", "Blend"), ("traffic", "Growth", "Blend"),
                            ("receipts_cr", "Seasonal", "LastRate")]:
        t = w[w.task == task].pivot(index="as_of", columns="model", values="absolute_error")
        wins, n = int((t[new] < t[base]).sum()), len(t)
        separate = [int((t.iloc[o::6][new] < t.iloc[o::6][base]).sum()) for o in range(6)]
        stats[f"{task}:{new}_vs_{base}"] = dict(wins=wins, n=n, p=round(sign_test_two_sided(wins, n), 3), wins_in_4_separate_windows=separate)
        log(f"   {task} {new} vs {base}: wins {wins}/{n}, chance of a split at least this uneven = {sign_test_two_sided(wins, n):.3f}; "
            f"in the six sets of 4 non-overlapping windows: {separate}")
    s = w[w.task == "traffic"].pivot(index="as_of", columns="model", values="signed_error")
    stats["blend_too_high"] = int((s.Blend > 0).sum())
    stats["blend_max_over"] = float(s.Blend.max())
    stats["ridge_abs_max"] = float(s.Ridge.abs().max())
    gap = float(ev[(ev.task == "traffic") & (ev.model == "Blend")].gap.iloc[0])
    stats["opening_gap_blend"] = gap
    stats["gap_vs_max_over"] = round(gap / stats["blend_max_over"], 1)
    log(f"   blend guessed too high in {stats['blend_too_high']} of 24 windows; largest over-forecast {stats['blend_max_over']:,.0f}")
    log(f"   May-Oct 2026 gap (blend forecast - actual) = {gap:,.0f} = {stats['gap_vs_max_over']}x the largest past over-forecast")
    out["stress"] = stats
    out["blendstats"] = dict(pos=stats["blend_too_high"], n=24, maxover=round(stats["blend_max_over"]),
                             minunder=round(float(s.Blend.min())), ridge_absmax=round(stats["ridge_abs_max"]))
    for r in ev.itertuples():
        log(f"   opening check {r.task:12s} {r.model:12s} forecast {r.forecast:>14,.2f} actual {r.actual:>14,.2f} gap {r.gap:>12,.2f}")
    return out


def main() -> None:
    OUT.mkdir(exist_ok=True)
    run_dir = run_evaluation()
    d = pd.read_csv(DATA / "Clean_plaza_month.csv")
    results = {"checks": cleaning_checks(d)}
    results.update(eda(d))
    results.update(models(run_dir))
    (OUT / "apo8_results.json").write_text(json.dumps(results, indent=1, default=str), encoding="utf-8")
    (OUT / "apo8_summary.txt").write_text("\n".join(log_lines) + "\n", encoding="utf-8")
    deck_keys = ["kashi", "coverage", "events", "prepost", "decomp", "caryield", "passfit", "metrics",
                 "windows", "event", "evmonthly", "models", "blendstats"]
    deck = {k: results[k] for k in deck_keys}
    if DECK.parent.exists():
        DECK.write_text("/* Generated by 2_Code/apo8_analysis.py from 3_Dataset/Clean_plaza_month.csv. Do not hand-edit. */\n"
                        "window.DATA=" + json.dumps(deck, separators=(",", ":"), default=str) + ";\n", encoding="utf-8")
        log(f"\nWrote {DECK}")
    log(f"Wrote {OUT / 'apo8_results.json'} and {OUT / 'apo8_summary.txt'}")


if __name__ == "__main__":
    main()
