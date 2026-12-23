# Vietnam car garage software — visual inspection and customer approval
Research snapshot, 23 December 2026

## Answer

- **SGARA is the strongest local competitor found.** Its vendor-hosted Auto Ranone case describes quotes with vehicle photos before work; SGARA also advertises approval through Zalo and a workshop order workflow. Pricing starts at VND 4.8 million annually. The customer view, approval record, supported media formats and lowest qualifying plan need direct validation. [SGARA](https://www.qbis.vn/gara), [workflow description](https://support.qbis.vn/phan-mem-quan-ly-gara-mien-phi-co-nen-dung-khi-nao-tra-phi/66267103).
- **WEVIKO is a close potential competitor in pilot.** Its public workflow covers photos during inspection and customer approval of a quote by phone before repair. Whether the customer sees the photos inside the approval journey is unclear. The pilot is free. [WEVIKO Garage](https://www.weviko.com/apps/garage), [customer-side workflow](https://www.weviko.com/apps/car).
- **BeeCa exposes inspection photos via a customer link.** Public documentation establishes the customer-facing inspection record; electronic pre-repair approval remains unclear. [BeeCa](https://beeca.vn/san-pham/phan-mem/gara).
- **Tekmetric, Shopmonkey and AutoLeap already offer photo/video digital vehicle inspections (DVI) and digital repair approval** and provide concrete comparison workflows. Some users report technician-app upload issues with Tekmetric and Shopmonkey. [Tekmetric inspection guide](https://support.tekmetric.com/hc/en-us/articles/360037472154-Performing-an-Inspection), [Shopmonkey inspections](https://www.shopmonkey.io/product/digital-vehicle-inspection), [AutoLeap inspections](https://autoleap.com/features/vehicle-inspection/), [Tekmetric App Store reviews](https://apps.apple.com/us/app/tekmetric-mobile/id6480447255?platform=watch&see-all=reviews), [Shopmonkey Google Play reviews](https://play.google.com/store/apps/details?hl=en_NZ&id=io.shopmonkey.app).

**Market gap verdict.** There is evidence of local photo-based approval functionality. The remaining opening is a demonstrably reliable, easy-to-use, customer-visible inspection with rich photo/video evidence, an itemized estimate and retrievable authorization before repair. No Vietnam-facing product in this public scan establishes the entire video workflow or independently corroborated execution quality. The existence of other capable vendors remains an open question. [SGARA](https://www.qbis.vn/gara), [WEVIKO](https://www.weviko.com/apps/car), [BeeCa](https://beeca.vn/san-pham/phan-mem/gara).

## Assumptions

1. **Reference buyer (GRILL Q4).** Assumed an independent passenger-car repair workshop as the reference buyer, while including chain-capable software. A target-garage interview or user clarification would settle which size and specialization matter.
2. **Coverage (GRILL Q39).** Assumed ten Vietnam-facing offerings and three international benchmarks provide a useful initial scan. An explicit list of required vendors or comprehensive market directory would settle coverage.

## Method and interpretation

The project brief is [TASK.md](TASK.md). Searches combined Vietnamese terms for workshop management, inspection, images, video, Zalo, approval and pricing with English terms for DVI and app/user reviews. Vendor product pages and help documentation establish advertised capabilities and prices; reviews establish individual user experience. This is a non-exhaustive public desk scan with no account access or hands-on tests. During the final source audit, the WEVIKO Garage page could not be reopened directly; the earlier research is retained and the vendor’s [customer-side product page](https://www.weviko.com/apps/car) corroborates quote and line-item approval. The garage-side inspection-photo claim and future fee details remain provisional. The AI-Mcar Pro pricing page also could not be reopened during the audit; its earlier recorded prices are provisional. See [NOTES.md](NOTES.md) for the audit log and [SPEC.md](SPEC.md) for the scope.

A qualifying workflow requires staff to attach photos or video to inspection findings, deliver those findings to the customer, and obtain explicit approval of the associated repair before work. A quote bearing inspection photos may qualify. Email, SMS, Zalo, app or browser link are valid delivery channels. Approving the repair estimate is sufficient even if the inspection has a separate acknowledgment. Internal approval, status tracking or a generic ability to send estimates alone establishes only part of the workflow.

Evidence labels:

- **Documented** — the chain is described in substantive procedural or product documentation.
- **Advertised** — a vendor claims the chain; customer experience and recordkeeping remain to be checked.
- **Partial** — one or more stages are evidenced, and at least one required link is unclear.
- **Unestablished** — the public material reviewed does not establish the target workflow.

Question marks in a row mean unestablished, rather than verified absence. “No flag found” means no feature-specific user complaint located in this run and conveys no quality rating.

## 1. Vietnam-facing workshop software

All prices below are VND. “m” means million and “k” means thousand. Published offers may vary with seats, implementation and date.

| Product | Photo / video | Send findings and obtain customer approval before repair | Assessment | Published pricing | Evidence |
|---|---|---|---|---|---|
| **SGARA (QBIS)** | Photo yes; video ? | Photo-bearing quote described in vendor-hosted Auto Ranone case, approval via Zalo; support describes approved quote becoming repair order. Exact customer display and recording mechanism ? | **Advertised**, strongest lead | Starter 4.8m/year (5 accounts); Growth 7.2m/year (10); Pro chuỗi 16.8m/year (20); enterprise quote above 20. Approval feature tier ? | [Product and pricing](https://www.qbis.vn/gara), [workflow](https://support.qbis.vn/phan-mem-quan-ly-gara-mien-phi-co-nen-dung-khi-nao-tra-phi/66267103), [QBIS plans](https://www.qbis.vn/bang-gia) |
| **WEVIKO Garage** | Photo yes; video ? | Inspection photos associated with job; quote approved on customer phone before repair. Customer visibility of inspection photos ? | **Partial, near match**; pilot | Free pilot; future payment-platform fees promised but amount and paid tiers undisclosed | [Garage product](https://www.weviko.com/apps/garage), [customer-side item approval](https://www.weviko.com/apps/car) |
| **BeeCa (Bee AutoCare)** | Intake/return photos yes; video ? | Customer can view inspection via account-free link; estimate creation supported; pre-repair customer approval ? | **Partial** | Indicative project range 30–80m, excluding VAT; tier/cost breakdown undisclosed | [Product and indicative price](https://beeca.vn/san-pham/phan-mem/gara) |
| **GaraBoss** | Before/after mobile photos yes; video ? | Quotes and job photos available; customer inspection sharing and sign-off ? | **Partial** | Basic (Cơ Bản, 2 users), Professional (Chuyên Nghiệp, 8 users), Enterprise (Doanh Nghiệp, unlimited users); all quote-only. Feature gating unclear | [Product](https://garaboss.vn/) |
| **CarSoft (CRMOnline)** | Photo ?; video ? | Exported quote may be sent via Zalo; native visual report sharing and recorded approval ? | **Partial** | Basic 3m/year; Recommended 5.5m/year; Advanced 8m/year; 1 user each, extra user 1m/year; VAT included; on-premise quote | [Quote workflow](https://crmonline.vn/phan-mem-bao-gia-sua-chua-o-to), [current tiers](https://crmonline.vn/bang-gia-phan-mem-garage-o-to) |
| **AI-Mcar Pro** | Images for AI damage analysis; video inspection ? | Estimate distribution by Zalo/SMS advertised; customer-facing visual findings and repair authorization ? | **Partial** | Modular required core 800k/month; mandatory setup/training 5m. Inventory +200k/month, AI technical +400k/month, CRM +400k/month promotional, GPS/KPI +450k/month promotional. Separately displayed annual garage offer 3m (listed against 3.9m); package equivalence unclear. | [Pricing](https://aimcarpro.com/pricing), [quote workflow](https://aimcarpro.com/blog/phan-mem-bao-gia-sua-chua-o-to) |
| **VC Garage** | Photo ?; video ? | Estimates and customer messaging documented; inspection media delivery and customer authorization ? | **Unestablished** | 2-week trial; paid annual package displays an unspecified amount | [Product and pricing](https://vcgarage.com/), [Vietnam product context](https://vcgarage.com/ve-vc-garage/) |
| **Open24 Gara** | Photo ?; video ? | Repair, contracts, estimates and SMS/email marketing; visual inspection delivery and customer authorization ? | **Unestablished** | Tiết kiệm 595k/month (regular 795k, 3 users); Tiêu chuẩn 695k (regular 995k, 6 users); Nâng cao 825k (regular 1.295m, 15 users); one branch per listed plan | [Product and tiers](https://open24.vn/gara-oto-xe-may) |
| **Phần Mềm Việt** | Photo ?; video ? | Inspection forms and customer quotes described; visual report delivery and native approval ? | **Unestablished** | Starter 199k/month; Business 399k; Enterprise 699k; price can vary by platform, shops and warehouses | [Product](https://www.phanmemviet.com.vn/profession/gara-o-to), [Nov 2026 pricing](https://phanmemviet.com.vn/product/gara-o-to) |
| **Newway (quanlygara.vn)** | Photo ?; video ? | Customer access to repair history and quote management described; visual inspection sharing and pre-repair approval ? | **Unestablished** | Monthly subscription described; tier amounts unestablished | [Product](https://quanlygara.vn/) |

### Local execution evidence

Targeted searches for SGARA, WEVIKO, BeeCa/Bee AutoCare, CarSoft and VC Garage user reviews and inspection issues surfaced product material and vendor testimonials but no substantive independent review specifically establishing the success or failure of the visual approval chain. The other local rows also have no direct user-review evidence in this scan. **Every local product remains execution-quality unknown.** In particular, a pilot, an omission from a brochure and a vendor testimonial cannot establish reliability.

SGARA's vendor reports more than 100 workshops and 20,000 vehicle visits per month. This is a vendor-reported adoption indicator, useful for identifying a candidate to validate. It does not measure inspection use or customer approval success. [SGARA](https://www.qbis.vn/gara).

Additional discovery leads include [GEN carCRM](https://gen.vn/downloads/GEN_carCRM_Gara.pdf#page=13), whose brochure describes customer confirmation in its repair flow; [Carus Gara](https://www.youtube.com/channel/UCiTa8qMHOdV2fyCBwq5doCQ), with older product walkthroughs; and [TOPSOFT](https://topsoft.vn/sanpham/baohanhsuachua), with a repair workflow offering. Current visual approval and tier details were not established in this scan. These are leads for extending coverage.

## 2. Major international benchmarks

USD prices per month. The three are international references; Vietnam sales eligibility, local language, SMS routing, payment support and pricing have not been verified.

| Product | Media and staff workflow | Customer sign-off | Public pricing and feature gating | Evidence |
|---|---|---|---|---|
| **Tekmetric** | **Documented** photo and video per inspection item; phone, tablet or desktop; annotated photos; share the inspection or send it alongside the estimate | Customer receives text/email link to inspect findings and approve jobs; digital signature and approval audit log documented | Start $199 monthly ($179 annual-billed equivalent); Grow $349 ($309); Scale $439 ($409); Enterprise custom. DVI and digital approval listed in plan comparison; exact limits should be confirmed | [Inspection help](https://support.tekmetric.com/hc/en-us/articles/360037472154-Performing-an-Inspection), [authorization help](https://support.tekmetric.com/hc/en-us/articles/4421125978391-Digital-Signatures-Declined-Jobs-Authorization-Process), [pricing](https://www.tekmetric.com/pricing) |
| **Shopmonkey** | **Documented** photo/video inspections on mobile/web, per-item attachments and notes; help lists supported MP4 up to 50 MB | Shared inspection link with review and service approval; estimates support e-signatures and authorization history | Basic $239 monthly ($215 annual-billed equivalent); Clever $399 ($359); Genius $499 ($449); Multi-Shop custom. Basic includes 2 DVI templates; Clever+ lists unlimited DVI. | [Inspection help](https://support.shopmonkey.io/hc/en-us/articles/38743049848852-Perform-Inspections), [DVI workflow](https://www.shopmonkey.io/product/digital-vehicle-inspection), [estimates](https://www.shopmonkey.io/product/estimates), [pricing](https://www.shopmonkey.io/pricing/), [billing context](https://www.shopmonkey.io/espanol) |
| **AutoLeap** | **Advertised and detailed** photo/video inspection attachments with checklists; report delivered to customer | Estimate text link supports digital approval and e-signatures; vendor describes retaining inspection and customer response | Essentials $199 monthly ($179 annual-billed equivalent, 3 users); Pro $349 ($309, 5 users); Elite $449 ($409, unlimited); Enterprise custom. Standard DVI and media included in all plans; technician experience from Pro, dedicated mobile app from Elite, next-gen DVI Elite+ | [DVI workflow](https://autoleap.com/features/vehicle-inspection/), [communication & approval](https://autoleap.com/features/communication/), [plans](https://autoleap.com/pricing/) |

### User review flags

| Vendor | Directly relevant reported pain point | Counterevidence / caveat | Flag |
|---|---|---|---|
| **Tekmetric** | An App Store reviewer named Super good auto tech (displayed as one day before indexing, approximately three months before this audit) reports that even short videos repeatedly fail to upload and sometimes disappear, forcing recapture. An older review reproduced by a review mirror reports lost media and text. | Review mirror records developer saying two subsequent versions addressed performance. A 7 May 2025 App Store reviewer, Dieseldavid.Com, describes successful photo/video inspections from the mobile app. G2 also contains positive inspection feedback. Current app behavior remains unverified. | **Historical mobile execution concern**. Test current version and web fallback. [Direct App Store reviews](https://apps.apple.com/us/app/tekmetric-mobile/id6480447255?platform=watch&see-all=reviews), [older review mirror](https://appshunter.io/ios/app/tekmetric-mobile/id6480447255/reviews), [G2](https://www.g2.com/products/tekmetric/reviews) |
| **Shopmonkey** | Google Play reviewer Dominic Clark (22 Aug 2025) reported inspection media getting stuck in processing or at zero-percent upload, sometimes appearing under another inspection tab. | On 11 September 2025, the developer acknowledged that uploads were failing for some shops and said fixes would be released in stages. G2 contains a December 2025 positive review describing easier inspection data entry and report sharing. A current recurrence or incidence rate is unestablished. | **Historical mobile execution concern**, based on direct public store review. [Google Play](https://play.google.com/store/apps/details?hl=en_NZ&id=io.shopmonkey.app), [G2](https://www.g2.com/products/shopmonkey/reviews) |
| **AutoLeap** | A 2023 Capterra reviewer wanted an app to make photo uploads easier; the same review page includes positive feedback on sharing picture/video inspection reports. | AutoLeap now publishes a dedicated mobile app, with plan gating. The old absence of an app is not a verified current defect. | **Historical limitation, current feature-specific weakness unestablished**. Validate mobile plan and reliability. [Capterra](https://www.capterra.com/p/216500/Autoleap/reviews/?page=26), [current mobile app](https://autoleap.com/features/mobile-app/), [pricing](https://autoleap.com/pricing/) |

These reports document individual experiences, with unknown prevalence. Review-platform incentives, app versions and vendor replies affect interpretation. The historical concerns are sufficiently specific to warrant testing the exact workflow.

## 3. What the gap means

The fundamental idea is established internationally and at least advertised locally. The unresolved local question is whether a Vietnamese workshop can use the feature routinely, with minimal overhead and customer friction, especially for video.

The strongest local route to testing this is SGARA's photo-bearing Zalo quote and WEVIKO's inspection/quote approval sequence, with BeeCa as a customer-facing photo report comparison. The international workflow is more explicitly documented, including item-specific media, sharing, approval and retained history. Reviews also expose a practical reason why checkbox feature presence alone is insufficient: failed uploads can undermine the workflow before the customer sees anything.

A differentiated workflow hypothesis would combine:

- Vietnamese-language technician checklist, with photo/video evidence tied to an individual finding.
- Mobile-friendly customer report linked from a familiar channel such as Zalo, with readable findings and associated itemized costs.
- Explicit acceptance or rejection of recommended jobs, saved to the corresponding repair order and visible to staff before work.
- Reliable media capture, retry and correct attachment under real shop conditions.

These characteristics derive from the documented competitor workflows and upload complaints. The report does not establish workshop demand, switching intent, or willingness to pay for a standalone solution.

## 4. Open questions and how to settle them

The following is a future evaluation protocol, outside tonight's public desk research.

1. Prioritize SGARA, WEVIKO and BeeCa. Ask which exact plan enables inspections with photos/video, customer delivery and sign-off. Inspect the customer experience on a phone, including whether account installation is required.
2. Use a sample repair order with one photo finding and one short video finding, attach recommended services and itemized prices, then send to a customer before work begins.
3. Confirm the recipient can view the evidence and explicitly accept one job and decline another, or record which approval granularity the system supports.
4. Confirm staff can retrieve the authorization and associated estimate version with timestamp, and handle revised quotes without ambiguity.
5. Repeat with ordinary Android/iOS devices and a weak connection. Look for upload retry, missing/wrong-job attachments, readable reports, and stale approval after changes.
6. Ask for the actual plan price, storage limits, messaging costs, setup, seat requirements and independent user references.
7. Interview target garage staff and customers about current workaround, frequency of inspection sharing, repair approval time, and willingness to adopt or pay. This would resolve the reference-buyer and demand assumptions.
