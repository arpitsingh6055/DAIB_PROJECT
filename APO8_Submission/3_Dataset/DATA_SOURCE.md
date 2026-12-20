# Dataset and source

## Where the data comes from

**Indian Highways Management Company Ltd (IHMCL), "ETC Transaction Reports"**
https://ihmcl.co.in/etc-transaction-reports/

IHMCL publishes a monthly, plaza-wise, vehicle-class-wise FASTag (electronic toll) report as a PDF/Excel file. Every row of `Clean_plaza_month.csv` keeps the exact report file it came from in the `source` column (for example `https://ihmcl.co.in/wp-content/uploads/2026/01/...`), so any number can be traced back to the original report.

External facts used in the deck (not in the CSV):

| Fact | Source |
|---|---|
| FASTag Annual Pass: ₹3,000 for 200 trips, private non-commercial cars/jeeps/vans only, from 15 Aug 2025 | Press Information Bureau, Ministry of Road Transport and Highways: https://pib.gov.in/PressReleasePage.aspx?PRID=2159700 |
| Opening dates: Delhi–Dehradun (14 Apr 2026), Jaipur–Bandikui (Jul 2025), Samruddhi final link (Jun 2025), Delhi–Dausa–Lalsot (Feb 2023) | Public announcements, as recorded in the group's project notes |

## Files in this folder

| File | What it is |
|---|---|
| `Clean_plaza_month.csv` | **Main dataset.** 590 rows = one plaza in one month. 12 plazas, Jan 2022 – Nov 2026. |
| `Kashi_predictions.csv` | Stored traffic forecasts for Kashi from each method, for every forecast window (output of `evaluate.py`). |
| `Revenue_predictions_cr.csv` | Same, for toll money in ₹ crore. |
| `reference_outputs/` | The five result files exactly as first produced. `2_Code/apo8_analysis.py` re-runs the model and checks its new output is byte-identical to these. |

## Columns in `Clean_plaza_month.csv`

| Column | Meaning |
|---|---|
| `month` | Report month (YYYY-MM) |
| `plaza` | Toll plaza (kashi, dasna, bhojpur, rajadhok, sikandra, ...) |
| `source_label` | Plaza name as printed in the IHMCL report |
| `transactions` | FASTag crossings in the month (one vehicle passing one plaza once) |
| `rupees` | Toll money collected, ₹ |
| `cars_n`, `cars_rs` | Crossings and ₹ for cars/jeeps/vans |
| `lcv_n`, `lcv_rs` | Light commercial vehicles |
| `bus_truck_n`, `bus_truck_rs` | Buses and 2-axle trucks |
| `axle3_n`, `axle3_rs` | 3-axle commercial vehicles |
| `axle46_n`, `axle46_rs` | 4–6 axle trucks |
| `osv_n`, `osv_rs` | Oversized vehicles (7+ axles) |
| `source` | URL of the original IHMCL report file |
| `member` | File name inside an archive, where the report came zipped (blank for 252 rows that were direct files) |
| `corridor` | Corridor code: DME (Delhi–Meerut), JB (Jaipur–Bandikui), SM (Samruddhi), DL (Delhi–Dausa–Lalsot) |
| `totals_method` | `reconciled` (578 rows) or `class_sum` (12 rows, total rebuilt from the classes) |
| `review` | Manual review flag (False on all rows) |
| `pass_count` | Annual Pass crossings matched for that plaza-month, where a clean match exists |
| `benchmark_month` | Month the competing expressway for that corridor opened (e.g. 2025-06 for Samruddhi plazas) |
| `pass_status` | `before_programme` (409), `no_verified_match` (97), `single_label_match` (81), `repeat_label_excluded` (3) |
| `days` | Days in the month |
| `per_txn` | ₹ per crossing (`rupees / transactions`) |
| `daily` | Crossings per day (`transactions / days`) |
| `offset` | Months from that opening month (negative = before, 0 = opening month). Kashi Nov 2026 = 7. Not used in the models |

## Known data issues (kept, not deleted)

- **Missing months:** arjunalli, ghoti and manoharpura have no report for 2026-08. Left blank, not filled with zero.
- **Two extreme rows:** manoharpura 2026-07 (14,496 crossings vs 722,552 a year earlier, −98.0%) and shahjahanpur 2026-08 (697 vs 759,118, −99.9%). Both plazas switch to new barrier-free toll labels the next month, so these look like a reporting change. They are flagged and left out of comparisons.
- **Pass data is thin:** a clean Annual Pass match exists for Kashi in only 2 of the 6 months after the opening.

All checks are re-run by `2_Code/apo8_analysis.py` (see `2_Code/outputs/apo8_summary.txt`).
