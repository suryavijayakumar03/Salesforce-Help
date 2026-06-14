# AI for Revenue Operations

## The Complete Salesforce, Certinia PSA & Gainsight Playbook

### A premium operating system for SaaS revenue teams, Salesforce administrators, Certinia PSA administrators, Gainsight administrators, business systems analysts, customer success operations, and revenue leaders

**Edition:** Professional Digital Product  
**Recommended Price:** $49 to $199  
**Use Cases:** Revenue operations transformation, systems governance, executive reporting, PSA maturity, customer success operations, AI enablement, automation strategy, dashboard design, KPI standardization, SOP creation, and operating cadence design.

---

## How to Use This Playbook

This playbook is designed as a working operating manual, not a theory book. Use it to build a complete revenue operations system across Salesforce, Certinia PSA, Gainsight, analytics, AI assistants, workflow automation tools, and executive review cadences.

The fastest path is:

1. Read Chapters 1 to 6 to align operating principles.
2. Use Chapters 7 to 12 to stabilize data, reporting, forecasting, delivery, customer health, and risk.
3. Use Chapters 13 to 15 to add AI, automation, and future-state operating models.
4. Deploy the dashboards, KPIs, SOPs, prompts, automations, Notion system, and bonus materials as implementation assets.

---

# Part 1 - Professional Book Content

## Chapter 1 - Revenue Operations Foundations

### Concepts

Revenue Operations is the operating model that connects marketing, sales, delivery, finance, customer success, support, and executive leadership around one revenue system. A mature RevOps function does not merely administer tools. It creates a reliable mechanism for converting market demand into booked revenue, delivered value, retained customers, and predictable growth.

In a SaaS or services-led organization, RevOps owns the connective tissue between process, data, systems, incentives, reporting, and decision cadence. Salesforce may hold the commercial record, Certinia PSA may manage services delivery, and Gainsight may manage customer lifecycle and health. RevOps ensures those platforms tell one coherent story.

The central question is simple: can the business trust its operating system? Trust means executives can answer these questions without a spreadsheet fire drill:

- What revenue will close this quarter?
- What services capacity is required to deliver what we sell?
- Which customers are at risk before renewal?
- Where are projects over budget, under-resourced, or mis-scoped?
- What operational bottlenecks are causing revenue leakage?
- Which system data is trusted, stale, duplicated, or manually corrected?

### Framework: The RevOps Value Chain

```
Demand -> Pipeline -> Quote -> Contract -> Project -> Delivery -> Adoption -> Renewal -> Expansion
   |         |          |          |          |          |          |          |          |
 Marketing  Sales      Deal Desk  Finance    PSA        Delivery   CS         CS/Sales   Growth
```

RevOps maturity depends on the strength of each handoff. A weak handoff produces rework, unclear ownership, delayed reporting, customer frustration, or margin erosion.

### Best Practices

- Define one source of truth for each core object: account, opportunity, contract, project, resource, customer health, renewal, and forecast.
- Treat processes as products. Each major workflow needs an owner, user experience, data model, release path, and success metric.
- Design governance before automation. Automating an ambiguous process scales confusion.
- Tie every dashboard to a business decision. If a report does not change action, it should not be an executive artifact.
- Connect front-office and post-sale operations. Sales commitments must become delivery plans, customer success motions, and financial forecasts.

### Example

A SaaS company sells implementation projects with annual subscriptions. Salesforce tracks opportunities and contracts. Certinia PSA tracks project budgets, milestones, time, expenses, and utilization. Gainsight tracks onboarding health, adoption, risk, and renewal readiness.

Without RevOps, each team optimizes locally. Sales closes deals without delivery capacity visibility. Delivery receives projects with incomplete scope. Customer Success sees health decline after missed onboarding milestones. Finance adjusts revenue forecasts manually.

With RevOps, closed-won opportunities automatically create delivery intake records, PSA projects, onboarding CTAs, forecast category updates, executive dashboard signals, and risk review tasks.

### Common Mistakes

- Treating RevOps as reporting support instead of operating architecture.
- Letting each department define its own account hierarchy and lifecycle stages.
- Building dashboards before defining KPI formulas.
- Using automation to compensate for poor process design.
- Allowing unmanaged fields, stale picklists, and duplicate objects to become the de facto operating model.

### Executive Recommendations

- Appoint a single executive sponsor for revenue systems governance.
- Create a quarterly Revenue Systems Council with Sales, CS, Delivery, Finance, and IT representation.
- Fund data quality as a business capability, not as cleanup work.
- Require every major revenue initiative to include system impact, reporting impact, data impact, and change management impact.

### Checklist

- [ ] Revenue lifecycle stages are documented.
- [ ] Core systems and sources of truth are defined.
- [ ] Key handoffs have owners and SLAs.
- [ ] Executive dashboards map to decisions.
- [ ] Salesforce, Certinia PSA, and Gainsight ownership is clear.
- [ ] Data governance roles are assigned.
- [ ] Forecast, delivery, and renewal cadences are connected.

### Action Plan

1. Map the current revenue lifecycle from lead to renewal.
2. Identify the top five broken handoffs.
3. Assign an owner to each handoff.
4. Define the system event that starts and ends each handoff.
5. Create one weekly operating review using trusted system data.
6. Eliminate one spreadsheet-based executive process within 30 days.

---

## Chapter 2 - Modern Revenue Technology Stack

### Concepts

A modern revenue technology stack is an integrated system of record, engagement, intelligence, and automation. The stack should reduce friction, improve decisions, and preserve clean data. It should not become a maze of disconnected tools, sync jobs, and unmanaged fields.

For the target audience of this playbook, the core stack usually includes:

- Salesforce as the CRM and commercial system of record.
- Certinia PSA as the services delivery and professional services operations platform.
- Gainsight as the customer success, health, adoption, and renewal operating platform.
- Business intelligence tools for analytics.
- AI assistants for analysis, drafting, summarization, pattern detection, and operational support.
- Automation platforms such as Zapier, Make, or n8n for lightweight orchestration.
- Data warehouse or integration middleware for scalable data movement.

### Framework: Stack Layers

```
Executive Intelligence  | BI, board dashboards, AI summaries
Operational Systems     | Salesforce, Certinia PSA, Gainsight
Engagement Systems      | Email, calendar, community, support, CS communications
Automation Layer        | Flow, Apex, Gainsight Rules, Zapier, Make, n8n
Data Layer              | Warehouse, ETL, identity resolution, data quality rules
Governance Layer        | Access, release management, audit, documentation, controls
```

### Best Practices

- Keep CRM objects focused on commercial truth, not every downstream detail.
- Push delivery execution into PSA rather than overloading opportunities or cases.
- Use Gainsight for customer lifecycle orchestration, not as a duplicate CRM.
- Create data contracts between systems: fields, direction, frequency, owner, and error handling.
- Monitor integration failures like business incidents, not technical noise.

### Example

When an opportunity reaches Closed Won in Salesforce:

- Contract and account data become locked or governed.
- A project intake record is created in Certinia PSA.
- Implementation stage and kickoff CTA are created in Gainsight.
- Finance receives billing-relevant fields.
- Executive dashboard updates bookings, delivery backlog, and onboarding volume.
- AI generates a delivery brief from opportunity notes, scope, products sold, and risk flags.

### Common Mistakes

- Buying tools to solve process problems.
- Syncing every field between systems without a usage reason.
- Allowing users to update the same business value in multiple systems.
- Treating automation platforms as invisible infrastructure with no owner.
- Ignoring license optimization and permission creep.

### Executive Recommendations

- Maintain a revenue technology inventory with owner, cost, purpose, renewal date, and data handled.
- Review stack overlap twice per year.
- Require an integration design document before adding cross-system automation.
- Measure stack value using adoption, cycle time, data quality, and decision latency.

### Checklist

- [ ] Every tool has a business owner and technical owner.
- [ ] Source-of-truth rules are documented.
- [ ] Integrations have monitoring and escalation paths.
- [ ] Data sync direction is known.
- [ ] User permissions are reviewed quarterly.
- [ ] AI tools are approved for appropriate data categories.

### Action Plan

1. Create a revenue stack inventory.
2. Classify each tool by system of record, system of engagement, intelligence, or automation.
3. Identify duplicate data entry points.
4. Document the top ten integration dependencies.
5. Build a decommission or consolidation backlog.

---

## Chapter 3 - Salesforce Administration Framework

### Concepts

Salesforce administration in RevOps is not just user management, page layouts, or field creation. It is the design and stewardship of the commercial operating model. Salesforce should make it easier for sellers, managers, finance, delivery, and executives to trust pipeline, account, contract, and activity data.

The Salesforce admin must balance usability, governance, reporting accuracy, security, and automation. Every field, validation rule, flow, permission set, and record type has an operating cost.

### Framework: Salesforce Operating Pillars

1. Data model: objects, relationships, record types, fields, and lifecycle stages.
2. User experience: apps, pages, quick actions, path, guidance, and navigation.
3. Automation: Flow, approval processes, Apex, scheduled jobs, and integrations.
4. Security: profiles, permission sets, roles, sharing, field-level security, and audit.
5. Reporting: report types, dashboards, forecast categories, and executive metrics.
6. Release management: sandboxes, deployments, testing, documentation, and rollback plans.

### Best Practices

- Use permission sets and permission set groups for scalable access management.
- Keep validation rules aligned to business-critical data requirements.
- Use Flow for declarative automation where maintainability is strong.
- Use Apex or integration middleware when transaction control, scale, or complexity requires it.
- Keep page layouts role-based and concise.
- Create field descriptions for executive, integration, and compliance-critical fields.
- Retire unused fields and automations through controlled cleanup.

### Example

A required implementation handoff field should not be required at opportunity creation. It should become required when the opportunity enters late-stage forecast categories or before Closed Won. This protects seller productivity while ensuring delivery receives complete scope details.

### Common Mistakes

- Creating fields before checking whether an existing field already solves the business need.
- Using too many record types for minor UI differences.
- Letting Flow sprawl without naming conventions and documentation.
- Creating dashboard filters that hide data quality issues.
- Granting broad profile access instead of precise permission sets.

### Executive Recommendations

- Fund a Salesforce technical debt review every quarter.
- Require business cases for new fields and automations.
- Approve a Salesforce change advisory workflow for high-impact changes.
- Track admin work by business outcome, not ticket volume.

### Checklist

- [ ] Object model is documented.
- [ ] Opportunity stages and forecast categories are aligned.
- [ ] Closed Won criteria are enforced.
- [ ] Permission sets are maintained.
- [ ] Critical automations are documented.
- [ ] Report types are governed.
- [ ] Sandbox and release path is defined.

### Action Plan

1. Export field metadata for Account, Opportunity, Contract, and Case.
2. Identify unused, duplicate, and unclear fields.
3. Review all active Flows by business process.
4. Create a Salesforce change intake form.
5. Define release windows and emergency change rules.

---

## Chapter 4 - Certinia PSA Operations Framework

### Concepts

Certinia PSA provides the operational system for professional services delivery. It connects sold scope to project plans, resources, utilization, time, expenses, milestones, revenue recognition inputs, margin, and delivery health.

In a RevOps architecture, Certinia PSA answers three critical questions:

- Can we deliver what we sold?
- Are projects profitable and on track?
- Do delivery trends create revenue risk or expansion opportunity?

### Framework: PSA Lifecycle

```
Closed Won -> Delivery Intake -> Project Setup -> Resource Planning -> Execution
       -> Time & Expense -> Milestones -> Billing Inputs -> Health Review -> Closure
```

### Best Practices

- Standardize project templates by service offering.
- Connect sales scope fields to project creation rules.
- Use resource roles and skills consistently.
- Review utilization by billable, non-billable, productive, and available capacity.
- Establish project health criteria that combine budget, schedule, scope, staffing, and customer sentiment.
- Close projects with lessons learned and expansion signals.

### Example

An implementation package sold in Salesforce should map to a Certinia project template with predefined phases, tasks, estimated hours, milestone structure, resource roles, and default health checks. If the deal includes custom scope, the delivery intake process should require review before project activation.

### Common Mistakes

- Creating each project manually from scratch.
- Treating utilization as the only delivery metric.
- Ignoring non-billable work that signals product, enablement, or onboarding issues.
- Failing to reconcile sold hours to planned hours.
- Letting project managers update status in slide decks instead of PSA.

### Executive Recommendations

- Require project templates for repeatable offerings.
- Review sold margin vs delivered margin monthly.
- Track delivery backlog against capacity before approving aggressive sales targets.
- Connect delivery risk to renewal and expansion reviews.

### Checklist

- [ ] Project templates exist for core offerings.
- [ ] Closed Won to project creation is governed.
- [ ] Resource roles and skills are standardized.
- [ ] Time entry compliance is monitored.
- [ ] Project health fields are defined.
- [ ] Margin and budget variance are reported.
- [ ] Closure process captures lessons learned.

### Action Plan

1. List the top five service offerings.
2. Create or refine templates for each offering.
3. Define project health scoring.
4. Build a weekly delivery operations dashboard.
5. Add risk escalation from PSA to CS and executive review.

---

## Chapter 5 - Gainsight Customer Success Operations Framework

### Concepts

Gainsight operationalizes customer success by combining customer data, health scoring, CTAs, playbooks, lifecycle stages, success plans, adoption signals, renewal visibility, and executive reporting. A strong Gainsight implementation helps teams detect risk early, prioritize action, and scale consistent customer engagement.

Gainsight should not become a passive repository of CS notes. It should be the customer operating layer where lifecycle movement, health signals, stakeholder engagement, adoption, risk, and renewal readiness become actionable.

### Framework: Customer Success Operating Model

```
Onboarding -> Adoption -> Value Realization -> Renewal Readiness -> Expansion -> Advocacy
    |            |              |                    |              |           |
 CTAs        Usage Data     Outcomes             Forecast        Sales        Marketing
```

### Best Practices

- Define lifecycle stages with entry and exit criteria.
- Build health scores from leading and lagging indicators.
- Use CTAs to drive action, not merely notify users.
- Standardize success plans for strategic accounts.
- Connect onboarding outcomes to long-term health.
- Use renewal readiness views at least 120 days before renewal.

### Example

A customer with delayed implementation milestones, low admin login activity, no executive sponsor identified, and declining support sentiment should automatically generate a risk CTA, update the health score, and appear in the renewal risk dashboard.

### Common Mistakes

- Overweighting subjective CSM sentiment.
- Building too many CTAs with no prioritization.
- Treating all customers the same regardless of segment.
- Failing to define what good adoption looks like by product or use case.
- Letting health scores be visible but unexplained.

### Executive Recommendations

- Approve a documented health score model.
- Require customer risk reviews to include both data signals and owner narratives.
- Align renewal forecasting with Gainsight health and Salesforce renewal opportunities.
- Measure CSM productivity by value motions completed, not only customer touches.

### Checklist

- [ ] Lifecycle stages are defined.
- [ ] Health score measures are documented.
- [ ] CTAs have playbooks and owners.
- [ ] Renewal readiness process exists.
- [ ] Success plan templates are available.
- [ ] Adoption data sources are connected.
- [ ] Risk escalation is governed.

### Action Plan

1. Audit current health score measures.
2. Define segment-specific customer lifecycle stages.
3. Build top ten CTAs with playbooks.
4. Connect implementation completion to onboarding health.
5. Create a weekly CS operations review.

---

## Chapter 6 - Revenue Systems Governance

### Concepts

Governance is the discipline of making systems reliable, secure, scalable, and aligned to business priorities. It is not bureaucracy. Good governance speeds work because teams know where to request changes, how decisions are made, what standards apply, and which data can be trusted.

### Framework: Governance Board

```
Executive Sponsor
       |
Revenue Systems Council
       |
Change Intake -> Impact Assessment -> Prioritization -> Build -> UAT -> Release -> Adoption Review
```

### Best Practices

- Use a single intake process for revenue systems changes.
- Score requests by business value, risk, compliance, user impact, and effort.
- Maintain decision logs for rejected and deferred requests.
- Define emergency change criteria.
- Review adoption after release.

### Example

A sales leader requests a new opportunity field for competitor notes. Governance asks: Does a field already exist? Who will update it? Is it reportable? Is it required for a decision? Does it need picklist values? Will it sync anywhere? What happens if it is blank?

### Common Mistakes

- Approving changes based on title or urgency rather than impact.
- Letting small changes bypass documentation.
- Treating UAT as optional.
- Ignoring downstream reporting and integration effects.

### Executive Recommendations

- Make the council monthly for normal changes and weekly during major transformation.
- Publish a simple change calendar.
- Require every major change to include enablement.
- Review system debt as part of quarterly planning.

### Checklist

- [ ] Change intake form exists.
- [ ] Prioritization model is documented.
- [ ] Release calendar is visible.
- [ ] UAT owners are assigned.
- [ ] Change communications are standardized.
- [ ] Post-release review is performed.

### Action Plan

1. Create a systems governance charter.
2. Define request types and SLAs.
3. Build a release calendar.
4. Create a change impact template.
5. Launch a monthly Revenue Systems Council.

---

## Chapter 7 - Data Quality Management

### Concepts

Data quality is operational trust. It is the degree to which data is accurate, complete, timely, consistent, unique, and fit for decision-making. Poor data quality causes forecast misses, delivery delays, churn surprises, billing errors, and executive doubt.

### Framework: Six Dimensions of Data Quality

```
Accuracy | Completeness | Timeliness | Consistency | Uniqueness | Usability
```

### Best Practices

- Define critical data elements for each revenue process.
- Measure data quality at lifecycle gates.
- Prevent bad data at entry where practical.
- Use automated enrichment carefully and audit changes.
- Assign data owners by domain.
- Build exception queues for remediation.

### Example

Closed Won opportunities must include legal entity, billing account, products, subscription start date, implementation package, sold hours, primary contact, executive sponsor, and handoff notes. Missing values should block project creation or route to an exception queue.

### Common Mistakes

- Running cleanup projects without prevention controls.
- Making too many fields required too early.
- Confusing data completeness with data usefulness.
- Ignoring duplicate accounts and contacts until reporting fails.

### Executive Recommendations

- Define a data quality score for board-level metrics.
- Review data exceptions weekly in operations meetings.
- Tie critical field completion to stage movement.
- Fund ongoing stewardship instead of one-time cleanup.

### Checklist

- [ ] Critical data elements are defined.
- [ ] Data owners are assigned.
- [ ] Duplicate management exists.
- [ ] Exception reports are active.
- [ ] Completeness is measured by stage.
- [ ] Data cleanup backlog is prioritized.

### Action Plan

1. Select 25 critical revenue fields.
2. Define quality rules for each field.
3. Build data quality dashboards.
4. Assign remediation owners.
5. Add prevention controls for the top five recurring issues.

---

## Chapter 8 - Executive Reporting Frameworks

### Concepts

Executive reporting turns operational data into decisions. The best executive dashboards are clear, timely, layered, and action-oriented. They expose trend, variance, ownership, and next decision.

### Framework: Executive Reporting Pyramid

```
Board Metrics
Executive KPIs
Functional Scorecards
Operational Detail
Raw Records
```

### Best Practices

- Use consistent metric definitions across dashboards.
- Show trend and target, not just current value.
- Include owner and next action for red metrics.
- Separate operational dashboards from executive dashboards.
- Use commentary fields or AI-generated summaries with human review.

### Example

Instead of showing only "pipeline coverage = 2.8x", show target 3.5x, trend down 0.4x, top contributing segment, next action owner, and forecast risk.

### Common Mistakes

- Overloading dashboards with every available chart.
- Mixing leading indicators and outcomes without labels.
- Reporting vanity metrics without decision value.
- Using inconsistent date logic between teams.

### Executive Recommendations

- Approve a metric dictionary.
- Review dashboards in a consistent weekly and monthly cadence.
- Require red metrics to have action plans.
- Archive reports that are not used for decisions.

### Checklist

- [ ] Each executive dashboard has a decision purpose.
- [ ] Metric formulas are documented.
- [ ] Data freshness is visible.
- [ ] Targets are included.
- [ ] Variance explanation is required.
- [ ] Drill-down paths are clear.

### Action Plan

1. Interview executives on recurring decisions.
2. Create metric dictionary.
3. Build dashboard wireframes before implementation.
4. Validate formulas with Finance and Operations.
5. Launch dashboard review cadence.

---

## Chapter 9 - Forecasting Methodologies

### Concepts

Forecasting is the disciplined estimation of future revenue, delivery demand, renewal outcomes, and operational capacity. A mature RevOps function forecasts across bookings, revenue, services delivery, renewals, utilization, and customer risk.

### Framework: Forecast Inputs

```
Pipeline + Stage + Rep Commit + Historical Conversion + Deal Risk + Capacity + Renewal Health = Forecast
```

### Best Practices

- Separate pipeline forecast, commit forecast, revenue forecast, and capacity forecast.
- Use stage-based probabilities as baseline, not final truth.
- Include qualitative deal inspection and quantitative conversion patterns.
- Track forecast accuracy by manager, segment, region, and product.
- Connect services forecast to sales forecast.

### Example

A $250,000 enterprise opportunity at proposal stage may carry a 40 percent system probability, but the AI-assisted risk model flags no economic buyer, delayed procurement, low activity, and no technical validation. The manager forecast should reflect those risks rather than accept the stage probability.

### Common Mistakes

- Treating close date as a seller wish date.
- Failing to distinguish best case from commit.
- Ignoring services capacity constraints.
- Reporting forecast accuracy without analyzing bias.

### Executive Recommendations

- Establish a weekly forecast council.
- Publish forecast definitions.
- Require risk commentary for large deals.
- Compare forecast accuracy by horizon: 7, 30, 60, and 90 days.

### Checklist

- [ ] Forecast categories are defined.
- [ ] Close date hygiene is monitored.
- [ ] Renewal forecast is integrated.
- [ ] Delivery capacity forecast exists.
- [ ] Forecast accuracy is measured.
- [ ] Deal risk factors are captured.

### Action Plan

1. Define forecast categories and exit criteria.
2. Build forecast accuracy reports.
3. Add deal risk fields and manager inspection workflow.
4. Connect PSA backlog to sales forecast.
5. Launch weekly forecast review.

---

## Chapter 10 - Project Delivery Intelligence

### Concepts

Project delivery intelligence combines PSA data, project manager updates, customer sentiment, capacity data, financial metrics, and AI analysis to identify delivery risk early. It helps leaders understand whether sold value is becoming delivered value.

### Framework: Delivery Health Model

```
Schedule + Budget + Scope + Staffing + Customer Sentiment + Time Compliance + Change Requests = Project Health
```

### Best Practices

- Use measurable health dimensions.
- Require project managers to update status on a regular cadence.
- Track planned vs actual hours by phase.
- Monitor milestone slippage.
- Connect project risk to Gainsight customer health.

### Example

A project is 60 percent through planned budget but only 35 percent through milestone completion. Time entries show heavy senior architect usage, and the customer has missed two decision meetings. This should trigger delivery escalation and customer success involvement.

### Common Mistakes

- Marking projects green based on optimism.
- Reviewing budget variance after the project is already unrecoverable.
- Ignoring unstaffed future work.
- Failing to track change orders.

### Executive Recommendations

- Require red and yellow project reviews weekly.
- Publish delivery margin by offering.
- Use AI to summarize project risks, but require PM validation.
- Connect project closure insights to product, sales, and enablement.

### Checklist

- [ ] Delivery health dimensions are defined.
- [ ] Project templates include budgets and milestones.
- [ ] Time compliance is monitored.
- [ ] Change orders are tracked.
- [ ] Project risks sync to customer health.
- [ ] Delivery review cadence exists.

### Action Plan

1. Define health scoring by project type.
2. Build project variance reports.
3. Add AI-generated risk summaries for PM review.
4. Create escalation playbooks.
5. Add post-project lessons to offering improvement backlog.

---

## Chapter 11 - Customer Health Scoring Systems

### Concepts

Customer health scoring predicts the likelihood of retention, expansion, advocacy, and value realization. A strong health model combines product usage, lifecycle progress, engagement, support, financial status, delivery performance, sentiment, and business outcomes.

### Framework: Health Score Dimensions

```
Adoption | Engagement | Outcomes | Support | Financial | Delivery | Sentiment | Renewal
```

### Best Practices

- Use weighted scoring by segment.
- Include leading indicators such as onboarding milestone completion.
- Avoid relying only on lagging indicators such as renewal loss.
- Review model performance quarterly.
- Make score explanations visible to users.

### Example

Enterprise customers may weight executive engagement and business outcomes more heavily. SMB customers may weight product usage and support trends more heavily. A one-size score creates false confidence.

### Common Mistakes

- Creating health scores that cannot explain themselves.
- Updating scores too slowly.
- Ignoring product-specific usage patterns.
- Allowing manual overrides without reason codes.

### Executive Recommendations

- Tie health scoring to renewal forecasting.
- Require health score governance with CS, RevOps, Product, and Finance.
- Audit churned accounts to improve scoring.
- Use health trends rather than current score alone.

### Checklist

- [ ] Health dimensions are defined.
- [ ] Weights are segment-specific.
- [ ] Data sources are reliable.
- [ ] Manual overrides are governed.
- [ ] Health-to-renewal correlation is reviewed.
- [ ] Playbooks exist for score changes.

### Action Plan

1. Define health dimensions.
2. Assign weights by segment.
3. Validate with historical churn and renewal data.
4. Build CTA rules for deteriorating health.
5. Review model quarterly.

---

## Chapter 12 - Operational Risk Management

### Concepts

Operational risk is the possibility that process, data, systems, people, or governance failures will harm revenue outcomes. In RevOps, risks include forecast inaccuracies, failed integrations, unauthorized access, capacity shortages, implementation delays, churn exposure, and reporting errors.

### Framework: Risk Register

```
Risk -> Cause -> Impact -> Likelihood -> Owner -> Mitigation -> Due Date -> Status
```

### Best Practices

- Maintain a living risk register.
- Classify risk by revenue, delivery, customer, system, compliance, and data.
- Assign owners and due dates.
- Escalate risks based on impact thresholds.
- Review risks in operating cadence.

### Example

If a Salesforce to Certinia integration fails for Closed Won opportunities, delivery projects may not be created. The risk should include detection method, escalation owner, manual workaround, SLA, and remediation plan.

### Common Mistakes

- Treating risks as meeting notes instead of managed records.
- Tracking issues but not root causes.
- Failing to define trigger thresholds.
- Leaving mitigation without owners.

### Executive Recommendations

- Include top operational risks in monthly executive review.
- Require mitigation plans for all red risks.
- Assign risk owners at leadership level for systemic risks.
- Track recurring incidents as process debt.

### Checklist

- [ ] Risk categories are defined.
- [ ] Risk register exists.
- [ ] Owners are assigned.
- [ ] Escalation thresholds are documented.
- [ ] Mitigation status is reviewed.
- [ ] Incidents feed root-cause analysis.

### Action Plan

1. Create a revenue operations risk register.
2. Identify top ten risks.
3. Assign owners and impact scores.
4. Define mitigation plans.
5. Review risks weekly until stabilized.

---

## Chapter 13 - AI-Powered Revenue Operations

### Concepts

AI in RevOps should improve analysis, communication, documentation, anomaly detection, process design, and decision support. The goal is not to replace operators. The goal is to help operators notice patterns faster, produce better artifacts, and reduce repetitive work.

### Framework: AI Use Case Ladder

```
Drafting -> Summarization -> Classification -> Analysis -> Recommendation -> Automation -> Agentic Workflows
```

### Best Practices

- Start with low-risk internal workflows.
- Define approved data categories for AI tools.
- Use structured prompts with role, context, task, data, constraints, and output format.
- Require human review for customer-facing, financial, legal, and executive materials.
- Measure time saved and quality improvement.

### Example

An AI assistant can summarize top forecast risks from Salesforce opportunity data, recent activity notes, next steps, close date movement, and manager comments. The output should be reviewed by the sales manager before executive presentation.

### Common Mistakes

- Pasting sensitive customer data into unapproved tools.
- Asking vague prompts and expecting precise outputs.
- Automating decisions without controls.
- Ignoring hallucination risk.

### Executive Recommendations

- Create an AI acceptable use policy.
- Launch an AI pilot for reporting commentary, SOP drafting, and meeting summaries.
- Approve AI governance for data security and human review.
- Track AI ROI by cycle time reduction and decision quality.

### Checklist

- [ ] AI use cases are categorized by risk.
- [ ] Approved tools are listed.
- [ ] Sensitive data rules are documented.
- [ ] Prompt templates exist.
- [ ] Human review is required for high-impact outputs.
- [ ] AI performance is measured.

### Action Plan

1. Identify 20 repetitive RevOps workflows.
2. Classify each by risk and value.
3. Select five AI pilot workflows.
4. Build prompt templates.
5. Measure time saved and error reduction.

---

## Chapter 14 - Automation Strategy

### Concepts

Automation is the design of repeatable workflows that move data, trigger actions, enforce controls, and reduce manual work. Effective automation begins with process clarity and ends with monitoring.

### Framework: Automation Decision Model

```
Volume + Repetition + Rule Clarity + Data Quality + Risk + Exception Rate = Automation Fit
```

### Best Practices

- Automate stable processes before unstable ones.
- Keep business-critical automations inside governed platforms when possible.
- Use external automation tools for lightweight orchestration and non-core workflows.
- Build error handling and alerting.
- Document ownership.

### Example

When a renewal opportunity enters "At Risk", automation can create a Gainsight CTA, notify the account team, update the renewal risk dashboard, and generate an executive summary. It should not automatically discount or change forecast commit without human approval.

### Common Mistakes

- Building automations with no owner.
- Triggering duplicate workflows across Salesforce, Gainsight, and middleware.
- Ignoring exception handling.
- Automating processes before data quality is acceptable.

### Executive Recommendations

- Maintain an automation registry.
- Review automation failures weekly.
- Require design review for cross-system automation.
- Sunset automations that no longer support the operating model.

### Checklist

- [ ] Automation candidates are scored.
- [ ] Owners are assigned.
- [ ] Error handling exists.
- [ ] Logs are reviewed.
- [ ] Documentation is current.
- [ ] Business impact is measured.

### Action Plan

1. Inventory all existing automations.
2. Identify duplicates and conflicts.
3. Score new automation candidates.
4. Build the top five with monitoring.
5. Review automation health monthly.

---

## Chapter 15 - Future of Revenue Operations

### Concepts

The future of RevOps is a shift from reactive administration to intelligent operating architecture. Revenue teams will rely on integrated data, AI copilots, workflow agents, predictive health models, real-time forecasting, and guided execution.

The winning RevOps teams will not be the ones with the most tools. They will be the ones with the clearest operating model, cleanest critical data, strongest governance, and fastest decision loops.

### Framework: Future-State RevOps

```
Unified Data + Trusted Systems + AI Assistance + Human Governance + Continuous Improvement
```

### Best Practices

- Build architecture that can adapt.
- Train operators in data literacy and AI literacy.
- Create reusable playbooks.
- Make governance lightweight but real.
- Connect strategy, systems, and field behavior.

### Example

A future-state revenue command center may combine Salesforce pipeline, Certinia capacity, Gainsight health, product usage, support sentiment, finance actuals, and AI-generated executive narratives. Leaders will inspect exceptions, not rebuild slides.

### Common Mistakes

- Chasing AI before fixing data foundations.
- Building dashboards without changing decision cadence.
- Treating system administrators as ticket takers instead of operators.
- Ignoring user trust and change management.

### Executive Recommendations

- Elevate RevOps to strategic planning.
- Invest in systems architecture and data governance.
- Build AI capability with controlled pilots.
- Create a revenue operating system that survives team changes.

### Checklist

- [ ] Revenue lifecycle is mapped.
- [ ] Systems are governed.
- [ ] AI use cases are approved.
- [ ] Data quality is measured.
- [ ] Decision cadences are defined.
- [ ] Continuous improvement backlog exists.

### Action Plan

1. Define future-state revenue architecture.
2. Build a 12-month RevOps maturity roadmap.
3. Prioritize data foundations.
4. Launch AI pilots.
5. Establish quarterly operating model reviews.

---

# Part 2 - Visual Diagrams

## 1. Revenue Operations Architecture

```
+----------------------- Executive Leadership -----------------------+
| Board Metrics | Forecast | Growth Targets | Risk | Capital Planning |
+------------------------------+-------------------------------------+
                               |
+------------------------------v-------------------------------------+
|                        Revenue Operations                         |
| Governance | Data Quality | Process Design | Reporting | Automation |
+-----------+--------------+----------------+-----------+------------+
            |              |                |           |
      +-----v----+   +-----v------+   +-----v-----+ +--v-----------+
      |Salesforce|   |Certinia PSA|   | Gainsight | | BI / AI Layer|
      +-----+----+   +-----+------+   +-----+-----+ +------+-------+
            |              |                |              |
      Pipeline &      Delivery,          Health,       Insights,
      Accounts        Resources          Renewal       Narratives
            |              |                |              |
+-----------v--------------v----------------v--------------v--------+
|                  Unified Data Governance Layer                     |
+--------------------------------------------------------------------+
```

## 2. Salesforce Ecosystem Diagram

```
Leads -> Accounts -> Contacts -> Opportunities -> Quotes -> Contracts
                         |              |             |
                         |              |             +-> Finance/Billing
                         |              +-> Forecasting
                         +-> Activities, Cases, Campaign Influence
                                      |
                         Closed Won Handoff
                                      |
                         Certinia PSA + Gainsight
```

## 3. Certinia PSA Process Flow

```
Closed Won
   |
Delivery Intake
   |
Project Template Selection
   |
Project Creation -> Resource Request -> Staffing
   |
Execution -> Time Entry -> Expense Entry -> Milestones
   |
Budget / Schedule / Scope Health
   |
Billing Inputs -> Revenue Insight -> Project Closure
```

## 4. Gainsight Customer Lifecycle

```
New Customer -> Onboarding -> Adoption -> Value Realization
      |             |            |              |
      v             v            v              v
  Kickoff CTA   Milestones   Usage Signals   Success Plan
      |             |            |              |
      +-------------+------------+--------------+
                              |
                         Renewal Readiness
                              |
                       Expansion / Advocacy
```

## 5. Executive Reporting Flow

```
Operational Records -> Validated Metrics -> Functional Dashboards
        |                    |                   |
        v                    v                   v
Data Quality Rules -> Metric Dictionary -> Executive Scorecard
                                             |
                                             v
                                  Decisions, Owners, Actions
```

## 6. AI Automation Architecture

```
Salesforce | Certinia | Gainsight | BI | Docs | Meetings
     \          |          |        |    |       /
      \         |          |        |    |      /
       +--------v----------v--------v----v-----+
       |       Governed Data and Context        |
       +------------------+---------------------+
                          |
                  AI Assistant Layer
                          |
        +-----------------+----------------+
        | Summaries | Analysis | Drafting  |
        | Risks     | SOPs     | Actions   |
        +-----------------+----------------+
                          |
              Human Review and Approval
                          |
                  Workflow Automation
```

## 7. Customer Health Scoring Framework

```
Adoption 25% + Engagement 15% + Outcomes 20% + Support 10%
       + Delivery 10% + Financial 10% + Sentiment 10%
                              |
                              v
                     Overall Health Score
                              |
          Green: Scale | Yellow: Intervene | Red: Escalate
```

## 8. Revenue Forecasting Framework

```
Pipeline Data -> Stage Probability -> Deal Inspection -> Risk Adjustments
       |                |                  |              |
       +----------------+------------------+--------------+
                              |
                       Forecast Category
                              |
          Commit | Best Case | Pipeline | Omitted | Closed
                              |
                       Forecast Accuracy Review
```

## 9. Operational Visibility Framework

```
Data Capture -> Validation -> Metrics -> Dashboards -> Reviews -> Actions
     ^                                                         |
     |                                                         v
     +-------------------- Continuous Improvement -------------+
```

## 10. Enterprise Data Flow Architecture

```
Source Systems
Salesforce | Certinia PSA | Gainsight | Support | Product Usage | Finance
      \          |             |          |          |              /
       \         |             |          |          |             /
        +--------v-------------v----------v----------v------------+
        | Integration / ETL / Data Quality / Identity Resolution  |
        +------------------------------+--------------------------+
                                       |
                                Data Warehouse
                                       |
                    BI Dashboards | AI Analysis | Executive Packs
```

---

# Part 3 - Dashboard Mockups

## Executive Dashboard

**Purpose:** Give leadership a weekly view of revenue performance, delivery capacity, customer risk, forecast confidence, and operational blockers.

**KPI Definitions:** ARR, bookings, net revenue retention, gross revenue retention, pipeline coverage, forecast accuracy, services margin, utilization, project health, customer health, renewal risk, revenue leakage.

**Widget Layout:**

```
+------------------------------------------------------------------+
| ARR | Bookings | NRR | Forecast Accuracy | Renewal Risk | Margin  |
+-----------------------------+------------------------------------+
| Revenue Trend               | Forecast vs Target                 |
+-----------------------------+------------------------------------+
| Delivery Capacity           | Customer Health Distribution       |
+-----------------------------+------------------------------------+
| Top Risks                   | Executive Actions                  |
+------------------------------------------------------------------+
```

**Filters:** Period, segment, region, product, account tier, business unit.

**Drill-down Views:** Forecast detail, red projects, renewal risk accounts, capacity by role, data quality exceptions.

**Executive Interpretation:** If forecast confidence, customer health, and delivery margin all decline together, the issue is systemic rather than functional. Leadership should inspect sales commitments, delivery capacity, and onboarding quality together.

## Revenue Dashboard

**Purpose:** Track pipeline creation, bookings, forecast movement, win rate, average sales cycle, and revenue leakage.

**KPI Definitions:** New pipeline, qualified pipeline, pipeline coverage, win rate, ACV, sales cycle length, stage conversion, slippage, discount rate.

**Widget Layout:**

```
+------------------------------------------------------------------+
| Bookings | Pipeline Coverage | Win Rate | Avg ACV | Slip Rate     |
+-----------------------------+------------------------------------+
| Pipeline by Stage           | Bookings Trend                     |
+-----------------------------+------------------------------------+
| Stage Conversion            | Top Deals at Risk                  |
+-----------------------------+------------------------------------+
| Discount Analysis           | Source / Segment Performance       |
+------------------------------------------------------------------+
```

**Filters:** Close quarter, owner, region, segment, product, forecast category, deal size.

**Drill-down Views:** Deal inspection, manager forecast, close date changes, stage aging, next step quality.

**Executive Interpretation:** Pipeline coverage is useful only when combined with stage aging, conversion, and deal risk. High coverage with old pipeline is a warning signal.

## Delivery Dashboard

**Purpose:** Monitor project execution, utilization, capacity, margin, backlog, and delivery risk.

**KPI Definitions:** Billable utilization, productive utilization, project margin, budget variance, schedule variance, backlog, time compliance, unstaffed demand.

**Widget Layout:**

```
+------------------------------------------------------------------+
| Utilization | Margin | Red Projects | Backlog | Time Compliance  |
+-----------------------------+------------------------------------+
| Capacity by Role            | Project Health by Offering         |
+-----------------------------+------------------------------------+
| Budget Variance             | Schedule Variance                  |
+-----------------------------+------------------------------------+
| Upcoming Resource Gaps      | Change Order Pipeline              |
+------------------------------------------------------------------+
```

**Filters:** Practice, project type, PM, region, resource role, customer segment.

**Drill-down Views:** Project plan, milestone slippage, resource allocation, timesheet detail, margin bridge.

**Executive Interpretation:** Rising utilization with falling margin usually indicates rework, poor scoping, discounting, or senior resource overuse.

## Customer Success Dashboard

**Purpose:** Track customer health, adoption, renewal readiness, risks, CTAs, and expansion signals.

**KPI Definitions:** Health score, NRR, GRR, adoption rate, renewal readiness, risk count, CTA completion, sponsor coverage, time to value.

**Widget Layout:**

```
+------------------------------------------------------------------+
| NRR | GRR | Healthy Accounts | At-Risk ARR | CTA SLA | Adoption   |
+-----------------------------+------------------------------------+
| Health Distribution         | Renewal Timeline                   |
+-----------------------------+------------------------------------+
| Product Adoption            | Top Customer Risks                 |
+-----------------------------+------------------------------------+
| Success Plan Progress       | Expansion Signals                  |
+------------------------------------------------------------------+
```

**Filters:** Renewal quarter, segment, CSM, product, health status, lifecycle stage.

**Drill-down Views:** Account 360, CTA detail, adoption trend, support history, success plan outcomes.

**Executive Interpretation:** At-risk ARR should be reviewed with root-cause categories: adoption, stakeholder loss, delivery issue, product gap, commercial issue, or support experience.

## Project Health Dashboard

**Purpose:** Give delivery leaders a reliable view of project-level risk and recovery needs.

**KPI Definitions:** Overall project health, budget burn, milestone completion, schedule variance, scope change count, customer sentiment, open risks.

**Widget Layout:**

```
+------------------------------------------------------------------+
| Green | Yellow | Red | Avg Budget Burn | Avg Schedule Variance   |
+-----------------------------+------------------------------------+
| Project Health Matrix       | Budget vs Completion Scatter       |
+-----------------------------+------------------------------------+
| Red Project List            | Risk Aging                         |
+-----------------------------+------------------------------------+
| Recovery Actions            | Customer Impact                    |
+------------------------------------------------------------------+
```

**Filters:** PM, practice, project phase, customer tier, project template, region.

**Drill-down Views:** Risk log, action plan, work breakdown, resourcing, customer notes.

**Executive Interpretation:** A project with budget burn ahead of completion is an early margin risk even if the status is still green.

## Resource Utilization Dashboard

**Purpose:** Balance billable demand, available capacity, skills, staffing gaps, and utilization targets.

**KPI Definitions:** Billable utilization, productive utilization, available capacity, bench capacity, role demand, staffing fulfillment, over-allocation.

**Widget Layout:**

```
+------------------------------------------------------------------+
| Billable Util. | Productive Util. | Bench | Open Requests | Gaps  |
+-----------------------------+------------------------------------+
| Capacity by Role            | Demand Forecast                    |
+-----------------------------+------------------------------------+
| Utilization by Person       | Over / Under Allocation            |
+-----------------------------+------------------------------------+
| Skills Gap                  | Hiring or Contractor Needs         |
+------------------------------------------------------------------+
```

**Filters:** Practice, role, skill, region, employment type, availability window.

**Drill-down Views:** Resource calendar, assignment detail, project demand, skills profile.

**Executive Interpretation:** Low bench is not automatically good. If pipeline is strong and onboarding demand is rising, low bench may create delivery delays and customer risk.

## Forecast Dashboard

**Purpose:** Provide a fact-based view of commit, best case, pipeline, renewal forecast, and forecast accuracy.

**KPI Definitions:** Commit forecast, best case forecast, weighted pipeline, forecast accuracy, slippage rate, renewal forecast, confidence score.

**Widget Layout:**

```
+------------------------------------------------------------------+
| Commit | Best Case | Weighted Pipeline | Accuracy | Slippage      |
+-----------------------------+------------------------------------+
| Forecast by Week            | Forecast vs Quota                  |
+-----------------------------+------------------------------------+
| Deal Risk Signals           | Renewal Forecast                   |
+-----------------------------+------------------------------------+
| Manager Changes             | Historical Accuracy                |
+------------------------------------------------------------------+
```

**Filters:** Quarter, region, manager, segment, product, forecast category.

**Drill-down Views:** Opportunity inspection, close date movement, risk scoring, renewal opportunity health.

**Executive Interpretation:** Forecast accuracy must be reviewed by time horizon. A team that is accurate one week out but poor sixty days out has a planning issue.

## Revenue Leakage Dashboard

**Purpose:** Identify revenue lost through discounting, scope creep, billing delays, missed renewals, project overruns, and poor handoffs.

**KPI Definitions:** Leakage amount, discount leakage, scope leakage, billing delay value, churn leakage, margin leakage, unbilled time.

**Widget Layout:**

```
+------------------------------------------------------------------+
| Total Leakage | Discount | Scope | Billing Delay | Churn | Margin |
+-----------------------------+------------------------------------+
| Leakage by Source           | Trend by Month                     |
+-----------------------------+------------------------------------+
| Top Accounts                | Process Root Causes                |
+-----------------------------+------------------------------------+
| Recovery Actions            | Prevention Backlog                 |
+------------------------------------------------------------------+
```

**Filters:** Period, business unit, account tier, deal type, service offering, owner.

**Drill-down Views:** Deal discount history, change order gaps, unbilled time, delayed invoice records, churn reasons.

**Executive Interpretation:** Leakage is not one problem. It is the financial expression of broken controls across sales, delivery, finance, and customer success.

---

# Part 4 - KPI Scorecard Library

| # | KPI | Definition | Formula | Data Source | Business Value | Target Range | Executive Interpretation |
|---|-----|------------|---------|-------------|----------------|--------------|--------------------------|
| 1 | Annual Recurring Revenue | Current annualized recurring subscription value | Sum active recurring contract value | Salesforce, finance | Measures recurring base | Growth plan specific | Core scale metric |
| 2 | Net Revenue Retention | Revenue retained plus expansion from existing customers | (Start ARR - churn - contraction + expansion) / Start ARR | Salesforce, Gainsight, finance | Shows account growth quality | 105%-130% | Above 120% indicates strong expansion engine |
| 3 | Gross Revenue Retention | Revenue retained before expansion | (Start ARR - churn - contraction) / Start ARR | Salesforce, finance | Measures retention durability | 85%-95%+ | Low GRR means expansion may be masking churn |
| 4 | Bookings | Contracted new revenue | Sum Closed Won booking value | Salesforce | Tracks sales performance | Quota based | Compare to delivery capacity |
| 5 | Pipeline Coverage | Pipeline relative to target | Open pipeline / remaining target | Salesforce | Indicates target feasibility | 3x-5x varies | Low coverage requires pipeline creation |
| 6 | Win Rate | Share of opportunities won | Won opps / closed opps | Salesforce | Sales effectiveness | 20%-40% typical | Segment and source matter |
| 7 | Average Contract Value | Average won deal size | Won booking value / won deals | Salesforce | Pricing and segment insight | Segment specific | Falling ACV may pressure growth |
| 8 | Sales Cycle Length | Days from qualified stage to close | Close date - qualification date | Salesforce | Velocity measure | Segment specific | Rising cycle may signal friction |
| 9 | Forecast Accuracy | Difference between forecast and actual | 1 - abs(forecast - actual) / actual | Salesforce, BI | Planning reliability | 90%+ near term | Inspect bias and horizon |
| 10 | Deal Slippage Rate | Deals moved out of forecast period | Slipped deals / forecast deals | Salesforce | Forecast quality | <15%-25% | High slippage means weak inspection |
| 11 | Stage Conversion Rate | Rate from one sales stage to next | Stage exits to next / stage entries | Salesforce | Funnel diagnosis | Stage specific | Pinpoints sales process bottlenecks |
| 12 | Discount Rate | Reduction from list price | Discount amount / list price | Salesforce CPQ | Margin control | Policy based | High discount needs approval review |
| 13 | Revenue Leakage | Earned or expected revenue not captured | Sum discount, churn, scope, billing, margin leakage | Salesforce, Certinia, finance | Finds control failures | Decreasing trend | Translate leaks into process fixes |
| 14 | Closed Won Handoff Completeness | Required delivery fields complete at handoff | Complete handoffs / Closed Won opps | Salesforce | Reduces delivery rework | 95%+ | Low value delays project starts |
| 15 | Quote-to-Cash Cycle Time | Time from quote to invoice readiness | Invoice ready date - quote date | Salesforce, finance | Cash speed | Decreasing trend | Reveals contracting or billing friction |
| 16 | Billable Utilization | Billable hours over available hours | Billable hours / available hours | Certinia PSA | Services productivity | 70%-85% | Too high may create burnout |
| 17 | Productive Utilization | Billable plus approved productive work over available | Productive hours / available hours | Certinia PSA | Capacity realism | 80%-90% | Includes internal value work |
| 18 | Project Margin | Profitability of project delivery | (Revenue - cost) / revenue | Certinia, finance | Delivery economics | Offering specific | Falling margin points to scoping or execution |
| 19 | Budget Variance | Difference between planned and actual cost or hours | (Actual - planned) / planned | Certinia PSA | Controls project profitability | +/-10% | Early variance needs intervention |
| 20 | Schedule Variance | Difference between planned and actual schedule | (Actual duration - planned duration) / planned | Certinia PSA | Delivery predictability | +/-10% | Slippage may affect renewal health |
| 21 | Milestone Achievement Rate | Milestones completed on time | On-time milestones / due milestones | Certinia PSA | Execution discipline | 90%+ | Strong leading indicator |
| 22 | Time Entry Compliance | Timely submitted timecards | On-time timecards / expected timecards | Certinia PSA | Billing and margin accuracy | 95%+ | Low compliance weakens reporting |
| 23 | Unstaffed Demand | Requested work without assigned resource | Unstaffed hours / total demand | Certinia PSA | Capacity risk | <10% | Forecast staffing earlier |
| 24 | Backlog Coverage | Delivery backlog relative to capacity | Backlog hours / available delivery capacity | Certinia PSA | Workload planning | 4-12 weeks typical | Too high causes delays |
| 25 | Change Order Capture Rate | Scope changes monetized | Approved change orders / scope change events | Certinia, Salesforce | Prevents scope leakage | 80%+ | Low rate means margin leakage |
| 26 | Project Health Score | Composite project status | Weighted health dimensions | Certinia PSA | Risk management | 80+ healthy | Explain by component |
| 27 | Resource Fulfillment SLA | Speed to staff resource requests | Requests staffed within SLA / requests | Certinia PSA | Delivery readiness | 90%+ | Low SLA delays starts |
| 28 | Customer Health Score | Composite customer health | Weighted health dimensions | Gainsight | Retention risk | 70+ segment dependent | Trend matters more than static score |
| 29 | Adoption Rate | Customer use of expected product capabilities | Active usage / expected usage | Gainsight, product | Value realization | Product specific | Low adoption predicts churn |
| 30 | Time to Value | Days until first defined value milestone | Value milestone date - start date | Gainsight, Certinia | Onboarding effectiveness | Decreasing trend | Long TTV increases risk |
| 31 | Renewal Readiness | Accounts prepared before renewal | Ready renewals / renewals due | Gainsight, Salesforce | Renewal predictability | 90%+ by 120 days | Low readiness causes late saves |
| 32 | At-Risk ARR | ARR tied to red or yellow health | Sum ARR where health at risk | Gainsight, Salesforce | Exposure visibility | Decreasing trend | Prioritize by value and save likelihood |
| 33 | CTA Completion Rate | Success tasks completed on time | Completed CTAs / due CTAs | Gainsight | CS execution | 85%+ | Low rate indicates capacity or design issue |
| 34 | Executive Sponsor Coverage | Accounts with active executive sponsor | Accounts with sponsor / target accounts | Gainsight, Salesforce | Retention strength | 90% strategic | Missing sponsors create renewal risk |
| 35 | Support Escalation Rate | Customers with escalated support issues | Escalated accounts / active accounts | Support, Gainsight | Experience risk | Low and stable | Rising rate affects health |
| 36 | Expansion Signal Rate | Accounts showing expansion indicators | Accounts with signals / eligible accounts | Gainsight, product, Salesforce | Growth opportunity | Segment specific | Route to account planning |
| 37 | Churn Rate | Revenue or customers lost | Churned ARR / starting ARR | Salesforce, finance | Retention outcome | As low as possible | Analyze by reason and cohort |
| 38 | Renewal Forecast Accuracy | Accuracy of predicted renewals | 1 - abs(forecast renewal - actual renewal) / actual | Salesforce, Gainsight | Retention planning | 90%+ | Use health score calibration |
| 39 | Data Completeness | Required fields populated | Complete records / required records | Salesforce, BI | Trust indicator | 95%+ critical data | Low value undermines reports |
| 40 | Duplicate Account Rate | Duplicate accounts detected | Duplicate accounts / total accounts | Salesforce | Data hygiene | <2%-5% | High rate breaks hierarchy and reporting |
| 41 | Integration Failure Rate | Failed integration runs | Failed runs / total runs | Middleware logs | System reliability | <1%-3% | Business impact matters |
| 42 | Automation Success Rate | Successful automation executions | Successful runs / total runs | Salesforce, Gainsight, tools | Process reliability | 98%+ | Review failures weekly |
| 43 | Access Review Completion | User access reviewed on schedule | Reviewed users / users due | Salesforce, ITSM | Security control | 100% | Required for audit readiness |
| 44 | Release Defect Rate | Production defects after release | Defects / release changes | DevOps, tickets | Release quality | Decreasing trend | Indicates test quality |
| 45 | UAT Pass Rate | Test scripts passed | Passed scripts / total scripts | UAT tracker | Change readiness | 95%+ | Failed critical tests block release |
| 46 | Incident Resolution Time | Time to resolve system incidents | Resolution time - open time | ITSM | Operational resilience | Severity based | Long times require root cause work |
| 47 | Report Usage Rate | Active report consumers | Active viewers / intended users | Analytics logs | Adoption | Increasing trend | Low usage questions value |
| 48 | SOP Coverage | Critical processes documented | Documented SOPs / critical processes | Notion, docs | Scalability | 90%+ | Missing SOPs increase key-person risk |
| 49 | Process Cycle Time | Time to complete workflow | End timestamp - start timestamp | System logs | Efficiency | Decreasing trend | Use before and after automation |
| 50 | AI Time Saved | Hours avoided through AI workflow | Baseline time - AI-assisted time | Time study | AI ROI | Positive and growing | Validate quality, not just speed |

---

# Part 5 - SOP Template Library

## SOP 1 - Sandbox Refresh

**Purpose:** Refresh a Salesforce sandbox while preserving required settings, integrations, test users, and development readiness.  
**Owner:** Salesforce Admin or Release Manager.  
**Frequency:** Before major releases or per environment schedule.  
**Inputs:** Refresh request, target sandbox, backup requirements, integration settings, user list, post-refresh checklist.  
**Procedure:**

1. Confirm business reason and target refresh date.
2. Notify impacted users at least five business days before refresh.
3. Export critical sandbox-only metadata, test data, connected app settings, named credentials, custom settings, and integration credentials.
4. Disable scheduled jobs and external integrations where required.
5. Initiate refresh from Setup.
6. Activate sandbox after refresh.
7. Run post-copy scripts if available.
8. Restore integration endpoints, email deliverability settings, test users, and sandbox-specific data.
9. Validate login access, core automation, integrations, and test records.
10. Notify users that the sandbox is ready.

**Controls:** Approval required for full or partial copy refresh. Production data must follow masking policy.  
**Success Criteria:** Sandbox is accessible, integrations are safe, test data exists, and release work can continue.  
**Artifacts:** Refresh ticket, backup folder, validation checklist, completion notice.

## SOP 2 - Deployment Management

**Purpose:** Move approved changes from development to production with controlled testing and rollback planning.  
**Owner:** Release Manager.  
**Procedure:** Intake change, confirm scope, document components, build in sandbox, peer review, deploy to UAT, execute tests, obtain signoff, schedule release, validate production, monitor defects.  
**Controls:** No production deployment without ticket, test evidence, owner, and rollback plan.  
**Success Criteria:** Change works as designed with no critical defects.

## SOP 3 - User Access Management

**Purpose:** Grant, modify, and remove access securely.  
**Owner:** Systems Admin.  
**Procedure:** Receive request, validate manager approval, identify role and permission set group, grant least-privilege access, confirm login, record completion, schedule periodic review. For termination, freeze user immediately, transfer ownership, deactivate user, revoke connected app access.  
**Controls:** Quarterly access review. Admin access requires additional approval.  
**Success Criteria:** User has required access and no unnecessary privileges.

## SOP 4 - Role Changes

**Purpose:** Update user role, territory, ownership, queue assignment, and dashboard access after organizational changes.  
**Procedure:** Confirm effective date, new manager, old and new responsibilities, record ownership transfer needs, role hierarchy changes, forecast hierarchy impact, Gainsight or PSA ownership changes, report subscription changes, and communication plan.  
**Controls:** Validate forecast and sharing impact before change.  
**Success Criteria:** User operates in new role without broken visibility or orphaned records.

## SOP 5 - Data Cleanup

**Purpose:** Correct inaccurate, duplicate, stale, or incomplete data.  
**Procedure:** Define data issue, identify affected records, backup export, validate cleanup logic, test on sample, obtain owner approval, execute update, verify reports, document root cause, add prevention control.  
**Controls:** No mass update without backup and approval.  
**Success Criteria:** Data quality metric improves and issue recurrence is reduced.

## SOP 6 - UAT Testing

**Purpose:** Validate that business users can complete critical workflows before release.  
**Procedure:** Define scenarios, create scripts, assign testers, prepare test data, execute tests, log defects, retest fixes, collect signoff.  
**Controls:** Critical failed tests block release.  
**Success Criteria:** All critical and high-priority scripts pass.

## SOP 7 - Production Release

**Purpose:** Release approved system changes with minimal disruption.  
**Procedure:** Confirm release window, freeze late changes, communicate release, deploy components, run smoke tests, validate integrations, monitor tickets, send completion notice.  
**Controls:** Rollback plan required.  
**Success Criteria:** Release is live, validated, and adopted.

## SOP 8 - Incident Response

**Purpose:** Restore service and reduce business impact from system incidents.  
**Procedure:** Log incident, classify severity, assign owner, communicate impact, apply workaround, resolve root issue, validate recovery, publish post-incident review.  
**Controls:** Severity 1 requires executive notification.  
**Success Criteria:** Service restored and root cause addressed.

## SOP 9 - Reporting Governance

**Purpose:** Maintain trusted reports and dashboards.  
**Procedure:** Approve metric definitions, assign report owners, validate source data, certify executive reports, archive unused reports quarterly, document formula changes.  
**Controls:** Board and executive reports require certified formulas.  
**Success Criteria:** Reports are trusted, used, and consistently defined.

## SOP 10 - Customer Health Review

**Purpose:** Review customer health trends and trigger interventions.  
**Procedure:** Pull health dashboard, identify red and deteriorating accounts, classify root cause, assign CTA owners, define save plan, review renewal impact, update executive risk register.  
**Controls:** At-risk strategic accounts require leadership owner.  
**Success Criteria:** Risks have owners, actions, and follow-up dates.

## SOP 11 - Executive Reporting

**Purpose:** Produce weekly or monthly executive revenue operations pack.  
**Procedure:** Validate data refresh, review KPI changes, collect owner commentary, generate AI draft summary if approved, human review, publish dashboard, conduct meeting, record decisions.  
**Controls:** Finance validates revenue metrics.  
**Success Criteria:** Executives make decisions from the report.

## SOP 12 - Forecast Review

**Purpose:** Improve forecast accuracy and risk visibility.  
**Procedure:** Review commit and best case, inspect top deals, validate close dates, assess renewal risk, compare to historical conversion, review capacity constraints, document forecast changes.  
**Controls:** Large deal changes require manager rationale.  
**Success Criteria:** Forecast is accurate, explainable, and actionable.

---

# Part 6 - AI Prompt Library

Use the following prompts with approved AI tools only. Remove or mask confidential data unless your company has approved the tool and data handling model.

| # | Category | Objective | Prompt | Expected Output | Customization Notes |
|---|----------|-----------|--------|-----------------|--------------------|
| 1 | Salesforce | Analyze opportunity risk | Act as a RevOps analyst. Review this opportunity data: [data]. Identify close risks, missing fields, next best actions, and forecast recommendation. | Risk summary and action list | Add stage definitions |
| 2 | Salesforce | Improve stage criteria | Given these opportunity stages: [stages], propose entry criteria, exit criteria, required fields, and common failure modes. | Stage governance table | Align to sales methodology |
| 3 | Salesforce | Draft validation rule logic | Create plain-English requirements for Salesforce validation rules that enforce [process] without blocking early-stage users. | Rule requirements | Ask admin to convert to config |
| 4 | Salesforce | Data quality review | Review these fields and completion rates: [data]. Identify critical gaps and prevention controls. | Data quality plan | Include field owners |
| 5 | Salesforce | Flow design | Design a Salesforce Flow for [workflow]. Include trigger, decision nodes, updates, errors, and monitoring. | Flow blueprint | Confirm object names |
| 6 | Salesforce | Permission review | Analyze these roles and permission sets: [list]. Identify access risks and simplification opportunities. | Access review notes | Do not include credentials |
| 7 | Salesforce | Report spec | Create a Salesforce report specification for [metric]. Include objects, filters, groupings, formula logic, and validation checks. | Report build spec | Add fiscal calendar |
| 8 | Salesforce | Duplicate cleanup | Given duplicate account examples: [records], propose matching rules, merge rules, and stewardship workflow. | Cleanup plan | Include legal entity rules |
| 9 | Salesforce | Closed Won handoff | Create a Closed Won handoff checklist for opportunities selling [product/service]. | Checklist | Add delivery fields |
| 10 | Salesforce | Release notes | Convert these changes into user-friendly Salesforce release notes: [changes]. | Release notes | Include audience |
| 11 | Certinia PSA | Project template design | Design a Certinia PSA project template for [service offering]. Include phases, tasks, roles, milestones, estimated hours, and health checks. | Template blueprint | Add standard duration |
| 12 | Certinia PSA | Delivery risk analysis | Review this project data: [data]. Identify schedule, budget, staffing, scope, and customer risks. | Project risk brief | Include thresholds |
| 13 | Certinia PSA | Utilization insight | Analyze utilization by role: [data]. Identify capacity constraints, bench risks, and staffing recommendations. | Capacity memo | Add target utilization |
| 14 | Certinia PSA | Time compliance | Create an operating process to improve timesheet compliance from [current] to [target]. | Process plan | Include reminders and escalation |
| 15 | Certinia PSA | Margin diagnosis | Review project margin data: [data]. Identify root causes and corrective actions. | Margin improvement plan | Segment by offering |
| 16 | Certinia PSA | Resource request workflow | Design a resource request workflow for PSA from sales forecast to staffed project. | Workflow spec | Include SLA |
| 17 | Certinia PSA | Change order capture | Create a change order identification and approval process for delivery teams. | SOP and checklist | Add finance approval |
| 18 | Certinia PSA | Project closure | Draft a project closure checklist that captures outcomes, lessons, risks, and expansion signals. | Closure template | Include Gainsight handoff |
| 19 | Certinia PSA | Backlog review | Summarize delivery backlog data: [data]. Identify capacity risk and priority actions. | Backlog review | Add hiring assumptions |
| 20 | Certinia PSA | PM status standard | Create a standardized weekly project status update format for PSA. | Status template | Use red/yellow/green criteria |
| 21 | Gainsight | Health score design | Build a Gainsight health score model for [segment]. Include measures, weights, data sources, thresholds, and CTAs. | Health model | Add product usage definitions |
| 22 | Gainsight | CTA playbook | Create a CTA playbook for [risk/event]. Include trigger, owner, tasks, timeline, and success criteria. | CTA playbook | Include escalation path |
| 23 | Gainsight | Renewal readiness | Design a renewal readiness workflow starting 180 days before renewal. | Renewal workflow | Add segment rules |
| 24 | Gainsight | Account summary | Summarize this customer account data: [data]. Highlight health, risks, adoption, stakeholders, renewal, and next actions. | Account brief | Mask sensitive details |
| 25 | Gainsight | Success plan | Create a success plan template for [customer type] focused on business outcomes. | Success plan | Add outcome metrics |
| 26 | Gainsight | Adoption analysis | Analyze product usage data: [data]. Identify adoption gaps and CSM actions. | Adoption insight | Define active usage |
| 27 | Gainsight | Risk root cause | Classify these at-risk accounts by root cause: [list]. | Risk categories | Use controlled taxonomy |
| 28 | Gainsight | CSM capacity | Review CSM book of business: [data]. Recommend segmentation and workload balancing. | Capacity recommendation | Add ARR and complexity |
| 29 | Gainsight | Sponsor coverage | Create a process to improve executive sponsor coverage for strategic accounts. | Process and template | Add fields required |
| 30 | Gainsight | QBR preparation | Generate a QBR prep brief from these customer notes and metrics: [data]. | QBR brief | Include outcomes and asks |
| 31 | Revenue Operations | Lifecycle mapping | Map the revenue lifecycle for [company/process]. Identify handoffs, systems, owners, fields, and risks. | Lifecycle map | Add teams involved |
| 32 | Revenue Operations | Operating cadence | Design a weekly RevOps operating cadence for sales, CS, delivery, and finance. | Meeting cadence | Include artifacts |
| 33 | Revenue Operations | Change intake | Create a revenue systems change intake form and scoring model. | Intake template | Add approval roles |
| 34 | Revenue Operations | Tech stack audit | Analyze this tech stack: [tools]. Identify overlap, gaps, governance risks, and consolidation ideas. | Stack audit | Add costs |
| 35 | Revenue Operations | Process improvement | Review this workflow: [workflow]. Identify bottlenecks and redesign options. | Improvement plan | Include cycle time |
| 36 | Revenue Operations | Root cause analysis | Conduct a root cause analysis for [issue] using five whys and corrective actions. | RCA report | Add evidence |
| 37 | Revenue Operations | Stakeholder alignment | Create an alignment memo for [initiative] explaining problem, impact, options, recommendation, and asks. | Executive memo | Add decision deadline |
| 38 | Revenue Operations | Data ownership | Propose data ownership for these objects and fields: [list]. | Ownership matrix | Include stewardship cadence |
| 39 | Revenue Operations | Business case | Build a business case for [systems initiative] with costs, benefits, risks, and ROI assumptions. | Business case | Add timeline |
| 40 | Revenue Operations | Maturity assessment | Assess RevOps maturity from this evidence: [evidence]. Score people, process, data, systems, governance, and AI. | Maturity scorecard | Use 1-5 scale |
| 41 | Executive Reporting | Dashboard critique | Review this dashboard design: [description]. Identify missing decisions, weak metrics, and layout improvements. | Dashboard critique | Include audience |
| 42 | Executive Reporting | KPI commentary | Write executive commentary for these KPI changes: [data]. Include causes, risks, and actions. | Commentary | Human review required |
| 43 | Executive Reporting | Board summary | Convert these operational updates into a board-ready summary with metrics, narrative, and decisions needed. | Board summary | Use concise tone |
| 44 | Executive Reporting | Metric dictionary | Create a metric dictionary for these KPIs: [list]. | Metric dictionary | Add source systems |
| 45 | Executive Reporting | Red metric plan | For each red metric: [list], propose owner, root cause, action, due date, and next review. | Action table | Add priority |
| 46 | Executive Reporting | Variance analysis | Analyze variance between target and actual: [data]. Identify drivers and recommended actions. | Variance report | Include thresholds |
| 47 | Executive Reporting | Meeting prep | Prepare an executive meeting agenda from this dashboard: [data]. | Agenda | Add decisions required |
| 48 | Executive Reporting | Narrative QA | Review this executive narrative for clarity, precision, and unsupported claims: [text]. | Edited narrative | Keep factual |
| 49 | Executive Reporting | Dashboard spec | Design an executive dashboard for [goal]. Include KPIs, layout, filters, and drill-downs. | Dashboard specification | Add cadence |
| 50 | Executive Reporting | Action register | Convert meeting notes into an executive action register with owners and due dates: [notes]. | Action register | Confirm owner names |
| 51 | Forecasting | Forecast inspection | Review forecast data: [data]. Identify commit risk, upside, slippage, and manager questions. | Forecast brief | Add close period |
| 52 | Forecasting | Close date hygiene | Analyze close date changes: [data]. Identify patterns and coaching actions. | Hygiene report | Segment by owner |
| 53 | Forecasting | Deal scoring | Create a deal risk scoring model using fields: [fields]. | Scoring model | Calibrate with history |
| 54 | Forecasting | Renewal forecast | Combine renewal opportunities and health scores: [data]. Recommend forecast categories. | Renewal forecast | Add renewal rules |
| 55 | Forecasting | Pipeline generation | Calculate required pipeline creation for target [target] given win rate [rate] and cycle [cycle]. | Pipeline requirement | Add segment assumptions |
| 56 | Forecasting | Accuracy review | Analyze forecast vs actual: [data]. Identify bias by team, period, and category. | Accuracy analysis | Include 30/60/90 days |
| 57 | Forecasting | Best case audit | Review best case deals: [data]. Identify which should move to commit, pipeline, or omitted. | Category recommendations | Add criteria |
| 58 | Forecasting | Capacity forecast | Forecast delivery capacity from sales pipeline: [pipeline] and service attach assumptions. | Capacity forecast | Add conversion assumptions |
| 59 | Forecasting | Forecast email | Draft a concise forecast update for executives using this data: [data]. | Executive email | Include risks and asks |
| 60 | Forecasting | Scenario planning | Build forecast scenarios for base, upside, and downside using [inputs]. | Scenario table | Add probabilities |
| 61 | Project Delivery | Project kickoff | Create a project kickoff agenda and checklist for [project type]. | Kickoff kit | Add stakeholders |
| 62 | Project Delivery | Risk recovery | Create a recovery plan for a red project with this context: [context]. | Recovery plan | Include owner and timeline |
| 63 | Project Delivery | Scope control | Draft a scope control process for services delivery. | Process doc | Add change order path |
| 64 | Project Delivery | Status summary | Summarize these project notes into red/yellow/green status: [notes]. | PM status | Include evidence |
| 65 | Project Delivery | Milestone review | Analyze milestone data: [data]. Identify slippage patterns. | Milestone analysis | Segment by template |
| 66 | Project Delivery | Lessons learned | Convert project closure notes into lessons learned and process improvements: [notes]. | Lessons report | Add owner |
| 67 | Project Delivery | Staffing plan | Build a staffing plan for project demand: [demand]. | Staffing plan | Include skills |
| 68 | Project Delivery | Customer escalation | Draft a customer escalation communication for [issue]. | Email draft | Keep empathetic and specific |
| 69 | Project Delivery | PM checklist | Create a weekly checklist for project managers using PSA. | Checklist | Add time entry review |
| 70 | Project Delivery | Offering analysis | Analyze project performance by service offering: [data]. | Offering insights | Include margin and duration |
| 71 | Customer Success | Risk save plan | Create a save plan for this at-risk customer: [data]. | Save plan | Include executive sponsor |
| 72 | Customer Success | Expansion plan | Identify expansion opportunities from this account data: [data]. | Expansion plan | Add qualification criteria |
| 73 | Customer Success | Renewal agenda | Create a renewal strategy meeting agenda for [account]. | Agenda | Include commercial and health |
| 74 | Customer Success | Adoption email | Draft a customer email to improve adoption of [feature] based on [usage]. | Email | Include value framing |
| 75 | Customer Success | EBR deck outline | Create an executive business review structure for [customer]. | EBR outline | Include outcomes |
| 76 | Customer Success | Health trend | Explain health score changes from [old] to [new] using component data: [data]. | Health explanation | Include recommended CTAs |
| 77 | Customer Success | Segment playbook | Build a CS playbook for [segment]. | Playbook | Add touch model |
| 78 | Customer Success | Churn analysis | Analyze churn reasons: [data]. Identify preventable patterns and process fixes. | Churn insight | Add cohort |
| 79 | Customer Success | Stakeholder map | Create a stakeholder map from these contacts and roles: [data]. | Stakeholder map | Include gaps |
| 80 | Customer Success | Advocacy identification | Identify advocacy candidates from health, adoption, and sentiment data: [data]. | Candidate list | Add next action |
| 81 | Data Analysis | Anomaly detection | Review this metric time series: [data]. Identify anomalies and possible causes. | Anomaly report | Include data caveats |
| 82 | Data Analysis | Cohort analysis | Design a cohort analysis for [business question]. | Analysis plan | Add cohort definition |
| 83 | Data Analysis | Data cleaning | Given this sample dataset: [data], identify quality issues and cleaning rules. | Cleaning rules | Do not invent missing facts |
| 84 | Data Analysis | SQL logic | Write SQL logic to calculate [metric] from tables [schema]. | SQL draft | Validate with analyst |
| 85 | Data Analysis | BI requirements | Create BI requirements for [dashboard]. | Requirements | Add refresh frequency |
| 86 | Data Analysis | Correlation review | Analyze possible relationships between [metric A] and [metric B] using [data]. | Analytical memo | Avoid causal overclaiming |
| 87 | Data Analysis | Segmentation | Segment accounts based on [fields] for [goal]. | Segment model | Add thresholds |
| 88 | Data Analysis | Data contract | Draft a data contract between [system A] and [system B]. | Data contract | Include owner |
| 89 | Data Analysis | Exception report | Design an exception report for [data issue]. | Report spec | Add remediation SLA |
| 90 | Data Analysis | KPI validation | Validate whether [formula] matches business intent for [KPI]. | Validation notes | Include edge cases |
| 91 | Documentation | SOP draft | Create a complete SOP for [process] with purpose, owner, steps, controls, and success criteria. | SOP | Add system names |
| 92 | Documentation | Admin guide | Write an admin guide for [feature/workflow]. | Admin guide | Include troubleshooting |
| 93 | Documentation | User guide | Write a user guide for [role] completing [task]. | User guide | Use plain language |
| 94 | Documentation | Release comms | Draft release communications for [change]. | Email and notes | Segment audiences |
| 95 | Documentation | FAQ | Create an FAQ for [new process/tool]. | FAQ | Include objections |
| 96 | Documentation | Decision log | Convert this discussion into a decision log: [notes]. | Decision log | Include rationale |
| 97 | Documentation | Data dictionary | Create a data dictionary for these fields: [fields]. | Dictionary | Add source and owner |
| 98 | Documentation | Training outline | Build a training outline for [audience] on [workflow]. | Training plan | Add exercises |
| 99 | Documentation | Troubleshooting | Create a troubleshooting guide for [issue]. | Guide | Include escalation |
| 100 | Documentation | Policy draft | Draft a policy for [governance area]. | Policy | Add exceptions |
| 101 | Automation | Candidate scoring | Score these workflows for automation fit: [workflows]. | Prioritized list | Use volume, risk, clarity |
| 102 | Automation | Zapier blueprint | Design a Zapier workflow for [process]. Include trigger, actions, filters, errors. | Zap blueprint | Confirm app availability |
| 103 | Automation | Make scenario | Design a Make scenario for [process]. | Scenario blueprint | Include modules |
| 104 | Automation | n8n workflow | Design an n8n workflow for [process]. | Workflow blueprint | Include webhooks |
| 105 | Automation | Salesforce Flow | Create a detailed Salesforce Flow design for [process]. | Flow design | Include fault paths |
| 106 | Automation | Gainsight rule | Design a Gainsight rule for [CTA/update]. | Rule design | Include schedule |
| 107 | Automation | Error handling | Create an error handling plan for this automation: [workflow]. | Monitoring plan | Add alert owner |
| 108 | Automation | Automation registry | Create an automation registry structure for [company]. | Registry design | Include fields |
| 109 | Automation | Human approval | Add human approval checkpoints to this workflow: [workflow]. | Control design | Include risk levels |
| 110 | Automation | ROI estimate | Estimate automation ROI for [workflow] with volume [x] and time [y]. | ROI model | Add quality impact |
| 111 | Meeting Summaries | RevOps meeting | Summarize these RevOps meeting notes into decisions, actions, risks, and follow-ups: [notes]. | Meeting summary | Preserve names |
| 112 | Meeting Summaries | Forecast call | Summarize forecast call notes into commits, changes, risks, and escalations: [notes]. | Forecast summary | Include numbers |
| 113 | Meeting Summaries | Customer call | Summarize customer call notes into sentiment, requests, risks, and next steps: [notes]. | Account update | Remove sensitive data if needed |
| 114 | Meeting Summaries | Project meeting | Summarize project meeting notes into status, blockers, decisions, and action items: [notes]. | PM summary | Include due dates |
| 115 | Meeting Summaries | Executive review | Create an executive recap from these notes: [notes]. | Executive recap | Keep concise |
| 116 | Meeting Summaries | Workshop notes | Convert workshop notes into process requirements and open questions: [notes]. | Requirements summary | Separate facts from ideas |
| 117 | Meeting Summaries | Interview synthesis | Synthesize stakeholder interviews: [notes]. Identify themes and conflicts. | Synthesis | Add quotes only if allowed |
| 118 | Meeting Summaries | Action cleanup | Extract every action item from these notes: [notes]. | Action table | Include owner/date |
| 119 | Meeting Summaries | Decision extraction | Extract decisions and rationale from these notes: [notes]. | Decision log | Flag ambiguity |
| 120 | Meeting Summaries | Risk extraction | Extract risks and mitigations from these notes: [notes]. | Risk register entries | Add category |
| 121 | Stakeholder Communication | Executive email | Draft an executive email about [initiative] with context, decision needed, impact, and timeline. | Email | Add tone |
| 122 | Stakeholder Communication | Change notice | Draft a change notice for users impacted by [release]. | Notice | Include action required |
| 123 | Stakeholder Communication | Escalation | Draft an escalation note for [risk] with impact, options, and recommendation. | Escalation memo | Keep factual |
| 124 | Stakeholder Communication | Status update | Create a status update for [project] using [data]. | Status update | Include red/yellow/green |
| 125 | Stakeholder Communication | Training invite | Draft a training invitation for [audience] on [topic]. | Invite | Include outcome |
| 126 | Stakeholder Communication | FAQ response | Answer this stakeholder objection: [objection] in a clear and respectful way. | Response | Add policy reference |
| 127 | Stakeholder Communication | Adoption campaign | Create a communication campaign for adopting [workflow/tool]. | Campaign plan | Include channels |
| 128 | Stakeholder Communication | Leadership brief | Create a one-page leadership brief for [initiative]. | Brief | Include ask |
| 129 | Stakeholder Communication | Incident update | Draft an incident update for business stakeholders. | Incident comms | Include next update time |
| 130 | Stakeholder Communication | Win announcement | Draft a concise announcement celebrating [operational improvement]. | Announcement | Include measurable result |
| 131 | Risk Management | Risk scoring | Score these risks by likelihood, impact, velocity, and detectability: [risks]. | Risk score table | Use 1-5 scale |
| 132 | Risk Management | Mitigation plan | Create mitigation plans for these risks: [risks]. | Mitigation table | Add owners |
| 133 | Risk Management | Incident RCA | Conduct an incident root-cause analysis for [incident]. | RCA | Include prevention |
| 134 | Risk Management | Control design | Design controls for [process risk]. | Control plan | Add frequency |
| 135 | Risk Management | Audit prep | Create an audit preparation checklist for Salesforce access and change management. | Audit checklist | Add evidence |
| 136 | Risk Management | Data risk | Identify data risks in this integration: [description]. | Risk review | Include monitoring |
| 137 | Risk Management | AI risk | Assess AI risks for this use case: [use case]. | AI risk memo | Include data policy |
| 138 | Risk Management | Vendor risk | Create vendor risk questions for [tool]. | Questionnaire | Add security topics |
| 139 | Risk Management | Operational resilience | Build a continuity plan for [critical workflow]. | Continuity plan | Include manual fallback |
| 140 | Risk Management | Risk narrative | Write an executive narrative explaining [risk] and recommended response. | Executive narrative | Include business impact |
| 141 | Process Improvement | Process map | Convert this process description into a step-by-step process map: [description]. | Process map | Include owners |
| 142 | Process Improvement | Bottleneck analysis | Identify bottlenecks in this workflow: [workflow]. | Bottleneck report | Add evidence |
| 143 | Process Improvement | Lean waste | Identify rework, waiting, overprocessing, and handoff waste in [process]. | Waste analysis | Add fixes |
| 144 | Process Improvement | Future state | Design a future-state workflow for [process]. | Future-state design | Include systems |
| 145 | Process Improvement | RACI | Create a RACI matrix for [process]. | RACI table | Add roles |
| 146 | Process Improvement | SLA design | Propose SLAs for [workflow] with escalation rules. | SLA model | Add severity |
| 147 | Process Improvement | Adoption metrics | Define adoption metrics for [new process]. | Adoption scorecard | Add targets |
| 148 | Process Improvement | Training exercise | Create a hands-on exercise for users learning [workflow]. | Exercise | Include expected outcome |
| 149 | Process Improvement | Continuous improvement | Build a backlog of improvements from these issues: [issues]. | Prioritized backlog | Add effort and impact |
| 150 | Process Improvement | Executive recommendation | Review this operational problem: [problem]. Provide options, tradeoffs, recommendation, and implementation plan. | Recommendation memo | Include assumptions |

---

# Part 7 - Automation Playbook

| # | Blueprint | Business Problem | Inputs | Workflow | Tools | Outputs | Benefits | Risks |
|---|-----------|------------------|--------|----------|-------|---------|----------|-------|
| 1 | Closed Won Handoff | Delivery lacks complete scope | Opportunity, products, notes | Validate fields, create PSA intake, create Gainsight CTA, notify team | Salesforce, Certinia, Gainsight, Slack, n8n | Project intake and CTA | Faster kickoff | Bad data creates bad projects |
| 2 | Forecast Risk Summary | Execs need deal risk quickly | Opportunity changes, activity, stage aging | Pull data, generate AI summary, manager approves | Salesforce, ChatGPT, Make | Forecast brief | Better inspection | AI may overstate risk |
| 3 | Renewal Risk Trigger | Late customer risk detection | Health score, renewal date, ARR | If health declines near renewal, create CTA and alert owner | Gainsight, Salesforce | Risk CTA | Earlier saves | CTA fatigue |
| 4 | Project Red Alert | Delivery risk hidden in PSA | Budget, schedule, sentiment | Detect red conditions, notify PM and CS, update dashboard | Certinia, Gainsight, Zapier | Escalation | Faster recovery | Threshold tuning |
| 5 | Time Entry Reminder | Late timecards hurt billing | Timesheet status | Send reminders, escalate overdue | Certinia, Slack/email | Compliance alerts | Better margin data | Annoying if overused |
| 6 | Data Quality Queue | Critical fields missing | Salesforce records | Identify missing data, assign owner task | Salesforce Flow | Cleanup queue | Trusted reports | Overblocking users |
| 7 | Duplicate Account Review | Account duplicates split truth | Matching results | Create steward task and merge recommendation | Salesforce, AI | Review list | Cleaner hierarchy | Incorrect merges |
| 8 | QBR Prep Pack | CSM prep is manual | Health, usage, notes, support | Gather data, draft brief, CSM edits | Gainsight, ChatGPT | QBR prep | Saves time | Confidentiality |
| 9 | Executive Dashboard Commentary | Manual narrative writing | KPI changes | Generate draft variance commentary | BI, ChatGPT | Commentary | Faster reporting | Needs human review |
| 10 | Change Intake Routing | Requests lack prioritization | Intake form | Score, route, add to backlog | Forms, Notion, Zapier | Prioritized item | Better governance | Scoring bias |
| 11 | Release Notes Generator | Users miss changes | Deployment items | Convert technical changes to release notes | Jira, ChatGPT | Release notes | Better adoption | Missing nuance |
| 12 | Incident Summary | Incident comms inconsistent | Incident updates | Draft stakeholder updates and RCA | ITSM, Claude | Incident report | Clear communication | Accuracy review needed |
| 13 | Project Staffing Forecast | Resource gaps discovered late | Pipeline, templates, roles | Convert pipeline to projected demand | Salesforce, Certinia, Make | Demand forecast | Staffing visibility | Assumption error |
| 14 | Change Order Detection | Scope creep unbilled | PM notes, budget variance | Flag possible scope change, create review task | Certinia, ChatGPT | Change order task | Less leakage | False positives |
| 15 | Customer Sponsor Gap | Strategic accounts lack sponsors | Contact roles, segment | Detect missing sponsor, assign CTA | Salesforce, Gainsight | Sponsor CTA | Renewal strength | Contact data quality |
| 16 | At-Risk ARR Digest | Risk spread across systems | Health, ARR, renewal | Weekly AI digest by segment | Gainsight, Salesforce, ChatGPT | Risk email | Focused leadership | Data freshness |
| 17 | UAT Script Builder | UAT scripts take time | Requirements | Generate test scripts for review | ChatGPT, Notion | UAT scripts | Faster releases | Missed edge cases |
| 18 | Access Review Automation | Permission reviews manual | User list, permissions | Generate review packets, collect approval | Salesforce, Sheets, Make | Access evidence | Audit readiness | Sensitive data |
| 19 | Forecast Change Log | Forecast movement unclear | Forecast snapshots | Compare changes and summarize drivers | Salesforce, BI, Claude | Change log | Better accountability | Snapshot design |
| 20 | Customer Health Explanation | Scores lack transparency | Score components | Generate plain-English explanation | Gainsight, ChatGPT | Health notes | Better action | Needs consistency |
| 21 | SOP Drafting Assistant | Process docs lag | Meeting notes | Draft SOP, owner reviews | ChatGPT, Notion | SOP draft | Documentation speed | Incomplete process capture |
| 22 | Meeting Action Capture | Actions get lost | Transcript, notes | Extract actions, owners, due dates | Teams/Zoom, AI, Notion | Action register | Better follow-through | Transcription errors |
| 23 | Pipeline Hygiene Reminder | Stale deals inflate forecast | Stage age, next step | Notify owners and managers | Salesforce Flow | Hygiene tasks | Cleaner forecast | User fatigue |
| 24 | Billing Readiness Check | Invoices delayed | Milestones, contract terms | Check readiness, alert finance | Certinia, Salesforce | Billing queue | Faster cash | Complex billing rules |
| 25 | Renewal Packet Builder | Renewals lack context | Health, usage, support, contract | Generate renewal strategy packet | Gainsight, Salesforce, Claude | Renewal brief | Better saves | Requires validation |
| 26 | Executive Risk Register | Risks scattered in notes | Risks from dashboards and meetings | Create/update risk register | Notion, ChatGPT, Zapier | Risk database | Visibility | Duplicate risks |
| 27 | Product Adoption Alert | Low usage missed | Usage events | Trigger CTA when usage drops | Gainsight, product data, n8n | Adoption CTA | Early intervention | Noisy thresholds |
| 28 | Deployment Checklist | Releases skip steps | Change type | Generate checklist based on risk | Notion, ChatGPT | Release checklist | Safer releases | Must align to policy |
| 29 | PSA Project Creation | Manual project setup slow | Closed Won opportunity | Create project from template | Salesforce, Certinia | Project record | Speed and consistency | Template mismatch |
| 30 | Revenue Leakage Monitor | Leakage found after quarter | Discounts, overruns, churn, billing delays | Aggregate leakage sources, produce weekly digest | Salesforce, Certinia, Gainsight, BI | Leakage dashboard | Financial control | Attribution debates |

---

# Part 8 - Notion Template System

## Workspace Structure

```
Revenue Operations Command Center
|-- Executive Dashboard
|-- Project Tracker
|-- Customer Success Hub
|-- Revenue Forecast Center
|-- Risk Register
|-- Meeting Notes
|-- Release Calendar
|-- Documentation Hub
|-- Prompt Library
|-- SOP Repository
|-- Automation Tracker
```

## Executive Dashboard Database

**Purpose:** One leadership page for KPIs, risks, actions, and decisions.  
**Fields:** Metric, current value, target, trend, owner, status, source system, refresh date, executive note, action required.  
**Relationships:** Risk Register, Meeting Notes, Revenue Forecast Center.  
**Views:** Weekly Executive Review, Board Metrics, Red Metrics, Owner Actions.  
**Usage:** Update before executive meeting. Require each red metric to link to a risk or action.

## Project Tracker Database

**Fields:** Project name, customer, PM, stage, start date, target end date, budget, actual hours, margin, health, risks, resource gaps, related Salesforce opportunity, related Gainsight account.  
**Relationships:** Risk Register, Customer Success Hub, Meeting Notes.  
**Views:** Red Projects, By PM, By Customer, Launching This Month, Margin Watch.  
**Usage:** Use as executive overlay if PSA is the system of record.

## Customer Success Hub Database

**Fields:** Customer, ARR, segment, CSM, lifecycle stage, health score, renewal date, risk status, adoption status, executive sponsor, open CTAs, success plan link.  
**Relationships:** Revenue Forecast Center, Risk Register, Project Tracker.  
**Views:** Renewal Next 180 Days, At-Risk ARR, Strategic Accounts, Sponsor Gaps.  
**Usage:** Weekly CS operations review and renewal planning.

## Revenue Forecast Center Database

**Fields:** Period, owner, region, commit, best case, pipeline, closed, target, forecast confidence, top risk, last updated, source dashboard.  
**Relationships:** Executive Dashboard, Meeting Notes, Risk Register.  
**Views:** Current Quarter, Manager Rollup, Changes This Week, Accuracy Review.  
**Usage:** Capture weekly forecast snapshots and decisions.

## Risk Register Database

**Fields:** Risk title, category, description, impact, likelihood, score, owner, mitigation, due date, status, related account, related project, related metric.  
**Relationships:** Executive Dashboard, Project Tracker, Customer Success Hub, Meeting Notes.  
**Views:** Top Risks, Red Risks, By Owner, Due This Week, Resolved Risks.  
**Usage:** Review weekly. No red risk should lack owner and mitigation.

## Meeting Notes Database

**Fields:** Meeting name, date, attendees, type, summary, decisions, actions, risks, related records, next meeting.  
**Relationships:** Risk Register, Revenue Forecast Center, Project Tracker, SOP Repository.  
**Views:** Forecast Meetings, Executive Reviews, Project Reviews, Customer Reviews.  
**Usage:** Use AI to summarize notes into decisions and actions, then validate.

## Release Calendar Database

**Fields:** Release name, environment, date, owner, change type, status, risk level, UAT status, deployment link, release notes, rollback plan.  
**Relationships:** SOP Repository, Meeting Notes, Documentation Hub.  
**Views:** Upcoming Releases, High Risk Releases, UAT Pending, Completed Releases.  
**Usage:** Publish to business stakeholders and admins.

## Documentation Hub Database

**Fields:** Document title, type, system, owner, audience, status, last reviewed, review date, related SOP, related release.  
**Relationships:** SOP Repository, Release Calendar.  
**Views:** Admin Docs, User Guides, Data Dictionaries, Needs Review.  
**Usage:** Quarterly review for stale documentation.

## Prompt Library Database

**Fields:** Prompt name, category, objective, prompt text, expected output, approved data type, owner, rating, last updated.  
**Relationships:** Automation Tracker, Documentation Hub.  
**Views:** Salesforce Prompts, Executive Prompts, CS Prompts, Automation Prompts.  
**Usage:** Store only approved prompts and capture examples of good output.

## SOP Repository Database

**Fields:** SOP name, process, owner, system, frequency, status, last reviewed, controls, related docs, training link.  
**Relationships:** Documentation Hub, Release Calendar, Automation Tracker.  
**Views:** Critical SOPs, By System, Review Due, Draft SOPs.  
**Usage:** Every critical process should have an owner and review date.

## Automation Tracker Database

**Fields:** Automation name, business problem, system, trigger, owner, status, risk level, last run, failure rate, documentation link, ROI estimate.  
**Relationships:** SOP Repository, Risk Register, Prompt Library.  
**Views:** Production Automations, Failed Automations, High Risk, ROI Backlog.  
**Usage:** Review monthly for failures, ownership, and retirement candidates.

---

# Part 9 - Digital Product Bonus Materials

## Quick Start Guide

1. Create the RevOps Command Center in Notion.
2. Define the top 25 KPIs and owners.
3. Build the executive dashboard mockup before building reports.
4. Audit Salesforce, Certinia PSA, and Gainsight data handoffs.
5. Launch weekly forecast, delivery, and customer health reviews.
6. Pick five AI prompts for controlled internal use.
7. Document the first five SOPs: deployment, access, data cleanup, forecast review, and customer health review.

## 30-Day Implementation Plan

**Week 1:** Map revenue lifecycle, identify systems of record, create governance council, inventory dashboards.  
**Week 2:** Define KPI dictionary, critical data elements, and executive dashboard wireframe.  
**Week 3:** Build data quality reports, risk register, and forecast review process.  
**Week 4:** Launch operating cadence, publish SOPs, pilot five AI prompts, and create automation backlog.

## 60-Day Maturity Plan

**Days 31-45:** Improve Closed Won handoff, build delivery health scoring, connect project risks to customer health, standardize customer lifecycle stages.  
**Days 46-60:** Launch executive scorecard, formalize release governance, implement top three automations, measure data quality improvement, and review forecast accuracy.

## 90-Day Transformation Plan

**Days 61-75:** Deploy customer health scoring improvements, revenue leakage dashboard, automation registry, and PSA capacity forecasting.  
**Days 76-90:** Conduct executive maturity review, publish roadmap, train users, document operating model, and approve next-quarter transformation backlog.

## Executive Review Template

**Meeting Name:** Revenue Operations Executive Review  
**Cadence:** Weekly tactical, monthly strategic  
**Agenda:** KPI review, forecast, delivery capacity, customer risk, revenue leakage, top operational risks, decisions needed.  
**Required Artifacts:** Executive dashboard, risk register, action register, forecast snapshot.  
**Outputs:** Decisions, owners, due dates, escalations, follow-up date.

## Workshop Agendas

### Revenue Lifecycle Workshop

1. Confirm business objectives.
2. Map lead-to-renewal lifecycle.
3. Identify handoffs and pain points.
4. Define systems of record.
5. Prioritize improvement backlog.

### Data Quality Workshop

1. Review critical reports.
2. Identify fields driving executive metrics.
3. Score data quality issues.
4. Assign owners.
5. Define prevention controls.

### AI Automation Workshop

1. Review approved AI policy.
2. Identify repetitive workflows.
3. Score use cases by value and risk.
4. Select pilots.
5. Define measurement plan.

## Stakeholder Meeting Templates

### Business Systems Intake

**Questions:** What decision or workflow is affected? Who is impacted? What is the current workaround? What data is required? What happens if nothing changes? What is the deadline?  
**Output:** Prioritized request with impact, owner, and next step.

### Customer Health Review

**Questions:** Which accounts deteriorated? What changed? What is the root cause? What action is required? Who owns it? Is renewal affected?  
**Output:** Updated CTAs, risk register entries, and executive escalations.

### Forecast Review

**Questions:** What changed since last week? Which deals moved category? Which close dates slipped? What risks threaten commit? What help is needed?  
**Output:** Updated forecast, risk notes, and action owners.

---

# Part 10 - Commercial Assets

## Sales Page Copy

### Headline

Build a Revenue Operations System That Connects Salesforce, Certinia PSA, Gainsight, AI, Dashboards, SOPs, KPIs, and Automation.

### Subheadline

A complete premium playbook for RevOps, Salesforce admins, PSA admins, Gainsight admins, business systems teams, and SaaS operators who need practical frameworks, templates, prompts, dashboards, and implementation assets.

### What You Get

- 15 complete chapters covering modern RevOps operations.
- 10 professional ASCII diagrams ready to recreate in Canva.
- 8 dashboard wireframes with KPI logic and executive interpretation.
- 50 KPI definitions with formulas, sources, targets, and business value.
- 12 complete SOP templates.
- 150 AI prompts for Salesforce, Certinia, Gainsight, reporting, forecasting, delivery, CS, automation, and documentation.
- 30 automation blueprints using AI, Salesforce, Gainsight, Certinia, Zapier, Make, and n8n.
- A complete Notion workspace architecture.
- 30, 60, and 90-day implementation plans.
- Commercial launch assets for selling the product.

### Who It Is For

Salesforce administrators, revenue operations professionals, revenue systems engineers, Certinia PSA administrators, Gainsight administrators, CS operations leaders, business systems analysts, operations managers, and SaaS executives.

## Product Description

AI for Revenue Operations: The Complete Salesforce, Certinia PSA & Gainsight Playbook is a practical operating manual for building a trusted, scalable revenue operations function. It combines strategy, systems architecture, governance, data quality, executive reporting, forecasting, project delivery intelligence, customer health scoring, AI prompts, automation blueprints, SOP templates, dashboards, KPIs, Notion structures, and commercial implementation plans.

## Value Proposition

This product helps revenue teams move from fragmented tools and reactive reporting to a governed operating system where Salesforce, Certinia PSA, Gainsight, AI, and automation work together.

## Customer Benefits

- Reduce manual reporting and spreadsheet dependency.
- Improve forecast trust and executive visibility.
- Connect sales commitments to delivery capacity.
- Detect customer and project risk earlier.
- Standardize KPIs and SOPs.
- Launch practical AI workflows safely.
- Build a scalable RevOps command center.

## Launch Email Sequence

### Email 1 - Launch

Subject: New playbook for AI-powered Revenue Operations  
Body: Revenue teams are under pressure to forecast accurately, deliver profitably, retain customers, and automate intelligently. This new playbook gives you the complete operating system: Salesforce, Certinia PSA, Gainsight, dashboards, KPIs, SOPs, AI prompts, automations, and 90-day implementation plans.

### Email 2 - Pain

Subject: Your revenue stack may be creating more work than it removes  
Body: If Salesforce, PSA, Gainsight, spreadsheets, and executive dashboards all tell different stories, the problem is not effort. It is architecture. This playbook shows how to define source-of-truth rules, handoffs, metrics, and governance.

### Email 3 - Value

Subject: 150 AI prompts for RevOps, Salesforce, Certinia, and Gainsight  
Body: The playbook includes practical prompts for forecasting, reporting commentary, project risk, health scoring, documentation, automation design, and stakeholder communication.

### Email 4 - Urgency

Subject: Build your RevOps operating system this quarter  
Body: Use the included 30, 60, and 90-day plans to move from reactive systems support to trusted operational command center.

### Email 5 - Close

Subject: Last call for launch pricing  
Body: Get the full playbook before launch pricing ends. Use it to improve dashboards, governance, AI adoption, SOPs, forecasting, and customer health operations.

## LinkedIn Promotion Strategy

- Position the product as a practical operating system, not a generic AI guide.
- Publish carousel posts from diagrams and dashboard wireframes.
- Share one KPI per day for 10 days.
- Share prompt examples with before-and-after use cases.
- Target hashtags: #RevOps, #Salesforce, #Gainsight, #CustomerSuccess, #RevenueOperations, #SaaS, #AI.

## LinkedIn Post Examples

### Post 1

Most RevOps teams do not have a reporting problem. They have a trust problem. If Salesforce, Certinia PSA, Gainsight, Finance, and spreadsheets all tell different stories, executives stop trusting the operating system. The fix starts with source-of-truth rules, KPI definitions, handoff governance, and data quality controls.

### Post 2

AI will not fix broken RevOps data. But it can dramatically speed up analysis, documentation, meeting summaries, forecast commentary, risk reviews, and process design once the operating model is clear.

### Post 3

A strong Closed Won handoff should answer: What was sold? What was promised? What must delivery do first? Who owns the customer relationship? What risks were identified before signature? What data must move to PSA and CS systems?

## FAQ

**Is this only for Salesforce admins?** No. It is for the full revenue operations ecosystem, including Salesforce, Certinia PSA, Gainsight, CS Ops, Delivery Ops, and SaaS leadership.

**Does it require technical coding?** No. The playbook is designed for operators, admins, analysts, and leaders. Technical teams can use it for implementation specs.

**Can I use it with tools other than Certinia or Gainsight?** Yes. The operating principles apply broadly, but the examples are tailored to Salesforce, Certinia PSA, and Gainsight.

**Is this an AI prompt pack only?** No. It includes strategy, frameworks, dashboards, KPIs, SOPs, automation blueprints, Notion structures, and implementation plans.

## Refund Policy Template

Due to the digital nature of this product, all sales are final after download or access. If a customer cannot access the files or receives a corrupted file, provide a replacement copy. Optional customer-friendly policy: refund within 7 days if the product was not downloaded and the customer contacts support with the order email.

## Marketing Angles

- The RevOps operating system for AI-era SaaS teams.
- Stop managing revenue operations from spreadsheets.
- Connect Salesforce, Certinia PSA, and Gainsight into one executive story.
- 150 AI prompts for real RevOps workflows.
- Build your revenue command center in 90 days.
- Practical templates for admins, analysts, and operators.

---

# Part 11 - Design Instructions

## Cover Design

Create a premium consulting-style cover in Canva. Use the title as the strongest visual element:

**AI for Revenue Operations**  
**The Complete Salesforce, Certinia PSA & Gainsight Playbook**

Visual direction: executive technology playbook, clean SaaS operations aesthetic, subtle architecture lines, dashboard-inspired panels, restrained color accents, no cartoon illustration.

## Canva Layout Instructions

- Format: US Letter PDF and A4 PDF.
- Margins: 0.6 to 0.8 inches.
- Header: chapter title or section title.
- Footer: page number and product title.
- Use diagrams as full-width visual breaks.
- Use KPI and prompt tables in landscape pages when necessary.
- Use callout boxes for executive recommendations and action plans.

## Typography

- Cover title: Montserrat ExtraBold or League Spartan.
- Headings: Montserrat SemiBold.
- Body: Source Sans 3, Open Sans, or Lato.
- Tables: Inter or Source Sans 3.
- Code and diagrams: IBM Plex Mono or Roboto Mono.

## Color Palette

- Midnight Navy: #14213D
- Charcoal: #2B2D42
- Cloud: #F8F9FA
- White: #FFFFFF
- Signal Blue: #2F80ED
- Success Green: #27AE60
- Warning Amber: #F2C94C
- Risk Red: #EB5757
- Slate Border: #D9DEE8

Use navy and charcoal for authority, white and cloud for readability, and the accent colors only for status, charts, dividers, and icons.

## Section Divider Designs

- Full-page divider with section number, title, one-line value statement, and subtle system architecture line pattern.
- Use a thin top rule in Signal Blue and a small icon cluster for Salesforce, PSA, CS, reporting, AI, or governance themes.
- Keep dividers clean and executive. Avoid heavy gradients and decorative clutter.

## Icon Recommendations

- Governance: shield check.
- Data quality: database check.
- Forecasting: trending up.
- Dashboard: layout dashboard.
- Automation: workflow.
- AI: sparkles or brain circuit.
- Customer health: heart pulse.
- Delivery: calendar check or gantt chart.
- Risk: triangle alert.
- Documentation: file text.

## Visual Hierarchy

1. Chapter and part titles should be unmistakable.
2. Frameworks and diagrams should be visually separated.
3. Action plans should be boxed or shaded.
4. Checklists should use consistent checkbox styling.
5. Tables should use alternating row backgrounds.
6. Executive recommendations should use a navy left border.
7. Avoid dense walls of text by using callouts, tables, and diagrams.

## Production Notes

- Export one polished PDF.
- Also sell the Markdown or Google Docs version as a bonus for operators who want to customize.
- Convert the Notion system into a duplicateable workspace if possible.
- Convert prompt and KPI tables into CSV bonuses.
- Use the diagrams as Canva recreations for a premium visual upgrade.

