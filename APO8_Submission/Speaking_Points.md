# APO8 · Speaking points
Press **N** during the deck to see these notes on screen. The full notes run about 14 minutes at a calm pace. If your slot is shorter, keep the first two points of each slide.

## Slide 1: Title and our answer

- Good morning. We are Group APO8. Our question: when a new expressway opens next to an old one, should the old road's toll plaza cut its traffic and revenue targets?

- Our case is Kashi, on the Delhi–Meerut Expressway. The Delhi–Dehradun Expressway opened on 14 April 2026. In the six months after, Kashi had 11.7% fewer crossings but 35.3% less money. That gap is the heart of this study.

- We will give you our answer first. Traffic really fell: 6.77 lakh crossings below our forecast, far more than our forecast normally misses by.

- But the money is a different story. ₹11.29 crore of the ₹15.85 crore fall comes from cars paying less for each crossing, and that started in September 2025, seven months before the new road.

- So our recommendation is to split the decision: trim the car traffic plan on a trial basis, and hold the revenue plan until the pass settlement data is checked. The next nine slides show how we got there.

## Slide 2: The road story

- Before the numbers, the geography. Here is Delhi at the bottom and Dehradun at the top.

- The blue line is the old way. You take the Delhi–Meerut Expressway, pass the Kashi toll plaza near Meerut, then continue north through Muzaffarnagar and Roorkee. Kashi is the main plaza on that expressway.

- The orange line is the new Delhi–Dehradun Expressway. It opened on 14 April 2026 and goes up the west side through Baghpat, Shamli and Saharanpur. It never touches Kashi. So any Dehradun-bound driver who switches roads stops paying at Kashi.

- The timeline on the right is the key. The new road is not the only event. In August 2025 the government launched the FASTag Annual Pass for private cars, and Kashi's money per car started falling the very next month. That is seven months before the new road.

- And this is real money. Kashi alone collected ₹15.85 crore less in six months. Cars are 87% of its crossings, so whatever is happening to cars drives the result.

- If anyone asks: the town dots are at their true positions, the road lines are simplified, and the Google Maps tabs show the real roads live.

## Slide 3: Problem, people and data

- The business problem: when a competing road opens, the old toll plaza sees fewer crossings. IHMCL's monitoring team has to decide whether to cut targets, or first check for a temporary or accounting cause.

- Both mistakes cost money. Cut too early and you are short of lanes and staff when traffic comes back. Cut too late and finance plans on money that never arrives.

- The small table shows why this is hard. Same opening, same expressway, three plazas, three stories. Bhojpur gained 11% traffic but lost 18% money. So one corridor-wide cut would be wrong.

- In the middle are the people affected: IHMCL decides, but NHAI, operators, drivers, truckers and towns on the other road all live with the decision.

- On the right is our data. Internally we have IHMCL's monthly FASTag report, 590 rows. What we do not have is the settlement ledger and trip-level data, and we will come back to why that matters. Externally we have the opening dates and the Annual Pass rules from PIB.

- One point on units: a crossing is one vehicle passing one plaza. It is not a person and not a full trip.

## Slide 4: Cleaning and first look

- Before any analysis we re-ran every check ourselves on all 590 rows instead of trusting the cleaned file.

- The basics pass: no duplicates, and the six vehicle classes add up exactly to the total on every row, for both counts and rupees.

- But adding up is not the same as being right. Two rows show a 98 to 99.9% fall in a single month. Both plazas switch to new barrier-free toll labels the next month, so this looks like a reporting change, not a real collapse. We flagged them and kept them out of comparisons. We did not delete them.

- Three months are missing in August 2026. We left them blank. Putting zero there would invent a traffic collapse.

- On the right is Kashi's daily traffic. It normally carries about 22,000 crossings a day, with a clear yearly pattern. In the six months before the opening it was growing at 5.1%. In the six months after, it fell 11.7%, and November fell 15.3%. So the drop is real and lasting. Whether the new road caused it is what we test next.

## Slide 5: Traffic and money split apart

- We did not want to rely on one case, so on the left we look at all four new-road openings in the data, nine existing plazas in total. Blue is crossings, orange is money.

- Six plazas lost traffic, three gained. And money and traffic often go in different directions. So you cannot forecast revenue as traffic times one average toll.

- Top right, we split Kashi's ₹15.85 crore fall into parts. Each bar changes one thing and holds the rest at last year's level, and the parts add up exactly. Fewer crossings cost ₹5.25 crore. A heavier vehicle mix added back ₹0.61 crore. The big bar is cars paying less per crossing: ₹11.29 crore. Each car crossing brought in ₹83 last year and ₹49 this year.

- Bottom right is the traffic test. Kashi went from +5.1% growth to −11.7%; Dasna, also on Delhi–Meerut, swung by 20 points. On the Jaipur corridor, with no new road at this time, Sikandra improved. So the traffic fall lines up with the new road. But Bhojpur on the same road went up, and plaza totals cannot tell us who switched. We call this consistent with diversion, not proven diversion.

## Slide 6: The timing clue

- This is the most important finding in our study. The left chart shows money per crossing at Kashi, for cars in blue and heavy trucks in grey, with 100 as the normal level.

- Trucks stay flat. Cars hold steady until August 2025, then drop sharply in September and keep falling. What happened on 15 August 2025? The FASTag Annual Pass: ₹3,000 for 200 trips, private cars only. That is ₹15 a trip, far below a normal car toll. Trucks cannot buy it, which matches the flat grey line.

- So most of the revenue fall began seven months before the new road opened. The road cannot be the main cause of that part.

- A good analyst tests a clue before believing it. If the pass is the cause, the same pattern should appear on roads with no new expressway. Top right: at seven of ten plazas, money per car crossing fell 18 to 32%, while trucks rose 1 to 5%. The three exceptions have known local reasons: a newly tolled link and a tariff revision.

- Bottom right: at the two plazas with a full monthly pass count, more pass use means less money per car crossing, in an almost straight line. The correlation is about minus 0.99. That is strong evidence, but it is still correlation. The settlement ledger would confirm it.

## Slide 7: Solution, model and metrics

- Our solution has the three layers the course asks for. Descriptive tells us what happened, which is what you just saw. Predictive tells us what should have happened if nothing had changed. Prescriptive turns the gap into a rule and an action.

- Because we have real past monthly counts to learn from and to check against, this is supervised learning. Clustering would group similar plazas, but it cannot give us next month's number.

- We tested seven methods honestly: for each of 24 cut-off dates, a model only sees data up to that date, then forecasts six months ahead. Ridge regression had the smallest average miss over all 24 tests, about 90,000 crossings on a six-month total of around 45 lakh. That is roughly a 2% miss.

- We kept it simple on purpose. With 48 months of data, a complicated model learns noise. Then one simple improvement: Ridge guessed high and last year's numbers guessed low, so we average the two.

- On the right are our metrics. The main one is the six-month miss, because budgets are set for periods, not single months. We also track bias, because the direction of the error matters: guessing high means over-budgeting, guessing low means queues.

## Slide 8: Before vs after and the opening test

- This is the before and after the guidelines ask for. For traffic, the blend cut the average six-month miss from about 90,000 to 82,000 crossings, and on the last six tests by 42%. The monthly percentage miss fell from 6.1% to 4.3%.

- For revenue, our new method cut the miss by 37% over 24 tests, but got 25% worse in the last six. Those six tests run straight across the September 2025 pass break. The method assumes today's money per crossing holds, and after the pass it kept falling. So we did not just improve a number; we found when and why the improvement stops working.

- Before claiming the blend is better, we checked if it could be luck. Against Ridge it won 13 of 24. A fair coin does that often, so we do not claim it beats Ridge. Against last year's numbers it won all 24.

- And the blend almost always guesses low: too high in only 3 of 24 tests, by at most 7,643 crossings.

- Now the real test, on the right. With data only up to March 2026, the blend expected 45.46 lakh crossings for May to October. Actual was 38.69 lakh. That gap of 6.77 lakh is about 89 times the largest past over-forecast. This is not normal error. Something changed.

## Slide 9: Recommendation, value and KPIs

- Our recommendation treats traffic and money as two separate problems.

- On traffic: run the blend for Kashi's car traffic plan for six months, side by side with the current plan, before committing. Cars are 96% of the fall, so that is where to look at lanes and staff.

- On money: do not cut the revenue plan, and do not book the ₹15.85 crore as lost to the new road.

- And get the pass settlement data. A quick check: to explain Kashi's whole car fall, about 55% of car crossings would need to be on the pass. Kashi's matched records show only 3 to 6%, but Ganeshpur, a plaza on the new road, reports 42 to 50%. So either Kashi's pass records are incomplete, or there is a second cause. Finance needs that answer before acting.

- The value: shorter queues for drivers, realistic budgets for IHMCL, separate forecasts for operators, and real evidence for planners. We do not claim any savings until they are measured against the current plan.

- Finally, five KPIs, each with a baseline from our data, a target and an owner. A model only earns its place if it beats a free, simple method by at least 10%. For traffic the blend does that today; for revenue nothing does yet, which is why we say hold the revenue plan.

## Slide 10: CRISP-DM and conclusion

- Here is how our work maps to CRISP-DM. The hardest stage was data preparation, and we can show it with numbers.

- Only 81 of 590 rows have a clean pass match, and at Kashi only two of the six months that matter. Two rows collapsed by 98% or more and still passed every sum check; only a year-on-year comparison caught them. And we have no trip-level data, so we cannot separate a switched trip from a new or lost one. Better modelling cannot fix that. Better data can.

- To conclude. What we know: Kashi traffic turned from growth to decline after the opening, far beyond normal forecast error, and most of the lost money is cars paying less per crossing, a change that started seven months earlier across the network.

- What we think: some traffic moved to the new road, and the Annual Pass explains most of the money. And we say honestly that our blend is a sound forecast, not a proven winner over Ridge.

- What we need: the settlement ledger, trip data and fresh months.

- One line for management: trim the car traffic plan on trial, and hold the revenue plan until the pass data is in. The new road took some cars; the Annual Pass took most of the money. Thank you, we are happy to take questions.
