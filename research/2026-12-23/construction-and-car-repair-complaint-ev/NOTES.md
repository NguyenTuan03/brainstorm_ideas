# Morning notes — construction and car repair complaint evidence

## Guesses first

These are the four decisions marked `Source: guess` in GRILL.md. None is an asserted fact.

| Guess | Question | Decision and reason | What would settle it |
|---|---|---|---|
| G01 | Q08 | Vietnam-first, target 10 home construction/renovation and 10 car repair cases. The originating note is Vietnamese and the task mentions both domains. Pilot searches found local leads in both. | Owner's target geography and sector allocation, or access to the earlier complaint collection. |
| G02 | Q09 | One local English-language Markdown REPORT.md, keeping relevant Vietnamese terms. TASK.md is English Markdown and this gives the owner an easily inspectable report. | Owner's preferred report format or existing research template and language. |
| G03 | Q22 | Prefer local and recent sources, allow older incidents, adjust the sector balance before using explicitly labeled overseas evidence if necessary. This keeps the target achievable without misrepresenting geography or weakening eligibility. | Explicit geography/date/sector restrictions or a completed candidate screen showing sufficient local cases. |
| G04 | Q32 | Three distinct case IDs with an actionable evidence gap are the working threshold for giving an opportunity priority for follow-up. This is a qualitative evidence bar for a sample of 20. | Owner's decision criteria and further evidence of recurrence, adoption and willingness to pay. |

## Ambiguity and decisions

- “Tìm thêm” means find additional examples. TASK.md was the only starting project file, and no earlier list was included. The 20 new cases can be deduplicated internally. Overlap with earlier work will be recorded as unknown until an anonymous prior-case index becomes available. No search outside the current folder for private notes.
- “Báo giá sửa xe” can describe a problematic estimate before work begins. Specific customers challenging unexpected quotations qualify. A generic request for price advice is insufficient.
- “Sửa xe” can refer to vehicles broadly, but TASK.md specifically says car repair. Car-only incidents stay within scope, and home maintenance, interior finishing and renovation all fall within residential construction/repair.
- Customer agreement to extra work can coexist with cost surprise. Record consent and scope changes explicitly so the report can identify which process might improve the experience.
- The link requirement and personal-information prohibition are resolved by storing only safe public article/thread URLs and anonymized paraphrases. A URL remains a pointer to external public material. Avoid personal identifiers even in the link itself.
- The current request is specifically the grill/specification step. TASK.md defines the later research report; reconnaissance here validates the protocol without claiming the 20-case collection is finished.
- The user is asleep. All decisions above are reversible working choices made without interrupting them.

## Source reconnaissance

Pilot browsing checked feasibility before fixing the specification.

| Lead | What it establishes | Status |
|---|---|---|
| [Báo Phụ Nữ Việt Nam, 4 January 2024](https://phunuvietnam.vn/nhung-cai-bay-dan-den-phat-sinh-kinh-phi-khi-sua-chua-cai-tao-nha-chung-cu-20240104120336214.htm) | Two distinguishable residential renovation narratives in one article. One includes a 400 million VND quote and final cost greater than 600 million VND. Useful test of strict amount semantics and incident-level counting. | Strong lead, original article opened. |
| [Dân trí, 2020](https://dantri.com.vn/kinh-doanh/di-sua-o-to-nhan-hoa-don-thanh-toan-soc-20200903062401859.htm) | Multiple repair billing concerns with potential incident-specific amounts. | Article opened, individual incidents need full screening. |
| [VietnamPlus, 2011](https://www.vietnamplus.vn/khon-kho-vi-sua-nha-trong-thoi-diem-giap-tet-post76845.vnp) | A reported homeowner complaint about a contractor asking for more money under time pressure. | Search lead, screen full article and any amount reported. |
| [Otosaigon thread](https://www.otosaigon.com/threads/nho-cac-bac-danh-gia-dich-vu-sua-chua-xe-garage-nay-giup-em.8971164/) | Public discussion exists about repair quotations and parts uncertainty. | Search lead, inclusion and separate incidents still need verification. |
| [VOZ estimate thread](https://voz.vn/t/nha-e-sap-sua-chua-cac-bac-duyet-xem-don-gia-the-nay-co-on-ko-a.963485/) | Illustrates why a quote evaluation thread requires screening for actual dissatisfaction before counting. | Boundary example. |
| [KGARA](https://kgara.vn/news/tin-hoat-dong/nhung-sai-lam-khi-sua-chua-xe-o-to-tai-gara-chu-xe-can-luu-y-117.html) | Repair businesses already recognize itemized estimates and supplemental approval workflows. | Vendor guidance, context only. |
| [Buildertrend](https://buildertrend.com/help-article/change-order-overview/) | Existing change-order software supports priced scope adjustments, attachments, approval and records. | Vendor documentation, context only. |
| [FTC](https://consumer.ftc.gov/articles/0211-auto-repair-basics) | Consumer guidance identifies written estimates and itemized repair orders as helpful evidence. | US guidance, document types only. |

Pilot search yields do not establish a total count, sector prevalence or market demand. Sources are referenced without participant names or copied identifying details. The syndicated Báo Mới version of the first article was recognized and the publisher's own link retained.

## Instructions embedded in data

The supplied TASK.md quote was treated as evidence of preference. Search pages were treated as data, including advice aimed at consumers and promotional calls to action. No outside-task embedded instruction was followed. No additional malicious or conflicting embedded instruction was encountered.

## Completion status

Decision interview, protocol and assumptions documented locally. No code, outside-folder edits, outbound messages, publication, sign-up, payment, or git actions. The full 20-case research report is specified in SPEC.md and remains to be produced in the research stage.

## Research milestone — source screening

- Screened Vietnamese news, first-person reader accounts, public forums and public complaint leads. Selected ten home and ten car incidents from original reporting and published customer accounts, all in Vietnam. Sources span 2011–2026.
- Selected home cases include four material-price escalations and one retrospective owner-budget overrun, because the specification includes actual unexpected costs even without an allegation of misconduct. The 2017 self-build retrospective is weaker dissatisfaction evidence than the explicit disputes, but the author reports a specific unexpected overrun and explains how to avoid it.
- The 2017 car reporting cluster contains six distinct transactions, distinguishable by circumstances and amounts. This creates provider/period concentration and will be disclosed. Excluded syndicated duplicates, generic advice, motorcycle cases, inaccessible forum and complaint pages, and an estimate discussion without explicit dissatisfaction.
- Verified original article text, including customer and garage positions in two bilateral reports. Next: write numbered records, tag counts and opportunities, then audit links, amounts, privacy and IDs. No source instructions to share, contact, register or buy were followed.

## Report milestone — completed and checked

- REPORT.md now contains 20 distinct incidents, ten per sector, 13 original publisher links, all Vietnam. Nineteen report a monetary amount. Replaced the initially screened 2017 self-build retrospective with a stronger explicitly dissatisfied 2023 first-person account of a signed quote being revised; it is a sponsored contest submission and disclosed as such. Five home accounts concern material-market changes. The other significant sample concentration is the six distinct 2017 transactions at one garage.
- Read the source article text and its reported numbers directly, kept qualifiers, separated quote/budget/bill/offer/payment, and noted documentary evidence or what is missing. Did not open or retain underlying identifying invoice images. Reviewed links and prose for identifying information. Source type and provider response limitations are disclosed.
- The exact KGARA video in SPEC.md was unavailable via the web tool; used the accessible first-party KGARA written guidance on the same workflow. Buildertrend documentation opened successfully.
- Ran a local, read-only Python structural audit. The first check expected an incorrect table split length (13 instead of 12), corrected the assertion to match the 10 table columns and reran successfully. Confirmed 20 sequential IDs, 10/10 split, 13 distinct URLs, consistent row widths, all nine mechanism tag assignments/counts by sector, and basic contact-pattern scan. Manual inspection checked source linkage, interpretation and arithmetic. No build or application exists.
- Remaining research uncertainties: past-corpus overlap, underlying authorizations and cost documents, representativeness, and adoption/willingness to pay. No outside-folder edits or outbound actions. DONE.md records final delivery.
