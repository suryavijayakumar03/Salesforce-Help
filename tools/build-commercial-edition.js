const fs = require("fs");
const path = require("path");

const root = process.cwd();
const sourcePath = path.join(root, "AI-for-Revenue-Operations-Complete-Playbook.md");
const outPath = path.join(root, "AI-for-Revenue-Operations-Commercial-Edition.md");

const original = fs.readFileSync(sourcePath, "utf8").replace(/\r\n/g, "\n");

const chapterEnhancements = {
  "Chapter 1 - Revenue Operations Foundations": {
    summary:
      "Revenue Operations is the executive operating system that connects go-to-market strategy to execution. This chapter establishes the language, ownership model, and lifecycle logic required before Salesforce, Certinia PSA, Gainsight, AI, or automation can create reliable business value.",
    maturity:
      "Level 1 Reactive: teams work from spreadsheets and individual judgment. Level 2 Defined: lifecycle stages and handoffs exist but are inconsistently followed. Level 3 Governed: systems, metrics, and operating cadences are standardized. Level 4 Predictive: risk, forecast, capacity, and customer health are managed through connected leading indicators. Level 5 Adaptive: AI-assisted insights and continuous improvement are embedded into the operating model.",
    scenario:
      "A $40M ARR SaaS company misses its quarterly bookings target despite strong pipeline coverage. The root cause is not pipeline volume; late-stage opportunity hygiene is weak, implementation capacity is constrained, and at-risk renewals are not visible in the executive forecast. A RevOps foundation connects these signals into one leadership cadence.",
    framework:
      "Define lifecycle stages, assign system owners, create handoff criteria, build KPI definitions, establish a weekly operating review, and maintain a continuous improvement backlog.",
  },
  "Chapter 2 - Modern Revenue Technology Stack": {
    summary:
      "The modern revenue stack must function as an integrated operating platform. Salesforce, Certinia PSA, Gainsight, BI, automation tools, and AI assistants should each have a clear role, defined data ownership, and monitored integration behavior.",
    maturity:
      "Level 1 Tool Sprawl. Level 2 Basic Integrations. Level 3 Source-of-Truth Governance. Level 4 Cross-System Intelligence. Level 5 Self-Optimizing Stack with monitored automations and AI-assisted exception management.",
    scenario:
      "Salesforce says a customer is active, Certinia shows the implementation has not started, and Gainsight shows no onboarding CTA. The stack is installed, but the operating architecture is broken. The fix is a source-of-truth matrix and event-driven handoff design.",
    framework:
      "Inventory tools, classify each by system role, document data contracts, monitor integration failures, define ownership, and review stack value every quarter.",
  },
  "Chapter 3 - Salesforce Administration Framework": {
    summary:
      "Salesforce administration is the stewardship of commercial truth. Premium RevOps teams treat Salesforce changes as operating-model decisions, not isolated configuration tickets.",
    maturity:
      "Level 1 Ad Hoc Admin. Level 2 Ticket-Based Admin. Level 3 Governed CRM Operations. Level 4 Revenue Architecture Ownership. Level 5 Predictive and AI-Assisted CRM Optimization.",
    scenario:
      "A sales VP requests five new opportunity fields. A mature admin does not simply add fields; they validate the reporting purpose, field owner, required timing, automation impact, integration impact, and lifecycle gate.",
    framework:
      "Use a CRM design review covering object fit, field reuse, user experience, validation timing, security, reporting, automation, testing, and retirement plan.",
  },
  "Chapter 4 - Certinia PSA Operations Framework": {
    summary:
      "Certinia PSA converts sold work into delivered outcomes. The highest-value PSA implementations connect sales scope, project templates, resource planning, time capture, milestone tracking, margin visibility, and customer health.",
    maturity:
      "Level 1 Manual Projects. Level 2 Standard Templates. Level 3 Governed Delivery Operations. Level 4 Capacity and Margin Intelligence. Level 5 Predictive Delivery Risk Management.",
    scenario:
      "Sales sells a custom implementation as a standard package. PSA template variance, budget burn, and missing resource roles reveal the risk before the customer escalates. Delivery intelligence protects margin and retention.",
    framework:
      "Standardize offerings, map sold products to templates, forecast resource demand, enforce time compliance, score delivery health, and feed project risk into Gainsight.",
  },
  "Chapter 5 - Gainsight Customer Success Operations Framework": {
    summary:
      "Gainsight should operate the customer lifecycle, not merely store CSM notes. A premium CS Ops model connects onboarding, adoption, outcomes, health, renewal readiness, expansion, and advocacy.",
    maturity:
      "Level 1 Manual CSM Tracking. Level 2 Basic CTAs. Level 3 Governed Health and Lifecycle. Level 4 Predictive Renewal Operations. Level 5 Scaled Customer Intelligence.",
    scenario:
      "An enterprise customer has low product adoption, delayed onboarding milestones, and no executive sponsor. Gainsight should trigger a risk CTA, renewal readiness update, and executive escalation before the renewal is in danger.",
    framework:
      "Define lifecycle criteria, build segment-specific health scores, create CTAs with playbooks, integrate adoption and delivery signals, and review at-risk ARR weekly.",
  },
  "Chapter 6 - Revenue Systems Governance": {
    summary:
      "Governance turns system change into business discipline. It protects speed by clarifying who decides, how requests are prioritized, what controls are required, and how releases are adopted.",
    maturity:
      "Level 1 Informal Requests. Level 2 Ticket Queue. Level 3 Release Governance. Level 4 Portfolio Prioritization. Level 5 Business Capability Management.",
    scenario:
      "A small picklist change breaks an executive dashboard because no one assessed downstream report logic. Governance prevents invisible risk by requiring impact analysis.",
    framework:
      "Create intake, classify change type, score value and risk, assess downstream impact, build, test, release, communicate, and measure adoption.",
  },
  "Chapter 7 - Data Quality Management": {
    summary:
      "Data quality is the foundation of trust. The goal is not perfect data everywhere; it is reliable critical data at the moments where decisions and handoffs depend on it.",
    maturity:
      "Level 1 Cleanup Projects. Level 2 Exception Reports. Level 3 Critical Data Governance. Level 4 Preventive Controls. Level 5 Data Quality Intelligence.",
    scenario:
      "A renewal forecast fails because contract end dates, account hierarchy, and renewal opportunity ownership are inconsistent. Critical data governance solves the business issue, not generic cleanup.",
    framework:
      "Define critical fields, assign owners, measure completeness and accuracy, prevent errors at lifecycle gates, remediate exceptions, and review recurring root causes.",
  },
  "Chapter 8 - Executive Reporting Frameworks": {
    summary:
      "Executive reporting should reduce decision latency. Premium dashboards show metric definition, trend, target, variance, owner, risk, and action path.",
    maturity:
      "Level 1 Static Reports. Level 2 Functional Dashboards. Level 3 Certified Executive Metrics. Level 4 Decision-Centered Reporting. Level 5 AI-Assisted Narrative Intelligence.",
    scenario:
      "The CEO sees bookings are green but customer health and delivery margin are red. A mature dashboard connects the signals and forces leadership to inspect quality of revenue, not only volume.",
    framework:
      "Define decisions, select KPIs, certify formulas, design dashboard hierarchy, add drill-downs, capture owner commentary, and review actions.",
  },
  "Chapter 9 - Forecasting Methodologies": {
    summary:
      "Forecasting is a management discipline, not a spreadsheet exercise. Accurate forecasts require clean opportunity data, inspection cadence, historical conversion, risk signals, renewal health, and delivery capacity awareness.",
    maturity:
      "Level 1 Rep Opinion. Level 2 Stage Probability. Level 3 Manager Inspection. Level 4 Data-Assisted Forecasting. Level 5 Predictive Multi-Domain Forecasting.",
    scenario:
      "A deal is marked commit but lacks procurement confirmation, legal redlines, and executive sponsor engagement. A disciplined forecast model moves it out of commit until evidence improves.",
    framework:
      "Separate commit, best case, pipeline, renewal, and capacity forecasts; review changes weekly; measure accuracy by horizon; and coach bias by manager.",
  },
  "Chapter 10 - Project Delivery Intelligence": {
    summary:
      "Project delivery intelligence identifies risk before margin, schedule, and customer trust are damaged. It combines PSA data, PM judgment, customer sentiment, and AI-assisted pattern detection.",
    maturity:
      "Level 1 Manual Status. Level 2 Standard RYG. Level 3 Measured Project Health. Level 4 Cross-System Risk Signals. Level 5 Predictive Recovery Planning.",
    scenario:
      "A project is green in notes but has 70 percent budget burn, 40 percent milestone completion, and two missed customer decisions. Intelligence turns hidden risk into recovery action.",
    framework:
      "Score health across budget, schedule, scope, staffing, sentiment, time compliance, and change orders; review red/yellow projects weekly; and connect risks to Gainsight.",
  },
  "Chapter 11 - Customer Health Scoring Systems": {
    summary:
      "Customer health scoring should explain retention and expansion likelihood. Strong models are segment-specific, transparent, tested against historical outcomes, and tied to action playbooks.",
    maturity:
      "Level 1 CSM Sentiment. Level 2 Basic Scorecard. Level 3 Weighted Health Model. Level 4 Predictive Health and Renewal Correlation. Level 5 Outcome-Based Customer Intelligence.",
    scenario:
      "Two customers both score 70, but one is low adoption with strong executive sponsorship while the other has high usage and poor commercial sentiment. Component visibility matters more than the total score alone.",
    framework:
      "Define dimensions, weight by segment, validate with churn data, create deterioration CTAs, govern manual overrides, and review model performance quarterly.",
  },
  "Chapter 12 - Operational Risk Management": {
    summary:
      "Operational risk management makes revenue surprises visible early. A professional RevOps team tracks risks as managed records with owner, impact, likelihood, mitigation, due date, and escalation path.",
    maturity:
      "Level 1 Issue Reaction. Level 2 Informal Risk Lists. Level 3 Risk Register. Level 4 Executive Risk Cadence. Level 5 Predictive Risk Sensing.",
    scenario:
      "A failed Salesforce-to-PSA integration goes unnoticed for five days. Closed Won deals do not create projects, onboarding is delayed, and revenue recognition inputs are late. Risk controls prevent this chain reaction.",
    framework:
      "Identify risks, classify categories, score impact and likelihood, assign owners, define mitigation, monitor triggers, and conduct root-cause reviews.",
  },
  "Chapter 13 - AI-Powered Revenue Operations": {
    summary:
      "AI creates value when it is applied to governed workflows with clear human review. The strongest use cases are analysis, summarization, drafting, classification, anomaly detection, and operational recommendations.",
    maturity:
      "Level 1 Individual Experimentation. Level 2 Approved Prompt Use. Level 3 Governed AI Workflows. Level 4 AI-Assisted Operations. Level 5 Agentic Revenue Operations with controls.",
    scenario:
      "An AI assistant drafts forecast commentary from Salesforce changes, customer health, and deal risk signals. A manager validates the narrative before it reaches executives.",
    framework:
      "Classify use cases by risk, define approved data categories, create prompt templates, require review, measure time saved, and maintain an AI governance log.",
  },
  "Chapter 14 - Automation Strategy": {
    summary:
      "Automation should increase reliability, not just speed. Mature automation design includes process clarity, ownership, monitoring, exception handling, security review, and retirement criteria.",
    maturity:
      "Level 1 Manual Work. Level 2 Task Automation. Level 3 Governed Workflow Automation. Level 4 Cross-System Orchestration. Level 5 Intelligent Automation Portfolio.",
    scenario:
      "A renewal-risk automation creates CTAs, alerts the account team, and updates a risk dashboard. It does not make commercial decisions without human approval.",
    framework:
      "Score candidates by volume, repetition, rule clarity, data quality, risk, and exception rate; then design, test, monitor, and review ROI.",
  },
  "Chapter 15 - Future of Revenue Operations": {
    summary:
      "The next generation of RevOps will be architecture-led, data-literate, AI-assisted, and outcome-oriented. Teams that govern data and decisions well will extract far more value from AI than teams chasing tools.",
    maturity:
      "Level 1 Admin Support. Level 2 Operational Reporting. Level 3 Revenue Systems Governance. Level 4 Intelligence-Driven Operations. Level 5 Adaptive Revenue Operating System.",
    scenario:
      "Leadership no longer waits for manually assembled decks. A revenue command center combines pipeline, delivery, health, usage, finance, and AI-generated narratives into one weekly decision process.",
    framework:
      "Invest in unified data, operating cadence, AI literacy, automation governance, decision architecture, and continuous improvement.",
  },
};

function enhancementBlock(title, data) {
  return `
### Executive Summary

${data.summary}

### Maturity Model

${data.maturity}

### Real Business Scenario

${data.scenario}

### Implementation Framework

${data.framework}

### Assessment Checklist

- [ ] Ownership is assigned for the relevant process, system, data, and decision cadence.
- [ ] Required data is captured at the right lifecycle moment.
- [ ] Salesforce, Certinia PSA, Gainsight, and reporting impacts are understood where applicable.
- [ ] Executive metrics are defined, formula-based, and tied to action.
- [ ] Risks, exceptions, and escalation paths are documented.
- [ ] Users have enablement, SOPs, and adoption support.

### Executive Recommendations

- Treat this capability as an operating discipline, not a one-time implementation task.
- Review maturity quarterly with Sales, Delivery, Customer Success, Finance, and Systems leadership.
- Prioritize improvements that reduce revenue leakage, decision latency, customer risk, or manual executive reporting.
`;
}

function injectChapterEnhancements(markdown) {
  let result = markdown;
  for (const [chapter, data] of Object.entries(chapterEnhancements)) {
    const marker = `## ${chapter}\n`;
    result = result.replace(marker, `${marker}${enhancementBlock(chapter, data)}\n`);
  }
  return result;
}

const audit = `# Publishing Audit and Premium Enhancement Report

## Audit Summary

The existing PDF has a strong practical foundation: it includes a complete RevOps narrative, cross-system frameworks, dashboard wireframes, KPIs, SOPs, prompts, automation ideas, Notion structures, and commercial assets. To confidently position it as a $49-$199 premium digital product, the content needs stronger publishing architecture, clearer buyer transformation, more implementation scaffolding, richer worksheet assets, explicit maturity models, and a more polished design system.

## Product Enhancement Audit

| Issue | Problem | Why It Reduces Product Value | Improved Version Added |
|---|---|---|---|
| 1 | Front matter is light | Premium buyers expect copyright, disclaimer, usage guidance, and product navigation | Added copyright, disclaimer, license note, how-to-use guide, and product map |
| 2 | Chapter openings lack consulting-style framing | Chapters start quickly but do not always signal executive value | Added executive summaries and maturity models to every chapter |
| 3 | Maturity path is implied | Buyers need to assess where they are and what to do next | Added maturity models and assessment worksheets |
| 4 | Worksheets are missing | Digital products sell better when buyers can implement immediately | Added nine scored professional worksheets |
| 5 | Canva instructions are too compact | The buyer needs production-ready design direction | Added page-type design specs, spacing, fonts, hierarchy, and rationale |
| 6 | Visual diagrams lack Canva recreation detail | ASCII diagrams are useful but need designer instructions | Added diagram purpose, components, flow explanation, and Canva direction |
| 7 | Commercial positioning can be sharper | A product needs a clear promise, buyer profiles, reasons to trust, and differentiators | Added complete positioning system |
| 8 | Product mockups are absent | Online sales pages need visual assets | Added 10 mockup concepts with AI image prompts |
| 9 | Launch materials are not deep enough | Sellers need full campaign execution assets | Added expanded LinkedIn and email packages |
| 10 | Bonus assets need packaging | Existing assets exist but need perceived-value framing | Added seven named bonus assets with descriptions and buyer benefits |
| 11 | Design system needs accessibility guidance | Professional products need consistent color and typography rules | Added color system, typography system, accessibility notes |
| 12 | Chapter content needs more real-world context | Buyers want examples that mirror SaaS operating reality | Added business scenarios across RevOps, Salesforce, Certinia, Gainsight, and SaaS leadership |
| 13 | Assessment interpretation is missing | Worksheets without scoring guidance leave users unsure what to do | Added scoring ranges and improvement recommendations |
| 14 | Trust assets are underdeveloped | Buyers need reasons to believe the product is credible | Added reasons to trust, testimonials strategy, guarantee language, and FAQ expansion |
| 15 | Implementation value could be more explicit | Buyers pay more when transformation path is clear | Added 30/60/90-day roadmap framing and operational adoption guidance |

## Premium Publishing Improvements Applied

- Rebuilt the product as a commercial edition with stronger front matter.
- Added consulting-style executive summaries and maturity models to all chapters.
- Added a complete worksheet system with scoring and interpretation.
- Added a Canva design package, color system, typography system, and page design specifications.
- Added bonus asset packaging to increase perceived value.
- Added full product positioning, sales page, product descriptions, mockup specs, LinkedIn package, and email launch package.
- Preserved the original valuable content instead of shortening it.

`;

const frontMatter = `# AI for Revenue Operations

## The Complete Salesforce, Certinia PSA & Gainsight Playbook

### Commercial Edition

**A premium operating system for Salesforce Administrators, Revenue Operations teams, Business Systems Analysts, Revenue Systems Engineers, Certinia PSA Administrators, Gainsight Administrators, Customer Success Operations, Delivery Operations, and SaaS leaders.**

**Recommended Retail Price:** $49-$199  
**Format:** Premium PDF, implementation workbook, prompt library, KPI library, dashboard pack, governance toolkit, and launch-ready digital product assets  
**Version:** Commercial Edition 1.0  

---

# Copyright and License

Copyright 2026. All rights reserved.

This digital product is intended for internal professional use by the purchaser or licensed organization. No part of this publication may be resold, redistributed, republished, sublicensed, or uploaded to a public template marketplace without written permission from the product owner.

You may adapt the worksheets, prompts, SOPs, dashboard concepts, and governance templates for internal business use. You may not claim the full playbook as your own authored product without substantial transformation and appropriate rights.

# Professional Disclaimer

This publication provides operational, systems, reporting, automation, AI, and go-to-market guidance for educational and professional planning purposes. It is not legal, accounting, tax, financial, cybersecurity, or compliance advice. Salesforce, Certinia, Gainsight, ChatGPT, Claude, Zapier, Make, n8n, Canva, Notion, and other named platforms are trademarks of their respective owners. Always validate system changes in a sandbox, follow your company security policy, and obtain appropriate approvals before implementing automations, integrations, data movement, AI workflows, or production releases.

# How to Use This Commercial Edition

Use this product in three ways:

1. **As an executive playbook:** Align leaders on the revenue operating model, decision cadence, KPI definitions, and transformation roadmap.
2. **As an implementation workbook:** Use the worksheets, SOPs, dashboards, KPI library, prompt library, and automation blueprints to build operational capability.
3. **As a commercial digital product package:** Use the design system, sales page, launch emails, LinkedIn posts, mockup prompts, and bonus positioning to sell or package the product professionally.

# Product Map

| Section | Buyer Outcome |
|---|---|
| Professional Book Content | Understand and implement modern AI-powered RevOps across Salesforce, Certinia PSA, and Gainsight |
| Diagrams and Dashboards | Recreate executive-ready visuals and reporting concepts in Canva or BI tools |
| KPI, SOP, Prompt, and Automation Libraries | Deploy practical operating assets immediately |
| Worksheets and Assessments | Score maturity and identify next best improvements |
| Canva Design Package | Produce a polished, premium PDF and marketing visuals |
| Commercial Assets | Launch, position, and sell the product online |

`;

const diagramEnhancements = `# Premium Diagram Package with Canva Instructions

## Revenue Operations Architecture

**Business Purpose:** Show how executive leadership, RevOps governance, core systems, automation, and data intelligence connect into one operating model.

**ASCII Diagram:**

\`\`\`
Executive Goals
      |
      v
Revenue Operations Governance
      |
      +--> Salesforce: pipeline, accounts, contracts, forecast
      +--> Certinia PSA: projects, resources, time, margin
      +--> Gainsight: health, lifecycle, CTAs, renewal risk
      +--> BI and AI: insights, narratives, anomaly detection
      |
      v
Executive Decisions: growth, capacity, risk, retention, investment
\`\`\`

**Canva Instructions:** Use a horizontal architecture layout with a navy executive band at the top, a central RevOps governance hub, four system columns beneath it, and a bottom decision band. Use thin connector lines, system icons, and status accent colors. Keep the page uncluttered with 0.5 inch margins.

## Salesforce Ecosystem Architecture

**Business Purpose:** Show Salesforce as the commercial source of truth and clarify where downstream systems consume data.

**ASCII Diagram:**

\`\`\`
Lead -> Account -> Contact -> Opportunity -> Quote -> Contract
                                  |
                                  +-> Forecast Dashboard
                                  +-> Certinia Project Intake
                                  +-> Gainsight Customer Lifecycle
                                  +-> Finance and Billing
\`\`\`

**Canva Instructions:** Use a left-to-right lifecycle line with object cards. Place downstream systems as stacked cards under Closed Won. Use Salesforce blue sparingly as an accent, not the full palette.

## Certinia PSA Delivery Flow

**Business Purpose:** Translate sold scope into staffed, tracked, billable, and measurable delivery.

**ASCII Diagram:**

\`\`\`
Closed Won -> Intake -> Template -> Project -> Resource Plan
    -> Execution -> Time/Expense -> Milestones -> Billing Inputs
    -> Health Review -> Closure -> Lessons Learned
\`\`\`

**Canva Instructions:** Use a process-flow page with numbered circles, role icons, and warning markers at intake, staffing, and budget variance. Add a side rail for key controls.

## Gainsight Customer Journey

**Business Purpose:** Show how onboarding, adoption, outcomes, renewal, expansion, and advocacy become managed motions.

**ASCII Diagram:**

\`\`\`
Onboarding -> Adoption -> Value Realization -> Renewal Readiness
       |          |              |                   |
     CTAs      Usage          Outcomes          Health + Forecast
       +----------+--------------+-------------------+
                          Expansion and Advocacy
\`\`\`

**Canva Instructions:** Use a journey map with six stages. Add health-score gauges under each stage and CTA icons for action moments.

## Executive Reporting Architecture

**Business Purpose:** Explain how raw records become trusted leadership decisions.

**ASCII Diagram:**

\`\`\`
Source Records -> Data Quality -> Certified Metrics -> Dashboards
      -> Executive Narrative -> Decisions -> Owners -> Follow-up
\`\`\`

**Canva Instructions:** Use a funnel or stair-step design. Add a certification seal icon near Certified Metrics and action icons near Decisions.

## AI Revenue Operations Framework

**Business Purpose:** Govern AI use from low-risk productivity to high-value decision support.

**ASCII Diagram:**

\`\`\`
Approved Data -> Prompt Template -> AI Draft -> Human Review
      -> Workflow Action -> Measurement -> Governance Log
\`\`\`

**Canva Instructions:** Use a loop diagram with a human approval checkpoint in the center. Use purple only as a small AI accent; keep the core palette navy, white, and blue.

## Forecasting Framework

**Business Purpose:** Combine data, judgment, risk, and history into a forecast leaders can trust.

**ASCII Diagram:**

\`\`\`
Pipeline + Stage + Activity + Deal Risk + Manager Judgment
        + Historical Conversion + Renewal Health + Capacity
                              |
                              v
                 Commit / Best Case / Pipeline Forecast
\`\`\`

**Canva Instructions:** Use input cards flowing into a forecast engine box, then three output cards. Add confidence indicators.

## Data Governance Framework

**Business Purpose:** Make critical revenue data reliable at the point of decision and handoff.

**ASCII Diagram:**

\`\`\`
Critical Data Element -> Owner -> Definition -> Validation Rule
      -> Exception Queue -> Remediation -> Quality Score
\`\`\`

**Canva Instructions:** Use a circular lifecycle with database, owner, shield, and check icons. Use green for governed and amber for exception.

## Customer Health Framework

**Business Purpose:** Explain customer health as a transparent composite of leading and lagging indicators.

**ASCII Diagram:**

\`\`\`
Adoption + Engagement + Outcomes + Support + Delivery + Sentiment
                              |
                              v
                    Health Score and Playbook
                              |
                 Retain | Recover | Expand | Advocate
\`\`\`

**Canva Instructions:** Use component tiles feeding a central score gauge. Show four action pathways at the bottom.

## Automation Architecture

**Business Purpose:** Show how workflows move from trigger to action with monitoring and control.

**ASCII Diagram:**

\`\`\`
Trigger -> Rule Check -> Data Update -> Notification -> Human Approval
      -> System Action -> Error Handling -> Automation Registry
\`\`\`

**Canva Instructions:** Use a swimlane with platform icons for Salesforce, Gainsight, Certinia, Zapier, Make, and n8n.

## Enterprise Data Flow

**Business Purpose:** Show how enterprise systems feed analytics, AI, and executive reporting.

**ASCII Diagram:**

\`\`\`
Salesforce | Certinia | Gainsight | Support | Product | Finance
      \\        |          |          |        |        /
       +-------+----------+----------+--------+-------+
                       Data Platform
                            |
                 BI Dashboards + AI Insights
\`\`\`

**Canva Instructions:** Use source-system cards at top, a data platform layer in the middle, and executive outputs at bottom.

## Revenue Lifecycle

**Business Purpose:** Show the complete lead-to-renewal motion and where RevOps governs handoffs.

**ASCII Diagram:**

\`\`\`
Demand -> Pipeline -> Deal -> Contract -> Delivery -> Adoption
      -> Value -> Renewal -> Expansion -> Advocacy
\`\`\`

**Canva Instructions:** Use a full-width lifecycle ribbon with handoff markers between Sales, Delivery, CS, and Finance.

`;

const worksheets = `# Professional Workbook and Assessment System

## Scoring Instructions

For each assessment, score each statement from 1 to 5.

| Score | Meaning |
|---|---|
| 1 | Not present or fully manual |
| 2 | Partially defined but inconsistent |
| 3 | Defined and repeatable |
| 4 | Governed, measured, and adopted |
| 5 | Optimized, automated, and continuously improved |

**Interpretation:** 0-15 = urgent foundation work. 16-25 = emerging maturity. 26-35 = operationally sound. 36-45 = advanced. 46-50 = leading practice.

## Revenue Operations Assessment

| Capability | Score |
|---|---|
| Revenue lifecycle stages are documented and understood |  |
| Handoffs between Sales, Delivery, CS, Finance, and Support are governed |  |
| Core KPIs are defined in a metric dictionary |  |
| Executive dashboards map to decisions |  |
| Data ownership is assigned |  |
| Forecast, delivery, and renewal reviews are connected |  |
| Revenue systems changes follow intake and prioritization |  |
| Revenue leakage is tracked and reviewed |  |
| AI and automation use cases are governed |  |
| Continuous improvement backlog exists |  |

**Improvement Recommendations:** If score is below 25, prioritize lifecycle mapping and KPI definitions. If 26-35, build governance and data quality controls. If 36+, focus on predictive indicators, automation, and AI-assisted executive narratives.

## Salesforce Governance Assessment

| Capability | Score |
|---|---|
| Object model and record types are documented |  |
| Opportunity stages have entry and exit criteria |  |
| Forecast categories are governed |  |
| Permission sets are maintained with least privilege |  |
| Critical automations are documented |  |
| Change intake and release management are followed |  |
| Report types and dashboards are certified |  |
| Data quality controls exist at lifecycle gates |  |
| Sandbox strategy supports safe testing |  |
| Technical debt is reviewed quarterly |  |

**Improvement Recommendations:** Start with opportunity lifecycle governance, permission cleanup, and release controls. Mature teams should add automation registry, field retirement, and forecast inspection intelligence.

## PSA Maturity Assessment

| Capability | Score |
|---|---|
| Service offerings map to standard project templates |  |
| Closed Won handoff creates complete delivery intake |  |
| Resource roles and skills are standardized |  |
| Utilization targets are defined by role |  |
| Project health combines budget, schedule, scope, staffing, and sentiment |  |
| Change orders are identified and captured |  |
| Time entry compliance is monitored |  |
| Delivery backlog is forecast against capacity |  |
| Project margin is reviewed by offering |  |
| Project closure feeds lessons learned |  |

**Improvement Recommendations:** If weak, standardize templates and handoffs. If moderate, improve project health scoring and change order capture. If mature, connect PSA signals to Gainsight and revenue forecasting.

## Customer Success Assessment

| Capability | Score |
|---|---|
| Customer lifecycle stages have entry and exit criteria |  |
| Health score dimensions and weights are documented |  |
| CTAs are tied to playbooks and outcomes |  |
| Renewal readiness begins at least 120 days before renewal |  |
| Adoption data is reliable and actionable |  |
| Executive sponsor coverage is tracked |  |
| Success plans are used for strategic accounts |  |
| At-risk ARR is reviewed weekly |  |
| Expansion signals are routed consistently |  |
| Churn analysis informs process improvement |  |

**Improvement Recommendations:** Build segment-specific lifecycle stages first, then tune health scoring and renewal readiness. Mature teams should correlate health with renewal outcomes.

## Automation Readiness Assessment

| Capability | Score |
|---|---|
| Automation candidates are scored by value and risk |  |
| Processes are documented before automation |  |
| Automations have named business and technical owners |  |
| Error handling and alerts exist |  |
| Automations are tested before production |  |
| Logs and failures are reviewed |  |
| Cross-system automation has architecture review |  |
| Human approval is used for high-risk actions |  |
| Automation ROI is measured |  |
| Deprecated automations are retired |  |

**Improvement Recommendations:** Do not automate unstable processes. Build an automation registry, error monitoring, and approval checkpoints before scaling.

## AI Readiness Assessment

| Capability | Score |
|---|---|
| Approved AI tools are documented |  |
| Data handling policy is clear |  |
| AI use cases are classified by risk |  |
| Prompt templates exist for repeatable work |  |
| Human review is required for high-impact outputs |  |
| Users are trained in AI limitations |  |
| AI outputs are measured for quality |  |
| Sensitive data is masked where required |  |
| AI workflows are documented |  |
| AI value is tracked through time saved or quality improvement |  |

**Improvement Recommendations:** Start with internal drafting, summarization, and documentation. Avoid autonomous customer, financial, or legal decisions until governance is mature.

## Data Quality Assessment

| Capability | Score |
|---|---|
| Critical data elements are defined |  |
| Field owners are assigned |  |
| Required fields are enforced at the right lifecycle stage |  |
| Duplicate management is active |  |
| Exception reports are reviewed |  |
| Data quality score is visible |  |
| Integrations have validation rules |  |
| Cleanup includes root-cause prevention |  |
| Data dictionary is maintained |  |
| Executive metrics use certified data |  |

**Improvement Recommendations:** Select the top 25 revenue-critical fields and govern those first. Prevention controls matter more than one-time cleanup.

## Executive Reporting Assessment

| Capability | Score |
|---|---|
| Executive reports have a defined decision purpose |  |
| KPI formulas are documented |  |
| Dashboards include targets and trends |  |
| Red metrics have owners and actions |  |
| Data freshness is visible |  |
| Drill-down paths are clear |  |
| Finance validates revenue metrics |  |
| Commentary is reviewed before publication |  |
| Reports are archived when unused |  |
| Meeting cadence uses the dashboard consistently |  |

**Improvement Recommendations:** Remove vanity metrics and build a decision-centered executive scorecard with certified definitions and owner accountability.

## Forecast Accuracy Assessment

| Capability | Score |
|---|---|
| Forecast categories have clear definitions |  |
| Close date hygiene is monitored |  |
| Stage aging is reviewed |  |
| Manager inspection is documented |  |
| Historical conversion is used |  |
| Deal risk factors are captured |  |
| Renewal health influences renewal forecast |  |
| Services capacity informs bookings expectations |  |
| Accuracy is measured by 7, 30, 60, and 90-day horizons |  |
| Forecast bias is reviewed by manager or team |  |

**Improvement Recommendations:** If accuracy is weak, fix definitions and close date hygiene. If moderate, add risk scoring. If mature, add scenario modeling and capacity-aware forecasting.

`;

const designPackage = `# Complete Canva Design Package

## Cover Design

**Layout Structure:** Full-page deep navy background with a subtle diagonal blue gradient. Place the title in the upper-left third, subtitle beneath, and four value tiles near the bottom. Use generous negative space.  
**Spacing:** 0.65 inch outer margin, 28-36 px gap between title and subtitle, 18 px gap between bottom tiles.  
**Typography:** Title in Montserrat ExtraBold 58-68 pt. Subtitle in Source Sans 3 Semibold 24-30 pt. Tile labels in Montserrat Bold 12 pt.  
**Icons:** Use simple line icons for AI, dashboard, governance, and systems architecture.  
**Rationale:** Premium consulting products should feel confident, clean, and executive-ready.

## Back Cover Design

**Layout Structure:** White or cloud background. Add a short product promise, "What You Get" list, target audience row, and website/contact area.  
**Spacing:** 0.7 inch margins, two-column layout for benefits and contents.  
**Typography:** Heading 28 pt, body 11-12 pt.  
**Icons:** Check-circle icons for benefits.  
**Rationale:** The back cover should make the offer easy to understand in under 30 seconds.

## Chapter Divider Design

**Layout Structure:** Full-page section opener with chapter number, chapter title, executive outcome statement, and small architecture motif.  
**Spacing:** Title in vertical center, chapter number top-left, motif bottom-right.  
**Typography:** Chapter number 14 pt uppercase, title 34-42 pt, outcome 14-16 pt.  
**Rationale:** Dividers create a premium reading rhythm and make a long product feel intentional.

## Framework Pages

**Layout Structure:** One framework per page. Use a large diagram, then three supporting blocks: Purpose, When to Use, Operating Owner.  
**Spacing:** Diagram gets 60 percent of page height. Supporting blocks align in three columns.  
**Typography:** Diagram labels 10-12 pt, page title 24 pt.  
**Rationale:** Frameworks should be visually scannable and presentation-ready.

## Dashboard Pages

**Layout Structure:** Header with dashboard name and purpose. Main area shows wireframe. Side column lists KPIs, filters, drill-downs, and executive interpretation.  
**Spacing:** Use 12 px gutters between widgets. Keep cards rectangular with 6-8 px radius.  
**Typography:** Widget labels 9-10 pt, page title 24 pt.  
**Rationale:** Dashboard specs should help builders recreate the report quickly.

## Worksheet Pages

**Layout Structure:** Assessment title, instructions, scoring table, interpretation box, recommendation box.  
**Spacing:** Keep scoring table full width with roomy row height.  
**Typography:** Body 10.5-11 pt, table 9 pt.  
**Rationale:** Worksheets must be printable, writable, and easy to facilitate in workshops.

## Callout Pages

**Layout Structure:** Use callout boxes for Executive Recommendation, Common Pitfall, Implementation Tip, and AI Governance Warning.  
**Spacing:** 16 px padding, 4 px left border, icon in top-left.  
**Colors:** Navy for recommendations, amber for warnings, red for risks, green for success practices.  
**Rationale:** Callouts increase perceived polish and help readers find actionable guidance.

## Case Study Pages

**Layout Structure:** Four-part story: Situation, Signal, Intervention, Result. Add a system stack strip at bottom.  
**Typography:** Case title 22 pt, section labels 10 pt uppercase.  
**Rationale:** Case studies make frameworks tangible without requiring fictional testimonials.

## Prompt Library Pages

**Layout Structure:** Category divider, then prompt cards with Objective, Prompt, Expected Output, Customization Notes.  
**Spacing:** Two cards per page when prompts are long.  
**Rationale:** Prompt assets must feel reusable, not buried in dense tables only.

## KPI Pages

**Layout Structure:** KPI category page with metric cards. Each card includes definition, formula, source, target, and executive interpretation.  
**Typography:** Formula in mono font.  
**Rationale:** Metric cards look premium and are easier to consume than spreadsheet-style tables.

# Professional SaaS Consulting Color System

| Role | Color | Hex | Usage |
|---|---|---|---|
| Primary Navy | Midnight Strategy | #14213D | Covers, headings, executive bands |
| Primary Blue | Signal Blue | #2F80ED | Connectors, highlights, links, key accents |
| Charcoal | Executive Text | #2B2D42 | Body headings and strong text |
| Cloud | Soft Background | #F8F9FA | Page backgrounds and light sections |
| White | Clean Surface | #FFFFFF | Main content background |
| Green | Success | #27AE60 | Healthy status and completed actions |
| Amber | Warning | #F2C94C | Watch items and medium risk |
| Red | Risk | #EB5757 | High risk and urgent action |
| Slate | Border | #D9DEE8 | Tables, rules, card borders |
| Violet | AI Accent | #7C3AED | AI-specific highlights only |

**Accessibility Guidelines:** Use navy or charcoal text on white/cloud backgrounds. Do not place amber text on white for body copy. Use color plus labels for status. Keep contrast high in tables and dashboards.

# Typography System

| Use | Font | Canva Alternative | Size Guidance | Rules |
|---|---|---|---|---|
| Cover Title | Montserrat ExtraBold | League Spartan | 58-68 pt | Use title case, no negative tracking |
| Chapter Title | Montserrat Bold | Poppins Bold | 34-42 pt | Keep line length short |
| Section Heading | Montserrat SemiBold | Poppins SemiBold | 18-24 pt | Use consistent spacing above |
| Body | Source Sans 3 | Open Sans | 10.5-11.5 pt | 1.35-1.5 line height |
| Callout | Source Sans 3 Semibold | Lato Semibold | 10.5-12 pt | Pair with icon and left border |
| Tables | Inter | Arial | 8-9.5 pt | Use alternating rows |
| Code/Diagrams | IBM Plex Mono | Roboto Mono | 7.5-9 pt | Preserve alignment |

`;

const bonusAssets = `# Product Value Enhancement: Bonus Assets

## Bonus #1 - AI Prompt Pack

**Description:** A categorized prompt library for Salesforce, Certinia PSA, Gainsight, RevOps, forecasting, reporting, delivery, CS, documentation, automation, and risk management.  
**Contents:** 150 prompts with objective, prompt text, expected output, and customization notes.  
**Buyer Benefit:** Saves hours of prompt design and gives teams governed starting points.  
**Positioning Statement:** "Start using AI in RevOps immediately without staring at a blank prompt box."

## Bonus #2 - RevOps KPI Library

**Description:** A practical metric dictionary for revenue, delivery, customer success, forecasting, operational, and project KPIs.  
**Contents:** 50 KPIs with definition, formula, source system, business value, target range, and executive interpretation.  
**Buyer Benefit:** Eliminates metric confusion and accelerates executive reporting.  
**Positioning Statement:** "Turn inconsistent reporting into a trusted revenue scorecard."

## Bonus #3 - Executive Dashboard Templates

**Description:** Wireframes for executive, revenue, delivery, CS, project health, resource utilization, forecast, and revenue leakage dashboards.  
**Contents:** Purpose, KPIs, layout, filters, drill-downs, and executive interpretation for each.  
**Buyer Benefit:** Helps teams build dashboards that support decisions instead of decoration.  
**Positioning Statement:** "Build the dashboards executives actually use."

## Bonus #4 - Revenue Operations Audit Checklist

**Description:** A practical audit system for lifecycle, systems, data, governance, reporting, AI, and automation maturity.  
**Contents:** Scored worksheets and improvement recommendations.  
**Buyer Benefit:** Helps buyers diagnose maturity and prioritize improvements.  
**Positioning Statement:** "Know exactly where your RevOps operating model is strong, weak, or exposed."

## Bonus #5 - 90-Day Transformation Roadmap

**Description:** A phased plan for stabilizing foundations, improving visibility, and launching AI-assisted operations.  
**Contents:** 30-day, 60-day, and 90-day implementation plans with executive review templates.  
**Buyer Benefit:** Converts the playbook into a practical execution path.  
**Positioning Statement:** "Move from reactive systems support to a revenue command center in one quarter."

## Bonus #6 - AI Automation Blueprint Collection

**Description:** Automation concepts for common RevOps workflows using ChatGPT, Claude, Salesforce, Gainsight, Certinia, Zapier, Make, and n8n.  
**Contents:** 30 blueprints with business problem, inputs, workflow, tools, outputs, benefits, and risks.  
**Buyer Benefit:** Helps teams identify high-value automation candidates quickly.  
**Positioning Statement:** "Find your next automation win without guessing."

## Bonus #7 - Revenue Systems Governance Toolkit

**Description:** Governance assets for change intake, releases, access, reporting, risk, and operational controls.  
**Contents:** SOP templates, governance recommendations, risk register structure, release calendar, and Notion workspace design.  
**Buyer Benefit:** Reduces system chaos and improves stakeholder trust.  
**Positioning Statement:** "Create the governance layer your revenue stack has been missing."

`;

const commercialAssets = `# Phase 2 - Commercial Asset Creation

## Product Positioning

### Unique Value Proposition

AI for Revenue Operations is the practical operating system for teams that need Salesforce, Certinia PSA, Gainsight, executive reporting, AI, and automation to work together. It combines strategy, implementation templates, prompts, dashboards, KPIs, SOPs, assessments, and launch assets in one premium commercial package.

### Market Positioning

Position the product as a premium practitioner-led toolkit for SaaS operators who are tired of fragmented systems, spreadsheet reporting, unclear ownership, and generic AI advice. It is not an academic ebook. It is a revenue operations implementation kit.

### Target Customer Profiles

| Profile | What They Need | Product Fit |
|---|---|---|
| Salesforce Administrator | Governance, clean data, reporting, automation clarity | CRM framework, SOPs, prompts, dashboards |
| RevOps Leader | Executive visibility and operating cadence | Architecture, KPIs, maturity assessments |
| Business Systems Analyst | Requirements, process maps, templates | Worksheets, SOPs, automation blueprints |
| Certinia PSA Administrator | Delivery process maturity | PSA framework, project dashboards, utilization KPIs |
| Gainsight Administrator | Health scoring and lifecycle operations | CS framework, health model, CTA prompts |
| SaaS Executive | Forecast, risk, retention, and growth visibility | Executive dashboards and reporting flow |

### Primary Pain Points

- Systems do not agree.
- Forecasts are not trusted.
- Delivery risk is discovered late.
- Customer health is subjective.
- Executive dashboards are manually assembled.
- AI usage is scattered and unmanaged.
- Automations exist but are undocumented.
- Data cleanup never seems finished.

### Transformation Promise

In 90 days, a team can use this playbook to move from fragmented operational reporting to a governed RevOps command center with clearer ownership, better data, practical AI workflows, executive dashboards, and repeatable operating cadences.

### Competitive Differentiators

- Combines Salesforce, Certinia PSA, and Gainsight in one operating model.
- Includes implementation assets, not only advice.
- Provides AI prompts and automation blueprints grounded in RevOps work.
- Includes commercial launch assets for creators and consultants.
- Uses executive decision-making as the design center.

### Reasons to Buy

- Saves weeks of building templates from scratch.
- Gives operators a practical structure for transformation.
- Helps standardize KPIs, dashboards, SOPs, and governance.
- Supports AI adoption without ignoring risk and data quality.
- Can be used as a team workbook, consultant toolkit, or digital product.

### Reasons to Trust

- Written from a systems architecture and operations perspective.
- Covers both front-office and post-sale workflows.
- Includes risk, governance, and human review guidance.
- Uses practical examples from SaaS operating reality.
- Provides formulas, workflows, templates, and implementation instructions.

## Product Descriptions

### Short Description

AI for Revenue Operations is a premium playbook for connecting Salesforce, Certinia PSA, Gainsight, dashboards, KPIs, SOPs, AI prompts, and automation into one trusted revenue operating system. Built for RevOps, Salesforce admins, PSA admins, Gainsight admins, CS Ops, and SaaS leaders, it includes practical frameworks, assessments, dashboard templates, automation blueprints, and launch-ready digital product assets.

### Medium Description

AI for Revenue Operations: The Complete Salesforce, Certinia PSA & Gainsight Playbook is a premium commercial toolkit for modern revenue teams. It helps Salesforce Administrators, RevOps leaders, Business Systems Analysts, Certinia PSA Administrators, Gainsight Administrators, Customer Success Operations teams, and SaaS executives build a governed, AI-assisted revenue operating system.

Inside, buyers get 15 professional chapters, maturity models, practical scenarios, executive recommendations, diagrams, dashboard mockups, 50 KPIs, SOP templates, 150 AI prompts, 30 automation blueprints, a Notion workspace structure, assessment worksheets, a Canva design system, and complete commercial launch assets.

The product is designed to help teams improve forecast trust, delivery visibility, customer health operations, data quality, executive reporting, revenue systems governance, and AI automation readiness.

### Long Sales Description

Revenue Operations teams are under more pressure than ever. Executives want accurate forecasts, reliable dashboards, profitable delivery, better retention, and practical AI adoption. Sales teams need Salesforce to support the way they sell. Delivery teams need Certinia PSA to reflect what was sold and what can be delivered. Customer Success teams need Gainsight to surface customer health, renewal risk, and expansion opportunity. Business Systems teams need governance, documentation, and automation that do not collapse under complexity.

AI for Revenue Operations: The Complete Salesforce, Certinia PSA & Gainsight Playbook gives teams a practical way to bring these pieces together.

This is not a generic AI ebook. It is a complete operating manual and commercial digital product package for building a modern revenue operations system. It explains how to design the revenue lifecycle, govern Salesforce, operationalize Certinia PSA, strengthen Gainsight, improve data quality, build executive dashboards, manage forecasting, detect project delivery risk, score customer health, govern AI, and automate repeatable workflows.

The playbook includes 15 enhanced chapters with executive summaries, maturity models, practical examples, implementation frameworks, assessment checklists, action plans, and recommendations. It also includes professional diagrams that can be recreated in Canva, dashboard wireframes, a KPI scorecard library, SOP templates, 150 AI prompts, 30 automation blueprints, Notion workspace structures, implementation roadmaps, and commercial launch materials.

For operators, this product saves time and provides a ready-to-use structure. For consultants, it can become a client delivery accelerator. For digital product creators, it includes the positioning, sales page, email sequence, LinkedIn package, mockup prompts, and design instructions needed to package and sell the asset professionally.

Use it to reduce spreadsheet dependency, eliminate metric confusion, improve handoffs between Sales and Delivery, connect customer health to renewal forecasting, build better executive dashboards, and launch AI workflows with governance.

The result is a more trusted revenue operating system: one where leaders can see what is happening, teams know what to do next, and systems reinforce the way the business actually runs.

## Complete Sales Page

### Headline

Build an AI-Powered Revenue Operations Command Center Across Salesforce, Certinia PSA, and Gainsight.

### Subheadline

The premium playbook, workbook, prompt library, KPI system, dashboard pack, SOP toolkit, and automation blueprint collection for modern SaaS revenue teams.

### Problem

Most revenue teams are not short on tools. They are short on trust. Salesforce shows one version of the pipeline. Certinia PSA reveals delivery constraints too late. Gainsight health scores do not always connect to renewal forecasts. Executive dashboards are rebuilt manually. AI experiments happen in pockets with no governance. Automations exist, but no one knows who owns them.

### Agitation

When systems do not agree, leaders hesitate. Forecast calls become opinion debates. Delivery teams inherit unclear scope. Customer risk is discovered after the save window has closed. Admins become ticket takers instead of operating architects. Every quarter ends with another spreadsheet scramble.

### Solution

AI for Revenue Operations gives you the operating model and assets to connect revenue systems, data, workflows, dashboards, governance, AI, and automation into one practical command center.

### Benefits

- Improve forecast trust and executive decision speed.
- Connect Closed Won deals to delivery readiness.
- Detect customer and project risk earlier.
- Standardize KPI definitions and reporting logic.
- Govern Salesforce, Certinia PSA, and Gainsight workflows.
- Launch AI prompts and automation blueprints safely.
- Reduce manual reporting, rework, and revenue leakage.

### Features

- 15 professional chapters.
- Executive summaries and maturity models.
- 12 Canva-ready diagrams.
- 8 dashboard wireframes.
- 50 KPI scorecards.
- 12 SOP templates.
- 150 AI prompts.
- 30 automation blueprints.
- 9 assessment worksheets.
- Notion workspace architecture.
- Canva design package.
- Launch emails and LinkedIn marketing package.

### What Is Included

You receive a complete premium PDF and implementation manuscript covering RevOps foundations, Salesforce administration, Certinia PSA operations, Gainsight customer success operations, governance, data quality, reporting, forecasting, delivery intelligence, customer health scoring, risk management, AI, automation, and future-state operations.

### Bonus Section

Includes the AI Prompt Pack, RevOps KPI Library, Executive Dashboard Templates, Revenue Operations Audit Checklist, 90-Day Transformation Roadmap, AI Automation Blueprint Collection, and Revenue Systems Governance Toolkit.

### Testimonials Placeholder Strategy

Do not invent testimonials. Instead, collect beta-reader feedback from three groups: a Salesforce admin, a RevOps leader, and a CS Ops practitioner. Ask each reviewer to comment on one measurable outcome: time saved, clarity gained, or implementation value. Use short testimonials with name, title, company type, and permission.

### FAQ

**Is this only for Salesforce teams?** No. Salesforce is central, but the product also covers Certinia PSA, Gainsight, executive reporting, AI, automation, and RevOps governance.

**Can a small SaaS company use it?** Yes. Smaller teams can use the assessments, KPIs, SOPs, and dashboards without implementing every advanced capability.

**Do I need technical skills?** No coding is required to use the playbook, though admins and technical teams can translate the specs into system configuration.

**Is this safe for AI use?** The product includes AI governance guidance, human review recommendations, and data-handling cautions.

**Can consultants use this with clients?** Yes, if your license permits professional use. Customize templates to the client context.

### Guarantee

If you cannot access the files or receive a corrupted download, a replacement copy will be provided. Optional commercial guarantee: seven-day refund for customers who have not downloaded the product.

### Call To Action

Get the complete playbook today and start building a trusted, AI-powered Revenue Operations command center.

## Product Images: 10 Mockups

| # | Mockup | Scene Description | Canva Instructions | AI Image Generation Prompt |
|---|---|---|---|---|
| 1 | Premium PDF Cover | Laptop showing cover on executive desk | Place PDF cover on MacBook frame, navy background accents | Create a realistic premium SaaS consulting ebook mockup on a laptop, navy and white palette, executive desk, clean lighting |
| 2 | Interior Spread | Two-page spread with framework and dashboard | Use book mockup with left framework, right dashboard | Realistic open ebook spread showing business diagrams and dashboard wireframes, premium consulting style |
| 3 | KPI Cards | Stacked cards showing metric definitions | Create floating metric cards with blue accents | Professional KPI library cards for SaaS revenue operations, clean white background, navy text |
| 4 | Prompt Pack | Prompt cards on tablet | Show category tabs and prompt cards | AI prompt library digital product mockup on tablet, modern SaaS design, clean typography |
| 5 | Dashboard Pack | Large monitor with executive dashboard | Use dashboard wireframe and KPI tiles | Executive revenue dashboard on widescreen monitor, SaaS analytics, professional consulting aesthetic |
| 6 | Worksheet Bundle | Printable assessment pages | Show pages with checkboxes and score table | Printable workbook assessment pages for revenue operations, clean professional PDF style |
| 7 | Automation Blueprint | Workflow diagram on screen | Use node-and-arrow diagram | AI automation workflow blueprint for Salesforce, Gainsight, Certinia, modern operations design |
| 8 | Notion System | Notion dashboard on laptop | Use database cards and sidebar | Notion workspace command center for revenue operations, clean organized workspace |
| 9 | Bonus Bundle | 3D stack of documents | Show seven labeled bonus assets | Digital product bundle stack with premium ebook, KPI library, prompts, dashboards, SOP toolkit |
| 10 | Sales Page Hero | Product cover plus value bullets | Use cover on left, bullets on right | Premium digital product sales page hero for AI Revenue Operations playbook, clean SaaS consulting design |

## LinkedIn Marketing Package

### 30 LinkedIn Post Ideas

1. Why RevOps has a trust problem, not a reporting problem.
2. The hidden cost of disconnected Salesforce, PSA, and CS systems.
3. Five signs your forecast process is opinion-based.
4. What Closed Won should trigger in a mature operating model.
5. Why customer health scores fail.
6. How AI should and should not be used in RevOps.
7. The dashboard executives actually need.
8. Revenue leakage sources most teams miss.
9. How to govern Salesforce change requests.
10. Why project delivery risk is a revenue problem.
11. The difference between data cleanup and data governance.
12. How to build a RevOps command center.
13. What every Gainsight health model should explain.
14. PSA utilization metrics that matter beyond billable hours.
15. Why AI prompts need governance.
16. The 90-day RevOps transformation path.
17. How to build a metric dictionary.
18. The best first automation for RevOps.
19. How to connect renewal risk to forecast.
20. Why dashboards need owners.
21. What to include in a revenue systems council.
22. How to audit your revenue stack.
23. What Salesforce admins should ask before creating fields.
24. How to prevent scope creep with PSA data.
25. Why executive reporting should include action owners.
26. How to classify operational risk.
27. What AI can do for meeting summaries and SOPs.
28. The case for RevOps maturity assessments.
29. How to position RevOps as strategic architecture.
30. What a premium RevOps toolkit should include.

### 10 Launch Posts

**Post 1 Hook:** I built the RevOps playbook I wish every SaaS team had.  
**Body:** It connects Salesforce, Certinia PSA, Gainsight, dashboards, KPIs, SOPs, AI prompts, automation blueprints, assessments, and launch assets into one operating system.  
**CTA:** Comment "PLAYBOOK" if you want the details.

**Post 2 Hook:** Your revenue stack should not require a spreadsheet rescue every Friday.  
**Body:** The new AI for Revenue Operations playbook helps teams standardize metrics, govern systems, and build executive dashboards that drive decisions.  
**CTA:** View the product page today.

**Post 3 Hook:** AI will not fix messy RevOps. But governed AI can make good RevOps faster.  
**Body:** The playbook includes 150 prompts, AI readiness assessments, and automation blueprints built for real revenue workflows.  
**CTA:** Get the commercial edition.

**Post 4 Hook:** Closed Won is not the finish line. It is the most important handoff in the revenue lifecycle.  
**Body:** The playbook shows how to connect Salesforce opportunities to PSA projects, Gainsight onboarding, and executive visibility.  
**CTA:** Download the playbook.

**Post 5 Hook:** If your health score cannot explain itself, it cannot guide action.  
**Body:** Inside the playbook: customer health frameworks, renewal readiness workflows, Gainsight prompts, and dashboard templates.  
**CTA:** See what is included.

**Post 6 Hook:** Forecast accuracy is a systems problem, a process problem, and a leadership problem.  
**Body:** This playbook gives teams a practical forecast operating model with categories, risk signals, dashboards, and review cadence.  
**CTA:** Get access today.

**Post 7 Hook:** Revenue leakage is the financial expression of broken handoffs.  
**Body:** The product includes a revenue leakage dashboard, KPI definitions, PSA controls, and process improvement guidance.  
**CTA:** Explore the toolkit.

**Post 8 Hook:** Salesforce admins deserve operating architecture, not endless ticket chaos.  
**Body:** This product gives admins governance frameworks, SOPs, reporting specs, and executive language for better prioritization.  
**CTA:** Share with your Salesforce team.

**Post 9 Hook:** Customer success operations needs more than CTAs.  
**Body:** The playbook covers lifecycle stages, health scoring, renewal readiness, adoption, sponsor coverage, and risk reviews.  
**CTA:** Download the CS Ops section.

**Post 10 Hook:** A premium RevOps system needs dashboards, prompts, SOPs, KPIs, and governance in one place.  
**Body:** That is exactly what this product delivers.  
**CTA:** Buy the playbook today.

### 5 Storytelling Posts

**Hook:** The forecast was green until the quarter was not.  
**Body:** Pipeline coverage looked fine. The issue was hidden: old late-stage deals, weak next steps, no procurement evidence, and customer delivery capacity constraints. The lesson: forecast reviews need risk signals, not just stage totals.  
**CTA:** Build a better forecast operating model.

**Hook:** The project was green in the deck and red in the data.  
**Body:** Budget burn was ahead of milestone completion. Senior resources were overused. Customer decisions were late. PSA data saw the risk before the meeting did.  
**CTA:** Add delivery intelligence to RevOps.

**Hook:** The health score said 82. The customer churned anyway.  
**Body:** The score overweighted usage and ignored executive sponsor loss, unresolved support issues, and delayed value realization. Health models need business context.  
**CTA:** Rebuild health scoring with leading indicators.

**Hook:** The admin added one field. Three dashboards broke.  
**Body:** The field seemed harmless, but it changed reporting logic and integration mapping. Small changes need governance when they touch executive metrics.  
**CTA:** Use a revenue systems change process.

**Hook:** The team tried AI. The outputs were impressive and unusable.  
**Body:** The prompts lacked context, data rules, and review steps. AI becomes valuable when it is governed like an operating workflow.  
**CTA:** Start with approved prompt templates.

### 5 Authority-Building Posts

**Hook:** Mature RevOps teams manage handoffs, not just systems.  
**Body:** Every revenue failure can usually be traced to a handoff: marketing to sales, sales to delivery, delivery to CS, CS to renewal, systems to reporting.  
**CTA:** Audit your top five handoffs.

**Hook:** A dashboard without a decision is visual noise.  
**Body:** Before building a report, ask what decision it supports, who owns the metric, what action happens when it is red, and how often it is reviewed.  
**CTA:** Redesign one dashboard this week.

**Hook:** Data quality should be measured at lifecycle gates.  
**Body:** Do not make every field required from day one. Require the right data at the moment it becomes operationally necessary.  
**CTA:** Define your critical data elements.

**Hook:** Automation without ownership becomes invisible risk.  
**Body:** Every automation needs a business owner, technical owner, error path, documentation, and retirement criteria.  
**CTA:** Build an automation registry.

**Hook:** AI governance is not anti-innovation.  
**Body:** It is how teams use AI with confidence, quality, security, and repeatability.  
**CTA:** Classify your AI use cases by risk.

### 5 Educational Posts

**Hook:** Use this formula for forecast quality.  
**Body:** Forecast quality = clean opportunity data + stage criteria + activity evidence + deal risk + manager inspection + historical conversion + renewal health.  
**CTA:** Save this for your next forecast review.

**Hook:** A strong Closed Won handoff includes seven things.  
**Body:** Scope, products, contract terms, implementation package, sold hours, risks, stakeholders, and kickoff owner.  
**CTA:** Turn this into a checklist.

**Hook:** Customer health should include leading and lagging indicators.  
**Body:** Adoption, engagement, outcomes, support, delivery, sentiment, financial health, and renewal readiness all matter.  
**CTA:** Review your health score weights.

**Hook:** PSA margin issues often start in sales.  
**Body:** Discounting, custom scope, unclear assumptions, and poor handoffs create delivery margin pressure before the project begins.  
**CTA:** Connect sales scope to PSA templates.

**Hook:** The best AI prompt structure is simple.  
**Body:** Role, context, task, data, constraints, output format, review criteria.  
**CTA:** Standardize your team prompts.

### 5 Promotional Posts

**Hook:** The AI for Revenue Operations playbook is live.  
**Body:** Built for Salesforce, Certinia PSA, Gainsight, RevOps, CS Ops, and SaaS leaders. Includes prompts, dashboards, KPIs, SOPs, worksheets, and automation blueprints.  
**CTA:** Get your copy.

**Hook:** Want 150 RevOps AI prompts in one place?  
**Body:** The prompt pack is included inside the commercial edition.  
**CTA:** Download today.

**Hook:** Stop building RevOps templates from scratch.  
**Body:** The playbook includes dashboard specs, KPI formulas, SOPs, assessments, and governance toolkits.  
**CTA:** Buy once, reuse often.

**Hook:** If you own Salesforce, PSA, Gainsight, or executive reporting, this is for you.  
**Body:** Build the operating system behind predictable SaaS revenue.  
**CTA:** View the full product.

**Hook:** Launch pricing is available now.  
**Body:** Get the complete commercial edition before pricing changes.  
**CTA:** Purchase today.

## Email Marketing Package

### Pre-launch Email #1

**Subject:** A RevOps operating system for the AI era is coming  
**Body:** Revenue teams do not need another generic AI guide. They need a practical way to connect Salesforce, Certinia PSA, Gainsight, dashboards, KPIs, SOPs, prompts, and automation into one trusted operating system. I am releasing a new premium playbook built for exactly that. It is designed for RevOps, Salesforce admins, PSA admins, Gainsight admins, CS Ops, and SaaS leaders who want practical assets they can use immediately.

### Pre-launch Email #2

**Subject:** What is inside the AI for Revenue Operations playbook  
**Body:** The playbook includes 15 chapters, 12 diagrams, 8 dashboard templates, 50 KPI definitions, 12 SOPs, 150 AI prompts, 30 automation blueprints, Notion workspace structures, assessment worksheets, and launch-ready commercial assets. It is built to help teams improve forecast trust, delivery visibility, customer health operations, data quality, governance, and AI readiness.

### Launch Email

**Subject:** Now available: AI for Revenue Operations  
**Body:** AI for Revenue Operations: The Complete Salesforce, Certinia PSA & Gainsight Playbook is now available. This premium commercial edition gives you the operating model and templates to connect revenue systems, executive reporting, AI workflows, automation, and governance. If your team is tired of disconnected systems and manual reporting, this playbook gives you a practical path forward.

### Launch Day Reminder

**Subject:** Launch day reminder: build your RevOps command center  
**Body:** The playbook is live today. Use it to standardize KPI definitions, build better dashboards, govern systems changes, improve forecasting, connect PSA delivery risk to customer health, and launch AI workflows with confidence. Get the complete product while launch pricing is available.

### Social Proof Email

**Subject:** Why operators are paying attention to this playbook  
**Body:** The strongest feedback from early readers is simple: this is practical. It does not stop at concepts. It includes prompts, dashboards, KPIs, SOPs, worksheets, automation blueprints, and implementation roadmaps. That is what makes it useful for real revenue teams.

### Last Chance Email

**Subject:** Last chance for launch pricing  
**Body:** Launch pricing for AI for Revenue Operations ends soon. If you want a complete toolkit for Salesforce, Certinia PSA, Gainsight, RevOps governance, executive reporting, AI prompts, automation blueprints, and dashboard design, now is the best time to get it.

# Back Cover Copy

## Build the Revenue Operating System Your SaaS Team Actually Needs

AI for Revenue Operations gives Salesforce administrators, RevOps leaders, Certinia PSA administrators, Gainsight administrators, CS Ops teams, Business Systems teams, and SaaS executives a practical way to connect systems, data, dashboards, AI, automation, and governance.

Inside this commercial edition, you get frameworks, maturity models, implementation checklists, dashboards, KPIs, SOPs, prompts, automation blueprints, Notion structures, assessment worksheets, Canva design instructions, and launch assets.

Use it to improve forecast trust, delivery visibility, customer health operations, executive reporting, data quality, and AI readiness.

**Best for:** RevOps, Salesforce, Certinia PSA, Gainsight, Customer Success Operations, Business Systems, Delivery Operations, and SaaS leadership teams.

`;

const enhancedOriginal = injectChapterEnhancements(original)
  .replace(/^# AI for Revenue Operations[\s\S]*?---\n\n/, "")
  .replace("# Part 2 - Visual Diagrams", `${diagramEnhancements}\n# Part 2 - Original Diagram Library`)
  .replace("# Part 9 - Digital Product Bonus Materials", `${worksheets}\n${bonusAssets}\n# Part 9 - Digital Product Bonus Materials`)
  .replace("# Part 11 - Design Instructions", `${designPackage}\n# Part 11 - Original Design Instructions`)
  .replace(/\n$/, "");

const final = `${audit}\n---\n\n${frontMatter}\n\n${enhancedOriginal}\n\n${commercialAssets}\n`;

fs.writeFileSync(outPath, final);
console.log(outPath);
