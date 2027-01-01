---
title: "Singapore's framework for agentic AI: what a European business can take from it"
seoTitle: "Singapore's agentic AI governance framework explained"
date: 2027-01-20T00:00:00+01:00
author: "Avroy Tech"
description: "Singapore's IMDA framework for agentic AI, in four dimensions: what it recommends, and what a Belgian business can usefully take from it alongside the AI Act."
image: "/assets/img/blog/singapore-agentic-ai-governance-framework-cover.png"
checklist: true
---
Singapore's framework for AI agents has no binding force in Belgium, but a business can draw on it. For human oversight and logging, the [AI Act](/ai-act-compliance/) requires comparable measures only for high-risk systems, from 2 December 2027 for Annex III.

On 22 January 2026, in Davos, Singapore's Infocomm Media Development Authority (IMDA) launched a *Model AI Governance Framework for Agentic AI*. Version 1.5, published on 20 May 2026 and updated on 5 June 2026, adds in particular systemic and multi-agent risks, practices against automation bias and a section on the loss of skills. The text is not a law: it collects good practices for organisations that develop AI agents or use third-party agentic solutions. The article [Governing AI agents in a company](/blog/ai-agents-governance-company/) places this framework among the other reference documents.

**The four dimensions of the framework**

The first dimension is to assess and bound risks upfront. The framework treats as factors of impact the domain of use, access to sensitive data and external systems, the range of possible actions and their reversibility: an agent that sends emails to third parties is harder to undo than one that reschedules a meeting.

The second aims at effective human accountability: the organisation that deploys an agent, and the people who oversee it, remain accountable for its actions. The framework recommends human approval checkpoints for high-stakes or irreversible actions (deleting data, sending communications, making payments) and regular audits of how effective that oversight is.

The third covers technical controls, from design to post-deployment monitoring: access controls, guardrails, logging, testing, continuous monitoring. The fourth concerns users, who should know what the agent can do, what data it can access and what their own responsibilities are, with training for those who build agents into their work. The four dimensions form an iterative process: an anomaly detected leads to a reassessment of the earlier steps.

**Automation bias and rubber-stamped approvals**

The framework addresses automation bias, the tendency to over-trust an automated system, especially one that has performed reliably so far. Requiring a human to approve an agent's actions continuously can lead to it, as well as to alert fatigue. The framework therefore proposes measuring how effective the oversight is: a low rate of rejection or modification of the agent's actions may reveal rubber-stamping, and very short response times may signal automation bias or review fatigue. It also asks that overseers have the expertise needed to judge what the agent is doing.

The AI Act echoes this for high-risk systems. Article 14(4)(b) provides that human oversight measures enable the person exercising it to remain aware of the possible tendency of automatically relying or over-relying on the system's output ("automation bias"). Article 26(2) requires the deployer to assign that oversight to people who have the necessary competence, training and authority.

**The loss of skills**

When agents take over entry-level tasks, which also served to train new staff, users may lose command of basic operations. The framework sees a business continuity risk in this: if the agent fails, nobody knows how to carry out a critical process by hand. It recommends identifying the core skills of each job and providing the training and work exposure that preserve them.

**Training for all, oversight for high risk**

Article 4 of the AI Act, as rewritten by Regulation (EU) 2026/1744, requires providers and deployers to {{< lien "/blog/ai-act-article-4-ai-literacy-omnibus" >}}take measures to foster AI literacy{{< /lien >}} among their staff: the training of users, the fourth dimension of the framework, is linked to it. Articles 12 (logging), 14 (human oversight) and 26 (obligations of deployers), on the other hand, concern high-risk systems only. As at 13 December 2026, they apply from 2 December 2027 for Annex III systems and from 2 August 2028 for Annex I systems, as {{< lien "/blog/ai-act-high-risk-delay-december-2027" >}}the article on the postponement{{< /lien >}} explains. An agent that sorts job applications falls into that category; an agent that prepares draft emails does not, in principle, and the IMDA framework is then a source of inspiration rather than an obligation. On agent identity and authorisations, see also {{< lien "/blog/ai-agent-identity-authorisation-nist" >}}the article on the work of NIST{{< /lien >}}.

> Example (fictional and simplified): a Belgian retail company entrusts an agent with processing customer refund requests. It sets in writing a threshold above which a manager must approve, and each month records the share of the agent's decisions that managers modify. If that rate falls almost to zero and approvals take a few seconds, it treats this as a warning sign and reviews the arrangement. It also keeps a manual procedure, which the team applies a few days a year, so that the service can run without the agent.

**Written thresholds and operating without the agent**

Set out in writing, for each agent, what it may do alone, what requires human approval and what is forbidden. Measure how effective approval is rather than assuming it. Provide a degraded mode for critical processes. Determine whether the agent is a high-risk system, which fixes the AI Act obligations and their date. The rules that already apply in the event of an incident are set out in {{< lien "/blog/ai-agents-incidents-existing-legal-tools" >}}the article on existing legal tools{{< /lien >}}.

Singapore's framework says nothing about European obligations. For an agent offered in Belgium, the ["Software with AI" checklist](/ai-checklist/) helps identify them.

A business that deploys AI agents and wishes to structure their oversight can [contact us](/ai-act-compliance/#contact).

*Source: IMDA (Singapore), Model AI Governance Framework for Agentic AI, version 1.5, published on 20 May 2026 and updated on 5 June 2026; IMDA press release of 22 January 2026; Regulation (EU) 2024/1689 of 13 June 2024, Articles 4, 12, 14, 26 and 113; Regulation (EU) 2026/1744 of 8 July 2026, OJ L of 24 July 2026.*
