# Audit notes — Kashi highway route-choice project

Audit date: 20 December 2026

## Files inspected

- `Highway_Route_Choice.md` (original project narrative)
- `Kashi_Evaluation.zip` (12-member evaluation package)
- `Performance_metrics.csv` (uploaded standalone copy)
- `Model_comparison.webp` (uploaded comparison chart)

## What was independently checked

The `Clean_plaza_month.csv` member inside the evaluation ZIP was read and checked directly:

- 590 rows, 12 plazas and 29 columns.
- No duplicate `plaza + month` keys and no exact duplicate rows.
- Six-class transaction sums match `transactions` on all 590 rows.
- Six-class rupee sums match `rupees` on all 590 rows.
- `daily = transactions / days` and `per_txn = rupees / transactions` recalculate exactly on all rows.
- `days` matches the calendar length of the month on all rows.
- All 590 rows have a source URL; 252 rows have no archive-member value.
- `review` is False on all 590 rows.
- Three internal missing plaza-months are visible in August 2026: Arjunalli, Ghoti and Manoharpura.
- Two extreme rows require investigation: Manoharpura July 2026 (14,496 transactions; 468/day; −98.0% versus July 2025) and Shahjahanpur August 2026 (697 transactions; 22/day; −99.9% versus August 2025).

The two extreme rows reconcile arithmetically to their six vehicle classes. This proves internal arithmetic consistency, not that the report is complete or that the plaza was operating normally.

## Reproducibility boundary

The evaluation ZIP includes the cleaned panel and model evaluation code, but does not include the raw 595-row extraction, the five held-out records, the original separate pass-source rows, or the cleaning script that created the 590-row panel. Therefore the source-to-cleaned transformation and the five exclusions cannot be replayed from the supplied package.

The supplied `evaluate.py` was executed. The regenerated `Performance_metrics.csv` matched the supplied CSV exactly. This verifies the forecast evaluation script against its supplied inputs; it does not verify the earlier raw-data extraction or cleaning steps. Several historical model forecasts are used as supplied prediction columns rather than rebuilt from full training scripts in this ZIP.

## No source values overwritten

The update changes the Markdown analysis and adds visualisations and audit registers. It does not modify `Clean_plaza_month.csv`, any forecasts, model metrics, or the original ZIP. The anomaly rows are retained and flagged for review; they are not imputed or deleted.

## Rebuild figures

From this folder, run:

```bash
python -m pip install -r requirements.txt
python rebuild_eda_assets.py Kashi_Evaluation.zip
```

The script writes the figures, `data_quality_checks.csv` and `anomaly_review_register.csv` into `Highway_Route_Choice_assets/`.
