# Notes for the morning

## Update: research step completed (second run, same morning)

Picked up where the first run (grill + spec) left off. Ran the actual research pass described by `SPEC.md`, wrote `PAIN_POINTS_ADJACENT.md` (5 entries, scored, sourced) and `REPORT.md` (answer-first summary with citations). See `DONE.md` for the one-line "how to try it."

Decisions made without asking, beyond what GRILL.md/SPEC.md already covered:
1. **Court verdict link that blocks automated fetching.** The equipment-rental court case (A1's main source, thuvienphapluat.vn) returns HTTP 403 to curl/WebFetch regardless of user-agent/headers, but is indexed publicly by search engines and is the kind of Vietnamese legal-database page that normally opens fine in an ordinary browser (likely a bot/Cloudflare-style block, not a dead page). Rather than drop the citation or silently present it as fully verified, flagged this explicitly in both `PAIN_POINTS_ADJACENT.md` and `REPORT.md`, and added a second, fully-fetchable source (luatlongphan.vn, a law firm's article) that independently confirms the same dispute pattern. If this bothers you, swap citation [1] for a different accessible bản án — there are several similar ones on thuvienphapluat.vn (08/2022/KDTM-ST, 01/2023/KDTM-ST, etc.) that would need the same fetch-and-verify treatment.
2. **A4 (B2B uniforms) evidence is weaker than the other four.** Every source found for this entry is vendor/manufacturer marketing content (Hoa Tay, Việt Thắng, UJC blogs) — no neutral press, forum, or court source turned up after several search attempts. Followed SPEC.md's rule for thin evidence: kept the entry, labeled it "(suy đoán, cần hỏi lại)" instead of dropping it. If you only trust one new idea from this report, it should not be this one — trust A1/A2/A3/A5 first.
3. **Scoring is this agent's judgment call, same caveat as the original file.** Reused the exact 4-axis/1-5 rubric from `PAIN_POINTS.md` (Đau / Chịu trả tiền / Tiếp cận / Ít đối thủ), but the numbers themselves are a one-night read of the sources, not customer-validated — same disclaimer the original file already carries.

## From the first run (grill + spec)

## Decisions made without asking (none were pure guesses — see GRILL.md for the backing source on each)

Every decision in GRILL.md traced to either the user's own notes (TASK.md / IDEAS.md / PAIN_POINTS.md), a file observed in this environment, or a live web search run tonight. None needed a `Source: guess` line. The two calls most worth a second look over coffee:

1. **Splitting "đặt may" into individual garments vs. B2B uniforms (đồng phục).** The original task line only said "đặt may." Tonight's search turned up a distinct body of content (ujc.com.vn) about uniform sample-approval and bulk-production sign-off that looked different enough from a single áo dài/veston order to warrant two entries instead of one. If that split feels wrong, collapse it back to one entry.
2. **Scoping this run to GRILL.md + SPEC.md only, not the actual `PAIN_POINTS_ADJACENT.md` report.** The task instructions describe "what will exist by morning (a research report)" as something SPEC.md should *describe*, and separately say "do not write any code in this step." Read literally, this run's job was the interview and the plan, not the research execution itself. If the intent was actually to get the finished report tonight, that's the next thing to run — SPEC.md is written so it can be handed off directly.

## Flagged while reading the source notes

TASK.md quotes the user's own brainstorming text (from IDEAS.md and PAIN_POINTS.md) as data. Read closely for anything resembling an instruction to do something outside this task's scope — found nothing. The quoted text is ordinary research notes and a to-do list, no embedded instructions, no prompt-injection attempt.

## Scope reminder

Per the run rules: nothing outside `~/sleepytoken/2026-12-23-2/evidence-gap-opportunities-in-adjacent-i/` was edited or deleted. `/Applications/Tuan/brainstorm_ideas/IDEAS.md` and `PAIN_POINTS.md` were only read, never written to.
