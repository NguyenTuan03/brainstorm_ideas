# Grill — Vietnam garage inspection software
23 December 2026 (Vietnam time)

The only supplied project material is TASK.md. Its Ideas candidate 2 note describes a scoped feature-gap research question. There are no quoted customer interviews, build requirements, or prior decisions beyond that note. The following is a self-interview; every question is resolved for this research run.

## Design tree

- Goal and deliverable (Q1–3)
  - Audience and scope (Q4–7)
    - Market inclusion and candidate discovery (Q8–10)
    - Feature definition and evidence thresholds (Q11–15)
    - Pricing and reviews (Q16–20)
      - Vendor-by-vendor evaluation (Q21–33)
        - Synthesis and limitations (Q34–38)
          - Deliverables, verification and stopping rule (Q39–42)

## Round 1 — Root decisions

**Q1. What problem are we investigating?**

Recommendation: establish whether Vietnam-facing workshop software lets staff transmit visual evidence of vehicle condition to customers and obtain authorization before repair. TASK.md identifies this as a concrete potential feature gap, so the unit of analysis is an actual product workflow.

Source: TASK.md, “What should exist by morning” and Ideas candidate 2.

**Q2. Is tonight about building a garage app?**

Recommendation: complete a research scan and decision record. The task is explicitly research and the current instruction forbids code.

Source: TASK.md, Kind: research; current user instruction.

**Q3. What evidence of user preferences can we rely on?**

Recommendation: use the stated market, feature, pricing and review requirements. The project contains only TASK.md, whose Ideas note is brief. No customer segment, purchasing budget, previous product preference or customer interview is supplied.

Source: TASK.md; initial project file inventory.

## Round 2 — Audience and boundaries

**Q4. Who is the comparison intended to serve?**

Recommendation: use an independent passenger-car repair workshop as the reference buyer, while admitting products serving larger shops and chains. This is a reasonable way to compare pricing and a technician-to-customer workflow across vendors.

Source: guess — a user clarification or target-garage interview would settle which workshop size and specialization matter most.

**Q5. Which geographic markets count?**

Recommendation: Vietnam-facing products form the primary comparison. Include exactly three international reference products in a distinct part of the research report, and avoid inferring their sales availability or localization in Vietnam.

Source: TASK.md, Vietnam and 2–3 international players.

**Q6. What constitutes a finished result?**

Recommendation: a dated, sourced Markdown report with a feature and price matrix, review-based flags and a conditional gap conclusion, plus GRILL.md, SPEC.md and NOTES.md. This resolves both the requested planning artifacts and the original morning deliverable.

Source: TASK.md and current user instruction.

**Q7. What activities are authorized?**

Recommendation: public, unauthenticated desk research and Markdown writing in this directory. Product walkthroughs may be read publicly. No accounts, demo logins, vendor outreach, product build, spending, publication or external changes.

Source: current user instruction, unattended-run rules.

## Round 3 — Candidate selection and evaluation framework

**Q8. What counts as software available in Vietnam?**

Recommendation: seek an identifiable product with a public Vietnam-facing offering and a repair-order/quote workflow. Mark pilot status and uncertain ongoing commercial availability explicitly; a localized app listing alone provides limited evidence of local deployment. Exclude generic POS/CRM, consumer marketplaces without garage software and inspection-only products from the principal matrix.

Source: TASK.md; [WEVIKO Garage](https://www.weviko.com/apps/garage); [VC Garage](https://vcgarage.com/).

**Q9. How do we discover candidates and avoid vendor-selection bias?**

Recommendation: search Vietnamese terms (phần mềm quản lý gara ô tô, báo giá kèm ảnh, kiểm tra xe, khách duyệt, video, Zalo, bảng giá) and English DVI terms. Cross-check vendor lists against product pages and search for near matches. Include products with incomplete functionality as comparators.

Source: [QBIS candidate list](https://support.qbis.vn/top-10-phan-mem-quan-ly-gara-o-to-nam-2026/65920909); [CarSoft](https://crmonline.vn/giai-phap-quan-ly-gara-o-to); [Shopmonkey DVI](https://www.shopmonkey.io/product/digital-vehicle-inspection).

**Q10. Which international benchmarks and why?**

Recommendation: Tekmetric, Shopmonkey and AutoLeap. All three publish shop-management plans and documentation covering visual inspections and approval. Independent review listings establish that real users discuss them. No market-share ranking is implied.

Source: [Tekmetric pricing](https://www.tekmetric.com/pricing), [Shopmonkey pricing](https://www.shopmonkey.io/pricing/), [AutoLeap pricing](https://autoleap.com/pricing/), [Tekmetric reviews](https://www.g2.com/products/tekmetric/reviews), [Shopmonkey reviews](https://www.g2.com/products/shopmonkey/reviews), [AutoLeap reviews](https://www.g2.com/products/autoleap/reviews).

**Q11. What is the minimum feature chain?**

Recommendation: staff capture or attach vehicle-condition photos or video to an inspection; the customer receives or opens the findings; the customer approves proposed work in advance; the approval relates to that inspection or its repair estimate. Record each link separately. A quote with inspection photos can qualify at the advertised level if the customer can authorize that quote.

Source: TASK.md; [Tekmetric inspection and sharing workflow](https://support.tekmetric.com/hc/en-us/articles/360037472154-Performing-an-Inspection); [Tekmetric authorization](https://support.tekmetric.com/hc/en-us/articles/4421125978391-Digital-Signatures-Declined-Jobs-Authorization-Process).

**Q12. Must both image and video exist?**

Recommendation: either medium suffices under the explicit “photo or video” wording. Report each separately because documenting motion, sound or intermittent faults may require video.

Source: TASK.md; [Shopmonkey supported inspection attachments](https://support.shopmonkey.io/hc/en-us/articles/38743049848852-Perform-Inspections).

**Q13. What counts as sign-off?**

Recommendation: count customer approval or authorization of proposed repair, whether via a browser link, app or documented electronic action. Internal approval, customer read receipts, inspection acknowledgments without repair authorization and generic status tracking alone do not qualify. Where approval mechanics are unclear, flag that detail.

Source: TASK.md; [Tekmetric customer authorization](https://support.tekmetric.com/hc/en-us/articles/4421125978391-Digital-Signatures-Declined-Jobs-Authorization-Process).

**Q14. Does sign-off have to use a particular channel or legal signature standard?**

Recommendation: channel neutral, with Zalo, SMS, email, web and customer app recorded when documented. A recorded digital approval is sufficient for the functional scan; no legal-validity conclusions. Vietnam-facing SGARA advertises Zalo approval while international products advertise link-based approval.

Source: [SGARA](https://www.qbis.vn/gara); [AutoLeap communication](https://autoleap.com/features/communication/); TASK.md.

**Q15. How can desk research distinguish presence from quality?**

Recommendation: label a documented full workflow, advertised full workflow, partial, or unestablished. Use user experiences separately for execution. A persuasive demo would show customer-visible evidence, approve/decline actions, a recorded authorization and reliable media delivery. Vendor marketing supports advertised capability, while user accounts and help articles strengthen confidence in operation.

Source: [Shopmonkey inspection help](https://support.shopmonkey.io/hc/en-us/articles/38743049848852-Perform-Inspections); [Tekmetric authorization help](https://support.tekmetric.com/hc/en-us/articles/4421125978391-Digital-Signatures-Declined-Jobs-Authorization-Process); [Shopmonkey technician app reviews](https://play.google.com/store/apps/details?hl=en_IN&id=io.shopmonkey.app).

## Round 4 — Pricing and review rules

**Q16. Which prices should be compared?**

Recommendation: list named published tiers in native currency with billing frequency, material seat/setup limitations, and the cheapest tier known to include the relevant feature when documented. Keep annual-billing monthly equivalents distinguishable from monthly subscriptions. Quote-only, unclear or pilot pricing remains labeled as such.

Source: [SGARA pricing](https://www.qbis.vn/bang-gia); [AutoLeap pricing](https://autoleap.com/pricing/).

**Q17. How should stale, promotional and conflicting prices be handled?**

Recommendation: prefer the current official plan table over older PDFs or reseller articles. Record promotion where regular prices are also visible. Preserve current starting prices when exact tier amounts or billing terms are uncertain.

Source: [CarSoft current plan table](https://crmonline.vn/bang-gia-phan-mem-garage-o-to); [older CarSoft quote](https://crmonline.vn/carsoft/CRMOnline_Bao_Gia_CRM_Chuyen_Sau_Garage_oto.pdf); [Open24 pricing](https://open24.vn/gara-oto-xe-may).

**Q18. What earns a weak-execution flag?**

Recommendation: flag specific user-reported problems directly affecting capture, upload, report sharing or approval. Date and contextualize each account and identify any vendor response. A single credible complaint establishes a reported problem, with prevalence and current status unresolved.

Source: [Google Play Shopmonkey for Techs](https://play.google.com/store/apps/details?hl=en_IN&id=io.shopmonkey.app); [Tekmetric Mobile review mirror](https://appshunter.io/ios/app/tekmetric-mobile/id6480447255/reviews).

**Q19. How do we handle sparse Vietnam-facing independent reviews?**

Recommendation: search vendor names and terms for đánh giá, app reviews, inspection and photo/approval problems. Where no relevant independent account surfaces, mark quality unknown. Treat vendor-hosted testimonials as marketing evidence and keep claims of adoption attributed.

Source: search results for SGARA, WEVIKO, Bee AutoCare, CarSoft and VC Garage; [QBIS product page](https://www.qbis.vn/gara).

**Q20. How do we preserve an honest audit trail?**

Recommendation: each matrix row links to primary capability and pricing sources. Review flags link to review pages and distinguish date, product version uncertainty and evidence strength. Record all unsupported decisions as guesses, separately from features whose evidence is missing. Paraphrase source material.

Source: current user instruction; TASK.md.

## Round 5 — Individual vendor decisions

**Q21. SGARA (QBIS)?**

Recommendation: highest-priority local lead. Its Vietnam product page describes customer approval through Zalo and features a vendor-hosted Auto Ranone case claiming photo-bearing pre-repair quotes. The support article describes intake photos and customer-approved quotes becoming repair orders. Treat as advertised photo-based chain, with customer-side media display and recorded decision mechanics requiring validation; video unestablished. Annual tiers 4.8m, 7.2m, 16.8m VND, 5/10/20 accounts. Exact feature-tier gating unclear.

Source: [SGARA product and prices](https://www.qbis.vn/gara); [support article](https://support.qbis.vn/phan-mem-quan-ly-gara-mien-phi-co-nen-dung-khi-nao-tra-phi/66267103).

**Q22. WEVIKO Garage?**

Recommendation: near match in pilot. Staff can attach inspection/exterior photos and send a quote for approval on the customer's phone before repairs. Whether those photos appear in the approval view and whether video is supported remain unestablished. Free pilot, later transaction fees unspecified.

Source: [WEVIKO Garage](https://www.weviko.com/apps/garage).

**Q23. BeeCa Bee AutoCare?**

Recommendation: partial. 360-degree intake/return inspection with photos and customer-accessible inspection link without account are documented; customer approval before work remains unestablished. Quote range 30–80m VND excluding VAT, with installation/support details on page.

Source: [BeeCa garage product](https://beeca.vn/san-pham/phan-mem/gara).

**Q24. GaraBoss?**

Recommendation: partial. Mobile before/after inspection photography and quotes are advertised, with no public evidence located of customer-facing visual reports or approval. Basic (2 users), Professional (8), Enterprise (unlimited) are quote-only.

Source: [GaraBoss](https://garaboss.vn/).

**Q25. CarSoft (CRMOnline)?**

Recommendation: partial. Staff can export a quote and deliver it over a channel such as Zalo. Native inspection visuals and recorded customer approval remain unestablished. Current one-user annual plans 3m/5.5m/8m VND, extra user 1m VND annually.

Source: [CarSoft quote workflow](https://crmonline.vn/phan-mem-bao-gia-sua-chua-o-to); [pricing](https://crmonline.vn/bang-gia-phan-mem-garage-o-to).

**Q26. VC Garage?**

Recommendation: unestablished for the visual approval chain, despite core estimates and Zalo communication. Public free trial is two weeks and paid annual figure is a placeholder.

Source: [VC Garage](https://vcgarage.com/).

**Q27. Open24 Gara?**

Recommendation: include as conventional local pricing comparator. Repair and estimate management documented; visual report/customer sign-off unestablished. Promotional monthly tiers 595k/695k/825k VND, regular 795k/995k/1.295m VND.

Source: [Open24 Gara plans](https://open24.vn/gara-oto-xe-may).

**Q28. Phần Mềm Việt?**

Recommendation: include as another local comparator; inspection forms and repair estimates publicly described, media/sign-off chain unestablished. Monthly Starter 199k, Business 399k, Enterprise 699k VND.

Source: [garage product](https://www.phanmemviet.com.vn/profession/gara-o-to); [pricing](https://phanmemviet.com.vn/product/gara-o-to).

**Q29. AI-Mcar Pro?**

Recommendation: partial. AI-assisted damage analysis from imagery and sending estimates through Zalo/SMS are advertised. Customer-facing inspection media and in-product approval remain unestablished. The modular price table lists 800k VND/month required base and 5m setup; separately advertised annual garage package has different price, so report both as displayed offerings without combining them.

Source: [Mcar Pro plans](https://aimcarpro.com/pricing); [quote workflow](https://aimcarpro.com/blog/phan-mem-bao-gia-sua-chua-o-to).

**Q30. Newway (quanlygara.vn) and other older listings?**

Recommendation: include Newway as a secondary local comparator with customer repair history and cloud monthly subscription described but no published numeric tier or target feature chain established in the reviewed page. Note GEN carCRM and Carus as further leads with incomplete evidence of current feature/pricing rather than creating a market census.

Source: [Newway](https://quanlygara.vn/); [GEN brochure](https://gen.vn/downloads/GEN_carCRM_Gara.pdf#page=13); [Carus channel](https://www.youtube.com/channel/UCiTa8qMHOdV2fyCBwq5doCQ).

**Q31. Tekmetric?**

Recommendation: documented match. Item-level photo/video inspection, report sent with estimate, customer approval and e-signature/audit log established in help docs. Start/Grow/Scale monthly $199/$349/$439; annual-billed monthly equivalents $179/$309/$409; Enterprise quote. Historical app review reports disappearing uploads and text; developer reported subsequent performance improvements. Positive desktop/workflow reviews also exist. Mistake risk remains worth testing on phones.

Source: [inspection help](https://support.tekmetric.com/hc/en-us/articles/360037472154-Performing-an-Inspection); [authorization](https://support.tekmetric.com/hc/en-us/articles/4421125978391-Digital-Signatures-Declined-Jobs-Authorization-Process); [prices](https://www.tekmetric.com/pricing); [app review mirror](https://appshunter.io/ios/app/tekmetric-mobile/id6480447255/reviews); [G2](https://www.g2.com/products/tekmetric/reviews).

**Q32. Shopmonkey?**

Recommendation: documented match. Inspection item photos/videos, customer inspection link and service approvals/e-signatures. Basic/Clever/Genius monthly $239/$399/$499, annual-billed monthly equivalents $215/$359/$449; Basic allows two templates, higher plans unlimited inspections as described. Multi-Shop custom. August 2025 technician-app review describes stalled inspection upload; broader reviews include positive inspection experiences.

Source: [inspection docs](https://support.shopmonkey.io/hc/en-us/articles/38743049848852-Perform-Inspections); [DVI workflow](https://www.shopmonkey.io/product/digital-vehicle-inspection); [estimates](https://www.shopmonkey.io/product/estimates); [prices](https://www.shopmonkey.io/pricing/); [Google Play review](https://play.google.com/store/apps/details?hl=en_IN&id=io.shopmonkey.app); [G2](https://www.g2.com/products/shopmonkey/reviews).

**Q33. AutoLeap?**

Recommendation: advertised match with detailed product documentation. Photos and video attached to shared DVI, estimate link with customer e-signature, standard inspections in Essentials. Monthly $199/$349/$449, annual-billed equivalent $179/$309/$409, Enterprise custom. Dedicated app Elite/Enterprise; technician experience from Pro. Older 2023 user comment wanted easier photo upload via an app; newer app now exists, so historical caveat rather than current weakness.

Source: [communication](https://autoleap.com/features/communication/); [DVI](https://autoleap.com/features/vehicle-inspection/); [pricing](https://autoleap.com/pricing/); [2023 review](https://www.capterra.com/p/216500/Autoleap/reviews/?page=26); [mobile app](https://autoleap.com/features/mobile-app/).

## Round 6 — Interpretations

**Q34. Does the local market have a completely empty feature gap?**

Recommendation: conclude that the evidence rules out a claim of zero competitors: SGARA advertises the essential photo/quote/Zalo chain and WEVIKO has a promising pilot workflow. Public evidence does not establish a mature, reliable, customer-visible photo/video inspection and recorded approval experience across local products. This is a gap in demonstrated execution and documentation.

Source: [SGARA](https://www.qbis.vn/gara); [WEVIKO](https://www.weviko.com/apps/garage); [BeeCa](https://beeca.vn/san-pham/phan-mem/gara).

**Q35. What is the plausible feature opportunity?**

Recommendation: investigate a fast Vietnamese-language mobile inspection flow with item-specific photos and video, a simple customer link compatible with Zalo, itemized cost/approval and a durable approval record. Reliability of uploading and retrieving images matters. Present this as a hypothesis to test, not validated demand.

Source: [Tekmetric authorization](https://support.tekmetric.com/hc/en-us/articles/4421125978391-Digital-Signatures-Declined-Jobs-Authorization-Process); [Shopmonkey app review](https://play.google.com/store/apps/details?hl=en_IN&id=io.shopmonkey.app); [SGARA Zalo workflow](https://www.qbis.vn/gara).

**Q36. What would demonstrate an existing vendor does this well?**

Recommendation: a staff member can capture an inspection item with a photo and optional video, reliably deliver a readable report with a quote to a customer, obtain an explicit acceptance or rejection, and retrieve the authorization against the original job before work starts. Test more than one device/network and quote amendment. This is a future validation protocol, with no arbitrary numeric performance target.

Source: [Tekmetric workflow and audit log](https://support.tekmetric.com/hc/en-us/articles/4421125978391-Digital-Signatures-Declined-Jobs-Authorization-Process); [Shopmonkey upload complaint](https://play.google.com/store/apps/details?hl=en_IN&id=io.shopmonkey.app).

**Q37. Do the published prices establish willingness to pay for this specific feature?**

Recommendation: report pricing as competitor packaging context only. Most prices buy a suite, and the actual willingness to pay for inspection approval depends on shop size, current process, adoption and outcomes.

Source: [SGARA tiers](https://www.qbis.vn/gara); [CarSoft tiers](https://crmonline.vn/bang-gia-phan-mem-garage-o-to); [AutoLeap tiers](https://autoleap.com/pricing/).

**Q38. Can we decide whether to build now?**

Recommendation: leave product investment undecided. The research supports further investigation of demonstrated execution, especially local products. The task does not request demand sizing, business model, technical architecture or a build recommendation.

Source: TASK.md, Kind: research.

## Round 7 — Completion and checks

**Q39. How broad is enough for this scan?**

Recommendation: stop after ten Vietnam-facing product rows spanning the strongest matches and ordinary competitors, plus three international references, and retain further leads. This gives a bounded, practical morning report while acknowledging market coverage is non-exhaustive.

Source: guess — an explicit coverage requirement or independently compiled comprehensive market directory would settle required breadth.

**Q40. What should the morning reader see first?**

Recommendation: list both guesses first, followed by the verdict, comparison tables, execution flags, gap analysis and validation questions. Use English as the language of TASK.md and retain original vendor tier names where helpful.

Source: current user instruction; TASK.md.

**Q41. How do we check the report works?**

Recommendation: ensure every row has local availability evidence or international label, capture/sharing/approval assessment, tier or transparent unknown price, and linked evidence. Ensure every review flag points to a specific complaint and the conclusion acknowledges competing claims.

Source: TASK.md and current user instruction.

**Q42. What is left unresolved at the end?**

Recommendation: local hands-on behavior, video capabilities, exact gating, independent execution reviews, local adoption and current bug status remain evidence gaps. Document them without inventing outcomes. Check artifacts are in the current directory and no code or external action has been taken.

Source: TASK.md; current user instruction; vendor and review evidence in Q21–33.
