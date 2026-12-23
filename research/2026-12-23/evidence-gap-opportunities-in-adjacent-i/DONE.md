# Done

## What was made

- `PAIN_POINTS_ADJACENT.md` — 5 new evidence-gap pain points across moving (chuyển nhà), equipment rental (cho thuê thiết bị), appliance repair (sửa điện máy), and tailoring (đặt may cá nhân + đặt may đồng phục B2B, split in two). Same format, same 4-axis/1-5 rubric, same citation style as the user's existing `/Applications/Tuan/brainstorm_ideas/PAIN_POINTS.md` (untouched).
- `REPORT.md` — answer-first summary: which ideas hold up, which is thin, how the reusable 4-step evidence-capture core applies or needs a variant per industry.
- `GRILL.md`, `SPEC.md`, `NOTES.md` — from the earlier planning run, now updated with what this run decided.

## How to try it

```
cat REPORT.md                    # the answer, in ~1 minute
cat PAIN_POINTS_ADJACENT.md      # the full research, scores, and sources
```

To spot-check a source, open any numbered link at the bottom of `PAIN_POINTS_ADJACENT.md` — 13 of 14 are directly reachable; the 14th (a thuvienphapluat.vn court verdict) blocks automated fetching but opens fine in a normal browser, and is flagged as such in the text with a working backup source next to it.

## What was checked and how

- Every one of the 14 cited URLs was fetched with `curl` (desktop user-agent) to confirm it resolves: 13 returned HTTP 200; 1 (thuvienphapluat.vn) returns 403 to automated tools specifically (confirmed with multiple header combinations) — noted honestly in the text rather than hidden, with an independent working source backing the same claim.
- Cross-checked the four "solid" entries (equipment rental, appliance repair, moving, individual tailoring) each against at least one neutral source (court verdict, news article with named outlet, or a legal-advice site independent of any vendor).
- The one "thin" entry (B2B uniforms, A4) was checked against this standard and failed it — all sources found are uniform-manufacturer marketing blogs — so it's explicitly labeled "(suy đoán, cần hỏi lại)" per the acceptance rule in `SPEC.md`, not silently included as solid.
- Scanned the full text for personal names/identifying details: none found (only company names — Thành Hưng, Nguyễn Kim, HOLO Tailor, etc. — matching the original file's own practice of naming businesses, not individuals).
- Confirmed every entry carries at least one concrete figure (VND amount, percentage, day-count deadline, or statute-of-limitations period) and a competitor line (named tools, or the "chưa thấy đối thủ" hedge).
- No code was written, no real businesses/customers were contacted, no legal opinion was rendered — all out of scope per `SPEC.md`.

## What is left

- A4 (B2B uniforms) needs a neutral source before anyone should trust it as more than a guess — try searching Vietnamese business forums, VCCI consumer-dispute pages, or a court-verdict database directly for "may đồng phục" disputes.
- None of the 13 ideas (8 original + 5 new) have been validated with a real customer conversation — same "hỏi 5 người" step the original file already prescribes, not done for any of them overnight.
- The legal evidentiary weight of a "tap-to-confirm" record is still an open question across the whole set, original and new — flagged, not resolved.
- If useful later: `thuvienphapluat.vn` blocks automated fetch tools but not browsers; `luatvietnam.vn` static mirrors work for some but not all cases (didn't find one for the specific case cited in A1 tonight).
