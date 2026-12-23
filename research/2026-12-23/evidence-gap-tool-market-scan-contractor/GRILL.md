# Grilling: evidence-gap tool market scan

Unattended run. The user is asleep. Every question below is asked and answered by Claude — no human was consulted. Each answer ends with a `Source:` line. Where nothing backs the decision, it says `Source: guess` plus what would settle it.

Rounds are ordered so each round only asks questions whose prerequisites were just decided.

---

## Round 1 — what this report even is (no prerequisites)

### Q1. TASK.md lists three complaint streams (a, b, c). Are they one list or three?
Re-reading TASK.md line 7 closely: (a) asks for complaints **about the competitor tools themselves** ("public user complaints" attached to each tool's pricing row); (b) asks for 20+ complaints **about surprise costs in reno/car-repair quotes**, which is a market-pain signal, not a tool review; (c) extends the *same pain-point hunt* — i.e. the (b) pattern, not the (a) pattern — to four more verticals.

**Decision:** treat these as two distinct evidence streams, not one undifferentiated list:
- **Stream 1 (tool complaints):** short, folded into the comparison table as a column per tool.
- **Stream 2 (market pain-points):** the "running list of sourced complaints" the task names explicitly — covers reno, car repair (20+ combined, per task) and then moving/equipment rental/appliance repair/tailoring (count decided in Q4).

Conflating them would under-serve (a)'s pricing/complaint-per-tool ask and silently inflate the 20+ count with tool reviews instead of market pain evidence.

Source: TASK.md line 7, re-read against its own clause boundaries (a)/(b)/(c).

### Q2. What counts as a "competitor tool" for part (a) — generic PM suites, or only sign-off-specific tools?
Searched the space tonight. Found two tiers: (1) **tools built specifically around change-order sign-off** — Buildertrend, CoConstruct, VaryOrder, Signed Off, QuoteIQ, CountBricks; (2) tools where change-order approval is one module inside a bigger construction-PM suite (Procore, Fieldwire-style products).

**Decision:** include both tiers, but score/describe each row by its *change-order/sign-off feature specifically* (not the whole product), since that's the feature the underlying idea (evidence-gap tool) competes on. A full PM suite that happens to have e-signature change orders is a real competitor on that one feature, even if 90% of its surface area is irrelevant.

Source: WebSearch "change order documentation software contractor homeowner sign off tool" (Buildertrend: https://buildertrend.com/project-management/construction-change-order-software/, CoConstruct: https://www.coconstruct.com/features/change-order-software, VaryOrder: https://varyorder.com/blog/construction-change-order-software, Signed Off: https://signedoff.build/).

### Q3. "Worldwide and in Vietnam" — one merged list, or two?
Vietnamese search surfaced FastCons, IBOM.PM, Homenest — all general contractor/contract-management software aimed at mid/large builders, none consumer-facing homeowner-sign-off tools like the global tier-1 list in Q2.

**Decision:** two clearly labeled blocks in the same comparison table (a `Region` column: Global vs Vietnam), not a blended ranking. Forcing them into one undifferentiated list would hide the actual finding — that Vietnam's existing tools are B2B/enterprise contract software, not homeowner-facing dispute-avoidance tools — which is exactly the gap signal this research exists to surface.

Source: WebSearch "phần mềm quản lý thay đổi hợp đồng xây dựng nhà thầu Việt Nam" (FastCons, IBOM.PM: https://ibom.vn/tin-giai-phap/quan-ly-hop-dong-xay-dung-hieu-qua.html, Homenest: https://homenest.com.vn/contractor-management-software).

### Q4. The task states "20+" explicitly only for reno+car-repair (part b). What's the target for the four extended verticals (part c)?
TASK.md gives no number for moving/equipment-rental/appliance-repair/tailoring — it only says "the same pain-point hunt extended," implying the same rigor, not necessarily the same count.

**Decision:** target ~8–10 sourced pain points per extended vertical (≈32–40 total across the four), scaling down from the 20+/2-verticals ≈10-per-vertical density already set by the task's own numbers for (b). This keeps density consistent instead of picking an arbitrary round number like "25."

Source: guess — extrapolated from the task's own 20+/2-vertical rate. Would be settled by the user stating a target count for part (c) on waking.

### Q5. "No names or personal info" — what exactly gets stripped vs kept?
**Decision:** strip real names, usernames/handles where they'd deanonymize someone, exact street addresses, and phone numbers. Keep: the source link itself (already public), city/country-level location, dollar amount, date, and platform type — none of those are "personal info" in the sense the task is guarding against (doxxing), and stripping them would make entries unverifiable and useless as evidence.

Source: TASK.md line 7, quoted directly ("no names or personal info").

### Q6. Which public-source types are in bounds, and which are explicitly excluded?
**Decision:** in bounds — public forum threads, public review sites (Trustpilot, G2, Capterra, BBB complaint pages), public social posts, trade forums (confirmed findable tonight: Mike Holt forums for contractor disputes, TractorByNet/Slickdeals/AnandTech forums for repair-cost complaints). Excluded — anything behind a login/paywall, private Facebook groups, anything requiring an account to view. This mirrors the unattended-run rule against touching authenticated content, applied to sourcing instead of credentials.

Source: TASK.md line 7 ("forums, reviews, social posts") for the inclusion list; the exclusion boundary is Source: guess, inferred from this run's own "never read secrets / stay read-only on public data" posture — nothing in TASK.md states it explicitly.

---

## Round 2 — schema and normalization (depend on Round 1)

### Q7. What are the comparison table's columns? *(depends on Q1, Q2, Q3)*
**Decision:** `Tool | Region (Global/Vietnam) | Change-order/sign-off feature | Pricing | Public complaints about this tool (1–2 lines + link) | Complaint theme`.

Source: derived from TASK.md's own part (a) wording ("tools... with pricing and public user complaints with source links").

### Q8. Currency normalization — VND vs USD? *(depends on Q3, Q4)*
**Decision:** keep the amount exactly as stated in the source (so the evidence stays verifiable verbatim), with an approximate USD-equivalent in parentheses for non-USD amounts, tagged with the conversion date. Silently converting would make it impossible to check an entry against its source; silently not converting would make the table hard to scan cross-market.

Source: guess — nothing in TASK.md specifies this; would be settled by the user saying whether they want native-currency-only.

### Q9. Market pain-point entry schema (Stream 2, the "running list")? *(depends on Q1, Q5, Q6)*
**Decision:** `Vertical | One-line pain point | $ amount (as stated) | Source link | Platform type`. This is the minimum TASK.md asks for per entry ("each with a link and dollar amount") plus a vertical tag so the list can be filtered/grouped, which the task's own closing sentence ("Organize as... a running list") implies is needed for it to be scannable rather than one undifferentiated paragraph.

Source: TASK.md line 7 ("each with a link and dollar amount... Organize as... a running list of sourced complaints").

### Q10. How is a source verified before inclusion? *(depends on Q6)*
**Decision:** at execution time, every link must be fetched/confirmed publicly viewable (no login wall) before it's written into the report; dead or paywalled links are dropped, not substituted with a guessed amount. This is the direct consequence of the global rule "finding facts is your job: look them up, never guess" applied to sourcing QA.

Source: this run's own grilling instructions ("Finding facts is your job: look them up, never guess").

### Q11. Deduping near-identical complaints across sources? *(depends on Q9)*
**Decision:** treat two entries as duplicates if they share the same vertical, a dollar amount within ~5%, and the same platform — keep whichever has the more specific source link, drop the other. Without this, a single viral thread reposted across forums could masquerade as 3–4 independent data points.

Source: guess — no instruction on dedup in TASK.md; this is a research-integrity safeguard, not a task requirement.

### Q12. Minimum source-platform diversity per vertical? *(depends on Q4, Q6)*
**Decision:** require at least 2 distinct platform types per vertical (e.g. not all 10 reno entries from one Facebook group) so no single community's posting style dominates the "pain point" picture for a vertical.

Source: guess — a bias-control rule, not stated in TASK.md.

---

## Round 3 — report shape (depend on Round 2)

### Q13. What's the file and section order? *(depends on Q1, Q3, Q7, Q9)*
**Decision:** single file `REPORT.md` at this folder's root (TASK.md explicitly asks for "a markdown report"), sections in this order: (1) one-paragraph summary, (2) comparison table — Stream 1, (3) market pain-point list — Stream 2, grouped reno → car repair → moving → equipment rental → appliance repair → tailoring, (4) methodology/sourcing notes, (5) short synthesis tying findings back to the evidence-gap validation question.

Source: TASK.md line 7 ("Produce a markdown report with..." / "Organize as one comparison table plus a running list").

### Q14. Does the report need a "so what" synthesis section, even though part (a)/(b)/(c) don't explicitly ask for one?
TASK.md's "Why this one" section frames this whole scan as validation for a specific product thesis — "a tool for proving who's at fault for cost overruns/change orders" across six verticals. A report that lists tools and complaints with zero synthesis would technically satisfy (a)/(b)/(c) but fail the actual reason the task was picked over the other four logged ideas tonight.

**Decision:** yes — a short closing section (a few bullets, not a new research effort) explicitly answering "does the evidence support the validation thread," using only what was already gathered for (a)/(b)/(c). No new research is run just for this section.

Source: TASK.md line 11 ("the same underlying validation thread — a tool for proving who's at fault for cost overruns/change orders").

### Q15. Given the runner's own time budget, what ships first if time runs out? *(depends on everything above)*
The orchestrator log for tonight (`../events.jsonl`) shows a 60-minutes-per-run budget shared across up to 5 tasks picked tonight.

**Decision:** priority order for the execution phase is (1) Stream 1 comparison table, (2) the 20+ reno/car-repair pain points explicitly numbered by the task, (3) the four extended verticals. If time runs out partway through (3), the report ships with whatever verticals were completed, each marked with an explicit count (e.g. "6 of ~8 target found for tailoring") rather than padded to a round number with weaker or fabricated entries.

Source: `~/sleepytoken/2026-12-23-2/events.jsonl` line 1 ("60m/run · max 5 tasks"), combined with this run's standing rule to never guess facts.

---

## Round 4 — scope boundary and acceptance check (depend on everything)

### Q16. What's explicitly out of scope tonight?
**Decision:** no building any part of the actual evidence-gap product; no outreach, interviews, or surveys of real contractors/homeowners; no paid data sources or APIs; no creating accounts on any forum/review site to view gated content; no contacting the competitor companies found in Q2/Q3. This phase (grilling) also does not itself produce `REPORT.md` — only `GRILL.md`, `SPEC.md`, and `NOTES.md`. Report execution is a separate phase.

Source: this run's explicit rules ("never git push... sign up for anything, or spend money"; "Do not write any code in this step") plus the orchestrator's own phase label for this task (`events.jsonl` line 9: `"phase":"grilling"`).

### Q17. How will the finished report be checked?
**Decision:** acceptance checklist for the execution phase —
- Every pain-point row has a working public link + a dollar amount (Q9, Q10).
- No real names, handles, addresses, or phone numbers appear anywhere (Q5).
- Combined reno + car-repair pain points ≥ 20 (task's own number).
- Each extended vertical (moving, equipment rental, appliance repair, tailoring) has its target count or an explicit shortfall note (Q4, Q15).
- Comparison table has both a Global and a Vietnam block, each with pricing where publicly stated (Q3, Q7).
- At least 2 distinct source-platform types per vertical (Q12).
- Report is one valid Markdown file with the section order from Q13.

Source: restated directly from TASK.md's own acceptance bar plus the QA decisions already made in this file (Q4, Q5, Q9, Q10, Q12, Q13, Q15).

### Q18. Is live web research actually available for the execution phase, or does SPEC.md need a fallback?
Tested tonight: `WebSearch` returned real, current results in both English and Vietnamese (see Q2, Q3 evidence), and `WebFetch` is loaded and available.

**Decision:** no fallback needed — SPEC.md can assume live web research is available for the execution phase. If it stops working mid-execution, the execution phase should say so explicitly in the report rather than filling gaps with memorized/possibly-stale facts.

Source: this session's own tool calls tonight (WebSearch queries run successfully above).

---

Every branch opened by TASK.md's three clauses (a/b/c), the "why this one" framing, and the unattended-run rules has now been visited. No question remains where a decision wasn't made and sourced (or explicitly marked guess). Proceeding to SPEC.md.
