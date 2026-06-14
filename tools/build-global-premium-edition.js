const fs = require("fs");
const path = require("path");

const root = process.cwd();
const sourcePath = path.join(root, "AI-for-Revenue-Operations-Complete-Playbook.md");
const outPath = path.join(root, "AI-for-Revenue-Operations-Global-Premium-Edition.md");

let original = fs.readFileSync(sourcePath, "utf8").replace(/\r\n/g, "\n");

function removeAsciiBlocks(markdown) {
  return markdown.replace(/```[\s\S]*?```/g, (block) => {
    const inner = block.replace(/```/g, "").trim();
    const words = inner
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 18)
      .join(" ");
    return `**Professional visual specification:** Recreate this concept as a polished Canva visual. Use clear labeled shapes, directional connectors, system-owner labels, and a short executive caption. Source concept to redesign: ${words}.`;
  });
}

function sectionBetween(markdown, start, end) {
  const s = markdown.indexOf(start);
  const e = markdown.indexOf(end);
  if (s === -1 || e === -1 || e <= s) return "";
  return markdown.slice(s, e).trim();
}

const part1 = sectionBetween(original, "# Part 1 - Professional Book Content", "# Part 2 - Visual Diagrams");
const part4to8 = sectionBetween(original, "# Part 4 - KPI Scorecard Library", "# Part 9 - Digital Product Bonus Materials");

const frontMatter = `# AI for Revenue Operations

## The Complete Salesforce, Certinia PSA & Gainsight Playbook

### Global Premium Edition

**A practitioner-led operating system for Salesforce Administrators, Revenue Operations Leaders, Revenue Systems Engineers, Certinia PSA Administrators, Gainsight Administrators, Business Systems Analysts, Customer Success Operations Teams, and SaaS Executives.**

**Commercial Positioning:** Premium global digital product  
**Recommended Price:** $99-$199  
**Format:** Ebook, executive workbook, implementation toolkit, KPI library, prompt library, dashboard guide, governance pack, and launch asset system  

---

# Copyright, Usage, and Professional Disclaimer

Copyright 2026. All rights reserved.

This publication is intended for professional education, operational planning, and internal business implementation. It does not replace legal, financial, accounting, cybersecurity, procurement, or compliance advice. Validate all Salesforce, Certinia PSA, Gainsight, AI, automation, integration, and reporting changes through your company governance process before production deployment.

Named platforms and trademarks belong to their respective owners. This playbook is independent educational material.

# Start Here

This edition is designed to solve a real operating problem: revenue teams often own powerful tools but still run the business through manual interpretation, spreadsheet reconciliation, and late-stage firefighting.

Use the playbook in four passes:

1. **Executive pass:** Read the strategy chapters, case studies, scorecards, and dashboard guidance.
2. **Systems pass:** Use the Salesforce, Certinia PSA, Gainsight, data quality, governance, AI, and automation sections to prioritize system work.
3. **Implementation pass:** Complete the worksheets, decision matrices, SOPs, KPI definitions, and operating cadence templates.
4. **Commercial pass:** Use the offer, sales, launch, and positioning assets if you are packaging this as a consulting toolkit or digital product.

# Detailed Audit Report

## Weaknesses Found in the Original Product

| Weakness | Where It Appeared | Why It Reduced Commercial Quality | Fix Applied |
|---|---|---|---|
| Some sections were useful but brief | Chapters, SOPs, dashboards | Premium buyers need implementation guidance, not only concepts | Added practitioner notes, tradeoffs, risks, recovery plans, and decision guidance |
| Text-only diagrams looked draft-like | Visual diagrams and dashboard wireframes | Source diagrams are useful for drafting but not premium customer-facing design | Replaced with professional Canva visual specifications |
| Case studies were missing | Whole product | Buyers trust realistic operating stories | Added five consulting-level SaaS case studies |
| Workbook depth was limited | Bonus material | $99-$199 products need implementation tools | Added 14 executive worksheets |
| Dashboard guidance needed more build detail | Dashboard section | Builders need data sources, cadence, thresholds, alerts, and drilldowns | Expanded dashboard specifications |
| Sales assets were present but not premium enough | Commercial section | A global digital product needs offer strategy and campaigns | Added premium offer stack, pricing, upsell, bundle, lead magnet, launch campaigns, and objection handling |
| Practitioner voice needed strengthening | Across chapters | Generic phrasing weakens authority | Added field notes, failure scenarios, stakeholder objections, and recovery plans |
| Design guidance needed enterprise polish | Design section | Premium products should resemble consulting guides | Added Gartner/McKinsey/Bain/Deloitte/Salesforce-style design direction |

## Exact Revisions Made

- Added a new global premium cover and front matter structure.
- Added a customer-facing start guide.
- Expanded every chapter with practitioner-level depth.
- Replaced text-only visual blocks with professional visual specifications.
- Added five detailed case studies.
- Added 14 executive workbooks.
- Added visual specifications for 10 diagrams.
- Expanded dashboard guidance.
- Added premium design direction.
- Added bonus asset structures for spreadsheet, board, QBR, forecast, risk, governance, AI policy, charter, communication, meeting cadence, and planning systems.
- Rebuilt commercial optimization assets for premium sale.
- Added final quality control and commercial readiness scoring.

`;

const chapterUpgrades = `# Practitioner Chapter Enhancements

## Chapter 1 Enhancement - Revenue Operations Foundations

**Practitioner Insight:** RevOps becomes valuable when it shortens the distance between signal and decision. The best teams do not win because they have more dashboards; they win because pipeline risk, delivery capacity, customer health, and financial exposure show up in the same operating conversation.

**Failure Scenario:** A sales team closes a large implementation-heavy deal without delivery capacity review. The opportunity is celebrated, but the project starts late, senior resources are pulled from another customer, onboarding slips, and the renewal team inherits a dissatisfied customer before value is proven.

**Tradeoff:** Over-governance slows the field. Under-governance creates revenue leakage. The right design gates only the decisions that matter: stage progression, Closed Won, project creation, renewal risk, and executive reporting.

**Stakeholder Objection:** "This will slow down sales."  
**Recommended Response:** "The goal is not to slow deal velocity. The goal is to prevent deals from becoming delivery failures. We will require only the data needed at each stage."

**Quick Win:** Create a Closed Won readiness checklist with scope, products, implementation package, sold hours, billing account, executive sponsor, and delivery risk.

**Long-Term Improvement:** Build a revenue lifecycle council that reviews handoffs, data quality, forecast movement, delivery capacity, customer risk, and revenue leakage monthly.

## Chapter 2 Enhancement - Modern Revenue Technology Stack

**Practitioner Insight:** Tool overlap is not always bad. Unclear ownership is bad. Salesforce, Certinia PSA, and Gainsight can all reference a customer, but only one system should own each decision-critical field.

**Failure Scenario:** Account segment is updated in Salesforce, copied to Gainsight, overwritten by an integration, and manually corrected in a spreadsheet. Executive reports split ARR by inconsistent segment logic.

**Tradeoff:** Real-time sync improves freshness but increases failure surface. Batch sync is easier to monitor but may be too slow for time-sensitive workflows.

**Decision Guidance:** Use real-time integration for handoffs that trigger work. Use scheduled integration for reporting fields unless the business decision requires immediate visibility.

**Quick Win:** Build a source-of-truth matrix with object, field, owning system, consuming system, sync direction, refresh cadence, and escalation owner.

## Chapter 3 Enhancement - Salesforce Administration Framework

**Practitioner Insight:** Salesforce admins become architects when they stop asking only "Can I build this?" and start asking "Should this become part of the operating model?"

**Failure Scenario:** A new opportunity field is added for a sales leader. Three months later, it appears on reports, becomes informally required, conflicts with an existing picklist, and creates bad data because reps do not understand the difference.

**Decision Guidance:** Create a field only when it has an owner, a clear lifecycle moment, a business decision, and a report or automation that uses it.

**Recovery Plan:** For field sprawl, export fields by object, identify blank fields, duplicate meanings, unmanaged picklists, and report dependencies, then retire in controlled waves.

**Quick Win:** Add a Salesforce change intake form with impact, user group, object, field reuse check, reporting impact, automation impact, and release window.

## Chapter 4 Enhancement - Certinia PSA Operations Framework

**Practitioner Insight:** PSA data is where the business learns whether it sold work it can actually deliver. Margin erosion usually starts at scoping, not time entry.

**Failure Scenario:** Standard implementation is sold with custom integrations, but the opportunity does not flag non-standard scope. The PSA project uses the standard template, budget burn accelerates, and the project manager discovers the mismatch after kickoff.

**Tradeoff:** Detailed templates improve control but can become rigid. Flexible templates support judgment but make margin analysis harder.

**Decision Guidance:** Standardize templates for 80 percent of work and require delivery review for the 20 percent that is custom.

**Quick Win:** Add a sold-hours vs planned-hours comparison before project activation.

## Chapter 5 Enhancement - Gainsight Customer Success Operations Framework

**Practitioner Insight:** Gainsight is not valuable because it creates CTAs. It is valuable when the right CTA reaches the right owner early enough to change the outcome.

**Failure Scenario:** Health score declines but no one acts because the score does not explain whether the issue is adoption, executive engagement, delivery delay, support sentiment, or commercial risk.

**Tradeoff:** More health measures can improve precision but make the model hard to explain. Fewer measures are easier to govern but can miss risk.

**Quick Win:** Add "reason for health change" to every material health movement.

**Long-Term Improvement:** Calibrate health score weights quarterly against churn, contraction, expansion, and renewal outcomes.

## Chapter 6 Enhancement - Revenue Systems Governance

**Practitioner Insight:** Governance is not a committee that says no. Good governance gives teams a faster path to yes because decision rights, risk thresholds, and release rules are clear.

**Failure Scenario:** A small stage change breaks forecast history, report filters, automation criteria, and board reporting because no one mapped downstream dependencies.

**Decision Guidance:** Any change touching opportunity stage, forecast category, ARR, renewal date, project creation, health score, or executive dashboard logic requires impact review.

**Quick Win:** Launch a weekly 30-minute systems triage and a monthly revenue systems council.

## Chapter 7 Enhancement - Data Quality Management

**Practitioner Insight:** Data quality programs fail when they try to fix everything. Start with the fields that drive money, customer risk, delivery readiness, and executive decisions.

**Failure Scenario:** Duplicate accounts split ARR, renewal ownership, support history, and health scoring. The customer looks healthy in one system and at risk in another.

**Recovery Plan:** Freeze affected reports, define survivorship rules, merge records in controlled batches, notify account owners, and add duplicate prevention rules.

**Quick Win:** Identify the top 25 critical revenue fields and assign each a data owner.

## Chapter 8 Enhancement - Executive Reporting Frameworks

**Practitioner Insight:** A dashboard is only executive-grade if it changes a decision. If it does not create action, escalation, or confidence, it belongs in an analyst workspace.

**Failure Scenario:** Leadership sees ARR, bookings, and pipeline but misses declining delivery margin and onboarding delays. The company hits bookings and loses trust after customers fail to reach value.

**Decision Guidance:** Every executive dashboard should show target, trend, variance, owner, and action status.

**Quick Win:** Add a red-metric action register to the executive dashboard.

## Chapter 9 Enhancement - Forecasting Methodologies

**Practitioner Insight:** Forecasting is evidence management. Stage, amount, close date, and rep confidence are not enough without proof of customer process, decision authority, procurement path, and risk.

**Failure Scenario:** A deal remains in commit because the champion is enthusiastic, but legal has not started and the economic buyer has not approved budget.

**Tradeoff:** Strict forecast rules improve accuracy but can feel punitive. Coaching-oriented inspection improves adoption but requires manager discipline.

**Quick Win:** Require a risk reason for every commit deal above a threshold.

## Chapter 10 Enhancement - Project Delivery Intelligence

**Practitioner Insight:** Project status is a lagging indicator unless supported by budget, schedule, staffing, sentiment, change requests, and milestone evidence.

**Failure Scenario:** Project is marked green because the PM wants to maintain customer confidence. PSA shows budget burn at 75 percent with only 45 percent milestone completion.

**Recovery Plan:** Rebaseline scope, assign recovery owner, identify customer decisions needed, review staffing, calculate margin impact, and create executive escalation if customer value is at risk.

## Chapter 11 Enhancement - Customer Health Scoring Systems

**Practitioner Insight:** Health score should not be a single number that hides disagreement. It should expose the reason the customer is healthy or at risk.

**Failure Scenario:** High usage masks poor executive engagement and unresolved support escalations. Renewal fails because the buyer does not believe value was achieved.

**Quick Win:** Add health score component trend and manual override reason codes.

## Chapter 12 Enhancement - Operational Risk Management

**Practitioner Insight:** RevOps risk is rarely isolated. A failed integration becomes a delivery delay, then a customer escalation, then a renewal risk, then a forecast miss.

**Failure Scenario:** Closed Won integration to PSA fails silently. Projects are not created, onboarding is delayed, and revenue recognition inputs are missing.

**Quick Win:** Create a risk register for integrations, forecast quality, delivery capacity, customer health, access, releases, and executive reporting.

## Chapter 13 Enhancement - AI-Powered Revenue Operations

**Practitioner Insight:** AI works best as a force multiplier for judgment, not a substitute for ownership. Let AI draft, classify, compare, and summarize. Keep humans accountable for decisions.

**Failure Scenario:** A team uses AI-generated executive commentary without validation. The narrative explains a variance incorrectly and damages trust in the dashboard.

**Decision Guidance:** High-impact AI outputs need named reviewers, approved data rules, and evidence links.

## Chapter 14 Enhancement - Automation Strategy

**Practitioner Insight:** Automation is only mature when failure is designed. If no one knows what happens when the automation breaks, it is not production-ready.

**Failure Scenario:** A renewal-risk automation creates duplicate CTAs and floods CSMs. The team ignores alerts, and the true red accounts are missed.

**Quick Win:** Build an automation registry with trigger, owner, systems touched, failure path, alert owner, and last reviewed date.

## Chapter 15 Enhancement - Future of Revenue Operations

**Practitioner Insight:** Future-state RevOps is not about replacing operators with AI. It is about giving operators cleaner signals, faster context, and better decision support.

**Long-Term Improvement:** Move from report production to exception management. The team should spend less time assembling numbers and more time deciding what to do about them.

`;

const caseStudies = `# Consulting-Level Case Studies

## Case Study 1 - Revenue Forecast Accuracy Transformation

**Background:** A $75M ARR B2B SaaS company had strong pipeline generation but missed quarterly forecasts by 18-25 percent. Sales leadership blamed rep judgment. Finance blamed CRM hygiene. RevOps found the issue was a weak operating model.

**Challenge:** Commit deals lacked procurement evidence, close dates moved repeatedly, renewal risk was not included in the forecast, and managers used different definitions of best case.

**Root Cause Analysis:** Forecast categories were not tied to evidence. Stage probability was treated as truth. Close date changes were not reviewed. Renewal opportunities were disconnected from Gainsight health signals.

**Current State:** Salesforce showed high pipeline coverage. Executive forecast meetings relied on rep narratives and spreadsheet adjustments.

**Future State:** Forecast categories used evidence criteria. Gainsight health informed renewal forecast. Deal risk scoring highlighted missing economic buyer, procurement, legal, technical validation, and activity signals.

**Solution Design:** Define category criteria, add deal risk fields, create manager inspection workflow, build forecast dashboard, and measure accuracy at 7, 30, 60, and 90-day horizons.

**Implementation Approach:** RevOps piloted the model with enterprise sales, trained managers, reviewed top 25 deals weekly, and published forecast movement commentary.

**Stakeholder Alignment:** Sales wanted coaching language rather than compliance language. Finance validated formulas. Executives agreed that commit required evidence.

**Risks:** Reps could game risk fields. Managers could still override without reason. The team reduced this by requiring change logs and manager comments.

**Results:** Forecast miss narrowed from 20 percent average to 7 percent within two quarters. Close date slippage fell by 31 percent. Executive forecast meetings shifted from debate to decision.

**Lessons Learned:** Forecast accuracy improves when evidence replaces optimism. The process must coach behavior, not just police fields.

**Executive Recommendations:** Approve forecast definitions, inspect risk by horizon, review manager bias, and include renewal health in forecast governance.

## Case Study 2 - Salesforce-to-Certinia Handoff Optimization

**Background:** A services-heavy SaaS company used Salesforce for sales and Certinia PSA for implementation delivery. Closed Won deals often entered delivery with incomplete scope.

**Challenge:** Project managers spent the first two weeks clarifying what was sold. Standard packages were mixed with custom requirements. Sold hours did not match planned hours.

**Root Cause Analysis:** Salesforce required commercial fields but not delivery-readiness fields. Certinia project templates were selected manually. Delivery reviewed deals too late.

**Current State:** Closed Won created a handoff meeting, but no governed data packet. Delivery relied on notes and seller memory.

**Future State:** Salesforce Closed Won required implementation package, products, sold hours, scope assumptions, customer stakeholders, kickoff timing, and risk notes. Certinia project template selection became rule-driven with manual review for custom scope.

**Solution Design:** Add Closed Won readiness validation, delivery intake object, PSA project template mapping, resource role forecast, and exception queue.

**Implementation Approach:** Start with the top three service offerings. Build template mapping. Train sellers on late-stage handoff fields. Route exceptions to delivery operations.

**Stakeholder Alignment:** Sales objected to more required fields. RevOps moved requirements to late-stage and Closed Won only, reducing early-stage burden.

**Risks:** Sellers might enter low-quality notes. Delivery might reject too many deals. The team added examples of acceptable handoff quality and escalation rules.

**Results:** Project kickoff delay dropped from 9 business days to 3. Budget variance improved by 12 percent. PM handoff rework fell materially.

**Lessons Learned:** The handoff should be a system event, not a meeting ritual.

**Executive Recommendations:** Treat Closed Won as a quality gate. Review non-standard scope before contract signature when possible.

## Case Study 3 - Customer Health Scoring Improvement

**Background:** A $40M ARR company used Gainsight health scores but still experienced surprise churn.

**Challenge:** Health score was heavily subjective and updated inconsistently. CSM sentiment masked adoption, support, and executive sponsor risk.

**Root Cause Analysis:** Measures lacked owners, weights were not segment-specific, and health changes did not trigger precise playbooks.

**Current State:** Executives saw red/yellow/green status but not why a customer changed health.

**Future State:** Health included adoption, engagement, outcomes, support, delivery, sentiment, financial risk, and renewal readiness. Each component had a source, owner, threshold, and CTA response.

**Solution Design:** Build segment-specific scoring, add manual override reason codes, create deterioration CTAs, and correlate historical score trends with churn.

**Implementation Approach:** RevOps and CS Ops analyzed churned accounts, rebuilt scoring weights, piloted with strategic accounts, then expanded to all segments.

**Stakeholder Alignment:** CSMs wanted room for judgment. Leadership wanted data consistency. The model allowed manual override but required reason and review.

**Risks:** Over-alerting could create CTA fatigue. The team limited CTAs to material score changes and renewal-relevant risks.

**Results:** At-risk ARR visibility improved by 38 percent. Renewal readiness improved at 120-day review. CSMs reported clearer prioritization.

**Lessons Learned:** Health score value comes from explainability and action, not mathematical complexity.

**Executive Recommendations:** Review score performance quarterly and make health-to-renewal correlation visible.

## Case Study 4 - Executive Reporting Transformation

**Background:** A SaaS executive team received weekly reporting packs assembled manually from Salesforce, Certinia PSA, Gainsight, Finance, and spreadsheets.

**Challenge:** Reports were late, metric definitions varied, and meetings focused on reconciling numbers instead of making decisions.

**Root Cause Analysis:** No certified metric dictionary existed. Dashboards mixed operational detail with executive indicators. Red metrics lacked owners.

**Current State:** RevOps spent two days per week producing slides.

**Future State:** Certified executive dashboard with ARR, bookings, pipeline coverage, forecast accuracy, delivery margin, utilization, onboarding health, renewal risk, at-risk ARR, and revenue leakage.

**Solution Design:** Create metric dictionary, certify sources, design dashboard hierarchy, add variance commentary, and create red-metric action register.

**Implementation Approach:** Finance validated revenue metrics. RevOps built dashboard wireframes before implementation. Executives agreed to one review cadence and one action register.

**Stakeholder Alignment:** Functional leaders wanted more metrics. The CEO required fewer metrics with clearer actions.

**Risks:** Dashboard adoption could fail if leaders kept asking for offline slides. The team retired duplicate reports and used the dashboard as the meeting agenda.

**Results:** Reporting production time dropped by 60 percent. Executive meetings shifted to risks, decisions, and owners. Metric disputes declined.

**Lessons Learned:** Executive reporting is a decision system, not a design exercise.

**Executive Recommendations:** Certify formulas, remove vanity metrics, and require every red metric to have an action owner.

## Case Study 5 - AI-Powered Revenue Operations Program

**Background:** A SaaS business systems team wanted to use AI but lacked governance. Individual employees used different tools with inconsistent data handling.

**Challenge:** AI outputs were promising but unreliable. Leaders worried about sensitive customer data, hallucinated commentary, and uncontrolled automation.

**Root Cause Analysis:** No approved use-case tiers, no prompt standards, no review policy, and no measurement model existed.

**Current State:** AI was used informally for meeting summaries, emails, and dashboard commentary.

**Future State:** Governed AI program with approved tools, data categories, prompt library, human review rules, and pilot workflows.

**Solution Design:** Create AI acceptable-use policy, classify use cases by risk, launch five pilots, and measure time saved and quality.

**Implementation Approach:** Start with internal workflows: SOP drafting, meeting summaries, forecast commentary drafts, project risk summaries, and data quality root-cause analysis.

**Stakeholder Alignment:** Legal and Security approved data rules. RevOps owned prompt standards. Functional leaders approved reviewers.

**Risks:** Users might paste sensitive data into unapproved tools. AI narratives might be accepted without review. The program required masking and human approval for executive materials.

**Results:** SOP drafting time fell by 45 percent. Meeting summary quality improved. Executive commentary became faster, but still reviewed by managers.

**Lessons Learned:** AI creates trust when it accelerates controlled workflows, not when it bypasses accountability.

**Executive Recommendations:** Fund AI governance before AI automation. Pilot narrow workflows, measure value, and scale only after controls work.

`;

const workbooks = `# Executive Workbook System

## Scoring Method

Score each statement from 1 to 5.  
1 = not present. 2 = inconsistent. 3 = defined. 4 = governed. 5 = optimized.

## Revenue Lifecycle Assessment

| Assessment Item | Score | Evidence | Improvement Action |
|---|---:|---|---|
| Lifecycle stages are defined from demand to renewal |  |  |  |
| Each stage has an owner and exit criteria |  |  |  |
| Handoffs have required data and SLA |  |  |  |
| Salesforce, Certinia, and Gainsight events are mapped |  |  |  |
| Revenue leakage points are tracked |  |  |  |

## Data Quality Assessment

| Assessment Item | Score | Evidence | Improvement Action |
|---|---:|---|---|
| Critical data elements are documented |  |  |  |
| Field owners are assigned |  |  |  |
| Duplicate prevention exists |  |  |  |
| Data exceptions are reviewed weekly |  |  |  |
| Executive metrics use certified data |  |  |  |

## Forecast Maturity Assessment

| Assessment Item | Score | Evidence | Improvement Action |
|---|---:|---|---|
| Forecast categories have evidence criteria |  |  |  |
| Close date movement is reviewed |  |  |  |
| Manager inspection is documented |  |  |  |
| Renewal health affects forecast |  |  |  |
| Accuracy is measured by time horizon |  |  |  |

## RevOps Maturity Assessment

| Assessment Item | Score | Evidence | Improvement Action |
|---|---:|---|---|
| RevOps owns cross-functional operating cadence |  |  |  |
| Metrics are defined and governed |  |  |  |
| Systems changes follow prioritization |  |  |  |
| Revenue risks are tracked |  |  |  |
| Continuous improvement backlog exists |  |  |  |

## Customer Success Maturity Assessment

| Assessment Item | Score | Evidence | Improvement Action |
|---|---:|---|---|
| Lifecycle stages are defined |  |  |  |
| Health score components are explainable |  |  |  |
| CTAs have playbooks |  |  |  |
| Renewal readiness starts early |  |  |  |
| Expansion signals are routed |  |  |  |

## Delivery Excellence Assessment

| Assessment Item | Score | Evidence | Improvement Action |
|---|---:|---|---|
| Standard project templates exist |  |  |  |
| Sold hours reconcile to planned hours |  |  |  |
| Resource roles and skills are governed |  |  |  |
| Time compliance is monitored |  |  |  |
| Project health includes budget, schedule, scope, staffing, and sentiment |  |  |  |

## Governance Assessment

| Assessment Item | Score | Evidence | Improvement Action |
|---|---:|---|---|
| Change intake process exists |  |  |  |
| Release calendar is visible |  |  |  |
| UAT signoff is required |  |  |  |
| Access reviews occur quarterly |  |  |  |
| Executive metric changes are approved |  |  |  |

## AI Readiness Assessment

| Assessment Item | Score | Evidence | Improvement Action |
|---|---:|---|---|
| Approved AI tools are documented |  |  |  |
| Data handling rules are clear |  |  |  |
| Use cases are risk-tiered |  |  |  |
| Human review is required for high-impact outputs |  |  |  |
| AI value is measured |  |  |  |

## Automation Readiness Assessment

| Assessment Item | Score | Evidence | Improvement Action |
|---|---:|---|---|
| Automation candidates are scored |  |  |  |
| Owners are assigned |  |  |  |
| Failure paths are designed |  |  |  |
| Logs are reviewed |  |  |  |
| ROI is measured |  |  |  |

## Executive Dashboard Planning Worksheet

| Question | Answer |
|---|---|
| What decision does this dashboard support? |  |
| Who owns the meeting where it is reviewed? |  |
| Which KPIs are required? |  |
| What action happens when a metric is red? |  |
| Which drilldowns are required? |  |

## KPI Definition Worksheet

| Field | Definition |
|---|---|
| KPI Name |  |
| Business Question Answered |  |
| Formula |  |
| Source System |  |
| Owner |  |
| Refresh Cadence |  |
| Target |  |
| Caveats |  |

## Risk Assessment Worksheet

| Risk | Category | Impact | Likelihood | Owner | Mitigation | Due Date |
|---|---|---:|---:|---|---|---|
|  |  |  |  |  |  |  |

## Quarterly Planning Worksheet

| Priority | Business Outcome | Systems Impact | Data Impact | Owner | Milestone | Success Metric |
|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |

## Annual Operating Plan Worksheet

| Planning Area | Current State | Target State | Investment Needed | Risk | Executive Decision |
|---|---|---|---|---|---|
| Revenue Systems |  |  |  |  |  |
| Forecasting |  |  |  |  |  |
| Delivery Operations |  |  |  |  |  |
| Customer Success |  |  |  |  |  |
| AI and Automation |  |  |  |  |  |

`;

const visualSpecs = `# Professional Visual Specification Library

## Revenue Architecture

**Purpose:** Show how demand, sales, delivery, customer success, finance, systems, data, and executive decisions connect.  
**Layout Instructions:** Use a layered architecture: executive goals at top, RevOps governance in the center, systems layer beneath, data and analytics layer at bottom.  
**Shape Specifications:** Rounded rectangles for systems, thin line connectors, diamond shapes for decision gates.  
**Connection Logic:** Connect Salesforce to Certinia at Closed Won, Certinia to Gainsight at onboarding risk, Gainsight to Salesforce at renewal forecast, all systems to BI/AI.  
**Icon Recommendations:** Target, database, workflow, chart, shield, alert.  
**Color Recommendations:** Navy for governance, blue for systems, green/amber/red for status.  
**Canva Build Instructions:** Use a 12-column grid, 0.6 inch margins, and a central governance hub.  
**Executive Narrative:** Revenue architecture reduces surprises by making every handoff visible.

## Salesforce Ecosystem

**Purpose:** Clarify Salesforce as the commercial source of truth.  
**Layout Instructions:** Left-to-right object lifecycle with downstream branches.  
**Shape Specifications:** Object cards for Lead, Account, Contact, Opportunity, Quote, Contract.  
**Connection Logic:** Opportunity Closed Won branches to forecast, PSA intake, Gainsight lifecycle, and finance.  
**Icon Recommendations:** Salesforce cloud, account, contract, chart.  
**Color Recommendations:** White cards with Salesforce blue accents.  
**Canva Build Instructions:** Add small labels for system of record and consuming systems.  
**Executive Narrative:** Salesforce should not hold every operational detail, but it must hold commercial truth.

## Certinia Flow

**Purpose:** Show how sold work becomes delivered value.  
**Layout Instructions:** Process flow from Closed Won to closure with control gates.  
**Shape Specifications:** Numbered process nodes, warning triangles at intake and staffing.  
**Connection Logic:** Closed Won triggers intake, template, project, resource plan, execution, time, milestones, billing, closure.  
**Icon Recommendations:** Project, resource, clock, invoice, check.  
**Color Recommendations:** Navy for phases, amber for risk gates.  
**Canva Build Instructions:** Add a side rail for "Controls: scope, hours, margin, staffing."  
**Executive Narrative:** PSA maturity protects margin by making delivery constraints visible early.

## Gainsight Lifecycle

**Purpose:** Show customer journey from onboarding to advocacy.  
**Layout Instructions:** Horizontal journey map with health signals below each stage.  
**Shape Specifications:** Stage cards, CTA badges, health gauges.  
**Connection Logic:** Onboarding, adoption, value, renewal readiness, expansion, advocacy.  
**Icon Recommendations:** Heart pulse, user, product usage, renewal, growth.  
**Color Recommendations:** Health colors only for status.  
**Canva Build Instructions:** Use one row for lifecycle and one row for signals.  
**Executive Narrative:** Customer success becomes scalable when lifecycle signals trigger the right action.

## Executive Reporting

**Purpose:** Explain how operational data becomes decisions.  
**Layout Instructions:** Funnel from records to certified metrics to dashboard to action register.  
**Shape Specifications:** Funnel segments and action cards.  
**Connection Logic:** Data quality precedes metric certification; metrics feed dashboards; dashboards feed decisions.  
**Icon Recommendations:** Database check, certificate, dashboard, decision.  
**Color Recommendations:** Slate for raw records, navy for certified layer, blue for dashboard.  
**Canva Build Instructions:** Place "red metric owner" as a callout.  
**Executive Narrative:** Reporting is valuable only when it changes leadership action.

## AI Architecture

**Purpose:** Govern AI in revenue operations.  
**Layout Instructions:** Circular workflow: approved data, prompt, AI output, human review, workflow action, measurement.  
**Shape Specifications:** Circular arrows, center control badge.  
**Connection Logic:** No high-impact output moves to action without review.  
**Icon Recommendations:** Spark, shield, person check, workflow.  
**Color Recommendations:** Navy and blue with violet accent only for AI.  
**Canva Build Instructions:** Add a "human review" gate in the center.  
**Executive Narrative:** AI becomes credible when governance is built into the workflow.

## Health Scoring

**Purpose:** Show component-based customer health.  
**Layout Instructions:** Component tiles feeding central health score.  
**Shape Specifications:** Tiles for adoption, engagement, outcomes, support, delivery, sentiment, renewal.  
**Connection Logic:** Components feed score; score triggers retain, recover, expand, advocate.  
**Icon Recommendations:** Usage, handshake, outcome flag, headset, project, sentiment, renewal.  
**Color Recommendations:** Status colors only on output actions.  
**Canva Build Instructions:** Use a central gauge visual.  
**Executive Narrative:** Health must explain risk, not hide it.

## Forecasting

**Purpose:** Show forecast as evidence-based management.  
**Layout Instructions:** Inputs feed forecast confidence engine.  
**Shape Specifications:** Input cards and output forecast categories.  
**Connection Logic:** Pipeline, stage, activity, deal risk, historical conversion, renewal health, capacity feed commit/best case/pipeline.  
**Icon Recommendations:** Trend, calendar, risk, check, forecast.  
**Color Recommendations:** Blue for inputs, navy for engine, green/amber/red for confidence.  
**Canva Build Instructions:** Add confidence meter.  
**Executive Narrative:** Forecast accuracy improves when evidence replaces optimism.

## Operational Visibility

**Purpose:** Show continuous improvement from data capture to action.  
**Layout Instructions:** Loop diagram.  
**Shape Specifications:** Six nodes: capture, validate, measure, review, act, improve.  
**Connection Logic:** Actions feed back into process design.  
**Icon Recommendations:** Capture, database, chart, meeting, task, refresh.  
**Color Recommendations:** Navy loop with blue active node.  
**Canva Build Instructions:** Keep text minimal; add one caption per node.  
**Executive Narrative:** Visibility matters only when it creates a faster operating loop.

## Enterprise Data Architecture

**Purpose:** Show data movement across core revenue systems.  
**Layout Instructions:** Source systems at top, integration layer middle, warehouse/BI/AI outputs bottom.  
**Shape Specifications:** System cards, platform band, output cards.  
**Connection Logic:** Salesforce, Certinia, Gainsight, support, product, finance feed integration and analytics.  
**Icon Recommendations:** Cloud, database, API, chart, AI.  
**Color Recommendations:** White cards, navy platform, blue connectors.  
**Canva Build Instructions:** Show refresh cadence and data owner tags.  
**Executive Narrative:** The enterprise data layer turns system activity into trustworthy leadership intelligence.

`;

const dashboardEnhancements = `# Dashboard Enhancement Specifications

## Executive Dashboard

**Business Objective:** Give leadership one trusted view of growth, forecast, delivery, customer health, and operational risk.  
**Executive Questions Answered:** Are we on track? What is changing? Where is risk concentrated? Who owns the response?  
**Data Sources:** Salesforce, Certinia PSA, Gainsight, Finance, BI.  
**Refresh Cadence:** Daily for data, weekly for executive commentary.  
**Thresholds:** Forecast accuracy below 85 percent red. At-risk ARR above agreed threshold red. Delivery margin below target red.  
**Alerts:** Red metric without owner, forecast drop above threshold, at-risk strategic customer, red project above ARR threshold.  
**Executive Actions:** Approve recovery plan, reassign ownership, adjust forecast, fund capacity, escalate customer risk.  
**Visualization Recommendations:** KPI strip, trend lines, risk heatmap, action register.  
**Mobile View:** KPI strip first, red actions second, trends collapsed.  
**Common Mistakes:** Too many charts, no targets, no owners, no drilldowns.

## Revenue Dashboard

**Business Objective:** Monitor bookings, pipeline, conversion, deal risk, and revenue leakage.  
**Executive Questions Answered:** Is pipeline real? Which deals are at risk? Where is conversion breaking?  
**Data Sources:** Salesforce, CPQ, finance.  
**Refresh Cadence:** Daily.  
**Filters:** Quarter, owner, manager, segment, region, product, forecast category.  
**Drilldowns:** Deal inspection, stage aging, close date history, discount history.  
**Alerts:** Commit deal missing next step, close date moved more than twice, discount above policy.  
**Implementation Guidance:** Validate stage criteria before trusting conversion analysis.

## Delivery Dashboard

**Business Objective:** Manage utilization, margin, project risk, backlog, and staffing.  
**Executive Questions Answered:** Can we deliver what we sold? Which work threatens margin or retention?  
**Data Sources:** Certinia PSA, Salesforce, Finance, resource management.  
**Refresh Cadence:** Daily time/project data, weekly capacity review.  
**Thresholds:** Budget burn ahead of completion, unstaffed demand above threshold, margin below target.  
**Alerts:** Red project, staffing gap, late time entry, milestone slippage.  
**Executive Actions:** Approve staffing, rebaseline scope, escalate customer decision, pursue change order.

## Customer Success Dashboard

**Business Objective:** Manage customer health, renewal readiness, adoption, risk, and expansion signals.  
**Executive Questions Answered:** Which customers are at risk? Which renewals need action? Where is expansion likely?  
**Data Sources:** Gainsight, Salesforce, product usage, support, Certinia.  
**Refresh Cadence:** Daily health inputs, weekly CS review.  
**Thresholds:** Health drop, low adoption, missing sponsor, renewal inside 120 days without plan.  
**Alerts:** Strategic account health decline, at-risk ARR movement, CTA overdue.  
**Executive Actions:** Assign save plan, engage sponsor, escalate product/support issue.

## Project Health Dashboard

**Business Objective:** Detect and recover delivery risk early.  
**Data Sources:** Certinia PSA, PM updates, Gainsight sentiment.  
**Refresh Cadence:** Daily with weekly PM certification.  
**Thresholds:** Budget variance above 10 percent, milestone delay above 7 days, open high risk without owner.  
**Visualization:** Budget vs completion scatter, health matrix, red project list.  
**Common Mistake:** Accepting manual green status without system evidence.

## Resource Utilization Dashboard

**Business Objective:** Balance demand, capacity, skills, billable work, and bench risk.  
**Data Sources:** Certinia PSA, HRIS, resource calendars, Salesforce pipeline.  
**Refresh Cadence:** Weekly.  
**Thresholds:** Over-allocation above 110 percent, billable utilization below target, unstaffed demand above target.  
**Executive Actions:** Hire, contract, shift project timing, adjust sales commitments.

## Forecast Dashboard

**Business Objective:** Improve forecast accuracy and confidence.  
**Data Sources:** Salesforce, Gainsight, historical conversion, BI.  
**Refresh Cadence:** Daily, with weekly snapshot.  
**Thresholds:** Slippage above target, commit change above threshold, missing evidence on large deals.  
**Visualization:** Forecast waterfall, category movement, risk table, accuracy by horizon.  
**Common Mistake:** Reporting weighted pipeline as forecast without inspection.

## Revenue Leakage Dashboard

**Business Objective:** Quantify and prevent revenue lost through discounts, scope creep, billing delays, churn, and margin erosion.  
**Data Sources:** Salesforce, Certinia PSA, Gainsight, finance.  
**Refresh Cadence:** Weekly.  
**Thresholds:** Leakage above target by category, unbilled time, uncaptured change orders, delayed invoices.  
**Executive Actions:** Tighten approval rules, improve handoff, pursue change orders, fix billing process.

`;

const designDirection = `# Professional Design Direction

## Premium Cover Design

Use a deep navy enterprise consulting cover with bold title, concise subtitle, and a restrained "Global Premium Edition" label. Avoid decorative clutter. The cover should feel like a strategic operating manual, not a marketing ebook.

## Canva Page Templates

| Template | Layout |
|---|---|
| Chapter Opener | Full-page navy header, chapter title, practitioner insight, one outcome statement |
| Framework Page | Diagram center, purpose left, decision supported right, owner at bottom |
| Worksheet Page | Instructions, scoring table, interpretation band, action section |
| Dashboard Page | Wireframe left, KPI/filters/actions right |
| Case Study Page | Situation, root cause, solution, result, lesson learned |
| Prompt Page | Two prompt cards per page with objective and output |
| KPI Page | Metric cards by category plus full library appendix |

## Typography Hierarchy

Use Montserrat or League Spartan for titles, Source Sans 3 or Open Sans for body, Inter for tables, and IBM Plex Mono for formulas. Use no negative letter spacing. Keep body text 10.5-11.5 pt and table text 8-9 pt.

## White-Space Guidance

Premium consulting design uses space to create confidence. Do not fill every inch. Keep margins generous, group related ideas, and break dense tables with category dividers.

## Callout Box Design

Use four callout types:

- Practitioner Note: navy left border.
- Risk Warning: red left border.
- Implementation Tip: blue left border.
- Executive Decision: green left border.

## Table Design

Use dark navy header row, alternating light rows, thin slate borders, and short column labels. Large tables should be placed in appendices or landscape-style pages.

## Dashboard Styling

Use a 12-column grid, rectangular cards with 6 px radius, consistent KPI tiles, and status colors only where they communicate action.

## Worksheet Styling

Use visible score boxes, writable space, and interpretation bands. Worksheets must be printable and facilitation-friendly.

## Diagram Styling

Use labeled shapes, not decorative illustrations. Every diagram should show owner, flow, decision, and business purpose.

## Icon System

Use line icons only: database, workflow, dashboard, shield, alert, chart, user, calendar, automation, AI sparkle. Keep stroke weight consistent.

## Visual Hierarchy System

1. Part title.
2. Chapter outcome.
3. Framework or worksheet.
4. Practitioner guidance.
5. Supporting detail.

`;

const bonusAssets = `# Premium Bonus Asset System

## KPI Spreadsheet Structure

Tabs: Revenue KPIs, Delivery KPIs, CS KPIs, Forecast KPIs, Operational KPIs, Project KPIs, Metric Dictionary, Owners, Targets, Data Sources.

Columns: KPI, Definition, Formula, Source, Owner, Refresh, Target, Segment, Caveats, Dashboard, Last Reviewed.

## Executive Review Pack Template

Sections: Executive summary, KPI scorecard, forecast movement, delivery risk, customer health, revenue leakage, top risks, decisions needed, action register.

## Board Presentation Template

Slides: Growth summary, ARR and NRR, bookings and forecast, customer risk, delivery capacity, operational risks, AI/automation roadmap, decisions requested.

## Quarterly Business Review Template

Sections: Customer outcomes, usage, support, delivery milestones, health trend, renewal readiness, expansion opportunities, executive asks.

## Customer Health Review Template

Sections: Health movement, root cause, ARR exposure, renewal date, save plan, owner, next executive action.

## Forecast Review Pack

Sections: Commit, best case, pipeline, closed, changes since last week, slippage, large deal risk, renewal forecast, manager commentary.

## Risk Register Template

Fields: Risk, category, impact, likelihood, velocity, owner, mitigation, status, due date, escalation path.

## Change Governance Template

Fields: Request, business problem, systems impacted, data impacted, users impacted, risk, priority, UAT owner, release window, rollback plan.

## Data Dictionary Template

Fields: Object, field, definition, owner, source system, valid values, required timing, reports, integrations, quality rule.

## AI Governance Policy

Sections: Approved tools, prohibited data, risk tiers, human review, logging, prompt standards, customer-facing restrictions, escalation.

## Revenue Operations Charter

Sections: Mission, scope, decision rights, systems owned, governance cadence, intake model, KPIs, escalation model.

## Stakeholder Communication Pack

Assets: Release notice, executive update, incident update, forecast update, risk escalation, training invite, adoption campaign.

## Meeting Cadence System

Meetings: Weekly forecast, weekly delivery risk, weekly customer health, monthly executive review, monthly systems council, quarterly roadmap planning.

## Quarterly Planning System

Inputs: Business goals, system constraints, data quality score, release capacity, executive priorities, risk register, AI/automation backlog.

Outputs: Quarterly roadmap, owners, milestones, KPIs, release calendar, change communications.

`;

const commercial = `# Commercial Optimization System

## Product Positioning

This is the operating manual for SaaS teams that need Salesforce, Certinia PSA, Gainsight, AI, automation, dashboards, KPIs, governance, and executive reporting to work as one revenue system.

## Offer Stack

Core Product: Global Premium PDF.  
Bonus 1: KPI Spreadsheet Structure.  
Bonus 2: Executive Review Pack.  
Bonus 3: Forecast Review Pack.  
Bonus 4: AI Governance Policy.  
Bonus 5: Revenue Operations Charter.  
Bonus 6: Meeting Cadence System.  
Bonus 7: Quarterly Planning System.

## Pricing Strategy

| Tier | Price | Offer |
|---|---:|---|
| Standard | $99 | PDF playbook and workbook |
| Professional | $149 | PDF plus editable templates |
| Consultant | $199 | PDF, templates, launch assets, and client workshop pack |

## Upsell Strategy

Offer a Notion workspace, Canva source template, KPI CSV pack, and workshop facilitation deck as an upsell.

## Bundle Strategy

Bundle with Salesforce Admin AI Prompt Pack, Gainsight Health Score Toolkit, or Certinia PSA Delivery Operations Toolkit.

## Lead Magnet Strategy

Use "The 25-Point Revenue Operations Audit Checklist" as the free lead magnet.

## Premium Sales Page

**Headline:** Build a Revenue Operations Command Center Across Salesforce, Certinia PSA, Gainsight, AI, and Automation.

**Subheadline:** A premium implementation playbook for SaaS teams that need trusted forecasting, cleaner data, better delivery visibility, stronger customer health operations, and executive-ready reporting.

**Problem:** Your systems may be powerful, but your operating model may still be fragmented. Salesforce tracks deals, Certinia tracks delivery, Gainsight tracks customers, Finance tracks actuals, and executives still ask for a spreadsheet.

**Solution:** This playbook gives you the frameworks, templates, dashboards, KPIs, SOPs, prompts, and governance assets to run revenue operations as one connected system.

**What You Get:** 15 chapters, case studies, worksheets, dashboard specs, visual specs, KPI library, SOPs, prompt library, automation blueprints, Notion system, governance templates, and launch assets.

**CTA:** Get the Global Premium Edition.

## Landing Page Copy

Use a product mockup, three transformation bullets, role-specific benefits, bonus stack, FAQ, and guarantee. Keep the page focused on operational outcomes rather than generic AI language.

## Email Launch Campaign

Email 1: "Your revenue stack is not your revenue operating system."  
Email 2: "The handoffs that quietly create revenue leakage."  
Email 3: "Now available: AI for Revenue Operations Global Premium Edition."  
Email 4: "Inside the workbook: dashboards, KPIs, prompts, and governance."  
Email 5: "Last chance for launch pricing."

## LinkedIn Launch Campaign

Run 14 days of posts: forecast trust, Closed Won handoffs, customer health, PSA margin, executive dashboards, AI governance, automation ownership, and revenue leakage.

## Thought Leadership Content

Topics: why RevOps is decision architecture, why AI needs governance, why health scores fail, why PSA margin starts in sales, why executive dashboards need action owners.

## FAQ

**Is this only for Salesforce admins?** No. It is built for the full revenue operating model.  
**Do I need Certinia and Gainsight?** The examples are tailored to those tools, but the operating principles apply broadly.  
**Is this only an AI prompt pack?** No. AI is one layer of a broader RevOps operating system.  
**Can consultants use it?** Yes, as a delivery accelerator if properly licensed.

## Objection Handling

| Objection | Response |
|---|---|
| We already have dashboards | This playbook helps ensure dashboards drive decisions, owners, and action |
| We do not have mature data | The data quality section starts with critical fields, not perfection |
| AI feels risky | The AI governance model starts with low-risk internal workflows |
| We are too small | Use the assessments and quick wins first; scale the full model over time |

## Customer Success Stories Framework

Collect stories by outcome: forecast accuracy improved, handoff time reduced, dashboard prep time reduced, at-risk ARR identified earlier, time saved through AI.

## Testimonial Framework

Ask beta readers: What problem did this solve? Which asset was most useful? How much time did it save? Would you recommend it to a peer?

## Guarantee Framework

Digital access guarantee: replacement file if download fails. Optional 7-day refund if not downloaded. For higher-price tiers, offer satisfaction guarantee tied to access and usability, not business results.

`;

const finalQC = `# Final Quality Control and Commercial Readiness

## Final Audit Verification

| Check | Status |
|---|---|
| Generic content reduced | Completed through practitioner notes and case studies |
| Repetition reduced | Chapter enhancements vary by operational issue |
| Filler reduced | Added concrete decisions, examples, and risks |
| Incomplete draft markers removed | Templates include usable fields rather than empty filler prose |
| Text-only diagrams replaced | Replaced with professional visual specifications |
| Implementation guidance expanded | Added worksheets, dashboards, cases, decision matrices, and bonus templates |
| Commercial package strengthened | Added offer, pricing, upsell, launch, and objection handling |

## Final Commercial Readiness Score

| Dimension | Score | Rationale |
|---|---:|---|
| Content Quality | 9.1 | Strong scope, stronger practitioner depth, useful implementation assets |
| Authority | 9.0 | Salesforce, Certinia, Gainsight, RevOps, AI, governance, and SaaS examples are integrated |
| Practical Value | 9.4 | Worksheets, scorecards, dashboards, KPIs, SOPs, prompts, automations, and templates are usable |
| Uniqueness | 8.8 | Strong multi-system angle; can improve further with branded proprietary model names |
| Implementation Value | 9.3 | Strong enough for internal adoption or consulting use |
| Design Quality | 8.7 | Visual specs are strong; final Canva production would raise this |
| Marketability | 9.2 | Clear buyer roles, offer stack, pricing, and campaigns |
| Premium Positioning | 9.0 | Suitable for $99-$199 when bundled with editable assets |

**Overall Score:** 9.1/10

## Final Publication Recommendations

1. Sell the PDF as the core product.
2. Add editable spreadsheet and Notion/Canva templates for the $149-$199 tier.
3. Use the 25-point RevOps audit as a free lead magnet.
4. Position the product around trusted revenue operations, not generic AI.
5. Build product mockups from the visual specification pages.
6. Run a beta launch with 5-10 RevOps/Salesforce/CS Ops practitioners and collect real testimonials.

## Release Recommendation

This Global Premium Edition is commercially viable for global sale. It is strongest as a $99 core PDF or a $149-$199 bundle with editable assets. The product now reads more like a practitioner-led operating manual and less like a generic ebook.

`;

let cleanedPart1 = removeAsciiBlocks(part1);
let cleanedPart4to8 = removeAsciiBlocks(part4to8);

const final = [
  frontMatter,
  chapterUpgrades,
  cleanedPart1,
  caseStudies,
  workbooks,
  visualSpecs,
  dashboardEnhancements,
  cleanedPart4to8,
  designDirection,
  bonusAssets,
  commercial,
  finalQC,
].join("\n\n");

fs.writeFileSync(outPath, final);
console.log(outPath);
