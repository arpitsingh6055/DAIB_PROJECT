# Highway route choice and toll revenue

**Group Project Task 1 · APO 8 · Data Analytics and AI for Business**  
Working research document · Version 1.4 · 20 December 2026  
**Current stage** — Six business decisions, analytical results and pilot design

**Revision note · Version 1.4 · 20 December 2026** — Rechecked against the assignment brief. Adds an explicit rubric crosswalk, a field-level data dictionary, a broader year-on-year change screen, a current-package manifest, and corrected reproduction instructions. The source CSV, supplied forecasts and historical model scores remain unchanged.

## Guiding research question

**How do changes in the relative cost, convenience and quality of competing highway routes influence road users' travel decisions, and what are the resulting implications for traffic volumes and toll revenue?**

## Management recommendation

Investigate Kashi’s car transactions and pass settlements before revising long-term expectations. The revised traffic blend flagged a 6.77 lakh transaction gap, compared with 8.41 lakh for Ridge alone. At earlier class rates, changes in recorded volumes and vehicle mix account for only ₹4.64 crore of the ₹15.85 crore year-on-year collections decline. These comparisons use different baselines. Neither measures causal diversion.

| Decision | What the evidence supports now | Section |
|---|---|---|
| Traffic | Compare Ridge and ANN with simpler forecasts, then investigate unusual gaps | 3.1 |
| Revenue | Keep the seasonal benchmark and reconcile car receipts | 3.2 |
| Toll policy | Test break-even paid volume for the reported ₹5 increase | 3.3 |
| Convenience | Compare time savings, additional fuel and tolls for the same endpoints | 3.4 |
| Maintenance | Compare disruption scenarios within approved work windows | 3.5 |
| Network | Reconcile ownership and receipts before claiming an offset | 3.6 |

**Decision requested from senior management.** Approve a controlled parallel forecast pilot for Kashi traffic using the 50:50 Ridge/prior-year blend; retain the same-month-last-year collections benchmark; and direct the data owners to reconcile the flagged plaza records, pass settlements and comparable origin–destination data. Do not make a permanent revenue revision or attribute the Kashi gap to diversion until those checks are complete.

**Assignment scope.** The brief asks for an analytics-team solution and does not require a production model or deployed code. The scripts in this bundle are supplementary reproducibility checks; the management recommendation, assumptions, data gaps and decision logic remain the primary deliverables.

**Reading guide.** Sections 1–2 document the business problem, evidence and data preparation. Section 3 designs descriptive, predictive and prescriptive analytics. Sections 4–6 cover stakeholder value, KPIs and CRISP-DM. The delivery bundle contains `Kashi_Evaluation.zip`, the updated figures, audit registers and rebuild scripts. It does not contain all raw source extracts or the earlier model-training archive; those limits are listed in the package manifest and Section 2.5.

## 1. Frame the business problem and identify who it affects

### 1.1 Business problem

When a new expressway opens, drivers can choose a different combination of toll charges, fuel costs, travel time, reliability and road quality. A through traveller may pay more to bypass congestion. A local commuter may stay on the older highway because the nearest expressway interchange adds time. The same opening can therefore affect neighbouring toll plazas differently.

**IHMCL’s proposed planning challenge is deciding when a change in crossings and collections warrants revising expectations for an existing toll plaza.** A persistent shift to another route could make historical targets too high. A temporary closure, a toll revision or a change in pass usage could produce a similar drop in receipts. Lowering expectations too soon could lead management to underestimate demand once normal conditions return.

### 1.2 Why the decision matters

The ministry anticipated that the Delhi–Dehradun corridor could reduce the load on the Delhi–Meerut Expressway [11]. After the April 2026 inauguration [9], the three Delhi–Meerut plazas in this study recorded different outcomes. Comparing May–October 2026 with the same months in 2025 [1, 8] gives the following results.

| Plaza | FASTag transactions | Reported collections | Question for management |
|---|---:|---:|---|
| Kashi | −11.7% | −35.3% | Why did receipts fall much faster than crossings? |
| Dasna | −19.4% | −24.5% | Did fewer through journeys account for the decline, or did other conditions change? |
| Bhojpur | +11.4% | −18.2% | What changed in vehicle mix, applicable charges or pass usage as crossings rose? |

At Kashi, reported collections fell from ₹44.85 crore to ₹29.00 crore. At Bhojpur, management would draw the wrong conclusion about traffic if it relied on receipts alone. **A single downward revision across the corridor would overlook the increase in crossings at Bhojpur.**

### 1.3 Who is affected?

| Stakeholder | How the decision affects them |
|---|---|
| **IHMCL toll monitoring team** — proposed decision owner for the study | Decides which plazas to flag for review and where to recommend revised traffic and collection expectations. |
| **Toll operators and concessionaires** | Use expected receipts to plan cash flow and operations. Their actual financial exposure depends on the concession and settlement terms. |
| **NHAI and corridor planners** | Need to distinguish a shift between roads from a change in total travel demand when reviewing capacity and connectivity. |
| **Private motorists and regular commuters** | Weigh out-of-pocket costs against access, time savings, reliability and road condition. Frequent users may face different costs under passes. |
| **Freight operators and commercial drivers** | Balance vehicle-specific tolls, fuel, wear and delivery deadlines. A delay can change which route is economical. |
| **Communities along alternative roads** | May experience changes in congestion and access if traffic shifts. The direction of that effect remains unverified. |

A faster road can benefit travellers while reducing collections at an existing plaza. The study keeps the traveller’s benefit, the operator’s receipts and the network-wide outcome separate.

### 1.4 Scope and limits

**Management decision.** For each affected plaza and vehicle class, should the monitoring team recommend revising the expected volume and collections, or investigate temporary conditions and charging changes before revising them?

Delhi–Meerut is the lead case. Jaipur–Bandikui, the Samruddhi final link and the Delhi–Dausa–Lalsot section provide comparisons. All four openings inform the same planning decision.

The evidence establishes different outcomes across plazas. It cannot identify which drivers switched roads, establish their preferences, or attribute a rupee loss to a competing expressway. IHMCL is the proposed organisational audience. No deficiency in its existing monitoring system is assumed.

## Supporting evidence for Pointer 1

### A. Four openings, one management decision

**Which plazas need a revised forecast, and which need an explanation of changing receipts per crossing?** A corridor-wide assumption can miss both. At Bhojpur, more FASTag transactions accompanied lower receipts. At Shahjahanpur, fewer transactions accompanied higher receipts. Management should examine volume and receipts separately before revising either assumption.

For each event we exclude the benchmark month and compare the next six complete calendar months with those same months one year earlier. All figures below are changes in the sum over the window, calculated from IHMCL reports [1, 8]. An opening date anchors a comparison. It need not be the first day of use or tolling for every segment.

| Opening benchmark | Existing plaza | Six months examined | Transactions | Collections |
|---|---|---|---:|---:|
| Delhi–Dehradun, 14 Apr 2026 [9] | Kashi, Delhi–Meerut | May–Oct 2026 | −11.7% | −35.3% |
| Same | Dasna, Delhi–Meerut | May–Oct 2026 | −19.4% | −24.5% |
| Same | Bhojpur, Delhi–Meerut | May–Oct 2026 | +11.4% | −18.2% |
| Jaipur–Bandikui, 2 Jul 2025 [3] | Rajadhok | Aug 2025–Jan 2026 | −26.9% | −26.5% |
| Same | Sikandra | Aug 2025–Jan 2026 | +6.5% | +2.3% |
| Samruddhi final link, 5 Jun 2025 [13] | Arjunalli | Jul–Dec 2025 | −35.2% | −31.4% |
| Same | Ghoti | Jul–Dec 2025 | +12.9% | +30.1% |
| Delhi–Dausa–Lalsot, 12 Feb 2023 [15] | Shahjahanpur, NH48 | Mar–Aug 2023 | −8.5% | +3.3% |
| Same | Manoharpura, NH48 | Mar–Aug 2023 | −11.2% | +9.6% |

**Delhi–Meerut and Delhi–Dehradun | Which journeys could switch?** The Delhi–Meerut Expressway was already open in 2021 [10], before our series starts in January 2022. We cannot evaluate its original opening using these records. Instead, the Ministry identified reduced load on Delhi–Meerut as a potential benefit of Delhi–Dehradun in May 2025 [11]. That gives us a hypothesis documented before the new corridor’s inauguration. Focus on Delhi–Uttarakhand through journeys for which both alignments are plausible. A commuter ending a trip in Meerut may have little reason to change routes.

| Delhi–Meerut plaza | May–Oct 2025 transactions | May–Oct 2026 transactions | Earlier receipts | Later receipts |
|---|---:|---:|---:|---:|
| Kashi | 4,381,851 | 3,868,993 | ₹44.85 cr | ₹29.00 cr |
| Dasna | 1,122,892 | 905,154 | ₹9.02 cr | ₹6.82 cr |
| Bhojpur | 633,654 | 705,685 | ₹3.53 cr | ₹2.88 cr |

Kashi recorded 512,858 fewer transactions. Its receipts had already declined 17.4% year over year in October 2025–March 2026 even as transactions grew 5.1% [8]. The April opening cannot explain that earlier divergence. At Bhojpur, car and jeep transactions rose 15.4% while four-to-six-axle transactions fell 6.4%. Check the composition of journeys, vehicle charges and pass accounting before attributing a financial change to route switching.

For the convenience and quality part of the question, verify phased access and the dates of restrictions. The ministry documented a localised surface cave-in on the new corridor on 1 July 2026 [12]. The report establishes an incident. We still need the duration, lanes affected and journey-time impact to evaluate its effect. The two comparison windows also differ in annual-pass exposure [5].

**Mumbai–Nashik | Does a faster alternative affect the whole road equally?** The final Amane–Igatpuri link completed the Samruddhi Expressway [13]. Arjunalli recorded a 47.1% fall in car and jeep transactions while Ghoti recorded a 15.5% rise. Check interchange access and local versus through journeys. Revised charges took effect at both older plazas on 1 July 2025 [14], the first day of our comparison window. This case cannot isolate toll elasticity from the opening alone.

**Delhi–Jaipur via NH48 | Can fewer crossings coexist with higher receipts?** Following the February 2023 dedication of the Delhi–Dausa–Lalsot section [15], both NH48 sites recorded fewer transactions and higher receipts. At Manoharpura, car and jeep transactions fell 24.3% while four-to-six-axle transactions rose 1.8%. Investigate class mix and tariffs. This earlier change in route choice also matters when interpreting the later Jaipur–Bandikui link. The two Jaipur events share a travel market and are not independent replications.

### B. Jaipur–Bandikui | What would make a driver pay more?

The Jaipur–Bandikui link gave travellers another way to reach the Delhi–Mumbai Expressway without continuing through the Dausa approach. A traffic study for Jaipur–Mahua Tollway anticipated diversion risk before the link opened [2]. That makes the case independently relevant to highway management.

| Date | Event | Implication for the study |
|---|---|---|
| 2 July 2025 | Reported start of trial traffic [3] | Drivers gained a new option. |
| 9 July 2025 | Reported start of toll collection on the link [4] | The cost of the new option changed. Exclude July from full-month comparisons. |
| 15 August 2025 | FASTag Annual Pass launched [5] | Check pass eligibility and settlement treatment before attributing the later movement in collections to diversion. |

The July reporting describes an approximately ₹70 extra toll for a small vehicle and at least 45 minutes saved compared with travelling via Dausa [4]. Using exactly 45 minutes and equal fuel and other costs, the implied break-even value of time is ₹70 ÷ 0.75 = **₹93.33 per hour**. This example illustrates the choice. It does not measure what drivers were willing to pay.

#### Evidence from the two existing Jaipur–Mahua plazas

The group compared the first six full months after the trial opening with the same calendar months one year earlier. All amounts are reported electronic toll collections in nominal rupees, rounded to crore for presentation [1, 6].

| Plaza | Aug 2024–Jan 2025 transactions | Aug 2025–Jan 2026 transactions | Change | Earlier collections | Later collections | Change |
|---|---:|---:|---:|---:|---:|---:|
| Rajadhok | 4,363,367 | 3,191,150 | −26.9% | ₹66.46 cr | ₹48.85 cr | −26.5% |
| Sikandra | 3,130,941 | 3,335,522 | +6.5% | ₹59.14 cr | ₹60.48 cr | +2.3% |

**Rajadhok recorded 1,172,217 fewer transactions and ₹17.60 crore less in collections.** The amount uses the unrounded difference of ₹176,048,255. Sikandra recorded higher transactions and collections over the same comparison. In the earlier January–June 2025 period, transactions had grown year over year at both plazas, by 9.6% at Rajadhok and 12.1% at Sikandra.

At Rajadhok, car and jeep transactions fell from 3,179,685 to 2,212,312 over the August–January comparison. That class accounted for **82.5% of the net transaction decline**. The fall was 30.4% for cars and jeeps and 18.8% for four-to-six-axle vehicles. This makes passenger vehicles the first group to investigate. It does not establish that their drivers switched roads or were more sensitive to price.

**Evidence boundary.** A FASTag transaction records an electronic crossing. A vehicle can generate several transactions during one journey. The data cannot identify individual drivers, match users across plazas, count people, or separate newly generated travel from diverted trips. Sikandra is a comparison site whose own exposure needs investigation. The ₹17.60 crore difference is neither an estimate of lost profit nor a causal estimate of the new road’s impact.

### C. Questions that would change the decision

| Question | Evidence that would distinguish the explanations |
|---|---|
| Would the decline have occurred without the new route? | Multiple pre-opening periods and comparable plazas with limited exposure to the new link. Check for parallel trends and other openings. |
| Did drivers choose a different road, make fewer trips, or start new journeys? | Comparable origin–destination counts across routes or a properly designed traveller study. Plaza totals alone cannot resolve this. |
| How much does usage change when the posted toll rises? | Dated, vehicle-specific tariffs and pass rules on both routes, with evidence on simultaneous changes in journey time and access. |
| Did convenience or road quality influence the choice? | Comparable journey times for the same endpoints and departure periods, dated lane restrictions, maintenance records and independent condition measures. |
| Did receipts move to another plaza, or did total corridor collections change? | Clearly defined corridor boundaries, consistent reporting and settlement rules, including annual passes. Compare like-for-like receipts and avoid double counting. |

**Price sensitivity.** The relevant quantity is the percentage change in use of a particular route associated with a 1% change in its toll, holding other influences constant. A change in average receipts per crossing can arise from different vehicle types or passes. It cannot substitute for a verified change in the posted toll.

### D. Data integration and verification record

The following checks support Topic 1. The 106 matches below refer only to the original Jaipur check. The separate cross-corridor extract [8] contains 108 observations covering nine plazas, each with two six-month windows. The detailed data inventory belongs to Topic 2.

- **Records integrated.** Matched Rajadhok and Sikandra across the two group extracts in [6] for January 2022–May 2026. The match used the two full plaza names mapped to their corridor labels, with Dausa PIU and Jaipur regional office as location checks, plus calendar month.
- **Reconciliation.** The two extracts matched one to one for 106 plaza-months. Transaction counts and rupee amounts agreed in all 106. Both extracts originate from IHMCL, so this checks consistency between files, not independent source confirmation.
- **Calculation.** Sum each measure separately for each six-month window. Percentage change equals 100 × (later total ÷ earlier total − 1). Calculate differences before rounding. Class contribution equals the class decline divided by the total net decline.
- **Integration still needed.** Match toll schedules by plaza, vehicle class and effective date. Match route conditions by road segment, direction and time interval. Record partial-month exposure for openings, roadworks and tariff changes. Preserve unknowns as missing.
- **Historical travel times.** No historical Google Maps traffic series is integrated. Present-day travel times cannot establish conditions before the opening. Google’s standard driving API does not accept past driving departure times [7]. No maintenance dates, demand elasticity estimates or driver-level preferences have been inferred from the toll files.

### E. Corridor selection

Keep the guiding question unchanged. Use Delhi–Meerut as the lead exposure case, Jaipur–Bandikui for the time–toll trade-off, Mumbai–Nashik for concurrent tariff changes and NH48 for the distinction between volume and receipts. Do not pool the events into a single diversion rate. The first data priority is a dated comparison of the two routes’ prices, time and road conditions for the same journey. If a component cannot be observed, document that limitation and keep any scenario separate from observed results.

## 2. Identify the internal and external data needed

### 2.1 What can the group answer?

We can compare recorded FASTag transactions and nominal rupee collections around four openings. To explain why people switched routes, we also need to know which routes were feasible for the same journey, what each cost and how long it took. We have no individual choice records. A decline at one plaza cannot establish how many people moved to another.

The working perspective is IHMCL. Internal data includes public extracts of its operating records and additional records that IHMCL or its operators would have to supply. External data comes from road authorities, independent studies, mapping services and travellers. Public availability is a separate question from who produced the data.

### 2.2 Internal operating data

| Data | Fields and level of detail | Use and current status |
|---|---|---|
| FASTag reports [1] | Month, plaza, PIU, regional office, counts and INR by six vehicle classes | Extracted. Compare volume, mix and receipts. Each record is a plaza-month. |
| Annual Pass reports [1] | Reported crossings, single and return journey categories when published | Partially matched. A pass count is neither the number of passes sold nor reimbursement revenue. |
| Settlement ledger | Exemptions, refunds, cash, pass reimbursements and settlement period by class and plaza | Request from the operator. Needed to translate reported receipts into financial exposure. |
| Entry and exit aggregates | Origin–destination pair, direction, time band, vehicle class and journey count | Request anonymised aggregates only. Needed to isolate trips that could use both roads. |
| Operating logs | Queue times, outages, lane closures and reasons by road segment and hour | Request from operations. Helps distinguish disruption, recording gaps and genuine demand changes. |

### 2.3 External evidence

| Decision factor | Required measures and source | Coverage |
|---|---|---|
| Relative price | Dated entry–exit toll schedules, class discounts, annual passes, fuel price, route distance and mileage | Seven selected fee observations were recorded in `Toll_Evidence.csv`, which is not included in this delivery. Partial and mixed in scope. A through fee, a local fee and an incremental route premium are different quantities. |
| Convenience | Identical endpoints and departure times for both routes, access distance, traffic-aware duration and variability across days | Google Routes [7] can support prospective observations. No historical driving estimates supplied. Travel times quoted in reports are context only. |
| Surface quality | Dated segment-level roughness, rutting, potholes, maintenance duration and lane availability | [NHAI survey programme](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2273661&lang=1&reg=3) documents the measures. We have an incident [12], but no continuous segment-level series. |
| Route availability | Inauguration, trial access, charging start, diversions and policy changes | The earlier working inventory says `Road_Events.csv` links 11 dated entries to sources; that CSV is not included in this delivery. Confirm actual operating dates separately. |
| Travellers | Trip purpose, frequency, vehicle, pass use, alternatives, route chosen and willingness to pay | Published commercial trip-length profiles [2] for two Jaipur plazas. Collect an anonymous choice survey to study preferences. |
| Other demand drivers | IMD weather, fuel prices from PPAC, holidays and local traffic restrictions | Source leads were recorded in the separately referenced `Data_Sources.csv`, which is not included in this delivery. Daily control series remain to be collected. |

### 2.4 How to integrate the CSV files

**Broader integration design (supporting file not included in this delivery).** The earlier working data inventory refers to `Highway_Monthly.csv`, with one row per plaza and month. The file covers January 2022 through November 2026, with different start dates and gaps by plaza. DME denotes Delhi–Meerut / Delhi–Dehradun, JB Jaipur–Bandikui, SM Samruddhi and DL Delhi–Dausa–Lalsot. Codes group cases for this study and do not identify a physical road or shared journey. This broader `Highway_Monthly.csv` is not part of the current submitted ZIP; the panel that can be directly audited here is `Clean_plaza_month.csv` inside `Kashi_Evaluation.zip`.

1. The earlier working inventory refers to `Plaza_Coverage.csv`; it is not included in the current delivery. Check it before comparing sites. Join on corridor and plaza. Labels are research identifiers. Confirm official IDs and alignments before treating renamed or MLFF sites as continuous. Ganeshpur and Bagrana provide context on newer links. Do not sum crossings across plazas as unique journeys.
2. The earlier integration design uses `benchmark_month` and `relative_month` in its main corridor CSV; the latter source file is not included in this delivery. Zero marks the benchmark month. Months +1 to +6 correspond to the first six complete calendar months after the event. For the same months a year earlier use −11 to −6. Aggregate the individual Road_Events rows to one corridor-month before joining, expanding ALL policies only for eligible sites. An event marker is not a measured delay.
3. Keep the separately referenced `Annual_Pass_Rows.csv` separate for audit; it is not included in this delivery. The main CSV includes only one-row label matches. Do not add annual-pass counts to FASTag counts or calculate an adoption share without reconciling overlap and eligibility.
4. For a future matched route comparison, use the same origin, destination, travel direction, vehicle class, pass eligibility and departure window. Calculate each route’s cost and travel time separately before taking differences. Only apply a dated tariff when its validity and charging basis are confirmed.
5. Keep the separately referenced `Trip_Distance_Context.csv` separate; it is not included in this delivery. It transcribes figures 3.16 and 3.17 of the Jaipur–Mahua study [2]. Shares can sum to 99–101% because of rounding. The study estimated distances with Google Distance Matrix for survey zones. These shares cannot recover monthly route choices.

### 2.5 Verification and missing data

Of 595 extracted vehicle-class rows, five were held out. August 2026 had overlapping labels for both Ghoti and Arjunalli, and June 2025 had a Bagrana entry without location fields before the reported trial. The earlier working inventory says `ETC_Source_Rows.csv` preserves them with `review=True`; that file was not supplied here, so the five source rows and their flags cannot be inspected in this audit. No missing month is converted to zero in the supplied cleaned panel. The earlier source-preparation notes say dashes in numeric fields were treated as zero; because the raw extraction is not included, that treatment could not be rechecked. October 2026 totals are reconstructed from six classes. The other retained totals reconcile to the reports. The earlier working notes report that 108 selected observations matched across 14 numeric measures; that comparison was not rerun here because the corresponding cross-corridor evidence file was not supplied.

Of 590 retained rows, 409 precede the annual pass programme, 81 have a single matching pass row, 97 lack a verified match after launch and three have repeated pass labels. The three are Kashi, Dasna and Bhojpur in November 2026. A blank pass_count means unavailable or unresolved. August 2025 covers only 15–31 August for passes. The broader working notes say the 97 pass source rows include repeated and unpaired records; the separate pass-source extract was not supplied for reinspection.

**File-level audit update.** The supplied `Kashi_Evaluation.zip` contains the cleaned 590-row panel and forecast-evaluation files, but not the raw 595-row extraction, held-out exception rows, original pass-source rows or the cleaning script. The arithmetic and derived columns in the cleaned panel were independently rechecked; the source extraction, five exclusions and pass matching cannot be independently replayed from this package. The CSV also has `review=False` on all rows, despite the two extreme Manoharpura and Shahjahanpur observations identified in Section 1.3. Add those records to a review register and document the source check before using them in later-period plaza analysis.

**What remains unresolved.** Estimating toll elasticity requires verified changes in the price of the same journey and a comparison group. Assessing maintenance requires exposure dates and observed delays. Neither claim can be supported by the current receipts and counts alone.

### 2.6 Clean and explore the supplied panel

**Unit of analysis.** One observation represents one toll plaza in one calendar month. The composite key is `plaza + month`. This is a plaza-level operating panel, not a driver-level journey dataset. A FASTag transaction is not necessarily one unique vehicle, one person or one complete journey.

#### Data validation and cleaning workflow

The supplied `Kashi_Evaluation.zip` contains `Clean_plaza_month.csv`, the forecast outputs, `Performance_metrics.csv`, `Window_errors.csv`, `Event_check.csv`, `evaluate.py`, a requirements file and a model-comparison image. The checks below were run directly against the supplied 590-row cleaned CSV. They verify the integrity of that panel; they do **not** independently recreate the extraction from the original IHMCL reports.

| Cleaning / validation check | Result in the supplied cleaned panel | Interpretation and treatment |
|---|---:|---|
| Rows and entities | 590 rows across 12 plazas | Retain one plaza-month per row. Coverage differs by plaza. |
| Date coverage | January 2022–November 2026 overall | Kashi has 56 consecutive observations from April 2022–November 2026; other plazas have shorter histories. |
| Composite-key duplicates | 0 duplicate `plaza + month` keys | Passed for the supplied cleaned panel. |
| Exact duplicate rows | 0 | Passed. |
| Missing required fields | 0 | No missing plaza, month, key numeric or source URL fields in the checked panel. |
| Negative counts / rupee amounts | 0 | No negative values in the transaction and collection fields checked. |
| Invalid day counts / calendar mismatch | 0 / 0 | All day counts fall between 1 and 31 and match the calendar month. |
| Internal missing plaza-months | 3 | Arjunalli, Ghoti and Manoharpura in August 2026; retain as missing, not zero. |
| Rows flagged for manual review | 0 | The source file has `review=False` on every row; the severe year-on-year screen therefore needs a separate exception register. |
| Six-class transaction reconciliation | 0 mismatches | The six class counts add exactly to `transactions` on all 590 rows. |
| Six-class rupee reconciliation | 0 mismatches | The six class amounts add exactly to `rupees` on all 590 rows. |
| Reported-total method | 578 `reconciled`; 12 `class_sum` | Preserve the distinction. A reconstructed class sum is not the same as an independently reported total. |
| Derived daily rate | 0 formula mismatches | `daily = transactions / days` on all 590 rows. |
| Receipts per transaction | 0 formula mismatches | `per_txn = rupees / transactions` on all 590 rows. |
| Calendar-day check | 0 mismatches | The `days` field matches the number of calendar days in the stated month on all rows. |
| Source URL | 0 missing | Every retained row has a source URL. |
| Archive-member metadata | 252 missing | The report URL remains available, but the precise member within an archive is not recorded for these rows. |

**Compact data dictionary.**

| Field group | Fields | Meaning / handling |
|---|---|---|
| Identity and time | `month`, `plaza`, `source_label`, `corridor` | Calendar month, standardised plaza key, original report label and study corridor code. Preserve both the standardised key and original label. |
| Totals | `transactions`, `rupees` | Monthly ETC transactions and reported electronic collection amount in rupees. Transactions are crossings, not unique people or journeys. |
| Vehicle classes | `cars_n` / `cars_rs`, `lcv_n` / `lcv_rs`, `bus_truck_n` / `bus_truck_rs`, `axle3_n` / `axle3_rs`, `axle46_n` / `axle46_rs`, `osv_n` / `osv_rs` | Class-level transaction counts (`_n`) and rupee amounts (`_rs`); six class pairs reconcile to the monthly totals. |
| Pass information | `pass_count`, `pass_status`, `benchmark_month` | Pass count and linkage status around the programme/event benchmark. Blank pass counts are unresolved or not applicable, not zero. |
| Provenance / controls | `source`, `member`, `totals_method`, `review` | Source URL, archive member where available, whether totals were reconciled or summed from classes, and a manual-review flag. |
| Derived fields | `days`, `daily`, `per_txn` | Calendar days, transactions per day and rupees per transaction. Recomputed from base totals in the QA script. |
| Unused field | `offset` | Present in the CSV but not used in the reported EDA or forecasting. Its precise construction should be documented by the source-data owner before it is used. |

**Recommended cleaning sequence.** (1) Preserve the original source label, URL and archive-member field. (2) Standardise plaza identifiers while retaining the original label for traceability. (3) Parse month to a consistent `YYYY-MM` key and validate calendar days. (4) Test the plaza-month key for duplicates before joining any other source. (5) Reconcile each vehicle-class count and amount to the monthly totals. (6) Derive daily transactions and weighted receipts per transaction from the totals. (7) Link pass records only where the match is unique and verified. (8) Keep missing periods and unresolved matches as missing, and create a separate exception register for unusual values.

**Important reproducibility qualification.** The project documentation reports 595 extracted ETC observations and five records held out for review, leaving 590 in the cleaned panel. The supplied ZIP does not include the original 595-row extract, the five held-out records, the separate pass-source rows, or the script that created `Clean_plaza_month.csv`. Therefore the 595-to-590 exclusion process, original-label standardisation and pass join cannot be independently replayed from the files supplied for this audit. The five exclusions and the stated treatments remain documented project claims, not independently re-performed checks.

#### Missingness and pass-linkage quality

| Pass-linkage status | Rows | Treatment |
|---|---:|---|
| Before the annual-pass programme | 409 | Not applicable; do not interpret as zero pass usage. |
| One verified label match | 81 | Retain the unique match. |
| No verified match after programme launch | 97 | Keep `pass_count` blank pending reconciliation. |
| Repeated label excluded | 3 | Keep unresolved; do not arbitrarily select one row. |
| **Total** | **590** | **Only 81 rows have a unique verified pass match.** |

The cleaned panel contains 509 blank `pass_count` values: 409 relate to months before the programme, 97 to unmatched post-launch observations and 3 to repeated labels. Three internal missing plaza-months occur in August 2026: Arjunalli, Ghoti and Manoharpura. Do not convert these gaps to zero or interpolate them for event comparisons. The archive-member field is blank on 252 rows; retain the source URL and seek the missing member reference where exact archive-level traceability is needed.

#### Anomaly screening and exception handling

A screening pass matched each plaza-month to the same calendar month 12 months earlier and calculated the year-on-year change in transactions. A decline of 80% or more was used as a high-priority investigation threshold, not as an automatic data-error rule. It identifies the two observations below. Both pass the arithmetic class-sum checks but are not flagged in the supplied file: the `review` field is `False` for all 590 retained rows. These observations must not be silently deleted or replaced; they should be checked against the original report and operating records before being used in trend or comparison analysis.

| Plaza / month | Transactions | Transactions per day | Same month prior year | Change | Current CSV status |
|---|---:|---:|---:|---:|---|
| Manoharpura, July 2026 | 14,496 | 468 | July 2025: 722,552 | −98.0% | `review=False`; `totals_method=reconciled` |
| Shahjahanpur, August 2026 | 697 | 22 | August 2025: 759,118 | −99.9% | `review=False`; `totals_method=reconciled` |

The source labels for both plazas change to MLFF labels in September 2026. Manoharpura also has no August 2026 observation. These facts make source continuity, reporting completeness, plaza configuration and operational changes important checks; they do not establish the cause of either low value. **Action:** inspect the original monthly report, plaza/MLFF crosswalk, transaction-reporting status and operations logs; record the result in an exception log; rerun EDA with and without the observations as a sensitivity check only if the source review supports that treatment.

**Broader change-point watchlist.** A wider screen for year-on-year changes of at least 50% (declines) or 100% (increases) also identifies sustained or clustered movements that should be explained, not automatically removed:

| Plaza / period | Screen result | Interpretation to investigate |
|---|---:|---|
| Bhandaraj, August 2025–June 2026 | 11 monthly observations down approximately 57.2%–68.3% year on year | Sustained level shift; check reporting scope, plaza/asset configuration and traffic changes. |
| Bhojpur, June–August 2023 | 3 monthly observations down approximately 65.2%–73.5% year on year | Clustered decline; align with dated operating / network events and reporting definitions. |
| Dasna, April–May 2023 | 2 monthly observations down approximately 55.2%–63.8% year on year | Short cluster; investigate before interpreting as isolated anomalies. |
| Bhandaraj, February 2024 | 1 monthly observation up approximately 228.8% year on year | Large positive movement; verify the prior-year denominator and any scope change. |

The broader screen is a triage device. It demonstrates why the two severe observations are not the only movements worth investigating. A sustained step change may be real, and no screened value is deleted or imputed. The detailed row-level screen is included as `year_on_year_screen.csv` in the assets folder.

#### Exploratory data analysis and business learnings

The EDA is organised around five questions: what is the level and variation of traffic; how does activity change over time; do collections move with transactions; which vehicle classes drive the change; and where is the underlying panel incomplete or unusual? The figures were generated from `Clean_plaza_month.csv`; they are descriptive, not causal.

**Figure 1. Traffic and collections across selected plazas.** The nine six-month site comparisons plotted below are not a random sample and use event-specific windows. Six show lower transactions and three show higher transactions. The more important learning is that the direction and scale of the collections change can differ from the transaction change: Kashi had −11.7% transactions and −35.3% collections; Bhojpur had +11.4% transactions and −18.2% collections; Manoharpura had −11.2% transactions and +9.6% collections; Shahjahanpur had −8.5% transactions and +3.3% collections. **Business learning:** do not forecast receipts by applying a single average yield to aggregate traffic without checking class mix, trip length, toll rules and pass settlement.

![Figure 1. Year-on-year transaction and collection changes across the nine selected plaza windows.](Highway_Route_Choice_assets/03_cross_plaza_volume_vs_collections.png)

**Figure 2. Kashi monthly traffic.** Across 56 months, the median daily rate is 22,226 transactions; the middle 50% of monthly daily rates run from 19,892 to 24,795. Dividing counts by calendar days makes months of different lengths more comparable. The time series also makes seasonal movement, abrupt shifts and the need to inspect unusual observations visible. The April 2026 line is a benchmark marker, not proof that the opening caused any subsequent change.

![Figure 2. Kashi monthly traffic normalised by calendar days.](Highway_Route_Choice_assets/01_kashi_monthly_traffic.png)

**Figure 3. Receipts per transaction.** Kashi's monthly average was ₹109.65 in June 2025 and ₹81.53 in March 2026, before the April opening benchmark; it then reached ₹69.55 in October and ₹65.18 in November 2026 in the supplied panel. This series changes materially before and after the event window. **Business learning:** a pre-existing and continuing yield trend must be investigated before attributing the post-opening collection decline to route diversion. Receipts per transaction here is an ETC accounting ratio, not the toll paid by one unique traveller.

![Figure 3. Kashi average electronic receipts per transaction.](Highway_Route_Choice_assets/02_kashi_receipts_per_transaction.png)

**Figure 4. Vehicle mix.** Cars and jeeps represented 87.1% of Kashi transactions in May–October 2025 and 86.0% in May–October 2026. Their transactions declined from 3,818,279 to 3,325,819: 492,460 of the net decline of 512,858, or 96.0%. The change in car share is only 1.2 percentage points, so mix-share movement alone does not explain the large fall in average receipts per transaction. **Business learning:** prioritise the car-and-jeep segment for investigation, but test journey length, pass coverage, applied rates and settlement treatment rather than assuming a major shift in aggregate vehicle mix.

![Figure 4. Kashi transaction mix by vehicle class in the two comparison periods.](Highway_Route_Choice_assets/04_kashi_vehicle_mix.png)

**Figure 5. Data coverage and exceptions.** The coverage map distinguishes unavailable plaza-months from zero traffic. The anomaly plot shows why numerical reconciliation alone does not establish completeness. **Business learning:** a reliable dashboard should expose missing periods, source transitions and review status alongside the KPI, rather than hiding them in a footnote.

![Figure 5. Plaza-month coverage across the 12-plaza panel.](Highway_Route_Choice_assets/05_plaza_month_coverage.png)

**Figure 6. Extreme-record review.** The two largest year-on-year transaction declines are plotted against each plaza’s own history. The source labels transition to MLFF labels in the following month, which is a reason to verify continuity, not proof of a reporting break.

![Figure 6. Two extreme records requiring source and operations checks.](Highway_Route_Choice_assets/06_anomaly_review.png)

**Volume-versus-yield decomposition.** Kashi's May–October collections fell from ₹44.85 crore to ₹29.00 crore, a decline of ₹15.85 crore. At earlier class-specific rates, the change in transaction volume and vehicle mix explains approximately ₹4.64 crore; the remaining approximately ₹11.20 crore is the arithmetic within-class receipts-per-transaction component. That component is about 70.7% of the total decline. It may reflect trip length, discounts, pass use, tariff treatment or settlements; it is not an estimate of leakage or a causal price effect.

**Overall EDA learning.** (1) A reconciled row can still be incomplete. (2) A missing month is not zero demand. (3) Transaction counts and cash collections measure different things. (4) Vehicle-class segmentation identifies where to investigate first. (5) An event occurring before a trend change does not by itself establish causality. (6) A plaza-level transaction panel cannot identify individual drivers or prove that they switched routes.

The analysis does not impute missing plaza-months, infer unobserved journey histories or convert transaction totals into unique vehicle counts. The year-on-year screen uses the same plaza and same calendar month in the prior year; missing comparison months are left unscored. Its −50%, −80% and +100% thresholds are review triggers only, not statistical proof of error. Any future causal route-choice analysis needs comparable origin–destination observations for trips for which both routes were feasible.

### 2.7 What could diversion cost at a toll plaza?

**Management decision.** Investigate Kashi’s car receipts before reducing the Delhi–Meerut traffic forecast. For Jaipur, use Rajadhok to test the scale of diversion against an independent forecast. All amounts below describe gross electronic toll receipts at individual plazas. A vehicle may generate several transactions. A switch may also earn tolls on the alternative road.

#### Historical comparison

Each row compares six full months following the benchmark month with the same months one year earlier. Negative values mean a fall. Figures come from [IHMCL monthly reports](https://ihmcl.co.in/etc-transaction-reports/). The 590 plaza-months span January 2022 to November 2026 with different coverage by plaza. `Road_Events.csv` is referenced in the earlier working inventory but is not included in the present delivery bundle.

| Plaza | Later period | Change in transactions | Change in receipts | Change from volume and vehicle mix | Change from receipts per transaction within classes |
|---|---|---:|---:|---:|---:|
| Kashi, Delhi–Meerut | May–Oct 2026 | −512,858 | −₹15.85 cr | −₹4.64 cr | −₹11.20 cr |
| Rajadhok, Jaipur–Mahua | Aug 2025–Jan 2026 | −1,172,217 | −₹17.60 cr | −₹14.95 cr | −₹2.66 cr |
| Arjunalli, Mumbai–Nashik | Jul–Dec 2025 | −1,249,002 | −₹27.58 cr | −₹26.51 cr | −₹1.07 cr |
| Shahjahanpur, NH48 | Mar–Aug 2023 | −507,452 | +₹6.88 cr | −₹13.02 cr | +₹19.89 cr |

For each of six classes, multiply its change in transactions by its earlier average rupees per transaction. Sum these amounts and subtract the sum from the observed change to get the last column. Figures round independently. The last column can reflect trip length, discounts, passes, tariff changes or reporting. It does not isolate a price effect.

**Kashi.** Car-class receipts per transaction fell from ₹83.18 to ₹49.25. Across all classes, receipts had already fallen 17.4% year on year in the six months before the April 2026 opening. Only two of the six later months have verified pass matches. Request entry–exit distances, pass trips, applicable fees and settlement records before assigning the decline to the new road. [Cube’s pass compensation discussion](https://www.cubehighwaystrust.com/uploads/Q3_FY_2026_Investor_Presentation.pdf#page=47) illustrates why settlements matter. No compensation has been added.

| Kashi assumption for May–Oct 2026 | Transaction gap | If 25% of gap diverted | If 50% | If 75% |
|---|---:|---:|---:|---:|
| Same volumes as May–Oct 2025 | 512,858 | ₹1.16 cr | ₹2.32 cr | ₹3.48 cr |
| Continue earlier 5.14% annual growth | 738,297 | ₹1.74 cr | ₹3.48 cr | ₹5.21 cr |

The shares are stress tests. No evidence selects 50% as most likely. Each assumes diverted crossings have the same mix as the gap. The earlier working notes refer to `Kashi_diversion.csv` for the 0% and 100% cases; that scenario file is not included in this delivery, so only the displayed scenario arithmetic is available here. Under the flat case, 50% means 256,429 transactions. Estimating the network loss also requires receipts gained elsewhere and the operator’s entitlement.

**Jaipur.** [Steer’s study, Table 6-8](https://nsearchives.nseindia.com/corporate/CUBEINVIT_16122024161536_CHTIntimationtrafficreport.pdf#page=738) forecast an 11.6% FY26 car, jeep and van impact at Rajadhok from Delhi–Mumbai Expressway completion. Applying that percentage to FY25’s 6,315,055 car-class transactions and ₹48.93 crore at unchanged demand and yield gives **about 733,000 crossings and ₹5.68 crore** for FY26. This is our translation of the forecast using a proxy vehicle category. Its annual scope differs from the six-month all-class comparison. Do not add them.

[Cube Highways Trust FY26 results, JMTPL](https://www.cubehighwaystrust.com/uploads/IntimationQ4FY2626052026.pdf#page=12) report a 7% traffic decline and 6% toll revenue decline, citing Bandikui diversion and the high prior-year Kumbh Mela base. Our Rajadhok plus Sikandra electronic totals fell 9.4% and 9.5% respectively over the same fiscal year. Request the operator’s traffic definitions and pass, cash and accrual reconciliation before treating these measures as equivalent.

#### What would make users switch?

- **Price.** For the [reported June 2024 Delhi–Meerut full-trip revision](https://timesofindia.indiatimes.com/city/ghaziabad/toll-on-delhi-meerut-expressway-eastern-peripheral-expressway-to-increase-by-5-from-monday/articleshow/110629042.cms) from ₹155 to ₹160, collections break even if 100,000 full-price transactions fall to 96,875. The previously referenced `Toll_sensitivity.csv` multiplies starting volume by the price ratio raised to each assumed elasticity; that scenario file is not included in this delivery. At −0.5 receipts rise ₹2.48 lakh and at −1.5 they fall ₹2.44 lakh. Estimating actual sensitivity requires historical fees by entry, exit and class plus a comparison route with different price changes.
- **Maintenance.** [NHAI announced](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2263956&lang=2&reg=3) a local diversion for slope work near Ganeshpur from 22 May to 8 June 2026. Applying 10% displacement to 18 days at the observed May–June daily average gives about 42,148 transactions and ₹50.04 lakh. The average includes the works. Vehicles could rejoin and still pay, giving zero loss. Obtain actual work hours, lane restrictions and daily counts on both roads.
- **Willingness to pay.** [Reported Jaipur comparison via Dausa](https://timesofindia.indiatimes.com/city/jaipur/nhai-starts-charging-toll-for-jaipur-bandikui-linkway/articleshow/122350150.cms) implies that ₹70 for 45 minutes requires ₹93.33 per hour before fuel. At ₹100 per hour the time benefit is ₹75. A [UPEIDA Purvanchal study, printed page 39](https://www.upeida.up.gov.in/downloadmedia/siteContent/package/PF-P9-a.pdf#page=45) reports roughly ₹100 per hour for car users in its own survey. Local estimates require interviews or observed choices by trip purpose and payer.

#### Google Maps route comparisons

Indexed Google Maps results have no verified departure timestamp. The [standard Routes API](https://developers.google.com/maps/documentation/routes/reference/rest/v2/TopLevel/computeRoutes) cannot replay historical driving departures. Use these examples to illustrate trade-offs only. Routes shown when reopening a link can change.

| Journey | Reference | Alternative | Maximum extra toll under stated assumptions |
|---|---|---|---:|
| [Delhi–Jaipur](https://www.google.com/maps/dir/?api=1&destination=Jaipur%2C+India&origin=Delhi%2C+India&travelmode=driving) | NH48, 295 km, 378 min | NE4 and NE4C, 312 km, 282 min | ₹126.67 |
| [Thane–Bhandardara Lake](https://www.google.com/maps/dir/?api=1&destination=Bhandardara+Lake&origin=Thane%2CMumbai) | NH160, 143 km, 186 min | Samruddhi, 149 km, 165 min | ₹12.50 |

Assume ₹150 per vehicle-hour, fuel at ₹100/litre and 15 km/litre. Subtract extra fuel cost from the value of time saved. For Jaipur that gives ₹240 less ₹113.33. The ₹70 Dausa comparison uses a different route pair. The Thane example ends outside Nashik. Neither example is joined to plaza history. For Delhi–Meerut, collect matched trips to **Dehradun** through the two eligible routes with identical endpoints, weekday and departure slot. A trip ending in Meerut would test a different choice.

#### Using the estimates pack

An earlier research package is described as containing `reproduce.py`, `Highway_Monthly.csv`, `Observed_and_decomposed.csv`, `Vehicle_effects.csv` and `Financial_scenarios.csv`. Those files are not in the current delivery, so this audit cannot rerun that broader decomposition. The intended calculation uses later minus earlier for observed values and projected minus actual for scenario shortfalls; positive shortfall values indicate a forecast above actual. The growth case applies pre-opening six-month year-on-year traffic growth to earlier class counts at earlier yields. These scenarios are gross exposure, not profit. Do not sum across plazas or scenarios.

DME covers Delhi–Meerut and the Delhi–Dehradun opening, JB the Jaipur–Bandikui link, SM the Samruddhi completion and DL the Delhi–Dausa–Lalsot opening. The earlier work inventory also refers to `Jaipur_asset_check.csv`, `Toll_Evidence.csv`, `Trip_Distance_Context.csv` and a reproduction script; these are not included in the current delivery. Scenario inputs and Google Maps figures are described in the working narrative, not verified here as a reproducible historical travel-time series. No synthetic historical congestion series has been created.

## 3. Design the analytics solution

Work through one management decision at a time. Each problem starts with what happened, establishes what to expect, then specifies an action and how to check it.

| Sequence | Business question | Decision |
|---|---|---|
| 3.1 Route diversion | Did Kashi lose more crossings than ordinary fluctuations would suggest? | Decide whether to revise the plaza forecast and investigate switching |
| 3.2 Revenue per crossing | Why did receipts decline faster than transactions? | Reconcile trip length, vehicle class, passes and settlements before budgeting |
| 3.3 Toll sensitivity | How much traffic might a fee revision displace? | Compare permitted tariff scenarios and advise the authority |
| 3.4 Convenience and willingness to pay | When do time savings justify a premium? | Prioritise reliability improvements for relevant journeys |
| 3.5 Maintenance and road quality | How do works change usage and receipts? | Choose work windows subject to engineering and safety requirements |
| 3.6 Network impact | How much of one plaza’s decline is recovered elsewhere? | Revise corridor forecasts without double counting trips or receipts |

### Model selection and performance evaluation

#### Model selection

**Figure 7. Forecast comparison.** The training examples have known numerical outcomes. Use supervised regression for the two forecasts. Unsupervised clustering could group plazas by demand patterns but would not directly forecast transactions or collections.

![Figure 7. Six-month forecast error before and after the proposed refinements.](Highway_Route_Choice_assets/07_model_comparison.png)

| Decision | Selected approach | Evidence and reason |
|---|---|---|
| Six-month traffic planning | Ridge regression as the initial model | Regularisation limits excessive trend extrapolation in a short series. It led the first 12 windows and all 24 combined, averaging 90,204 transactions of absolute error overall |
| Recent traffic performance | Track the ANN and growth-adjusted forecast alongside Ridge | On the last six windows ANN averaged 61,725, growth adjustment 93,983 and Ridge 1,03,078. Reassess on new periods |
| Collections planning | Same month last year as the working reference | ₹3.76 crore average absolute six-month error versus ₹3.90 crore for the best course model, the ANN. The simple reference also won the later check |
| Individual two-route choice | Logistic regression once labelled choices exist | A binary route outcome requires observed selections and both feasible alternatives. Plaza totals cannot supply those labels |

The traffic and revenue models use elapsed time, calendar seasonality and month length. Standardisation is fitted on each training window only. Forecasts skip the transition month and then cover six months. Rank by absolute error in the six-month sum because the decision concerns a period budget. Compare monthly weighted errors separately because positive and negative monthly errors can cancel. The overlapping tests are retrospective. The opening-period observations were excluded from model ranking. Sections 3.1–3.2 give the full comparisons.

#### Performance metrics

The decision is whether to revise Kashi’s six-month traffic and receipts plans. Define error as forecast minus actual. For each cutoff, first sum the six monthly errors to obtain the error in the six-month total.

| Metric | Meaning and calculation | Why use it here? |
|---|---|---|
| **Six-month MAE, primary** | Average absolute error of the six-month totals, in transactions or ₹ crore | Measures the typical size of a planning miss in units managers use. Smaller is better. |
| Six-month bias | Average signed error of the six-month totals | Positive indicates overforecasting. Negative indicates underforecasting. Persistent errors can distort capacity or collection targets. |
| Monthly WAPE | 100 × sum of absolute monthly errors divided by sum of actuals across forecast rows | Expresses error relative to activity. Opposite monthly errors cannot cancel. Track separately for the collections KPI. |
| Monthly MSE and RMSE | Average squared monthly error and its square root | Large misses receive more weight. RMSE brings the result back to transactions or ₹ crore. |
| Monthly R² | One minus the ratio of squared forecast errors to squared deviations from the observed mean | Checks how well forecasts capture variation. A negative value means the observed mean has smaller squared error on those rows. It is not a percentage accuracy score. |

Compare against the same dates and units. Percentage improvement equals 100 × (old MAE − new MAE) / old MAE. A negative result indicates deterioration.

#### Forecast evaluation and improvement

**Test design.** Use 24 monthly cutoffs from September 2023 to August 2025. At each cutoff, fit using only information through that month, skip one month and predict the next six. The 144 forecast rows cover overlapping periods. The latest six cutoffs run March–August 2025 and cover outcomes through March 2026. We had already seen their baseline results when designing these changes. This is retrospective evidence. Freeze the proposed rules and check fresh periods before adoption.

**Traffic refinement.** Ridge captures trend but tended to predict high. Last year’s same-month counts tended to predict low. Give each a fixed 50% weight. This preserves seasonal variation without fitting extra weights to a short series.

**Receipts refinement.** Multiply the blended monthly traffic forecast by receipts per transaction in the latest observed month. Hold that rate constant for all six months. This uses an observable rate available at the cutoff. A three-month weighted rate provided a sensitivity check. Historical six-month MAE was ₹2.49 crore for the three-month version and ₹2.38 crore for the one-month version. Both deteriorated in the later comparison.

##### Before and after across all 24 windows

| Target and method | Six-month MAE | Six-month bias | Monthly WAPE | Monthly RMSE | Monthly R² |
|---|---:|---:|---:|---:|---:|
| Traffic, Ridge | 90,204 | +66,108 | 6.10% | 56,312 | 0.389 |
| Traffic, equal blend | 81,975 | −80,991 | 4.30% | 38,606 | 0.713 |
| Receipts, prior year | ₹3.76 cr | −₹1.35 cr | 8.83% | ₹0.798 cr | 0.277 |
| Receipts, blend × last rate | ₹2.38 cr | +₹0.85 cr | 7.83% | ₹0.747 cr | 0.366 |

The traffic blend reduced MAE by 9.1% and won 13 of 24 windows. It increased the magnitude of bias and usually predicted too low. Review peak capacity separately. The receipts change reduced MAE by 36.7% and won 19 of 24 windows. Gains are calculated before rounding.

##### Later six windows and decision

| Target | Earlier method MAE | Revised MAE | Change in error | Monthly WAPE before → after |
|---|---:|---:|---:|---:|
| Traffic | 1,03,078 | 59,272 | 42.5% lower | 7.76% → 5.06% |
| Receipts | ₹4.83 cr | ₹6.04 cr | 25.2% higher | 12.99% → 15.96% |

**Pilot the traffic blend.** It beat the growth-adjusted KPI threshold of 84,585 transactions in the later check. That threshold uses a different reference from the 9.1% comparison against Ridge. The ANN also passed at 61,725. Keep all three comparisons visible and review directional bias before committing resources.

**Retain the seasonal receipts benchmark.** The revised approach missed the later 11.69% WAPE target and beat the benchmark in only two of the six later windows. A single recent receipt rate may quickly become outdated. Test class-specific charges and pass settlements when verified. Neither method is ready for automatic budget revisions.

**Separate opening-period check.** Using data through March 2026, the blend projected 45,45,871 transactions for May–October versus 38,68,993 observed. The gap of 6,76,878 differs from Ridge’s 8,40,898. The revised receipts forecast was ₹37.06 crore versus ₹29.00 crore observed. These outcomes are excluded from historical scoring. Neither gap establishes diversion or financial loss.

**Scope.** Only the two fitted forecasting applications receive performance scores. Assess future pricing estimates on unseen tariff changes, route-choice probabilities with calibration and log loss, works forecasts on entire withheld episodes, and network accounts against reconciled operator totals. These require additional observations.

**Reproduction.** Extract `Kashi_Evaluation.zip`. Run `python -m pip install -r requirements.txt` and `python evaluate.py`. The script refits the traffic Ridge model, checks it against the supplied Ridge predictions and evaluates the refinements alongside the supplied earlier predictions. `Performance_metrics.csv` includes MSE in squared units, `Window_errors.csv` contains signed and absolute errors, and `Event_check.csv` keeps the opening comparison separate. The supplied `evaluate.py` reproduces the performance-metrics file, but it does not recreate the raw-source cleaning process because the raw extraction and cleaning script are not included. The updated Markdown bundle also includes a separate EDA rebuild script and the figures generated from the cleaned panel.

### 3.1 Route diversion after the Delhi–Dehradun opening

**Decision owner.** The proposed IHMCL planning team advises NHAI on whether to revise Kashi’s transaction forecast following the 14 April 2026 inauguration [9]. The initial measure is monthly electronic toll transactions. Measuring actual switching requires journeys with the same origin and destination and access to both routes.

#### A. Descriptive analytics — where did crossings decline?

We verified one record per month for Kashi from April 2022 through November 2026 in `Clean_plaza_month.csv` inside `Kashi_Evaluation.zip` and checked that six vehicle-class counts add to the monthly totals. April 2026 is excluded as a transition month. November is a separate follow-up.

| Kashi transactions | May | Jun | Jul | Aug | Sep | Oct | Six months |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2025 | 799,867 | 855,951 | 603,151 | 677,358 | 639,155 | 806,369 | 4,381,851 |
| 2026 | 711,178 | 726,630 | 629,357 | 539,803 | 599,249 | 662,776 | 3,868,993 |
| Change | −11.1% | −15.1% | +4.3% | −20.3% | −6.2% | −17.8% | −11.7% |

The car class fell from 3,818,279 to 3,325,819. That accounts for **492,460 of 512,858 fewer transactions, or 96.0% of the net decline**. July rose against a low prior July. November fell 15.3% year on year. Start with car journeys. Check for changes in pass reporting and trip eligibility before interpreting fewer transactions as fewer physical vehicles.

#### B. Predictive analytics — how unusual was the shortfall?

The target is the total number of Kashi transactions over six full months following a transition month. Use a seasonal forecast because we have a dated numerical outcome and limited history. Clustering cannot directly predict the total.

1. **Same-month baseline.** Use the corresponding months one year earlier.
2. **Growth adjustment.** Multiply each baseline month by transactions in the six months before the transition divided by the same six months a year earlier. For March 2026, the ratio compares October 2025–March 2026 with October 2024–March 2025. This assumes recent growth persists.

**Historical test.** At 24 monthly cutoffs from September 2023 through August 2025, use only data available through the cutoff, skip the next month and predict months two to seven. All test outcomes end by March 2026. The forecast archive contains 144 scored forecast rows for these 24 related, overlapping windows. The separate `Kashi_backtest.csv` referenced in earlier working notes is not included in the current bundle.

| Method | Average absolute error in six-month total | Monthly weighted absolute percentage error | May–Oct 2026 projection | Gap above actual |
|---|---:|---:|---:|---:|
| Same month last year | 228,091 | 5.42% | 4,381,851 | 512,858 |
| Growth adjusted | 218,616 | 5.80% | 4,607,290 | 738,297 |

For each cutoff, sum the six forecasts, subtract the six actuals and take the absolute value. Average across cutoffs. Monthly weighted error divides total absolute monthly errors by total actual transactions across the forecast rows.

**Benchmark result.** Growth adjustment improved six-month absolute error by 4.2% against the same-month baseline. The following comparison adds the course algorithms to both benchmarks.

#### B1. Course models for Kashi

Course reference — Data Analytics and AI for Business, PGDM, pages 4–5, Modules 3–5. The earlier working draft refers to `Kashi_ML.zip`, but that training archive is not included in the current delivery. The current `Kashi_Evaluation.zip` contains `Kashi_predictions.csv` and evaluation code, not the complete training inputs and scripts for every model.


| Question | Input and target | Type | Course method and status |
|---|---|---|---|
| How many transactions were expected? | Historical Kashi counts and calendar dates → six monthly counts, summed | Supervised numerical forecasting | Ridge regression, trained and compared below |
| Which travellers choose the alternative? | One row per eligible trip, matched differences in toll, fuel, time and road conditions, vehicle class and pass eligibility → observed route A or B | Supervised binary classification for a two-route choice | Logistic regression from Module 4, pending observed choices |
| Did the opening cause the decline? | Comparable trips on both roads and a credible unaffected comparison group over time | Causal evaluation | Check pre-opening trends and changes in route shares before assessing attribution |

The [IHMCL ETC reports](https://ihmcl.co.in/etc-transaction-reports/) are the stated source for monthly totals. The earlier working version refers to `Kashi_input.csv` with source links and archive members; that file is not included in the current delivery. The cleaned panel contains 56 Kashi months. The opening forecast uses 48 from April 2022 through March 2026. April 2026 is skipped. May–October are compared with forecasts. November is a follow-up. We simulate availability by month end since actual publication delays are unknown.

##### How the models work

For each month divide transactions by the number of days. Fit the daily average to elapsed months and two sine/cosine pairs for annual and half-year seasonality. Multiply predictions by calendar days and sum six months. This accounts for month length. No future receipts, Google Maps snapshots or unverified pass counts enter the forecast.

Module 3 covers Linear, Ridge, Lasso and ElasticNet regression. Ridge penalises large coefficients, reducing reliance on a steep historical trend. Module 4 covers artificial neural networks (ANN). We used one hidden layer of four units. Each fit standardises features and the target on its training period alone. Fixed settings described in the earlier `train.py` are illustrative and were not exhaustively tuned; that script is not included in this delivery. Module 5 clustering groups similar observations and does not directly predict a numerical total.

##### Model comparison

At each historical cutoff, fit on all available earlier months through that cutoff, skip one transition month and predict the next six. For each forecast, calculate the absolute difference between the predicted and observed six-month sums. Average those differences across cutoffs. Lower is better. Monthly errors can cancel within a total.

| Model | First 12 windows, selection | Last 6 windows, later check | All 24 windows |
|---|---:|---:|---:|
| Ridge | 93,472 | 1,03,078 | 90,204 |
| Lasso | 2,11,836 | 1,69,746 | 1,70,073 |
| ANN | 2,78,355 | 61,725 | 1,86,095 |
| ElasticNet | 2,48,211 | 1,72,678 | 1,93,628 |
| Growth adjusted | 3,37,833 | 93,983 | 2,18,616 |
| Same month last year | 2,16,798 | 2,04,521 | 2,28,091 |
| Linear | 3,98,031 | 2,49,476 | 3,18,892 |

Selection cutoffs run from September 2023 to August 2024. Six intermediate cutoffs keep selection and check target dates separate and appear only in the full comparison. Later check cutoffs run March–August 2025. Their target months span May 2025–March 2026. Windows within each group overlap and provide limited independent evidence. These are retrospective tests on a series already explored in Section 3.1.

**Initial comparison.** Ridge led the original selection comparison and had the smallest average error among the original methods. The model-selection and evaluation summary in Section 3 recommends piloting a blend. In the later check, the ANN and growth benchmark both beat Ridge. Ridge overpredicted by an average of 91,072 transactions in that check. Track the ANN and growth benchmark alongside it. For monthly planning the simple seasonal baseline had lower overall weighted absolute percentage error than Ridge (5.42% versus 6.10%). Avoid treating the ranking as universal.

##### Using the result

Ridge projected 47,09,891 transactions for May–October 2026. The observed 38,68,993 leave a gap of 8,40,898, or 17.85% of projected transactions. The largest absolute six-month Ridge error across the historical comparisons was 1,88,788. The observed gap warrants a review even allowing for the model’s tendency to overpredict. This historical maximum is a screening rule with no statistical confidence guarantee. The ANN projected 46,16,880 and the growth benchmark projected 46,07,290. The direction of the finding is consistent.

First reconcile physical vehicle counts, car-class pass usage and electronic reporting. Then compare eligible through-trips on both routes using identical endpoints. Avoid converting this gap into lost revenue using a single toll rate. The earlier class-based financial scenarios retain their own assumptions.

##### Reproduction and audit

The earlier model-development workflow refers to `train.py`, `Kashi_input.csv`, `Kashi_backtest.csv`, `Kashi_metrics.csv` and `Kashi_forecast.png`. These files are not present in the current delivery. The supplied evaluation archive includes `Kashi_predictions.csv`, `Performance_metrics.csv` and `evaluate.py`; its script refits Ridge, checks the supplied Ridge predictions and compares the revised forecasts with the precomputed earlier model outputs. Therefore the historical ANN, Lasso, ElasticNet and Linear training runs are not independently reproducible from this bundle.

#### C. Prescriptive analytics — what should management do?

**Proposed review rule.** Trigger a plaza review when the six-month shortfall exceeds the largest absolute error in the pre-opening tests and the next month remains below its prior-year level. Kashi meets both conditions. This pilot rule needs validation on other plazas before routine use.

| Evidence | Action | Check before adopting a long-term change |
|---|---|---|
| Current evidence at Kashi | Flag Kashi for review, retain alternative planning scenarios and examine car traffic first | Compare independent vehicle counts with electronic transactions and pass records |
| Physical counts stable while recorded transactions fall | Review reporting, pass and settlement treatment | Reconcile traffic counts and paid, exempt and pass crossings by class |
| Through-car trips decline and the alternative gains share for matched journeys | Prepare a lower through-car forecast and separately estimate receipts gained on the other route | Compare with similar unaffected journeys and check whether the shift persists |
| Both routes weaken or a disruption explains the decline | Adjust the demand or disruption assumptions | Recheck after works finish or broader demand recovers |

**How to test diversion.** Request aggregated weekly car counts by origin, destination and route for both roads from NHAI and operators. Define eligible journeys consistently. Compute the old route’s share of those trips before and after access changed. Check earlier trends against a similar corridor without a competing opening. A fall in share can reflect new trips on the alternative. A repeat-traveller survey can test actual switching. Keep Google Maps estimates as convenience measures for matched journeys.

**Financial implication.** Under the flat baseline, assigning half the class-weighted gap to switching yields ₹2.32 crore of gross exposure. With recent growth it yields ₹3.48 crore. These are conditional six-month scenarios from Section 2.7. Keep the ₹15.85 crore observed receipts decline separate. Problem 3.2 examines why receipts per transaction also fell.

### 3.2 Why did receipts fall faster than crossings?

**Management decision.** Finance needs a defensible collections forecast and a way to distinguish a change in customer mix from a settlement discrepancy.

**Descriptive analysis.** Kashi’s May–October receipts fell by ₹15.85 crore year on year. At earlier class-specific rates, the change in counts and mix explains ₹4.64 crore arithmetically. The remaining ₹11.20 crore reflects lower average receipts within classes. The car class alone contributed a ₹11.29 crore fall within its class, partly offset by other classes. Investigate the car segment first. The residual is not a measure of leakage.

**Data and problem type.** Supervised regression predicts monthly electronic receipts in crore. Use Kashi’s monthly rupees, days, elapsed time and seasonal terms from Section 3.1. Model receipts per day, then multiply by calendar days. Keep actual future traffic and revenue out of the inputs. A separate accounting check requires journey length, charged tariff, pass entitlement, refunds and operator settlement records.

**Predictive test.** Refit the five course models at the same historical cutoffs as traffic. Compare them with the same month last year, growth-adjusted receipts and projected crossings multiplied by the last three months’ average receipt per crossing. Average absolute errors below refer to totals over six months. The last column applies the March 2026 fit to May–October.

| Method | All 24 windows, ₹ cr | Later 6 windows, ₹ cr | Later monthly WAPE | Projection, ₹ cr |
|---|---:|---:|---:|---:|
| Same month last year | 3.76 | 4.83 | 12.99% | 44.85 |
| ANN | 3.90 | 7.46 | 19.70% | 41.35 |
| Ridge | 4.05 | 10.20 | 26.52% | 47.83 |
| Projected counts × recent receipts per crossing | 4.22 | 8.02 | 19.52% | 37.85 |
| Growth-adjusted receipts | 5.75 | 8.21 | 19.89% | 37.03 |
| Lasso | 6.29 | 11.85 | 30.13% | 48.12 |
| Elastic Net | 6.60 | 11.80 | 29.95% | 48.52 |
| Linear | 8.40 | 13.03 | 32.48% | 49.39 |

**Evaluation and action.** Ridge led the first 12 windows at ₹2.07 crore error, then deteriorated. The seasonal benchmark won among the original methods overall and in the later check. All methods overpredicted the event period’s ₹29.00 crore. Retain the seasonal reference to flag deviations, suspend automatic budget revisions and test a class-level forecast once settlement data arrive. For each class, compare eligible trips multiplied by applicable charges with postings and separately documented adjustments. Escalate only verified discrepancies. Keep customer payments separate from operator compensation.

### 3.3 How sensitive are drivers to a toll increase?

**Decision and data.** Advise the competent authority on permitted fee scenarios. The reported Delhi–Meerut full-trip revision on 3 June 2024 was ₹155 to ₹160 (Section 2.7). Kashi’s plaza-wide car observations span different journey lengths. The reported endpoint needs verification.

**Descriptive check.** Exclude June. Each comparison contains 92 days per period.

| Kashi car transactions per day | March–May | July–September | Change |
|---|---:|---:|---:|
| 2023 | 20,845 | 16,888 | −19.0% |
| 2024 | 21,091 | 17,959 | −14.9% |

**Interpretation.** The seasonal fall was already present in 2023. Average 2024 receipts per car transaction fell from ₹91.03 to ₹88.41 even as the reported full-trip fee rose. Dividing the observed volume change by the tariff change would mix unlike journeys.

**Predictive method.** Use scenario arithmetic now. For 1,00,000 full-price transactions, ₹160 breaks even at 96,875 paid transactions. With assumed elasticity −0.5 the gain is ₹2.48 lakh. At −1.5 the loss is ₹2.44 lakh. For a future estimation, use linear regression of log paid trips on log toll for fixed journey and vehicle groups, controlling for season, competing prices, fuel and works. Obtain multiple verified fee changes and comparable unaffected journeys. Test on an unseen revision and check pre-existing trends. Report an association unless the comparison supports causal interpretation.

**Prescription.** Flag scenarios that lose over 3.125% of paid transactions at this fee change. Review affordability, congestion on alternatives and applicable fee rules before advising any revision. No estimated local elasticity is available.

### 3.4 When do time savings justify a higher toll?

**Decision and data.** Identify which journey improvements matter to travellers. For each eligible trip collect both feasible routes, tolls after discounts, distance, expected time, travel-time variability, departure slot, vehicle class, journey purpose, who pays and actual choice. Capture the information available when the traveller decided.

**Descriptive and predictive analysis.** For the Jaipur comparison against Dausa, ₹70 for 45 minutes implies a time-only threshold of ₹93.33/hour. A traveller valuing time at ₹50/hour is ₹32.50 short of the premium. At ₹150/hour the benefit exceeds the premium by ₹42.50. Separately, the indexed Delhi–Jaipur NH48 comparison gives a ₹126.67 premium ceiling at ₹150/hour after additional fuel (Section 2.7). These route pairs differ.

**Model selection.** Two feasible routes with an observed selection form a binary classification problem. Fit Module 4 logistic regression using differences in costs and minutes. Split by traveller and time to prevent repeat trips leaking into the test. Compare predicted shares with observed shares and test probability calibration against the historical share. If cost and time coefficients have plausible signs and are stable, their ratio in absolute terms times 60 estimates rupees per hour when time is in minutes. A route selection alone does not prove switching. Use linked repeat observations or a survey for that question.

**Prescription.** Prioritise reliability improvements for journeys where observed delays regularly erase the time advantage. Present the toll, expected time and variability together. With no labelled choices, retain the break-even table and avoid publishing adoption probabilities.

### 3.5 How should maintenance be scheduled?

**Decision and evidence.** Compare feasible work windows once engineers establish safety requirements. NHAI announced a local diversion near Ganeshpur for 22 May–8 June 2026 (Section 2.7). May averaged 21,912 transactions per day and June 24,969. Both months contain work and other days. The road had recently opened, so neither is a clean comparison period.

**Predictive method.** Using May–June average collections, 10% displacement for 18 days exposes ₹50.04 lakh. Ten days at the same assumed displacement expose ₹27.80 lakh. This difference is mechanical. It assumes equal daily conditions and makes no claim about feasible work duration. Rejoining traffic could still pay the full toll.

**Data and algorithm.** With dated lane logs, pavement inspections, hours of restriction, queues, rainfall, holidays and comparable unaffected segments, fit separate Ridge regressions for hourly crossings and delay. Hold out entire work episodes. Compare errors with the same weekday and hour from unaffected weeks. Assess persistent road quality separately using repeated condition scores. One incident does not establish a maintenance effect.

**Prescription.** Among engineering-approved windows, minimise total vehicle-hours of delay, computed as affected vehicles times additional minutes divided by 60. Report revenue exposure separately. Compare actual delay and disruption with a matched reference after reopening. Urgent repairs take priority.

### 3.6 How much of a plaza decline could be offset elsewhere?

**Decision and data.** Finance needs an accounting reconciliation across the affected roads. The following comparisons sum rupees for named existing plazas over the six-month windows in Section 2.7. The alternative column shows separately observed gross receipts. It excludes any assumption about where those customers previously drove.

| Sample of existing plazas | Earlier ₹ cr | Later ₹ cr | Change ₹ cr | Other observed plaza in same period |
|---|---:|---:|---:|---|
| Kashi, Dasna, Bhojpur | 57.39 | 38.70 | −18.70 | Ganeshpur ₹45.11 cr |
| Bhandaraj, Rajadhok, Sikandra | 167.38 | 121.33 | −46.06 | Bagrana ₹44.25 cr |
| Arjunalli, Ghoti | 135.10 | 121.72 | −13.38 | No matched alternative in the extract |
| Manoharpura, Shahjahanpur | 299.92 | 315.69 | +15.77 | No matched alternative in the extract |

**Predictive scenarios.** Add an assumed attributable share of alternative receipts to the existing sample’s signed change. For Delhi–Meerut, a 25% share leaves −₹7.42 crore and 50% gives +₹3.86 crore. Break-even requires 41.45% of Ganeshpur receipts. For the Jaipur sample the required share is 104.08%. Even allocating every Bagrana rupee would leave a ₹1.81 crore gap. These are arithmetic thresholds for selected plazas only. Different operators, new demand, through trips and pass settlements prevent an inference about actual net financial impact.

**Model and action.** Use transparent accounting for aggregation. Forecast each plaza on its own history and test total error on common dates against a seasonal reference before combining predictions. Require an inventory of all relevant links, owner shares, incremental receipts relative to a credible reference and settlement adjustments. Reconcile each charge once to the relevant beneficiary. Do not sum crossings as unique journeys or combine these four event windows into an annual loss.

## 4. Value for customers, the organisation and other stakeholders

| Problem | Customer value | IHMCL or NHAI decision | Other stakeholder and trade-off | Evidence of benefit |
|---|---|---|---|---|
| 3.1 Diversion | More reliable peak-period capacity | Focus investigation on affected journeys | Operators avoid unnecessary staffing cuts | Forecast error and observed queues |
| 3.2 Collections | Fewer incorrect charges if errors are confirmed | Distinguish pass use from accounting issues | Finance reconciles settlements before adjusting budgets | Confirmed discrepancies resolved, excluding legitimate discounts |
| 3.3 Pricing | Affordable route choices | Assess the volume and revenue trade-off | Freight operators face higher trip costs and towns may receive diverted traffic | Paid demand, user cost and local traffic together |
| 3.4 Convenience | Clearer time versus money choices | Fund reliability where users value it | Employers and drivers may value time differently | Matched route shares and travel-time reliability |
| 3.5 Maintenance | Reduced disruption during essential works | Schedule within safety constraints | Contractors balance access, cost and completion time | Vehicle-hours delayed and approved work completed |
| 3.6 Network | Preserve useful alternatives | Evaluate receipts across roads | Gains may accrue to a different concessionaire | Reconciled operator balances and corridor journey times |

**Value measurement.** Agree on a comparable baseline before changing an operation. Measure time saved by travellers separately from changes in operator receipts. A toll payment is a user expense and a recipient’s income. Counting it twice would overstate social benefit. Deduct incremental operating costs when reporting financial gains. No realised savings are claimed.

## 5. Define measurable KPIs to track success

**Decision standard.** IHMCL should be able to forecast traffic and collections more accurately, investigate unusual changes promptly and protect journey reliability across competing roads. A lower Kashi share can be consistent with improved travel options. A higher plaza share is therefore a poor success target.

All targets below are proposed pilot thresholds. No stakeholder has approved them. The first two use a relative 10% improvement to require a meaningful gain over inexpensive forecasts. The historical results are retrospective. No benefits from a live deployment have been measured.

| KPI | Calculation | Historical baseline | Proposed target | Owner and review | Action |
|---|---|---|---|---|---|
| Six-month traffic forecast error | Average absolute difference between forecast and observed six-month transaction totals across the latest six completed forecast windows | Ridge 103,078 vs growth 93,983 transactions in the later check | At least 10% lower error than the parallel growth forecast | Analytics lead, monthly as windows mature | Keep the benchmark if the model misses the target |
| Monthly collections forecast error | 100 × sum of absolute monthly receipt errors / sum of actual ETC receipts over the same forecast rows | Prior-year monthly receipts 12.99% WAPE in the later check | At least 10% lower WAPE than the parallel prior-year forecast | Finance, monthly over six completed windows | Check vehicle mix, trip length and pass settlement before revising budgets |
| Pass record coverage | 100 × Kashi months with one verified pass match / months requiring pass data | 2/6 or 33.3% in May–October 2026 | 6/6 before attributing any residual to pass use | Data steward, monthly | Resolve duplicate or missing labels and retain blanks as unknown |
| Timely investigation | 100 × alerts with a documented preliminary finding within 10 working days / alerts whose deadline has passed | No live alert log | At least 90% each quarter | Plaza operations, quarterly | Escalate overdue cases and log the reason |
| Matched journey coverage | 100 × sampled eligible trips with valid endpoints, date, class and chosen route / all eligible trips sampled on both routes | No matched journey sample | At least 90% on each route before publishing route shares | Corridor analyst, each survey wave | Resample missing journey groups and check representativeness |
| Old-route share change | Old-route percentage of comparable trips after opening minus the same percentage before opening, in percentage points | Unknown without comparable pre-opening trips | Report both periods and uncertainty for every published estimate | Planning team, each event review | Withhold historical estimates if comparable records cannot be recovered |
| Traveller time reliability | 90th percentile end-to-end trip minutes by route for matched endpoints, vehicle class and departure window | No repeated matched time series | No increase versus comparable pre-intervention period on either route | Operations, monthly after intervention | Investigate deterioration before expanding the action |
| 3.3 Paid volume after a fee change | 100 × change in comparable paid trips / earlier paid trips | No matched full-trip series | For ₹155 to ₹160 flag declines over 3.125% | Pricing team after each change | Review affordability and control-route trends |
| 3.4 Route share prediction error | Absolute difference between predicted and observed route share in percentage points | No observed choice labels | Beat historical-share error on held-out journeys | Research team per survey wave | Recalibrate or keep the simple reference |
| 3.5 Delay per work episode | Sum of affected vehicles × added minutes / 60 | No matched hourly observations | Reduce vehicle-hours by 10% against a matched episode with safety constraints met | Works team after each episode | Review timing and rerouting with engineers |
| 3.6 Settlement coverage | 100 × gross receipts assigned once to verified beneficiaries / in-scope gross receipts | Unverified ownership adjustments | 100% before issuing a net impact statement | Finance monthly | Exclude unresolved balances from benefit claims |

### 5.1 How management should read the scorecard

- **Traffic.** Ridge recorded a six-month mean absolute error of 90,204 transactions across 24 historical windows, compared with 218,616 for the growth-adjusted benchmark. In the later six windows it performed 9.7% worse than growth adjustment. The proposed threshold in that check was at most 84,585 transactions. The ANN achieved 61,725. The revised blend reached 59,272. Check its tendency to underpredict on fresh periods.
- **Collections.** A simple forecast using the same month one year earlier had 12.99% weighted absolute percentage error (WAPE) in the later check. The illustrative target for that period is 11.69%. The five course models and the revised receipts approach missed this threshold. The best of those five in the later check was the ANN at 19.70% WAPE. Compare like-for-like electronic receipts and reconcile operator compensation separately.
- **Business context.** May–October Kashi collections fell from ₹44.85 crore in 2025 to ₹29.00 crore in 2026. Receipts per transaction fell from ₹102.34 to ₹74.95. Track these monthly by vehicle class. Neither change measures the financial benefit of the analytics project. Report any future benefits only after comparing the intervention with a credible alternative and deducting costs.

### 5.2 Measurement design

The current evaluation archive supplies `Kashi_predictions.csv` and `Performance_metrics.csv`, but not `Kashi_metrics.csv` or the broader `Highway_Monthly.csv`. For the revenue baseline in the earlier working analysis, each of the 36 later-check forecast rows is matched to Kashi receipts in its target month and 12 months earlier. The six windows overlap, so some months appear more than once. Use identical forecast dates for all contenders; this historical calculation is not independently rebuilt from the missing broader panel in this delivery.

Freeze forecasts and log decisions before results arrive. Review monthly and confirm performance on fresh non-overlapping periods before scaling. Use unavailable for zero denominators or missing evidence. For route shares, sample comparable origins, destinations, travel periods and vehicle classes across both routes. Report survey uncertainty and check for selection bias. For journey reliability, use repeated observed travel times. A single indexed map estimate cannot supply a percentile.

## 6. Map the solution to CRISP-DM

| Stage | Application to the IHMCL case | Deliverable and status |
|---|---|---|
| 1. Business understanding | Decide when to revise plaza forecasts and investigate competing-route effects. Account for both toll receipts and traveller convenience. | Decision question and stakeholders defined in Section 1 |
| 2. Data understanding | Review 590 plaza-months across 12 plazas, tariff evidence, opening dates, route estimates and missing pass records. Distinguish transactions from journeys. | Coverage and evidence gaps documented in Section 2 |
| 3. Data preparation | Standardise plaza names, reconcile six vehicle classes, align event dates, exclude transition months and build calendar features. Match eligible trips on both roads where possible. | Kashi forecast inputs ready. Trip matching and pass reconciliation incomplete |
| 4. Modelling | Fit Linear, Ridge, Lasso, Elastic Net and ANN regressors against two baselines. Reserve logistic regression for observed binary route choices. | Traffic and revenue models tested. Pricing, time, works and offset scenarios calculated. Observed choices needed for classification |
| 5. Evaluation | Compare six-month forecast errors, check monthly errors and bias, investigate differences across periods and verify whether outputs support the proposed decision. | Retrospective testing completed. Later results require further validation |
| 6. Deployment | Run forecasts alongside existing planning, issue review alerts, assign investigations and monitor Section 5 monthly. Return to preparation when missing records or changes in reporting affect the outcome. | Proposed pilot. No live system deployed |

### 6.1 Hardest stage — Data preparation

The hardest step is constructing a fair comparison between journeys for which both roads were realistic options. One driver may cross several plazas. A new expressway also attracts newly generated trips. A fall at Kashi and a rise elsewhere cannot by themselves identify travellers who switched.

The difficulty is measurable. Only two of six Kashi months in the event window have a verified pass match. The opening period also lacks comparable historical Google Maps travel times. Even a perfectly accurate transaction forecast would leave the reason for a shortfall unresolved.

**Resolution plan.** Obtain a verified plaza and interchange crosswalk, class-specific tariffs, pass and settlement records, physical vehicle counts and aggregated origin–destination counts. Compare the same journeys by class, direction and departure window before and after the event. Check an unaffected corridor for wider demand changes. If historical journey records remain unavailable, limit the finding to a transaction shortfall and start prospective sampling for future openings.

**Decision today.** Investigate the Kashi gap and prioritise car journeys. Defer permanent revenue revisions attributed to diversion until the route and settlement evidence supports them.

### 6.2 CRISP-DM by decision

Each row follows the six stages in order. The final column gives the proposed operational use. **Bold** marks the most difficult task within each application.

| Business understanding | Data understanding | Preparation | Modelling | Evaluation | Deployment |
|---|---|---|---|---|---|
| 3.1 Review traffic expectations | Plaza counts and eligible journeys | **Distinguish through-trips from local crossings** | Ridge and ANN | Six-month error against benchmarks | Review unusually large gaps |
| 3.2 Set a collections budget | Rates, trip lengths and postings | **Reconcile pass settlements and classes** | Seasonal and five regressors | WAPE and signed bias | Finance review before rebudgeting |
| 3.3 Assess a fee change | Tariffs, demand and alternatives | Align identical trips and revisions | Elasticity scenarios, then log regression | **Isolate price response from seasonal change** | Flag break-even breaches |
| 3.4 Estimate route preference | Costs, reliability and choices | **Recover both feasible options for each traveller** | Break-even value, then logistic regression | Held-out share and calibration | Pilot journey information |
| 3.5 Schedule work | Lane restrictions and delays | **Match work hours with unaffected periods** | Exposure scenarios, then hourly regression | Delay and forecast errors by episode | Select approved windows |
| 3.6 Assess network receipts | All affected links and contracts | **Identify attributable receipts and beneficiaries** | Reconciliation and offset scenarios | Check totals and ownership coverage | Joint corridor finance review |

## Assignment brief compliance check

The following crosswalk maps the six learning outcomes and four visible process guidelines in the supplied assignment screenshot to evidence in this report. “Complete” means the report addresses the requirement; it does not mean every underlying dataset is independently available or that a live system has been deployed.

### Six project outcomes

| Assignment outcome | Where addressed | Status / qualification |
|---|---|---|
| 1. Frame a business problem and identify who it affects | Sections 1.1–1.4 | **Complete.** The decision owner, travellers, operators, planners, freight users and affected communities are identified. |
| 2. Identify internal and external data needed | Sections 2.1–2.5 | **Complete as a data plan.** Actual availability and missing evidence are separated; raw source extracts and several research CSVs are not in the current delivery. |
| 3. Design descriptive, predictive and prescriptive analytics | Sections 1.4 and 3.1–3.6 | **Complete as a solution design.** Traffic and receipts forecasting are evaluated; pricing, route choice, maintenance and network applications remain scenario/design work pending suitable labelled data. |
| 4. Explain value for customer, company and stakeholders | Section 4 | **Complete.** Benefits, trade-offs and measurement are described separately; no realised monetary benefit is claimed. |
| 5. Define measurable success KPIs | Section 5 | **Complete.** Each KPI has a formula, baseline or explicit “not available”, proposed target, owner, review cadence and management action. Targets are proposed, not approved. |
| 6. Map the solution to CRISP-DM and identify the hardest stage | Section 6 | **Complete.** All six stages are mapped; Data Preparation is identified as hardest because matched, eligible journeys and pass/settlement records are incomplete. |

### Four visible process guidelines

| Guideline | Evidence in this report | Status / qualification |
|---|---|---|
| 1. Explore the data: clean, perform EDA, use visualisations and present insights | Section 2.6; Figures 1–6; QA and anomaly CSVs | **Substantially complete on the supplied clean panel.** Raw-to-clean cleaning cannot be replayed without the original extract, held-out rows and cleaning script. |
| 2. Choose a predictive model and justify supervised / unsupervised learning | Section 3 and Sections 3.1–3.2 | **Complete.** Supervised regression is used for numerical forecasts; clustering is discussed but is not a direct forecasting method; logistic regression is reserved for labelled route choices. |
| 3. Select performance metrics and explain meaning / suitability | Section 3 | **Complete.** Six-month MAE is primary; bias, monthly WAPE, RMSE, MSE and R² provide complementary diagnostics. |
| 4. Evaluate and improve; compare before and after | Section 3, Forecast evaluation and improvement; Figure 7 | **Complete with validation caveat.** Historical windows overlap and the later check is retrospective; fresh, non-overlapping periods are still required before deployment. |

**Presentation recommendation.** For the senior-management pitch, lead with the decision requested and the business learnings, then show the data-quality exceptions, EDA, model comparison, recommendation, KPI scorecard and CRISP-DM. Keep code and detailed evidence registers in the appendix rather than making the pitch algorithm-led.

## Assignment progress

| Topic | Planned coverage | Status |
|---|---|---|
| 1 | Business problem and stakeholders | Framed with preliminary evidence |
| 2 | Internal and external data, source quality, matching and missing information | Sources mapped; cleaned-panel arithmetic verified; raw-to-cleaned lineage and five held-out rows still need the source extract and cleaning script |
| 3 | Descriptive, diagnostic, predictive and prescriptive analysis, including cleaning, EDA, visualisation, model selection, evaluation and improvement | Cleaning checks and six EDA figures added; traffic and receipts tested; four scenario applications evaluated; two data anomalies remain open |
| 4 | Customer, organisation and stakeholder value and trade-offs | Mapped for all six decisions |
| 5 | Business KPIs, model performance metrics and impact measurement | Pilot scorecard defined |
| 6 | CRISP-DM mapping and evidence for the hardest stage | Mapped for the pilot |

## Evidence register

1. [IHMCL — ETC transaction reports](https://ihmcl.co.in/etc-transaction-reports/). Vehicle-class monthly reports. The comparison uses Aug 2024–Jan 2025 and Aug 2025–Jan 2026. The earlier trend uses Jan–Jun 2024 and Jan–Jun 2025.
2. [Cube Highways Trust — Traffic due diligence report](https://www.cubehighwaystrust.com/uploads/Intimationtrafficreport.pdf). Search the Jaipur–Mahua section for “Bandikui” and “Rajadhok”. The report discusses expected diversion, not an observed causal effect.
3. [The Times of India — Bandikui link to Delhi–Mumbai Expressway opens today](https://timesofindia.indiatimes.com/city/jaipur/bandikui-link-to-del-mum-expressway-opens-today/articleshow/122190213.cms), 2 July 2025. Trial opening and alignment.
4. [The Times of India — NHAI starts charging toll for Jaipur–Bandikui linkway](https://timesofindia.indiatimes.com/city/jaipur/nhai-starts-charging-toll-for-jaipur-bandikui-linkway/articleshow/122350150.cms), 10 July 2025. Tolling start and reported time and price comparison. A dated official tariff schedule is still required for elasticity analysis.
5. [Press Information Bureau — NHAI annual pass announcement](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2240305). Confirms the original launch date.
6. Earlier group research extracts — `IHMCL_Plaza_Month.csv` and `corridors.csv` inside `Route_Shifts_India.zip`. These files are not included in this delivery. The report attributes the historical cross-corridor calculations to those extracts; they should be supplied to independently reproduce those figures.
7. [Google Maps Platform — Compute Routes reference](https://developers.google.com/maps/documentation/routes/reference/rest/v2/TopLevel/computeRoutes). See the departureTime field.

8. **Highway_Corridor_Evidence.csv** — Earlier research evidence file described as containing 108 unique plaza-months recalculated from [1]. It is not included in this delivery. The earlier notes state that it contains source URLs, archive members, source labels, comparison windows and class pairs; this audit did not independently inspect it.
9. [PIB — Delhi–Dehradun inauguration date](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2272639&lang=2&reg=48).
10. [NHAI — Rajmaarg, Delhi–Meerut Expressway opened for traffic](https://nhai.gov.in/nhai/sites/default/files/mix_file/Rajmaarg_8.pdf#page=9).
11. [PIB — Expected reduction of load on Delhi–Meerut, 17 May 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2129319&lang=2&reg=3).
12. [PIB — Delhi–Dehradun road surface incident, 1 July 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2280364&lang=1&reg=48).
13. [Indian Express — Completion of the Amane–Igatpuri link](https://indianexpress.com/article/cities/mumbai/samruddhi-mahamarg-opens-fully-cuts-down-travel-time-mumbai-nagpur-9-hours-10050795/).
14. [Business Standard — Ghoti and Arjunali revised fee notice, 30 June 2025, page 15](https://www.bampl.com/pdf/announcement/BAPIL_AGM%20Notice_Newspaper%20Publication_30062025.pdf#page=4). IHMCL spells the second plaza Arjunalli.
15. [PIB — Delhi–Dausa–Lalsot section dedication](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1898510&lang=2&reg=48).
