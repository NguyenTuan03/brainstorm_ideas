# Construction and car repair complaint evidence — self-interview

23 December 2026. Planning and source reconnaissance.

## Starting evidence

The only project file at the start was TASK.md. It quotes one idea recorded in IDEAS.md on 23 December 2026:

> Tìm thêm 20 lời than công khai về phát sinh khi xây sửa nhà và báo giá sửa xe, ghi link và số tiền, không lưu tên hay thông tin cá nhân

TASK.md describes the desired outcome as 20 distinct public complaints, dispute details, amount where available, links, missing evidence, recurring patterns and product opportunities. No prior sample or session transcript is supplied. The original note is the strongest evidence of preference. Web sources below test feasibility and research decisions.

The questions occur in dependency rounds. Decisions within a round depend only on earlier rounds. A guess is a working choice with no direct evidence for the exact choice. Each has a resolution condition and is collected in NOTES.md.

## Decision tree

- Q01 Research purpose
  - Q05 Unit of observation → Q11 eligibility → Q19 deduplication → Q27 completion audit
  - Q06 Target consumers and domains → Q12 domain boundaries → Q20 classification → Q28 comparisons
  - Q07 Meaning of complaint → Q13 inclusion/exclusion → Q21 contested claims → Q29 interpretation
  - Q08 Geography and sampling → Q14 search plan → Q22 fallback → Q30 limitations
  - Q09 Evidence deliverable → Q15 record schema → Q23 amounts and gaps → Q31 numerical audit
  - Q10 Product opportunity → Q16 evidence of current alternatives → Q24 candidate workflows → Q32 product gate
- Q02 Privacy
  - Q17 source links and minimization → Q25 sensitive-source handling → Q33 privacy audit
- Q03 Execution boundary
  - Q18 access and method → Q26 source verification → Q34 release check
- Q04 Output audience
  - Q09 report structure → Q15 schema → Q27–Q34 verification

## Round 1 — Root objectives and constraints

### Q01. What is the actual decision the research should inform?

Recommend testing whether consumers encounter concrete, costly surprises when buying home construction/renovation and car repair services, and identifying the circumstances in which better evidence could help. The sample should reveal problem shapes and possible workflows. The note specifically asks for complaints, money and links, and TASK.md frames this as customer-pain validation.

Source: TASK.md, “What should exist by morning”, “Why this one” and IDEAS.md quotation.

### Q02. What can we retain about people involved?

Recommend storing only the dispute facts necessary for analysis (sector, generalized event, amount, link, context, publicly visible evidence status). The original note expressly forbids storing names or personal information. Apply that rule equally to consumers and individual providers.

Source: IDEAS.md quotation in TASK.md.

### Q03. Is this a project to build software or a research task?

Recommend completing this self-interview and research protocol first. The specified end product is a research report, with a bounded collection of public complaints. No code is necessary for the research. This planning step uses pilot source checks and defines the report to be produced at the research stage.

Source: TASK.md, “Kind: research” and the current instruction to grill before code.

### Q04. Who reads this, and what should they be able to decide?

Recommend a practical internal report for the idea owner, usable for comparing pain across both sectors and choosing whether an opportunity warrants further investigation. Include evidence gaps beside claims so the owner can verify them.

Source: TASK.md, especially the request for missing evidence and potential product opportunities.

## Round 2 — Scope and shape

### Q05. Does “20 complaints” mean 20 URLs, 20 people, or 20 disputes? (Q01)

Recommend 20 distinct identifiable incidents of a customer experiencing a cost surprise or disagreement. One article can contain several clearly separate customer experiences, such as the two renovations reported by Báo Phụ Nữ Việt Nam. Multiple reports of the same incident count once. The word “distinct” in TASK.md is the controlling requirement.

Source: TASK.md; [Báo Phụ Nữ Việt Nam, renovation reporting](https://phunuvietnam.vn/nhung-cai-bay-dan-den-phat-sinh-kinh-phi-khi-sua-chua-cai-tao-nha-chung-cu-20240104120336214.htm).

### Q06. Are the two sectors equally important, and who counts as a consumer? (Q01)

Recommend including household customers commissioning home construction, repair or renovation and private vehicle owners or users obtaining car repair or maintenance. TASK.md names both domains. The Vietnamese wording specifies home building/repair and vehicle repair quotations, so consumer-facing rather than infrastructure procurement or fleet operations is the appropriate focus.

Source: TASK.md, title and IDEAS.md quotation.

### Q07. What makes an experience a cost complaint? (Q01)

Recommend requiring an explicit customer concern about an unexpected charge, a changed or unclear estimate, undisclosed extra work, an arguably unnecessary repair, or a bill that differs from the expected cost. The complaint can happen before work when a particular unexpectedly high quote is challenged, during work or after payment. Dân trí reports customers unhappy with charges substantially exceeding estimates. That is the core type of evidence.

Source: IDEAS.md quotation in TASK.md; [Dân trí, car repair bills](https://dantri.com.vn/kinh-doanh/di-sua-o-to-nhan-hoa-don-thanh-toan-soc-20200903062401859.htm).

### Q08. Which country and sample allocation should be targeted? (Q01)

Recommend searching for Vietnam-based incidents in Vietnamese first, targeting 10 home construction/renovation and 10 car repair incidents. This supports comparisons and matches the language of the originating note. Both searches produced relevant Vietnamese public sources. Geography and equal quotas are working assumptions because the note does not specify them.

Source: guess — settle by confirming the intended market and preferred sector balance with the owner or obtaining the earlier complaint collection.

### Q09. What form should the report take? (Q03, Q04)

Recommend a single local Markdown report named REPORT.md, containing a guess/limitations section first, a numbered 20-incident table, patterns with case IDs, and product hypotheses. Plain Markdown is inspectable and fits the existing TASK.md context. The filename, format and language are working choices. Use English for analysis to match TASK.md, with Vietnamese concepts preserved when they clarify meaning.

Source: guess — settle with the owner's preferred report language, format or an existing report template.

### Q10. What evidence would make an opportunity worth discussing? (Q01)

Recommend identifying repeated incidents in which earlier disclosure, clearer itemization, documented authorization or a visible running cost might have changed the customer experience. Existing guidance for garages addresses written estimates and approval, and Vietnamese reporting describes vague scopes and incremental renovation charges. This makes those mechanisms reasonable hypotheses for analysis.

Source: [KGARA, repair process guidance](https://kgara.vn/news/tin-hoat-dong/nhung-sai-lam-khi-sua-chua-xe-o-to-tai-gara-chu-xe-can-luu-y-117.html); [Báo Phụ Nữ Việt Nam](https://phunuvietnam.vn/nhung-cai-bay-dan-den-phat-sinh-kinh-phi-khi-sua-chua-cai-tao-nha-chung-cu-20240104120336214.htm).

## Round 3 — Collection design

### Q11. What is the minimum acceptable observation? (Q05, Q07)

Recommend requiring a public source describing an actual, distinguishable customer incident and a cost-related concern. Each observation must support an understandable anonymized paraphrase and have a usable direct link. A monetary figure is desirable but optional under TASK.md. A general claim that hidden fees occur without a particular incident supplies context only.

Source: TASK.md, requirements for distinct complaints, amounts where available and source links.

### Q12. Which adjacent disputes belong? (Q06)

Recommend including residential new builds, interior finishing, repairs and renovations, as well as car mechanical, collision and maintenance work when unexpected customer cost is at issue. Include insurance-related repair only if a particular consumer disputes an estimate or unexpected out-of-pocket amount. Exclude motorbike-only work, home purchase price, rent, large public/commercial construction, pure delay and quality disputes with no cost complaint. The task says home construction and car repair. The note's “sửa xe” could include other vehicles in a different context, but TASK.md identifies cars.

Source: TASK.md title, morning requirements and IDEAS.md quotation.

### Q13. Do changed customer preferences and genuine hidden damage qualify? (Q07)

Recommend including either when the customer expresses a concrete cost surprise. Tag customer-requested upgrades, discovered damage and provider-proposed extras separately, with consent unknown when the source is silent. Routine budget planning, generic advice, marketing examples and an ordinary high price without a described customer concern are excluded. One renovation source describes customer-agreed upgrades with a substantial final bill, illustrating why surprise can occur even with consent.

Source: [Báo Phụ Nữ Việt Nam](https://phunuvietnam.vn/nhung-cai-bay-dan-den-phat-sinh-kinh-phi-khi-sua-chua-cai-tao-nha-chung-cu-20240104120336214.htm); [3A, auto estimate guidance](https://3a.vn/cam-nang/doc-bao-gia-sua-xe-o-to).

### Q14. Where and how should the search run? (Q08, Q06)

Recommend Vietnamese news, publicly readable automotive/homeowner forums and published consumer complaints, using several query families for each sector. Start with “xây nhà phát sinh chi phí”, “sửa nhà đội giá nhà thầu”, “phát sinh hợp đồng xây nhà”, “gara báo giá phát sinh”, “sửa ô tô hóa đơn sốc”, “gara tự ý thay phụ tùng”. Try neutral variants including “chi phí ngoài dự toán”, “phí chẩn đoán”, “báo giá sửa xe quá cao”. Follow original reporting when syndicated. Public complaints and concrete customer stories are countable. Advice pages can support only background. Pilot searches returned Báo Phụ Nữ Việt Nam, VietnamPlus, Dân trí and Otosaigon.

Source: [Báo Phụ Nữ Việt Nam](https://phunuvietnam.vn/nhung-cai-bay-dan-den-phat-sinh-kinh-phi-khi-sua-chua-cai-tao-nha-chung-cu-20240104120336214.htm); [VietnamPlus](https://www.vietnamplus.vn/khon-kho-vi-sua-nha-trong-thoi-diem-giap-tet-post76845.vnp); [Dân trí](https://dantri.com.vn/kinh-doanh/di-sua-o-to-nhan-hoa-don-thanh-toan-soc-20200903062401859.htm); [Otosaigon](https://www.otosaigon.com/threads/nho-cac-bac-danh-gia-dich-vu-sua-chua-xe-garage-nay-giup-em.8971164/).

### Q15. What exactly should each record contain? (Q05, Q09)

Recommend a case ID; sector; publication year/date when given; country; source type; brief anonymous account of the dispute; original estimate/budget, revised or final amount, amount in dispute or extra, currency and qualifier; stage and consent status; mechanism tags; evidence visible; specific missing evidence; dispute outcome if reported; direct public link. Keep an explicit “not reported” for absent values. This schema implements TASK.md's requested facts and evidence gaps. The original and final amount are needed to understand what a reported difference means.

Source: TASK.md; [Báo Phụ Nữ Việt Nam](https://phunuvietnam.vn/nhung-cai-bay-dan-den-phat-sinh-kinh-phi-khi-sua-chua-cai-tao-nha-chung-cu-20240104120336214.htm).

### Q16. Are existing solutions already addressing this? (Q10)

Recommend acknowledging that some software already has related functions. Buildertrend documents construction change orders with priced scope, attachments and approval. KGARA publishes workflows for repair quotes. Their existence establishes prior solutions and makes a broad “nobody solves this” conclusion unsupportable. Research should look for friction in using or accessing such capabilities in the target consumer context.

Source: [Buildertrend change order documentation](https://buildertrend.com/help-article/change-order-overview/); [KGARA quote workflow demonstration](https://www.youtube.com/watch?v=7Qrr-7J6zXY).

### Q17. How can links be retained without collecting personal information? (Q02)

Recommend retaining publisher article or thread URLs with neutral paths, stripped of tracking parameters and personal identifiers where possible. Use the case ID as the link label. Omit names, usernames, contact information, vehicle plates, addresses, exact personal location, account IDs, images, vehicle identifiers and raw quotes that could identify the individual. A link permits verification at the public source, so the report is minimized rather than guaranteed anonymous. If a link intrinsically includes personal information, choose another public neutral URL for the same incident or omit the incident.

Source: TASK.md, explicit link requirement and prohibition on storing names or personal information.

### Q18. What collection operations are authorized? (Q03)

Recommend read-only public web research with local Markdown writing, no private accounts, paywall bypass, file downloads containing personal details, automation needing access credentials, external contact, money, deployments or publication. Search queries should use dispute phrases rather than the identities of participants. Keep all work in this folder.

Source: current unattended-run rules and TASK.md.

## Round 4 — Edge cases and reasoning

### Q19. How will duplicate stories or repeated comments be recognized? (Q05, Q11, Q14)

Recommend checking the sector, event description, timing, amount sequence and original reporting. Use these transient cues to compare candidate incidents. Unique link count need not equal unique case count. A syndicated article, later update, or repeated comment concerning the same transaction supports a single case. Separate transactions mentioned in one source count individually only when distinguishable without retaining personal information. If distinction is uncertain, merge or omit.

Source: TASK.md, “20 distinct public complaints”; [Báo Phụ Nữ Việt Nam](https://phunuvietnam.vn/nhung-cai-bay-dan-den-phat-sinh-kinh-phi-khi-sua-chua-cai-tao-nha-chung-cu-20240104120336214.htm).

### Q20. What recurring mechanisms should be coded, and how? (Q12, Q13)

Recommend seed tags: unclear original scope/itemization, additional work or missed items, hidden condition, material/parts substitution or upgrade, disputed diagnosis/repair necessity, undisclosed price or labor fee, variable unit price/quantity, and approval/timing confusion. Assign multiple tags when supported and add a clearly defined tag if a new mechanism appears. Keep discovery stage (quote, during work, final bill) distinct from mechanism. Renovation reporting and garage guidance provide concrete examples of these mechanisms.

Source: [Báo Phụ Nữ Việt Nam](https://phunuvietnam.vn/nhung-cai-bay-dan-den-phat-sinh-kinh-phi-khi-sua-chua-cai-tao-nha-chung-cu-20240104120336214.htm); [Dân trí](https://dantri.com.vn/kinh-doanh/di-sua-o-to-nhan-hoa-don-thanh-toan-soc-20200903062401859.htm); [KGARA](https://kgara.vn/news/tin-hoat-dong/nhung-sai-lam-khi-sua-chua-xe-o-to-tai-gara-chu-xe-can-luu-y-117.html).

### Q21. What if the customer is mistaken, the provider responds, or a claim sounds like fraud? (Q11, Q13)

Recommend attributing allegations and disagreement to the source, preserving provider response and reported resolution when available in anonymous summary. A documented customer account supports the existence of a complaint. A conclusion about fault requires additional evidence. Treat a hidden condition or authorized scope change as a plausible explanation when described and leave the status unknown otherwise. The task explicitly requests missing evidence.

Source: TASK.md; [Dân trí](https://dantri.com.vn/kinh-doanh/di-sua-o-to-nhan-hoa-don-thanh-toan-soc-20200903062401859.htm).

### Q22. What if ten qualified incidents cannot be found in one sector or Vietnam? (Q08, Q14)

Recommend exhaust varied public Vietnamese search terms and source types first. If needed, vary the 10/10 split while preserving both domains and disclose actual counts. If qualified Vietnamese evidence remains insufficient, include clearly labeled overseas cases to reach 20, with comparisons by geography. If even that is insufficient, report the actual verified count and shortfall honestly. No date cutoff is specified, so prefer recent material while allowing older relevant incidents and recording available dates.

Source: guess — settle with an explicit market, date range and sector quota from the owner, or a completed candidate screen demonstrating sufficient domestic material.

### Q23. How should missing money and supporting documentation be recorded? (Q15, Q21)

Recommend separate estimate, revised quote, billed, paid and disputed amounts where available. Preserve currency, range, inequality and approximation. Calculate a difference only when baseline and later value refer to the same transaction and compatible scope, explicitly label it and preserve lower bounds. Never treat a disputed charge as a payment. Record whether evidence is described, visible, or unreported and identify the missing item that would clarify the dispute (signed scope, estimate revisions, breakdown, authorization, diagnosis/photo explanation, invoice, payment or response). Do not copy attachments.

Source: TASK.md; [FTC consumer guidance on auto estimates and repair orders](https://consumer.ftc.gov/articles/0211-auto-repair-basics) (document types only, not a claim about Vietnamese law); [Báo Phụ Nữ Việt Nam](https://phunuvietnam.vn/nhung-cai-bay-dan-den-phat-sinh-kinh-phi-khi-sua-chua-cai-tao-nha-chung-cu-20240104120336214.htm).

### Q24. What candidate products are plausible, and what would falsify them? (Q10, Q16)

Recommend considering three provisional mechanisms: (a) an itemized baseline and estimate comparison, (b) a change request showing reason, cost, new running total and recorded customer decision before work, and (c) a privacy-minimized timeline that reconciles agreed work with a final bill. A candidate is weakened when disputes mainly concern genuine cost volatility with informed consent, when an existing workflow already meets the need, when customers cannot obtain supporting details, or when providers have no reason to participate. The first two mechanisms appear in incumbent tools and repair guidance. These are hypotheses for matching to observed cases.

Source: [Buildertrend](https://buildertrend.com/help-article/change-order-overview/); [KGARA](https://kgara.vn/news/tin-hoat-dong/nhung-sai-lam-khi-sua-chua-xe-o-to-tai-gara-chu-xe-can-luu-y-117.html); [FTC auto repair guidance](https://consumer.ftc.gov/articles/0211-auto-repair-basics).

### Q25. What if supporting evidence contains sensitive details or the source includes names? (Q17, Q18)

Recommend a short paraphrase of the cost issue, retaining only the necessary money and neutral case descriptors from a source with a safe URL. Do not copy screenshots, documents, comments, profile links or identifiers. Omit a whole incident if its useful facts cannot be recorded under the privacy constraint. Keep evidence gaps specific but avoid precise identifying details, even if the source is public.

Source: IDEAS.md quotation in TASK.md; current unattended-run rules.

### Q26. Is there proof that the proposed method can find real cases? (Q11, Q14, Q18)

Recommend opening the actual source and inspecting incident text before counting it. Pilot checks found a renovation report with separate customers, including a quoted 400 million VND and final cost over 600 million VND, and car repair reporting with multiple bill complaints. These demonstrate viable leads, while an advice article and a pre-work forum estimate request demonstrate candidates that require eligibility screening. The pilots establish feasibility of finding some cases, pending full screening of 20.

Source: [Báo Phụ Nữ Việt Nam](https://phunuvietnam.vn/nhung-cai-bay-dan-den-phat-sinh-kinh-phi-khi-sua-chua-cai-tao-nha-chung-cu-20240104120336214.htm); [Dân trí](https://dantri.com.vn/kinh-doanh/di-sua-o-to-nhan-hoa-don-thanh-toan-soc-20200903062401859.htm); [VOZ pre-work estimate question](https://voz.vn/t/nha-e-sap-sua-chua-cac-bac-duyet-xem-don-gia-the-nay-co-on-ko-a.963485/).

## Round 5 — Acceptance and consequences

### Q27. How do we verify the count and evidence quality? (Q19, Q26)

Recommend a manual final pass across every numbered case C01–C20. Confirm each link opens without private access, source supports its anonymous paraphrase, an actual cost complaint is present, and repeat reports have been reconciled. Record source type and whether underlying documents were available. Do not inflate confidence because the same account appears across multiple publications.

Source: TASK.md, distinctness, public links and missing-evidence requirements.

### Q28. How should patterns be compared between sectors? (Q20, Q22)

Recommend report counts with actual denominators for each mechanism and sector, link each count to case IDs, indicate multi-tag overlap, and identify observed cross-sector similarities and sector-specific differences. Compare process patterns before monetary magnitudes. Different project costs and the potential geography mix make direct pooled monetary comparisons unhelpful.

Source: TASK.md, request for recurring patterns across two distinct sectors; Q20 tagging decisions in GRILL.md.

### Q29. What inference can 20 public complaints support? (Q21, Q24)

Recommend drawing qualitative conclusions about observed problems, documentation gaps and candidate interventions. A complaint-selected sample supplies neither the population of all jobs nor the rate of surprises, verified loss or willingness to pay. Keep counterexamples in the discussion when customers knowingly agreed to changes or plausible necessity is reported. Do not infer market size or prevalence from this sample.

Source: TASK.md defines a complaint-only collection; Q11 eligibility in GRILL.md.

### Q30. How do we handle temporal bias, publication bias and absent prior work? (Q22, Q26)

Recommend disclosing the search date, query families, source-type and geography breakdown, publication-year range, any quota fallback and number of cases with unknown money or missing supporting documents. “Tìm thêm” implies additional examples, but no prior corpus was available in the folder. Verify distinctness within the new collection and disclose that external overlap cannot be checked. Preserve the note's demand for 20 additional cases as an aspiration pending access to a privacy-safe prior case index.

Source: IDEAS.md quotation in TASK.md; initial folder inspection (TASK.md only).

### Q31. What numerical checks are required? (Q23)

Recommend checking every figure against the source, preserving monetary type and exact or qualified value. For a 400 million VND baseline and a final greater than 600 million VND, the increase is greater than 200 million VND and 50% if the reported baseline is comparable. A stated contingency is a budget reserve, not the starting quotation. Avoid summing estimates, disputed amounts, costs and payments as if they were homogeneous losses. Use “not reported” with denominators.

Source: [Báo Phụ Nữ Việt Nam](https://phunuvietnam.vn/nhung-cai-bay-dan-den-phat-sinh-kinh-phi-khi-sua-chua-cai-tao-nha-chung-cu-20240104120336214.htm); TASK.md.

### Q32. What is the decision rule for ranking product opportunities? (Q24, Q28, Q29)

Recommend prioritizing a candidate for follow-up when at least three distinct eligible cases exhibit the relevant mechanism and a specific available or missing piece of evidence could be addressed by that workflow. Show counts, case IDs, affected buyer/provider roles, timing, incumbent alternatives, assumptions and reasons for lower confidence. Rank provisionally by recurrence and evidence-actionability, using severity as context, without a numeric market score. A common cross-sector pattern can justify exploring a shared workflow while retaining separate domain needs. Three is a working threshold for this small discovery sample.

Source: guess — settle with the owner's evidence bar for product exploration and later research on frequency, practical adoption and willingness to pay.

### Q33. How is the privacy requirement checked at delivery? (Q25, Q27)

Recommend rereading each record, link and passage for names, usernames, contact details, personal URLs, address fragments, identifiers, copied media or overly distinctive personal details. Check that the case is still understandable after any redaction. Review notes and summary too. If the source cannot be linked safely, replace the case. Keep only the local minimized report.

Source: IDEAS.md quotation in TASK.md and the unattended-run rules.

### Q34. When is this planning step complete, and when is the eventual research report complete? (Q27–Q33)

Recommend completing this step with GRILL.md (decision tree and interview), SPEC.md (agreed protocol and acceptance tests) and NOTES.md (guesses, ambiguity and source reconnaissance). The research stage completes only when the intended report has 20 eligible, verified, distinct cases, with both sectors represented, required fields, case-grounded findings, product hypotheses and limitations; any shortfall is explicit. The user asked to perform the grill and write the specification in this step. No collection is represented as already complete.

Source: TASK.md and current user's explicit instructions.

## Closure

All branches in the decision tree end in an acceptance or interpretation decision. Known assumptions G01–G04 are enumerated first in NOTES.md and must be repeated first in the research report. The report remains the specified outcome of the subsequent evidence-collection stage. No software implementation is needed.
