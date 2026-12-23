# Report: Evidence-gap opportunities in adjacent industries

## Answer

Yes — all four adjacent industries named in the task (chuyển nhà / moving, cho thuê thiết bị / equipment rental, sửa điện máy / appliance repair, đặt may / tailoring) show the same "no shared tamper-evident record" disease already diagnosed in construction and auto repair, and each has at least one publicly documented, Vietnam-sourced example. The research is written up as `PAIN_POINTS_ADJACENT.md` in this folder, in the same format and scored on the same rubric as the user's existing `PAIN_POINTS.md`.

Five entries came out of the four industries (tailoring split into individual garments vs. B2B uniforms, per the reasoning in `GRILL.md` Q2):

| # | Idea | Score /20 | Evidence strength |
|---|---|---|---|
| A1 | Photo handover/return record — equipment rental | 15 | Solid (real court case + law-firm article) |
| A2 | Line-item repair quote approval — appliance repair | 14 | Solid (named fraud pattern, news + ministry warning) |
| A3 | Before/after condition record — moving | 14 | Solid (news article + legal-basis page) |
| A4 | Sample approval + batch sign-off — B2B uniforms | 14 | **Thin — "(suy đoán, cần hỏi lại)"** (vendor marketing only, no neutral source found) |
| A5 | Design confirmation before sewing — individual tailoring | 13 | Solid (legal-advice site, two case descriptions) |

None of the five beats the user's top two existing ideas (17, 16), but A1 (equipment rental) would rank into the "second tier" (15) alongside two of the original eight ideas — it's the strongest find of the night. A4 (uniforms) is flagged thin and should not be trusted as-is; it is built entirely on uniform-manufacturer marketing content, not a neutral source.

Every entry states whether the reusable 4-step core (`ghi bằng chứng -> gửi link -> bên kia bấm xác nhận -> lưu lịch sử không sửa được`) applies as-is or needs a variant — see "Lõi kỹ thuật dùng lại được đến đâu" in `PAIN_POINTS_ADJACENT.md`. Short version: appliance repair and individual tailoring fit the original core almost unchanged; equipment rental and moving need a two-capture-point variant (handover + return / before-loading + after-unloading); B2B uniforms need the deepest variant (multi-stage approval: sample → production batch → delivery lot).

## Evidence

All primary sources, with inline citations, are in `PAIN_POINTS_ADJACENT.md`. Highlights:

- **Equipment rental**: a real 2023 first-instance commercial court verdict on a construction-equipment rental contract dispute (wear-rate clause, 1% deduction for 2-3 months' rental) — [thuvienphapluat.vn](https://thuvienphapluat.vn/banan/ban-an/ban-an-ve-tranh-chap-hop-dong-thue-thiet-bi-xay-dung-so-062023kdtmst-281191). That page blocks automated fetching (HTTP 403 to curl/WebFetch) but is indexed publicly by search engines and opens normally in a browser — flagged honestly in the report rather than silently cited as if verified end-to-end. A second, fully-fetchable source ([luatlongphan.vn](https://luatlongphan.vn/huong-dan-giai-quyet-hop-dong-tranh-chap-thue-gian-giao-xay-dung)) independently confirms the same dispute pattern (scaffolding damage, loss during rental).
- **Appliance repair**: VietNamNet and Kinh tế Đô thị both cover counterfeit "siêu thị điện máy" repair centers that quote inflated prices (2.4 triệu đồng for an unnecessary board replacement; 1.4 triệu đồng for an AC repair that failed again immediately) — confirmed by an official Ministry of Industry and Trade warning.
- **Moving**: Tuổi Trẻ reported a customer losing belongings worth an estimated 15+ triệu đồng with moving company Thành Hưng; a legal-advice site lays out the Civil Code 2015 / Consumer Protection Law 2023 basis, with concrete figures (30-day response window, 0.5% minimum court fee, 3-year statute of limitations).
- **Individual tailoring**: a legal-advice site describes a customer who received an áo dài "completely different from the agreed design" and was refused a refund, with Civil Code 2015 remedies (7–15 day response window, 3-year statute of limitations).
- **B2B uniforms**: only vendor-authored blog content was found (Hoa Tay, Việt Thắng, UJC) — describing a 3% deviation tolerance, 3–7 day complaint windows, and a self-reported "90% of companies get overcharged" claim. No neutral source (news, court case, regulator) confirms this, so the entry is explicitly labeled thin.

Competitor scan: existing Vietnamese software in each space (rental-shop apps like "Sổ Thuê Đồ", warranty-ticket systems like TiHa/EbizWarranty/BlueData, generic moving-company CRM/quote tools, tailor-shop management tools like HOLO Tailor/Cleandy/WPRO) all manage logistics, inventory, or internal tickets — none were found doing the specific "both sides confirm a tamper-evident record" job this product line is built around.

## Open questions

- **A4 (B2B uniforms)** needs a neutral source — press coverage, a business forum, or an actual court case — before it should be trusted as a real, large-scale pain point rather than manufacturer marketing copy.
- No customer interviews were run for any of the five (out of scope for an unattended overnight run, per `SPEC.md`).
- The legal evidentiary value of a "tap to confirm via link" record is still an open question across all 13 ideas (original 8 + these 5) — not resolved here, same caveat the original file already carried for idea #1.
- No detailed pricing research beyond what comparable existing software already shows.
- `thuvienphapluat.vn` blocking automated tools (but not browsers) is worth knowing if anyone automates future research passes against Vietnamese court-verdict databases — `luatvietnam.vn` mirrors are the known workaround, but one wasn't found for this specific case tonight.
