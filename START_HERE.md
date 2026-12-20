# Kashi Highway Route Choice — Submission bundle

## What this project answers

The project studies how competing highway routes may affect traffic volumes and toll receipts, using the Kashi toll plaza as the lead case. It is written as an analytics-team recommendation to management. The key recommendation is to pilot a revised traffic forecast while retaining the seasonal collections benchmark and investigating vehicle-class, pass and settlement records before attributing the decline to route diversion.

## Main files

- `Highway_Route_Choice_Updated.md` — full project report. Open this file in a Markdown viewer; the seven figures are linked from `Highway_Route_Choice_assets/`.
- `Kashi_Evaluation.zip` — supplied cleaned panel, forecast predictions, evaluation code and performance outputs.
- `Highway_Route_Choice_assets/` — seven report figures, data-quality checks, anomaly register and year-on-year screen.
- `rebuild_eda_assets.py` — rebuilds Figures 1–6 and the CSV audit registers from `Clean_plaza_month.csv` inside the evaluation ZIP.
- `rebuild_project.py` — rebuilds the EDA assets, reruns `evaluate.py`, checks the regenerated metrics against the bundled metrics, refreshes Figure 7 and validates local Markdown image links.
- `Highway_Audit_Notes.md` — rubric and evidence-boundary audit.
- `requirements.txt` — pinned Python dependencies for the optional reproducibility workflow.

## Rebuild and verify

From this folder, create a virtual environment and install the root dependencies:

```bash
python -m venv .venv
# Windows PowerShell
.venv\Scripts\Activate.ps1
# macOS / Linux
# source .venv/bin/activate
python -m pip install -r requirements.txt
python rebuild_project.py
```

A successful run creates or refreshes the figures and QA CSVs under `Highway_Route_Choice_assets/` and writes `REBUILD_VERIFICATION.txt`. The supplied `evaluate.py` is executed in a temporary extracted copy of `Kashi_Evaluation.zip`; the generated `Performance_metrics.csv` is compared byte-for-byte with the bundled version.

To rebuild only Figures 1–6 and the audit registers, run:

```bash
python rebuild_eda_assets.py Kashi_Evaluation.zip
```

## Important evidence boundary

The current package includes the cleaned 590-row panel, but not the original 595-row extraction, the five held-out source records, separate annual-pass source rows or the script that created the cleaned panel. The broader group extracts and `Kashi_ML.zip` training package referenced in earlier working notes are also not included. The report distinguishes independently rechecked calculations from claims that remain dependent on those missing inputs. The anomaly records have not been deleted, replaced or imputed.

## Submission use

The assignment brief says code and a trained production model are not required. The Markdown report is the main deliverable; the ZIP's Python scripts are optional supporting evidence. For an oral or slide presentation, follow the sequence recommended in the report's “Assignment brief compliance check” and keep source registers / code in the appendix.
