# Group APO8 · Kashi Toll Study · Submission

**Question:** when a new expressway opens beside an old one, should the old toll plaza cut its traffic and revenue targets?
**Case:** Kashi plaza, Delhi–Meerut Expressway, after the Delhi–Dehradun Expressway opened on 14 April 2026.

| Folder | Contents |
|---|---|
| `1_Report/` | PDF report (to be added) |
| `2_Code/` | `apo8_analysis.py` (full workflow), `evaluate.py` (forecast models), `requirements.txt` |
| `3_Dataset/` | IHMCL FASTag data and stored forecasts. Source and column guide in `DATA_SOURCE.md` |
| `4_Presentation/` | The 10-slide deck as HTML/CSS/JS. Open `index.html` in Chrome or Edge. Slide 2 has a highway map and live Google Maps tabs (needs internet) |
| `Speaking_Points.md` | What to say on each slide |

## Run the code

```
cd 2_Code
pip install -r requirements.txt
python apo8_analysis.py
```

It re-runs the forecast models on the dataset, checks the results match `3_Dataset/reference_outputs/` exactly, runs the cleaning checks and the analysis, and writes:
- `outputs/apo8_summary.txt` – every number used in the deck, in plain text
- `outputs/apo8_results.json` – the same, as data
- `../4_Presentation/data.js` – the numbers the charts draw from (so the deck always matches the code)

## Present the deck

Open `4_Presentation/index.html`. Needs internet only for the fonts; it works offline with fallback fonts.

- **Scroll, arrow keys, Page Up/Down or Space**: next or previous slide
- **N**: show speaking points
- **F**: full screen
- Hover any chart for exact values
