# Design interrogation — special-needs intervention center software scan

23 December 2026 · Candidate 4

## Design tree

- Objective (Q1–3)
  - Population and geography (Q4–6)
    - Vietnam supplier and adoption evidence (Q9–10)
    - International comparator selection (Q11–12)
  - Research method (Q7–8)
    - Feature comparison (Q13–18)
    - Economics (Q19–21)
    - Evidence quality and shortcomings (Q22–25)
  - Opportunity assessment (Q26–31)
    - Validation and decision gates (Q32–35)
  - Deliverable and boundaries (Q36–38)

Numbers indicate dependencies described in each round. This is a design tree for research, since the idea in TASK.md is a market question. Product decisions are conditional on research and later validation.

## Round 1 — settle the root

### Q1. Is the project a product build, vendor procurement, or market discovery?

Market discovery. Determine how the market serves children’s intervention centers and where a new supplier might differentiate. The only recorded idea is explicitly tagged research.

Source: TASK.md, “What should exist by morning” and “Why this one”.

### Q2. What counts as an answer?

A self-contained Markdown report with Vietnam and international comparisons, the four specified capabilities, pricing, observed complaints or gaps, and a short concluding list of proposed entry points. An evidence-backed conclusion that differentiation is difficult is an acceptable outcome.

Source: TASK.md, “What should exist by morning”.

### Q3. What can we infer about the user's priorities?

The idea is self-contained and was logged once as candidate 4. There is no quoted interview, prior implementation, budget, preferred clinical method or stated intent to launch a business. The report will support a later decision using the available scope rather than invent personal preferences.

Source: TASK.md, “Why this one”; workspace inventory (TASK.md only).

## Round 2 — scope and evidence (Q1–3)

### Q4. Who qualifies as a target organization?

Include organizations delivering recurring individualized or group interventions to children with developmental or special educational needs. Educational centers, early intervention agencies and pediatric multidisciplinary clinics are relevant. Luca supports individual, group and daycare provision; Fusion covers pediatric speech, occupational and physical therapy.

Source: https://www.luca.education/gioi-thieu ; https://ensorahealth.com/product/fusion-rehab-therapy/?eref=7

### Q5. Is the market synonymous with autism or ABA?

Use a broader lens. ABA (applied behavior analysis) is one meaningful international category, while Vietnamese products also cover early learning, developmental approaches and center operations. Include multiple disciplines and service models.

Source: https://s-edu.vn/ ; https://centralreach.com/solutions/multidisciplinary/

### Q6. How should geography be handled?

Start in Vietnam and use US and Australian comparators. Vietnam is explicitly required, the US provides examples of dedicated ABA and early-intervention platforms, and Australia illustrates a different disability-funding context. This is a purposeful sample.

Source: TASK.md; https://myelinet.com/ ; https://splose.com/why-splose/compare

### Q7. What evidence should count?

Use dated public vendor pages for capabilities and list prices, public documentation and app listings for corroboration, and identifiable review platforms or practitioner discussions for experiential complaints. Keep marketing, anecdote and inference visible as such.

Source: https://www.capterra.com/p/140743/CentralReach/reviews/ ; https://play.google.com/store/apps/details?hl=vi&id=education.luca.parent ; https://www.motivity.net/pricing

### Q8. How far must we search before ending the scan?

Sample three Vietnamese products and five foreign products across ABA, multidisciplinary clinics and early intervention. This provides an initial comparison that can be audited, with no claim of representative or exhaustive coverage.

Source: guess — a broader bilingual vendor census and center procurement interviews would settle coverage adequacy.

## Round 3 — candidate set (Q4–8)

### Q9. Is Vietnam a greenfield market?

No. Luca Education and S-Edu explicitly support special education and intervention; NEX Special targets the same workflow with a broader training-center platform behind it. Existing domestic suppliers are the primary competitive test.

Source: https://www.luca.education/ ; https://s-edu.vn/ ; https://special.nex.edu.vn/

### Q10. Can we establish which products Vietnamese centers actually use?

Only partially. Luca claims hundreds of centers and publishes testimonials. S-Edu publishes implementation stories and testimonials. NEX Special publishes product examples; a verified special-needs center customer count was unavailable in the material reviewed. Treat these as supplier evidence, never as market share. Luca Hub lists actual centers but a directory listing alone cannot establish software adoption.

Source: https://www.luca.education/ ; https://s-edu.vn/ ; https://special.nex.edu.vn/ ; https://lucahub.vn/trung-tam/trung-tam-ho-tro-phat-trien-giao-duc-hoa-nhap-bup-mang-non

### Q11. Which international tools provide a useful baseline?

CentralReach and Motivity for ABA workflows, MyeliNet for dedicated early intervention, Fusion for OT/PT/speech and splose for Australian allied-health/disability provision. Together the products cover different operational and payment models.

Source: https://centralreach.com/products/pm-plus-clinical/ ; https://www.motivity.net/ ; https://myelinet.com/ ; https://ensorahealth.com/product/fusion-rehab-therapy/?eref=7 ; https://splose.com/why-splose/compare

### Q12. Should general school CRMs, parent-only learning apps or public programs have equal weight?

Keep them as contextual alternatives. For example, Ban Mai provides child assessment and learning exercises; center software additionally needs capacity scheduling and financial operations. Generic alternatives can influence adoption but a detailed comparison is outside this sample.

Source: https://canbo.vinhuni.edu.vn/Resources/Upload/User/ScientificResearchProof/1828/NCKH_1828_20241130194238.pdf#page=80 ; TASK.md

## Round 4 — compare workflows (Q9–12)

### Q13. What does scheduling mean in this market?

Evaluate individual/group sessions, staff and room allocation, recurrence, attendance and conflict detection. NEX explicitly supports teacher/room conflicts, CentralReach supports recurring sessions across specialties, Luca tracks participation across intervention formats. Cancellations, substitutes and make-up sessions need further verification per vendor.

Source: https://special.nex.edu.vn/ ; https://centralreach.com/solutions/multidisciplinary/ ; https://www.luca.education/gioi-thieu

### Q14. What is meaningful progress tracking?

Look for individualized plans, goal-level observations, session histories, charts and periodic reports. Distinguish recording observations from clinical interpretation. S-Edu and Luca advertise planning and reporting tools; Motivity offers customizable programs and real-time graphing.

Source: https://s-edu.vn/ ; https://www.luca.education/gioi-thieu ; https://www.motivity.net/pricing

### Q15. What should parent communication cover?

Compare updates, parent access, messaging, home activities and feedback. Luca's parent app demonstrates daily and periodic reporting and shared activities; Motivity provides authorized caregiver participation in data collection. A portal does not itself prove families use it.

Source: https://play.google.com/store/apps/details?hl=vi&id=education.luca.parent ; https://www.motivity.net/feature/caregiver-parent-training

### Q16. What is billing in each market?

For Vietnam compare tuition, attendance-linked fees, fee notices and payment reconciliation. For US tools distinguish payer authorizations and claim workflows; for Australia consider NDIS service budgets and claims. Avoid creating a uniform feature score that equates tuition collection with claims management.

Source: https://special.nex.edu.vn/ ; https://s-edu.vn/ ; https://centralreach.com/products/aba-practice-management-software/?trk=products_details_guest_secondary_call_to_action ; https://splose.com/why-splose/compare

### Q17. What adjacent capabilities change the comparison?

Add intake, permissions, cross-disciplinary coordination, export, connectivity, onboarding and human review where public evidence exists. These can differentiate systems that already cover the four basic capabilities.

Source: https://centralreach.com/solutions/multidisciplinary/ ; https://www.motivity.net/compare/motivity-vs-centralreach ; https://centralreach.com/uploads/crmobile/CR-Mobile-Playbook-Clinical.pdf#page=2

### Q18. How should feature absence be represented?

A documented feature is evidence of a supplier claim; a missing detail is unknown; a documented plan limitation is a specific constraint. Public pages cannot establish operational reliability or all capabilities.

Source: https://ensorahealth.com/pricing/fusion-rehab-therapy/ ; https://centralreach.com/uploads/crmobile/CR-Mobile-Tipsheet-for-Clinical-Only-Users.pdf#page=1

## Round 5 — price and evidence (Q13–18)

### Q19. What price unit matters?

Preserve each currency, plan, billing interval, child or user unit, allowances and published conditions. S-Edu charges by student, Motivity by learner and MyeliNet by user. Fusion's base plus additional clinician model is different again.

Source: https://s-edu.vn/ ; https://www.motivity.net/pricing ; https://myelinet.com/pricing/ ; https://ensorahealth.com/pricing/fusion-rehab-therapy/

### Q20. How should we compare costs?

Use an illustrative 30-child/5-paid-user center for transparent arithmetic where both denominators are known; retain local currencies and explain that this is a subscription illustration only. A single center’s actual staffing and service mix would determine a useful buying comparison.

Source: guess — anonymized caseload, staffing and contract data from representative centers would settle the scenario.

### Q21. What about nonpublic, changing and conflicting prices?

Record what was found with source conditions, and explicitly mark the rest unknown. Luca's demo form gives a historical-looking 68,000 VND/student/month offer, while its FAQ explains enrollment-based plans; current rates need confirmation. Motivity's own pricing page takes precedence over a competitor’s older comparison. Fusion's pricing page specifies temporary discounts and contains different additional-user rates than its comparison page; use the direct price page, flag the discrepancy.

Source: https://form.jotform.com/221080812733044 ; https://www.luca.education/hoi-dap ; https://www.motivity.net/pricing ; https://www.rethinkbehavioralhealth.com/resources/rethinkbh-vs-motivity/ ; https://ensorahealth.com/pricing/fusion-rehab-therapy/ ; https://ensorahealth.com/compare/fusion-vs-spry/

### Q22. Where is evidence of actual friction?

CentralReach review submissions describe problems with saving data, outages, reporting flexibility and expense. Fusion review summaries describe difficulty with custom reports, pricing add-ons and part-time staff charges. Practitioner forum comments mention offline data loss risk and copy-paste work. These are qualitative signals from international users, with limited representativeness.

Source: https://www.capterra.com/p/140743/CentralReach/reviews/ ; https://www.capterra.com/p/136876/Pediatric-Therapy-EMR/ ; https://www.reddit.com/r/bcba/comments/1wjbn2w/is_there_actually_any_software_that_bcbas_like/

### Q23. Are equivalent Vietnamese complaints available?

The bilingual public searches yielded mostly marketing, documentation and app listings. S-Edu publicly documents expiry locking for added accounts, while Luca update notes describe changes and bug fixes. These provide constraints and maintenance evidence, with insufficient independent complaint data for a comparative satisfaction rating.

Source: https://s-edu.vn/ ; https://apps.apple.com/vn/app/luca-education-ph%E1%BB%A5-huynh/id1620100439?platform=ipad ; https://wiki.luca.education/cac-ban-cap-nhat/website

### Q24. Could reliability or portability already be solved by incumbents?

Yes, at least as advertised capabilities. CentralReach offers offline clinical recording; Motivity advertises bulk data exports. The opportunity would be reliable execution under interruption and usable migration, subject to testing against incumbent behavior.

Source: https://centralreach.com/uploads/crmobile/CR-Mobile-Playbook-Clinical.pdf#page=2 ; https://www.motivity.net/compare/motivity-vs-centralreach

### Q25. Is there a privacy dimension?

Children’s records and media make access and lawful disclosure relevant. Vietnam's Law 91/2025/QH15 article 24 addresses children’s personal data and representative rights, including a dual-consent rule for certain disclosures concerning children aged seven or older. Record permissions, consent and portability as diligence topics. No real child records are needed for the research.

Source: https://www.hhtp.gov.vn/vi/archives/down/luat-so-91-2025-qh-184.html#page=14 ; https://www.motivity.net/feature/access-control-and-permissions

## Round 6 — opportunity selection (Q19–25)

### Q26. Can a new entrant win simply by combining the four core features?

An undifferentiated all-in-one pitch has weak justification. All three local product descriptions already address the requested workflows. AI-generated intervention plans and reports also appear in Luca and S-Edu. Investigate depth of execution, ease, reliability and interoperability.

Source: https://www.luca.education/gioi-thieu ; https://s-edu.vn/ ; https://special.nex.edu.vn/

### Q27. Which initial customer segment should be investigated?

Start with small and mid-sized independent Vietnamese centers that deliver a mixture of sessions and employ several specialists. A smaller operational scope may be practical for initial discovery, but no buyer interview supports their willingness or ability to switch yet.

Source: guess — interviews with directors of independent and multi-site centers, including incumbent users and nonusers, would settle the segment choice.

### Q28. Is rapid, resilient session capture a plausible wedge?

Yes as a hypothesis. Published complaints about data saving and offline interruptions suggest assessing fast entry, drafts, automatic recovery and supervisor-approved reporting. Offline features exist internationally, so compare actual recovery and task duration.

Source: https://www.capterra.com/p/140743/CentralReach/reviews/ ; https://www.reddit.com/r/bcba/comments/1wjbn2w/is_there_actually_any_software_that_bcbas_like/ ; https://centralreach.com/uploads/crmobile/CR-Mobile-Playbook-Clinical.pdf#page=2

### Q29. Is local billing differentiation defensible?

Possibly at the exception level: fee credits after missed sessions, make-up bookings, package balances and reconciliation when attendance changes. NEX already handles QR payment and session packages; the remaining edge cases are unconfirmed in Vietnam.

Source: guess — anonymized billing workflows and vendor demonstrations using cancellation, make-up and partial payment scenarios would settle this.

### Q30. What about care continuity across clinicians and homes?

Test shared goal histories across disciplines, parent observations linked to specific goals, and transition summaries. Parent feedback and goal sharing are already advertised, so the potential gap is continuity across teams or systems and ease of use.

Source: https://www.luca.education/gioi-thieu ; https://www.motivity.net/feature/caregiver-parent-training ; https://centralreach.com/solutions/multidisciplinary/

### Q31. Could data portability be an entry point?

Potentially, if centers can retain data and media in useful structured formats after switching or expiry. Motivity advertises exports; S-Edu describes locking added-account data on expiry. The practical extent of local export remains unknown. Treat permissions and consent as integral to any future exploration.

Source: https://www.motivity.net/compare/motivity-vs-centralreach ; https://s-edu.vn/ ; https://www.hhtp.gov.vn/vi/archives/down/luat-so-91-2025-qh-184.html#page=14

## Round 7 — validation gates (Q26–31)

### Q32. How should hypotheses be ranked for the morning report?

Lead with strongest observed pain signal, then distinguish local evidence from transfer hypotheses and document existing competitors for each. Use qualitative confidence levels with clear rationale, since no market survey supports numeric scores.

Source: https://www.capterra.com/p/140743/CentralReach/reviews/ ; https://www.capterra.com/p/136876/Pediatric-Therapy-EMR/ ; https://special.nex.edu.vn/

### Q33. What would settle the local demand question?

A later interview round should ask directors, teachers, administrators and caregivers to describe current workflows, errors, time and cost, and have them compare actual tools. Start with five diverse centers as a discovery sample; expand if contradicting patterns emerge.

Source: guess — center access and repeated patterns in real interviews would establish whether the proposed sample is enough.

### Q34. What evidence would justify building something later?

Seek repeated costly problems, a demonstrable improvement compared with existing tools, lawful record handling and actual willingness to switch or pay. Define improvement thresholds after measuring the local baseline. Until then classify the opportunity as unvalidated.

Source: guess — observed task timings, anonymized workflows, confirmed incumbent constraints and actual buyer commitments would settle the build decision.

### Q35. Does tonight require a clinical efficacy or market-size estimate?

No. TASK.md calls for software features, pricing, complaints and potential wedges. Those facts cannot establish effects on developmental outcomes, prevalence-based revenue, vendor market share or market size. These questions remain available for subsequent research.

Source: TASK.md

## Round 8 — artifact (Q32–35)

### Q36. What will exist in the morning?

This interrogation, a specification of the report, a decision log, and REPORT.md containing the completed public-source scan. No software, prototype or real data collection.

Source: TASK.md; user’s explicit overnight instructions.

### Q37. What is the acceptance test?

Check the report has a Vietnam and international sample, all four required columns, verified price details or explicit unknowns, sources near claims, complaint provenance, and a concluding short wedge list. Cross-check every guess against the opening register.

Source: TASK.md; user’s explicit overnight instructions.

### Q38. What ends the research?

The discovery question is answered when the report and reference trail exist and unresolved facts are exposed. Product architecture, trial accounts, pricing decisions for a hypothetical product, customer outreach, and legal/compliance implementation all depend on later decisions. No overnight external actions are needed.

Source: TASK.md; user’s explicit overnight instructions.
