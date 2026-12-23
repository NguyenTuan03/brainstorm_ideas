# Grill: Evidence-gap opportunities in adjacent industries

Unattended run. The user is asleep, so every question below is asked and answered by the agent. Each answer ends with a `Source:` line. Where nothing backs the decision, it says `Source: guess` plus what would settle it — those are listed again in NOTES.md for the morning.

---

## Round 1 — foundations (no prerequisites)

❓ **Q1 — What counts as an "evidence-gap dispute" here?**
A transaction where one party does work / delivers goods or a service, the other pays, but neither side keeps a shared, tamper-evident record of what was agreed, delivered, or received — so when a disagreement surfaces (quality, damage, scope, price) it comes down to phone calls or Zalo messages, "he said / she said."

➡️ Reuse the definition already implicit in the user's own research, verbatim in spirit: "hai bên thiếu tin nhau vì không có bằng chứng" / "một bên làm việc, bên kia trả tiền nhưng không thấy tận mắt, và cả hai chỉ nói miệng hoặc nhắn Zalo."

Source: PAIN_POINTS.md:5-9 (/Applications/Tuan/brainstorm_ideas/PAIN_POINTS.md), the user's own framing of the pattern across the first 8 ideas.

---

❓ **Q2 — Which industries exactly, and what sub-segments/search terms?**
TASK.md names four: moving services, equipment rental, appliance repair, tailoring. Each needs a Vietnamese working term and, where the market splits in a way that changes the buyer or the deal size, a sub-segment split.

➡️
- Chuyển nhà — dịch vụ chuyển nhà trọn gói (residential + office moving)
- Cho thuê thiết bị — cho thuê máy móc/thiết bị xây dựng, thiết bị sự kiện, thiết bị công nghiệp
- Sửa điện máy — trung tâm bảo hành/sửa chữa điện tử, điện lạnh, điện gia dụng
- Đặt may — split into two: may đo cá nhân (áo dài, veston, đầm) vs may đồng phục doanh nghiệp (B2B uniforms) — tonight's search surfaced a distinct uniform-contract literature (sample approval rounds, bulk-production sign-off) that individual tailoring doesn't have.

Source: TASK.md:7 (task wording) + IDEAS.md:7 (/Applications/Tuan/brainstorm_ideas/IDEAS.md, original note) + tonight's WebSearch "tiệm may đặt may áo dài veston..." surfacing ujc.com.vn's đồng phục-contract content as a materially different buyer/flow.

---

❓ **Q3 — Geographic scope: Vietnam-only, or also foreign sources?**
Other IDEAS.md lines (items 1 and 4) explicitly say "ở Việt Nam và nước ngoài." This item (line 7) does not.

➡️ Vietnam-primary tonight, matching that textual contrast and matching PAIN_POINTS.md, whose 22 references are all Vietnamese-language sources. No foreign-market research tonight.

Source: IDEAS.md:3,6 vs IDEAS.md:7 (/Applications/Tuan/brainstorm_ideas/IDEAS.md) — deliberate phrasing difference.

---

❓ **Q4 — Where does the research deliverable live?**
The run rules say: stay inside the current folder, never edit or delete anything outside it. `/Applications/Tuan/brainstorm_ideas/PAIN_POINTS.md` is a sibling directory, not under this task folder.

➡️ Write a new file inside this task folder — `PAIN_POINTS_ADJACENT.md` — mirroring PAIN_POINTS.md's structure exactly (header disclaimer, ranking table, per-idea detail sections, numbered source footnotes). Do not touch the original file; the user merges by hand in the morning if they want it combined.

Source: session rule ("Stay inside the current folder. Do not edit or delete anything outside it") + confirmed via `ls` that brainstorm_ideas/ is outside the current working directory.

---

❓ **Q5 — What language should the deliverable be written in?**
PAIN_POINTS.md is entirely in Vietnamese; its sources are Vietnamese-language; the user's own notes (quoted in TASK.md) are Vietnamese.

➡️ The research deliverable (`PAIN_POINTS_ADJACENT.md`) is written in Vietnamese, same voice and format as the existing file. Tonight's planning files (GRILL.md, SPEC.md, NOTES.md) stay in English, matching this session's working language.

Source: PAIN_POINTS.md (full file, Vietnamese) + TASK.md:17 (quoted note, Vietnamese).

---

## Round 2 — method (depends on Round 1: industries, scope, format settled)

❓ **Q6 — What scoring rubric for ranking the new opportunities?**
TASK.md asks to "rank opportunities by frequency, financial impact and suitability for a lightweight evidence-capture product."

➡️ Reuse PAIN_POINTS.md's exact 4-axis, 1-5 scale, summed to a /20 total: Đau (pain/frequency), Chịu trả tiền (willingness to pay), Tiếp cận (reachable without existing industry connections), Ít đối thủ (few competitors). This keeps new rows directly comparable to the existing 8-idea table rather than inventing a parallel rubric.

Source: PAIN_POINTS.md:17 (rubric header, /Applications/Tuan/brainstorm_ideas/PAIN_POINTS.md) — reused for comparability, per TASK.md:7's "rank opportunities."

---

❓ **Q7 — What's the minimum evidence bar per pain point?**
The brainstorm file already has a precedent for weak evidence: idea #8 is explicitly labeled "(suy đoán, cần hỏi lại)" rather than dropped.

➡️ Each entry needs: (a) ≥1 public link that is a court verdict, news article, government/legal-advice page, or a quantified complaint pattern — not a single anonymous forum rant; (b) a concrete number where available (VND amount, legal deadline, count of cases/centers); (c) zero names or personally identifying details carried over. If evidence is directional but thin, keep the entry and label it "(suy đoán, cần hỏi lại)" rather than silently dropping it.

Source: IDEAS.md:5 (/Applications/Tuan/brainstorm_ideas/IDEAS.md — "không lưu tên hay thông tin cá nhân," generalized from its original context) + PAIN_POINTS.md:72 (idea #8 labeling precedent).

---

❓ **Q8 — Which source types per industry, given what tonight's scouting already found?**
Ran one exploratory WebSearch per industry plus two on existing competing software, to check the four industries are actually researchable before committing a full pass to them.

➡️ Prioritize by what already surfaced real signal tonight:
- **Cho thuê thiết bị**: court-verdict databases first — already found a real, on-point 2023 commercial-dispute verdict on equipment-rental damage liability (thuvienphapluat.vn, bản án 06/2023/KDTM-ST). Same evidentiary pattern as the original idea #1.
- **Sửa điện máy**: news coverage of fake/predatory warranty centers and surprise "phí kiểm tra, phí test, phí linh kiện phát sinh" charges — the strongest and most numerous hits tonight (VnExpress, Tuổi Trẻ, VietNamNet, Tiền Phong, Kinh tế Đô thị all cover this).
- **Chuyển nhà**: moving companies' own damage-compensation policy pages plus the new Consumer Protection Law 19/2023/QH15 complaint procedure (3-day response window, Competition Commission hotline 1800.6838); still needs one independent complaint example (review site, Facebook group, or a published MOIT case) before counting as "documented," since tonight's hits were mostly moving-company marketing pages.
- **Đặt may**: legal-advice sites (congtyluatacc.vn) describing real "wrong design, refund refused" disputes, backed by Civil Code 2015 + Consumer Protection Law 2023 citations. For the B2B uniform sub-segment, ujc.com.vn's blog content is a vendor's own marketing copy, not neutral evidence — needs an independent complaint source before it counts.

Source: six WebSearch queries run this session (23 Dec 2026): "chuyển nhà làm vỡ hỏng đồ đạc...", "cho thuê thiết bị xây dựng máy móc tranh chấp...", "trung tâm bảo hành sửa điện máy báo giá phát sinh...", "tiệm may đặt may áo dài veston...", plus two competitor-landscape queries.

---

❓ **Q9 — How many pain points per industry, to match the original document's depth?**
The original instruction says "mỗi pain cần có link nguồn" (singular "pain" per item), but two of the original 8 ideas came from one industry (giáo dục → ideas #4 and #5) when the sub-segments were genuinely different.

➡️ One primary pain point per industry, four total, going to a second entry only where sub-segments are genuinely distinct with their own strong source — which applies to đặt may (individual garments vs B2B uniforms, per Q2). Target: 4-5 entries total across the 4 industries, matching the density of the original table.

Source: IDEAS.md:7 ("mỗi pain cần có link nguồn") + PAIN_POINTS.md structure (ideas #4/#5 split precedent, /Applications/Tuan/brainstorm_ideas/PAIN_POINTS.md:51-60).

---

## Round 3 — deliverable boundaries (depends on Round 2: rubric, evidence bar, sourcing settled)

❓ **Q10 — Does tonight's work re-score the original 8 ideas, or only add new rows?**
➡️ Only add new rows for the 4 named industries. TASK.md's scope is explicitly "adjacent industries," not a re-audit of construction/auto repair. Any new finding that would change a competitive read on an old idea gets a note in NOTES.md, not a silent edit to the original file (which is outside this folder anyway, per Q4).

Source: TASK.md:7 (scope statement, "Investigate disputes involving moving services, equipment rentals, appliance repair and tailoring").

---

❓ **Q11 — Should the report test whether the reusable technical core actually fits these 4 industries?**
PAIN_POINTS.md's whole thesis is "lõi kỹ thuật dùng lại được cho 4 ý tưởng đầu," and TASK.md's stated reason for this task is to find markets "beyond construction and automotive repair" for that same core.

➡️ Yes — each industry entry gets one line on whether the 4-step core (ghi bằng chứng → gửi link → bên kia bấm xác nhận → lưu lịch sử không sửa được) applies as-is or needs a variant (e.g., equipment rental needs a condition check at *both* handover and return, not just one capture event). Fit-to-core is a ranking input, not decoration.

Source: PAIN_POINTS.md:9-11 (core-reuse thesis) + TASK.md:11 ("could uncover additional markets beyond construction and automotive repair").

---

❓ **Q12 — What's explicitly out of scope tonight?**
➡️ Out of scope: (a) any code or prototype; (b) real customer interviews — the "hỏi 5 người/5 thầu" validation ritual from PAIN_POINTS.md has no one to interview overnight; (c) a legal opinion on the evidentiary value of a click-to-confirm record — PAIN_POINTS.md idea #1 already flagged "hỏi luật sư về giá trị chứng cứ" and that question stays open here too; (d) pricing beyond a rough ballpark pulled from comparable software found tonight; (e) editing anything outside this task folder.

Source: session rules (no code, stay in folder) + PAIN_POINTS.md:36 (existing "hỏi luật sư" caveat, same open question reapplies).

---

❓ **Q13 — How does the user check the report is good enough, in the morning?**
➡️ Acceptance checklist: every entry has ≥1 working public link + a concrete figure or count; no names or personal data; scored on the same 1-5 × 4-axis rubric and summed; one line on existing competitors found (or "chưa thấy đối thủ qua vài lượt tìm kiếm," matching the original file's caveat about that phrase); one line on core-fit (Q11); thin entries explicitly marked "(suy đoán, cần hỏi lại)" instead of dropped.

Source: derived from Q6, Q7, Q9, Q11 above — self-consistent, no external source needed.

---

## Frontier check

All branches opened by TASK.md and IDEAS.md:7 are now settled: definition, industries/sub-segments, geography, file location, language, rubric, evidence bar, source strategy per industry, entry count, re-scoring boundary, core-fit test, scope cuts, acceptance check. No further prerequisites are unblocked. Frontier is empty — proceeding to SPEC.md.
