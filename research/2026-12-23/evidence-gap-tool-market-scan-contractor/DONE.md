# DONE: evidence-gap tool market scan

## What was made

`REPORT.md` — the market-validation report TASK.md asked for, answering whether a tool that lets contractors/shops and customers prove who's at fault for a cost overrun already exists, and whether the underlying pain is real. It contains:

1. A one-paragraph summary answering both validation questions directly.
2. A comparison table of 14 global + 6 Vietnam-market tools/entries that compete on the change-order/sign-off feature, each with pricing and a real, linked public complaint.
3. A running list of 67 sourced public pain-point complaints across 6 verticals (home renovation, car repair, moving, equipment rental, appliance repair, tailoring), each with a dollar amount and a working source link, no names/handles/addresses/phone numbers.
4. A methodology section documenting what was excluded and why (Reddit was unreachable via this environment's `WebFetch`; several review sites 403'd on direct fetch).
5. A synthesis connecting the evidence back to the original validation thesis, plus open questions.

Supporting files from the prior ("grilling") phase, unchanged: `GRILL.md` (18-question interview behind every scope decision), `SPEC.md` (the resulting plan), and `NOTES.md` (decision log, now also containing this execution phase's findings and compliance flags). Four scratch research files (`research-stream1-tools.md`, `research-stream2-reno-car.md`, `research-stream2-moving-rental.md`, `research-stream2-appliance-tailoring.md`) hold the raw per-stream findings `REPORT.md` was compiled from — kept in case any individual source needs re-checking.

## How to try it

```
cat REPORT.md
```

or open it in any Markdown viewer. Start with the Summary section, then the Synthesis section at the bottom for the "so what."

To see the decision trail behind any choice in the report (why a 20+ bar, why PII is stripped a certain way, why Vietnam is a separate column, etc.):

```
cat SPEC.md   # the plan and its reasons
cat GRILL.md  # the full interview behind the plan
```

## What was checked and how

- Ran the acceptance checklist SPEC.md specified (itself derived from TASK.md's own wording) against the finished report — all 7 criteria passed (documented in detail in `NOTES.md`'s "Execution phase — complete" section): every entry has a real link + dollar amount, no PII, 22 combined reno/car-repair entries (≥20 required), all 4 extended verticals hit their ~8–10 target, both Global and Vietnam blocks present with pricing, ≥2 platform types per vertical, single valid Markdown file in the specified section order.
- Spot-checked the compiled report with a scripted scan for phone-number patterns (zero matches) and counted links (91 link occurrences, 62 unique URLs across 67 pain-point entries + 20 tool rows) to catch any row silently missing a source.
- Each of the 4 research agents worked independently with `WebSearch`/`WebFetch` against real pages and was instructed to exclude rather than fabricate when a source couldn't be verified (dead links, bot-blocked pages, Reddit's fetch block in this environment) — each agent's scratch file documents its own exclusions.
- Did not independently re-verify every one of the 62 unique source URLs myself beyond the compiling/aggregation pass — that's the one verification step not done (see below).

## What's left

- **Not independently re-fetched:** I compiled the 4 agents' findings rather than re-fetching all 62 source URLs myself one by one. Each agent fetched its own sources live and reported exclusions honestly, but a fully independent second-pass link check (confirming all 62 still resolve, non-login-walled, right now) hasn't been done by a separate verifier.
- **5 guesses from the grilling phase remain unconfirmed by the user:** target count for extended verticals, currency-display rule, dedup threshold, platform-diversity minimum, and the gated-source exclusion boundary. None caused a visible problem in this run (every vertical hit target, no dedups found, all Stream 2 amounts were already USD), but that doesn't prove the thresholds are right — just that they weren't stress-tested. Listed with reasoning in `NOTES.md` and `REPORT.md`'s "Open questions" section.
- **Tailoring is a thin signal** — the vertical is genuinely sparse online for dollar-denominated mid-job-pricing disputes (most of what's findable is post-hoc damage/quality disputes instead). The report flags this explicitly rather than treating all 6 verticals as equally strong evidence.
- **Three early-stage global tools** (VaryOrder, Signed Off, CountBricks) have no public complaint trail to verify against — their actual product behavior wasn't independently checked beyond their own marketing sites.
- **No outreach, interviews, surveys, or product-building happened** — by design, per the unattended-run rules and SPEC.md's explicit scope boundary. This report is evidence-gathering only.
