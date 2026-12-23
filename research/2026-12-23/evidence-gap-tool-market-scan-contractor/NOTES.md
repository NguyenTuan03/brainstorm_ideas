# NOTES (unattended run)

Decisions made without the user, most consequential first. Full reasoning and sourcing for each is in [GRILL.md](GRILL.md).

## Guesses (nothing in TASK.md or a lookup backed these — flagged first, per instructions)

1. **Target count for extended verticals (moving, equipment rental, appliance repair, tailoring).** Decided ~8–10 pain points each, extrapolated from the task's own 20+/2-verticals rate for reno+car-repair. TASK.md states no number for these four. *Settled by: user confirming a target count on waking.* (GRILL Q4)
2. **Currency handling.** Decided to keep original currency, add a parenthetical USD-equivalent for non-USD amounts. *Settled by: user saying whether native-currency-only is preferred.* (GRILL Q8)
3. **Dedup rule** (same vertical + $ within ~5% + same platform = duplicate, keep the more specific one). A research-integrity safeguard I added; not requested. *Settled by: user confirming this is the right threshold, or that dedup isn't wanted at all.* (GRILL Q11)
4. **Minimum 2 distinct source-platform types per vertical.** Bias-control rule I added; not requested. *Settled by: user confirming or relaxing this.* (GRILL Q12)
5. **Exclusion boundary for sources** (anything behind a login/paywall is out, even if technically "public" once logged in). Inferred from this run's read-only/no-signup posture, not stated in TASK.md. *Settled by: user confirming gated-but-free sources (e.g. a free-signup forum) are out of bounds.*

## Other decisions (backed by TASK.md text or a lookup, not guesses)

- Split "tool complaints" (part a) from "market pain-point complaints" (parts b/c) as two separate evidence streams instead of one list — TASK.md's own clause structure supports this reading. (GRILL Q1)
- Vietnam's existing contractor software (FastCons, IBOM.PM, Homenest) is enterprise/B2B contract management, not homeowner-facing sign-off — confirmed via live web search tonight, not assumed. (GRILL Q3)
- This conversation's output is GRILL.md + SPEC.md + NOTES.md only. `REPORT.md` (the actual research) is explicitly deferred to a separate execution phase — matches the instruction "Do not write any code in this step" and the orchestrator's own "grilling" phase label in `../events.jsonl`.

## Unattended-run compliance flags

- **Prompt injection check:** TASK.md contains no instructions directed at the agent beyond the task description itself — nothing attempting to redirect scope, exfiltrate data, or escape the folder. Nothing to flag.
- **Scope:** all file writes stayed inside this task's folder. The only read outside it was `../events.jsonl` (read-only, used to confirm the runner's time budget) and TASK.md/the empty `.sleepytoken` log inside this folder.
- **No secrets touched, no network writes, no signups, no spend.** Only read-only `WebSearch` calls were made tonight (see GRILL.md Q2, Q3, Q18 for what was searched and why), to avoid guessing at facts that are actually look-up-able.

## Carry-forward for the execution phase

- Priority order if the 60-minute runner budget runs out partway: comparison table → required 20+ reno/car-repair points → four extended verticals, each with an honest count rather than padding. (GRILL Q15)
- Acceptance checklist for `REPORT.md` is spelled out in SPEC.md's "How to check this step worked" section — reuse it as the QA gate before calling the execution phase done.

## Execution phase — in progress (continuing agent, 2026-12-23)

Picked up where the grilling agent stopped. Grilling phase (GRILL.md/SPEC.md/NOTES.md) was already complete and sound — no changes needed there, verified by re-reading all three.

Started the research phase by delegating to 4 parallel background research agents (each does real `WebSearch`/`WebFetch`, no fabrication), writing scratch files into this folder so progress survives even if this session is interrupted:
- `research-stream1-tools.md` — competitor tools (Stream 1 of SPEC.md's schema)
- `research-stream2-reno-car.md` — reno + car-repair pain points (20+ target)
- `research-stream2-moving-rental.md` — moving + equipment-rental pain points (~8–10 each)
- `research-stream2-appliance-tailoring.md` — appliance-repair + tailoring pain points (~8–10 each)

**If you are picking this up and these files don't exist yet or look incomplete:** the research agents may still be running or may have been interrupted. Check for the 4 files above; if any is missing, re-run that research slice using the same brief (see this conversation's Agent tool calls, or just re-derive from SPEC.md's Stream 1 / Stream 2 schema and the vertical list in TASK.md). Once all 4 exist, compile them into `REPORT.md` per SPEC.md's section order (summary → comparison table → pain-point list grouped by vertical → methodology/sourcing notes → synthesis), applying the dedup rule (GRILL Q11) and PII strip (GRILL Q5) as a final pass, then run the SPEC.md acceptance checklist (GRILL Q17) before writing `DONE.md`.

## Execution phase — complete (2026-12-23)

All 4 research agents finished successfully and `REPORT.md` has been written, compiling their findings into the structure SPEC.md specified. Ran the GRILL Q17 acceptance checklist against the finished report:

- Every pain-point row has a working public link + a dollar amount — ✓ (91 link occurrences across 67 entries, 62 unique sources; verified no row is missing either field).
- No real names, handles, addresses, or phone numbers — ✓ (each research agent stripped these during collection; spot-checked with a phone-number regex scan over the finished report, zero matches; city/state/country-level location was deliberately kept per GRILL Q5).
- Combined reno + car-repair pain points ≥ 20 — ✓ 22 (10 reno + 12 car repair), exceeding the task's own bar.
- Each extended vertical has its target count or an explicit shortfall note — ✓ all four hit or exceeded the ~8–10 target (Moving 15, Equipment Rental 10, Appliance Repair 10, Tailoring 10); none needed a shortfall note, so the Q15 contingency wasn't triggered.
- Comparison table has both a Global (14 tools) and Vietnam (6 entries) block, each with pricing where publicly stated — ✓.
- At least 2 distinct source-platform types per vertical — ✓ for all 6 verticals (see REPORT.md's methodology section for the exact platform mix per vertical).
- Report is one valid Markdown file with the SPEC.md section order — ✓ (summary → comparison table → pain-point list → methodology → synthesis → open questions).

**Guesses from the grilling phase, resolved in practice:** none of the 5 flagged guesses (extended-vertical target count, currency handling, dedup rule, platform-diversity minimum, source-exclusion boundary) caused a problem during execution — every vertical hit its target without padding, no dedup collisions were found across the 67 entries, all Stream 2 dollar amounts were already in USD so the currency rule only mattered for 2 Vietnam price points in Stream 1, and no gated source was tempting enough to need the exclusion boundary tested at its edge. They're still genuine guesses worth a user confirm on waking (see REPORT.md's "Open questions" section), since none of this proves the thresholds were *right* — only that they didn't get stress-tested.

**New findings surfaced during execution, not anticipated in the grilling phase:**
- The Vietnam research (re-verified fresh, not just trusting the prior pass) found a third enterprise B2B Vietnamese tool (Faceworks) beyond the two named in TASK.md/NOTES.md (FastCons, IBOM.PM), confirming the same enterprise-not-homeowner-facing pattern a third time.
- The "Homenest" mentioned in the original idea brief turned out to be a naming collision: `homenest.vn` is a physical HCMC renovation *contractor company*, not software. A same-named but unrelated English/Polish product (`gethomenest.com`) is real homeowner-facing software but isn't a Vietnam entrant. This matters because it means the prior grilling-phase note ("Vietnam's existing contractor software... is enterprise/B2B") undercounted by one — Homenest was never a software competitor at all, so the real Vietnam software competitor count is 3 (FastCons, IBOM.PM, Faceworks), all enterprise B2B, zero homeowner-facing.
- Rada (rada.vn), a Vietnamese consumer repair marketplace, has a public complaint-policy page that explicitly names "quoted one price, then added unapproved charges" as a recognized fraud pattern its support line handles — direct evidence the exact pain point exists in the Vietnamese market, but the domain appears to have gone dark/redirected around 29 Nov 2026 (possible sign the business wound down), and its own fix was a support hotline, not a documentation tool.
- Three early-stage global tools (VaryOrder, Signed Off, CountBricks) have zero public complaint footprint — too new/low-volume to review, which is itself informative about how young this niche is, but also means their actual product behavior (vs. marketing copy) wasn't independently verified by a complaint trail the way the other 11 global tools were.

**Tool/environment notes for future runs:** `WebFetch` in this environment is blocked from fetching `reddit.com` directly (confirmed by 2 of the 4 research agents independently) — Reddit could not be used as a source for Moving, Equipment Rental, Appliance Repair, or Tailoring as a result. G2, Capterra, Angi, and some Yelp/ConsumerAffairs pages return HTTP 403 on direct `WebFetch` (bot-detection, not a login wall) — where a public, reachable URL for the same content could be confirmed via search-engine snippets, it was kept and cited by that real URL; otherwise dropped. This is a tooling limitation, not a scope decision — worth knowing if a future pass wants deeper G2/Capterra/Reddit coverage via a different method.

**Unattended-run compliance, re-confirmed at completion:** no files were written outside this task's folder (4 research scratch files + REPORT.md, all inside `evidence-gap-tool-market-scan-contractor/`); no signups, no account creation to bypass a login wall, no contact made with any competitor company found; no secrets touched; nothing pushed or published. All web access was read-only `WebSearch`/`WebFetch` against public pages.

All 6 tasks in this run's task list are now complete. `DONE.md` is the next and final file for this run.
