# Spec: Evidence-gap opportunities in adjacent industries

## Goal

Find out whether moving services, equipment rental, appliance repair, and tailoring have the same disease the user already diagnosed in construction and auto repair — two parties who don't trust each other because nothing they agree on is recorded — and whether that's documented publicly, frequent, financially real, and reachable by the same lightweight evidence-capture core already designed for the first four ideas.

## Decisions and reasons

| # | Decision | Reason |
|---|---|---|
| 1 | "Evidence-gap dispute" = no shared tamper-evident record between payer and performer when a disagreement surfaces | Matches the user's own framing across the existing 8 ideas (GRILL Q1) |
| 2 | 4 industries, 5 sub-segments: chuyển nhà; cho thuê thiết bị; sửa điện máy; đặt may cá nhân; đặt may đồng phục (B2B) | Uniform tailoring has a different buyer, deal size, and approval flow than individual garments (GRILL Q2) |
| 3 | Vietnam-only sources tonight | IDEAS.md marks other items "và nước ngoài" explicitly; this one doesn't (GRILL Q3) |
| 4 | New file `PAIN_POINTS_ADJACENT.md` inside this task folder; original PAIN_POINTS.md untouched | Can't edit outside the current folder (GRILL Q4) |
| 5 | Deliverable written in Vietnamese; planning docs in English | Matches the source material and the existing file's audience (GRILL Q5) |
| 6 | Reuse PAIN_POINTS.md's 4-axis, 1-5 rubric (Đau / Chịu trả tiền / Tiếp cận / Ít đối thủ), summed /20 | Keeps new rows comparable to the existing ranked table (GRILL Q6) |
| 7 | Each entry needs ≥1 public link + a concrete figure, zero personal data; thin evidence gets labeled "(suy đoán, cần hỏi lại)" instead of dropped | Matches the existing file's own evidence bar and its idea-#8 precedent (GRILL Q7) |
| 8 | Per-industry source priority set from tonight's scouting (court verdicts for equipment rental; news coverage for appliance repair; company+law-site mix for moving; legal-advice sites for tailoring) | Confirmed real, on-point sources exist for all 4 before committing a full research pass (GRILL Q8) |
| 9 | Target 4-5 total entries across the 4 industries | Matches original document's density; splits only where sub-segments are genuinely distinct (GRILL Q9) |
| 10 | Don't re-score the original 8 ideas | Out of this task's stated scope (GRILL Q10) |
| 11 | Each entry states whether the reusable 4-step core applies as-is or needs a variant | This is the actual point of researching "adjacent" industries, per TASK.md's own reasoning (GRILL Q11) |
| 12 | No code, no customer interviews, no legal opinion on evidence admissibility, no pricing beyond a rough comparable-software ballpark | Can't be done unattended overnight; mirrors the existing file's own open caveats (GRILL Q12) |
| 13 | Acceptance checklist defined (see "How to check it works" below) | Self-consistent with decisions 6, 7, 9, 11 (GRILL Q13) |

## What will exist by morning

This run (grill step) produces: `GRILL.md`, `SPEC.md`, `NOTES.md`.

The next run (research step) should produce `PAIN_POINTS_ADJACENT.md`, matching PAIN_POINTS.md's structure:

1. Header: one-line disclaimer that scores/prices/"góc khác biệt" are judgment calls, not customer-validated, same wording pattern as the original.
2. A ranking table: `# | Ý tưởng | Đau | Chịu trả tiền | Tiếp cận | Ít đối thủ | Tổng` for the 4-5 entries (chuyển nhà; cho thuê thiết bị; sửa điện máy; đặt may cá nhân; đặt may đồng phục).
3. One detail section per entry, each containing:
   - **Pain:** the recurring problem, with inline citation markers `[N]`, at least one concrete figure (VND amount, legal deadline, count).
   - **Giải pháp:** how the existing 4-step evidence-capture core would apply, or what variant it needs (GRILL Q11).
   - **Góc khác biệt:** competitors found tonight/in the next pass, stated as "chưa thấy đối thủ qua vài lượt tìm kiếm" if none found, matching the original file's own hedge language.
   - **Ai trả:** likely payer, rough price band if comparable software gives one.
   - **Có thể chết vì:** the strongest reason this could fail, including the still-open "hỏi luật sư về giá trị chứng cứ" caveat where relevant.
4. A numbered source list at the bottom, continuing the idea of "every claim traces to a link," Vietnamese-language sources only (per decision 3).
5. A short closing comparison: how these 4-5 new entries would rank if merged into the original 8-idea table (without actually editing that table).

## Out of scope tonight

- Writing or scaffolding any code or prototype.
- Talking to real movers, equipment renters, repair techs, tailors, or their customers.
- A legal opinion on whether a click-to-confirm record holds up as evidence (flagged, not resolved — same as the original idea #1).
- Detailed pricing research beyond what comparable existing software already shows.
- Editing `/Applications/Tuan/brainstorm_ideas/PAIN_POINTS.md` or any other file outside this task folder.
- Producing `PAIN_POINTS_ADJACENT.md` itself — that's the next run's job, scoped by this spec.

## How to check it works

When `PAIN_POINTS_ADJACENT.md` exists, it passes if:

- [ ] Every entry has ≥1 working public link (court verdict, news article, government/legal page, or quantified complaint pattern).
- [ ] Every entry has at least one concrete figure (money, deadline, or count) — not just a vague claim.
- [ ] No names or personally identifying details appear anywhere in the file.
- [ ] Every entry is scored on the same 1-5 × 4-axis rubric as the original 8, summed to /20.
- [ ] Every entry states a competitor finding (named competitor(s), or the "chưa thấy đối thủ" hedge).
- [ ] Every entry states whether the existing evidence-capture core applies as-is or needs a named variant.
- [ ] Any thin-evidence entry is explicitly labeled "(suy đoán, cần hỏi lại)" rather than silently included as solid.
- [ ] The file lives at `PAIN_POINTS_ADJACENT.md` in this task folder; the original brainstorm files are untouched.
