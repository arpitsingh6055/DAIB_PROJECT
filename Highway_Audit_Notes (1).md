# Kashi highway project — final hygiene and rubric audit

Audit date: 20 December 2026

## Brief coverage

The supplied assignment screenshot contains six intended learning outcomes and four visible process guidelines. The report maps all six outcomes and all four visible guidelines in its `Assignment brief compliance check` section.

- Business problem / affected stakeholders: addressed in Sections 1.1–1.4.
- Internal and external data requirements: addressed in Sections 2.1–2.5, with unavailable inputs clearly labelled.
- Descriptive, predictive and prescriptive analytics: designed across Sections 3.1–3.6. Traffic and receipts forecasts are evaluated; the pricing, route-choice, maintenance and network applications remain scenario/design work pending suitable data.
- Customer, organisational and stakeholder value: addressed in Section 4, with benefits separated from toll transfers and no realised value claimed.
- KPIs: Section 5 defines calculations, baselines or unavailable status, proposed targets, owners, review frequency and actions.
- CRISP-DM: Section 6 maps all six stages and identifies Data Preparation as the hardest stage.
- Data exploration / cleaning / EDA: Sections 1.1–1.4 and Figures 1–6; raw-to-clean transformation is not independently reproducible without missing source files.
- Model choice: supervised regression for numeric forecasts; unsupervised clustering discussed as non-forecasting segmentation; logistic regression reserved for observed binary route-choice labels.
- Metrics: six-month MAE, bias, monthly WAPE, RMSE/MSE and R² defined and justified.
- Evaluate / improve: before-and-after historical tests and Figure 7; windows overlap and fresh non-overlapping validation is still required.

## Rechecked against `Clean_plaza_month.csv`

- 590 rows, 12 plazas, 29 columns, overall period January 2022–November 2026.
- 0 duplicate `plaza + month` keys; 0 exact duplicate rows.
- 0 missing source URLs; 252 missing archive-member values.
- 0 missing required identifier / numeric fields among the specified analysis columns.
- 0 negative transaction / rupee amounts; 0 zero or invalid day counts.
- 0 calendar-day mismatches.
- 0 six-class transaction-total mismatches and 0 six-class rupee-total mismatches.
- 578 rows marked `reconciled`; 12 rows marked `class_sum` (all October 2026).
- 0 derived daily-rate or receipts-per-transaction formula mismatches.
- 509 blank pass counts: 409 before the annual-pass programme, 97 no verified match and 3 repeated-label exclusions, per the supplied panel labels.
- 3 internal missing plaza-months in August 2026: Arjunalli, Ghoti and Manoharpura.
- 0 of the 590 rows have `review=True`, despite the two severe year-on-year cases listed below.

## Anomalies and wider movement screen

Priority cases: Manoharpura July 2026 = 14,496 transactions / 31 days (468/day), down 97.99% from July 2025; Shahjahanpur August 2026 = 697 / 31 days (22/day), down 99.91% from August 2025. Both remain in the cleaned panel and are not changed. The source label changes to MLFF labels from September 2026; source continuity and operational status need confirmation.

A wider same-month prior-year screen also shows sustained Bhandaraj declines from August 2025 to June 2026, a three-month Bhojpur decline in June–August 2023, a two-month Dasna decline in April–May 2023, and a Bhandaraj increase in February 2024. These are change-point prompts, not automatic data errors; see `year_on_year_screen.csv`.

## Reproducibility tests executed

- `Kashi_Evaluation.zip` passed the ZIP integrity test.
- `evaluate.py` executed successfully.
- Rebuilt `Performance_metrics.csv`, `Window_errors.csv` and `Event_check.csv` matched the supplied evaluation copies byte-for-byte.
- EDA rebuild script executed successfully and regenerated Figures 1–6 and audit registers.
- Figure 7 is refreshed from the model evaluation run by `rebuild_project.py`.
- All local Markdown image references are checked by `rebuild_project.py`.

## Remaining limitations (do not conceal)

1. Raw 595-row source extract, five held-out records, annual-pass source rows and cleaning script are absent. The 595-to-590 process cannot be replayed.
2. The broader cross-corridor source pack (`Route_Shifts_India.zip`, `Highway_Monthly.csv`, `Road_Events.csv`, `Plaza_Coverage.csv`, `ETC_Source_Rows.csv`, selected tariff / trip-distance evidence files) is referenced in the narrative but not supplied in this bundle. Cross-corridor calculations therefore remain dependent on the group's earlier research materials.
3. The earlier `Kashi_ML.zip` training archive is absent. The current evaluation script refits Ridge and the blend, but ANN / Lasso / ElasticNet / Linear comparison predictions are supplied precomputed outputs, not retrained from full training code in this package.
4. The historical backtest uses overlapping six-month windows and the later check is retrospective. A fresh non-overlapping holdout is necessary before deployment.
5. The report's toll elasticity, route choice, maintenance and network-offset components are scenario / design applications, not fitted live models, because the required labelled / matched data are unavailable.

## Hygiene actions completed

- Replaced stale references to unavailable EDA / analysis archives where they described files as included.
- Added a current package manifest and a `START_HERE.md` rebuild guide.
- Added data dictionary and a rubric crosswalk.
- Added a threshold-defined year-on-year review CSV and retained all source values unchanged.
- Added a one-command rebuild / verification script and pinned dependencies.
