# SPEC: evidence-gap tool market scan

Full interview behind every decision here is in [GRILL.md](GRILL.md); this file is the resulting plan, not a re-derivation.

## Goal

Produce evidence — not an opinion — on whether the "evidence-gap tool" validation thread (a tool that lets a contractor and client, or a shop and customer, prove who's at fault for a cost overrun or change order, across construction/home-reno, car repair, moving, equipment rental, appliance repair, and tailoring) is worth building. Two questions the report must answer with sourced evidence: (1) does a tool like this already exist and win on price/features, and (2) is the underlying pain (surprise costs, disputed change orders) real and frequent enough to be worth solving.

## Decisions and reasons

| # | Decision | Reason |
|---|---|---|
| 1 | Two separate evidence streams: tool complaints (folded into the comparison table) vs. market pain-points (the running list) | TASK.md's (a) and (b)/(c) ask structurally different questions; merging them would hide which evidence answers which question — GRILL Q1 |
| 2 | Comparison table includes both single-purpose sign-off tools (Buildertrend, CoConstruct, VaryOrder, Signed Off, QuoteIQ, CountBricks) and PM suites with a change-order module, scored on that feature only | Confirmed both tiers exist and both compete on the exact feature the idea targets — GRILL Q2 |
| 3 | Global and Vietnam tools shown in the same table but visually separated by a Region column, not ranked together | Vietnam's existing tools (FastCons, IBOM.PM, Homenest) are enterprise contract-management, not homeowner-facing — that mismatch is itself a finding — GRILL Q3 |
| 4 | Target ~8–10 sourced pain points per extended vertical (moving, equipment rental, appliance repair, tailoring); task's own 20+ for reno/car-repair stands as given | Task gives no number for part (c); extrapolated from the density the task itself set in part (b) — GRILL Q4 (flagged guess) |
| 5 | Strip names, handles, exact addresses, phone numbers; keep links, $ amounts, dates, city/country, platform type | "No names or personal info" means deanonymization risk, not every contextual detail — stripping everything would make entries unverifiable — GRILL Q5 |
| 6 | In-bounds sources: public forums, public reviews (Trustpilot/G2/Capterra/BBB), public social posts, trade forums. Out of bounds: anything behind login/paywall | Matches TASK.md's named source types; login-gated content excluded to stay inside this run's read-only, no-account-creation boundary — GRILL Q6 |
| 7 | Comparison table columns: Tool, Region, Change-order feature, Pricing, Public complaints about this tool + link, Complaint theme | Directly satisfies part (a)'s wording — GRILL Q7 |
| 8 | Keep $ amounts in the source's original currency; add approximate USD equivalent in parentheses for non-USD, tagged with conversion date | Native amount keeps the entry checkable against its source; USD equivalent keeps the table scannable across markets — GRILL Q8 (flagged guess) |
| 9 | Pain-point entry columns: Vertical, One-line pain point, $ amount, Source link, Platform type | Minimum fields TASK.md asks for ("each with a link and dollar amount"), plus a vertical tag so the list can be grouped — GRILL Q9 |
| 10 | Every link verified reachable and not behind a login wall before inclusion; dead links dropped, never backfilled with a guessed amount | "Finding facts is your job: look them up, never guess," applied as a sourcing QA gate — GRILL Q10 |
| 11 | Dedupe entries sharing vertical + $ amount within ~5% + same platform; keep the more specific source | Prevents one reposted thread from counting as several independent data points — GRILL Q11 (flagged guess) |
| 12 | Require ≥2 distinct platform types per vertical | Prevents one community's posting style from dominating a vertical's pain-point picture — GRILL Q12 (flagged guess) |
| 13 | Report is a single `REPORT.md`, section order: summary → comparison table → pain-point list (grouped by vertical) → methodology/sourcing notes → synthesis | TASK.md asks for one markdown report organized as "one comparison table plus a running list" — GRILL Q13 |
| 14 | Add a short synthesis section connecting findings to the validation thread | TASK.md's "Why this one" frames the entire scan as thesis validation — a list with no synthesis would answer (a)/(b)/(c) but miss the actual point of picking this task — GRILL Q14 |
| 15 | Execution priority if time runs short: comparison table → the required 20+ reno/car-repair points → the four extended verticals, each shortfall marked explicitly rather than padded | Tonight's runner budget is 60 min shared across up to 5 tasks (`events.jsonl`); partial-and-honest beats complete-and-fabricated — GRILL Q15 |
| 16 | This phase (tonight, this conversation) produces only GRILL.md, SPEC.md, NOTES.md — not REPORT.md | Explicit instruction: "Do not write any code in this step"; orchestrator itself labels this task's current phase "grilling," distinct from building — GRILL Q16 |

## What will exist by morning

From **this** step: `GRILL.md` (full interview), `SPEC.md` (this file), `NOTES.md` (decision log + any flags from the unattended-run rules).

Not produced in this step, but specified for the next (execution) phase: `REPORT.md` — a single markdown file containing:
1. A short summary of the validation question.
2. The comparison table (Stream 1): global + Vietnam tools, pricing, per-tool complaints with links.
3. The pain-point running list (Stream 2): reno + car repair (≥20 combined, per TASK.md), then moving, equipment rental, appliance repair, tailoring (~8–10 each, target), each row with vertical, pain point, $ amount, source link, platform type — no names or personal info.
4. A methodology/sourcing note (what was excluded and why — paywalled/login-gated sources, deduped entries).
5. A short synthesis: does the evidence support building the evidence-gap tool, and where (which vertical/market) looks strongest.

## Out of scope tonight

- Writing `REPORT.md` itself (next phase, not this one).
- Any code, script, or scraper.
- Building any part of the actual product.
- Outreach, interviews, or surveys of real people.
- Paid data sources, APIs requiring a signup, or creating accounts anywhere to bypass a login wall.
- Contacting any of the competitor companies identified.
- A numeric target for extended verticals firmer than the extrapolated guess in decision #4 — that needs the user's input on waking.

## How to check this step worked

- `GRILL.md` visits every clause of TASK.md's three parts (a/b/c) and its "Why this one" framing, with no silent assumptions — each question traces to a TASK.md clause, a file in this repo, or a web lookup done tonight.
- Every answer in `GRILL.md` ends with a `Source:` line; guesses are labeled `Source: guess` with what would settle them (there are 5: GRILL Q4, Q8, Q11, Q12, and the exclusion-boundary half of Q6).
- `SPEC.md`'s decision table has no entry without a traceable reason back to `GRILL.md`.
- `NOTES.md` exists and lists every guess from `GRILL.md` plus any other unattended-run flags, so the morning report surfaces guesses first as instructed.
- No file outside this task folder was modified; no network write, signup, push, or spend occurred (only read-only `WebSearch` calls were made, to ground decisions in real tool/complaint data rather than memory).
