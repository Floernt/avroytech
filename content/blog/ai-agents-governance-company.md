---
draft: true
title: "Governing AI agents in the company: legal framework and reference frameworks"
date: 2027-01-13T00:00:00+01:00
author: "Avroy Tech"
description: "Register, scope, human approval, logs, shutdown: how to govern AI agents under the AI Act, the GDPR and the IMDA, NIST and OWASP reference frameworks."
image: "/assets/img/blog/ai-agents-governance-company-cover.png"
---
On 20 May 2026, Singapore's Infocomm Media Development Authority (IMDA) published version 1.5 of its *Model AI Governance Framework for Agentic AI*, updated on 5 June 2026. The document, some fifty pages long, describes how an organisation can deploy AI agents, that is, systems that act (updating a customer database, making a payment) rather than merely producing text. It has no binding force in Europe. It does, however, offer a vocabulary and a method to a Belgian company wondering how to govern these tools, beyond what the law already requires.

This article sets out the overall framework. It separates what European and Belgian law requires of a company that deploys AI agents, what public reference frameworks propose without imposing it, and the internal measures that follow. Four other articles in the series go deeper on one point each: the {{< lien "/blog/singapore-agentic-ai-governance-framework" >}}Singapore framework{{< /lien >}}, {{< lien "/blog/ai-agent-identity-authorisation-nist" >}}identity and authorisation of agents{{< /lien >}}, the {{< lien "/blog/owasp-top-10-agentic-ai-risks" >}}ten risks listed by OWASP{{< /lien >}} and the question whether {{< lien "/blog/ai-agent-acts-binding-company-belgian-law" >}}the company is bound by its agent's acts{{< /lien >}}.

**What an agent is, and what the law says about it**

The IMDA describes an agent as a system that, unlike a generative AI that only answers, can take actions, adapt to new information and interact with other agents and systems to complete a task on behalf of a person. Regulation (EU) 2024/1689 on artificial intelligence (the [AI Act](/ai-act-compliance/)) contains no definition of an "AI agent". An agent is classified by reference to the definition of an AI system in Article 3(1): a machine-based system designed to operate with varying levels of autonomy that infers, from the input it receives, how to generate outputs (predictions, content, recommendations, decisions) that can influence physical or virtual environments. Whoever uses it under its own authority in a professional context is a deployer (Article 3(4)); whoever develops it, or has it developed, in order to place it on the market or put it into service under its own name is a provider (Article 3(3)).

The classification matters because it determines the obligations. It can also change along the way: a deployer that makes a substantial modification to a high-risk system, or changes the intended purpose of a system so that it becomes high-risk, is treated as a provider and takes on its obligations (Article 25(1)).

**What already applies, and what is postponed**

As at 13 December 2026, the position for a deployer of agents is as follows. The AI literacy obligation of Article 4, rewritten by Regulation (EU) 2026/1744 of 8 July 2026 (the "digital omnibus on AI"), has applied since 27 July 2026: the deployer must take measures to support the AI literacy of its staff, without guaranteeing a specific level for each individual (see the article {{< lien "/blog/ai-act-article-4-ai-literacy-omnibus" >}}devoted to this point{{< /lien >}}). The prohibitions of Article 5 also apply, as do the [transparency obligations of Article 50](/blog/ai-act-article-50-transparency-obligations/): the provider of a system intended to interact directly with people must design it so that they are informed that they are interacting with an AI system (Article 50(1)).

The requirements specific to high-risk systems form a separate block, which the omnibus {{< lien "/blog/ai-act-high-risk-delay-december-2027" >}}postponed{{< /lien >}} to 2 December 2027 for Annex III systems (recruitment or credit scoring, for example) and to 2 August 2028 for Annex I systems (products). They concern an agent only if it is classified as high-risk. Foreign frameworks make familiar a number of measures that European law does not impose on every agent, notably:

- the risk management system (Article 9);
- the automatic recording of events, which a high-risk system must allow (Article 12), and the retention of logs by the deployer for at least six months (Article 26(6));
- human oversight, which the system must allow (Article 14) and which the deployer assigns to people with the necessary competence, training and authority (Article 26(2));
- monitoring of the system's operation and suspension of its use where it may present a risk (Article 26(5));
- the fundamental rights impact assessment, required of certain deployers only: bodies governed by public law, private entities providing public services, and deployers of creditworthiness assessment or life and health insurance pricing systems (Article 27(1)).

An agent that sorts e-mails, prepares orders or answers customers on a sales website does not, in principle, fall under Annex III. For such an agent, Articles 9, 12, 14, 26 and 27 do not apply. That does not mean nothing applies: the GDPR does as soon as personal data is processed, with the prohibition, subject to exceptions, of decisions based solely on automated processing that produce legal effects or significantly affect the person (Article 22), the security obligation (Article 32) and the notification of breaches within 72 hours (Article 33), whether or not {{< lien "/blog/ai-agent-data-breach-gdpr-notification" >}}an AI agent is involved{{< /lien >}}. The detail of what already applies to agents is set out in the article on {{< lien "/blog/ai-agents-incidents-existing-legal-tools" >}}existing legal tools{{< /lien >}}.

A point of context: the AI Act is a regulation and is directly applicable. As at 10 December 2026, however, Belgium had designated no authority to enforce it (see [the article on this point](/blog/ai-act-belgium-no-supervisory-authority/)). The absence of administrative supervision does not remove the obligations, and breach of a rule can be relied on in civil proceedings.

**What the reference frameworks propose**

Three public reference frameworks serve as benchmarks, with very different statuses.

*The IMDA* proposes a non-binding framework in four dimensions: assess and bound the risks upfront, make humans meaningfully accountable, implement technical controls and processes, and enable end-user responsibility. The text describes itself as a living document.

*The NCCoE*, the National Cybersecurity Center of Excellence of the US NIST, published on 5 February 2026 a draft concept paper entitled *Accelerating the Adoption of Software and AI Agent Identity and Authorization*. It is the proposal for a future project, not a standard: the NCCoE asks questions about the identification, authorisation, auditing and non-repudiation of agents, and about defences against prompt injection. The comment period closed on 2 April 2026. According to the summary the NCCoE published, more than 600 responses were received, and it intends to publish a project description for consultation. The principles mentioned below under its name are those that participants put forward in their comments, as reported in that summary; at this stage they do not have the value of a NIST recommendation.

*OWASP* publishes a ranking of the ten main security risks for agentic applications, the *Top 10 for Agentic Applications for 2026* (from "Agent Goal Hijack" to "Rogue Agents"). It is aimed at security teams, but several of its entries overlap with legal obligations: "Identity and Privilege Abuse" (security of processing, Article 32 GDPR) or "Human-Agent Trust Exploitation" (taken up in the next section).

Two older, general-purpose frameworks may be added: NIST's *AI Risk Management Framework 1.0* (NIST AI 100-1, 2023), built around four functions (Govern, Map, Measure, Manage), and ISO/IEC 42001:2023, which sets out requirements for an AI management system. None of these documents is a binding source of law in Belgium.

**Four ideas drawn from these texts**

*Distinguishing capability, authorisation and mandate.* An agent may hold the credentials of a mailbox: it then has the technical capability to send an e-mail. That does not say whether it is authorised to send that e-mail, to that recipient, with that content. The IMDA framework recommends that an agent's authorisations be scoped to a task, limited in time or to a session, non-transferable and consistent with the principle of least privilege, with explicit escalation paths for elevated permissions. The word "mandate" is used here in its technical sense of a task entrusted together with the necessary powers; its scope under Belgian law, that is, the conditions under which the agent's acts bind the company, is the subject of a {{< lien "/blog/ai-agent-acts-binding-company-belgian-law" >}}separate article{{< /lien >}}.

*Attenuating powers at each delegation.* The IMDA proposes, as a rule of thumb, that the human user should not be able to grant the agent rights greater than his or her own, and that such delegations be recorded. In the NCCoE summary, participants likewise stress preserving the delegation chain between agents and narrowing the scope of powers at each link, so that a sub-agent receives no more than it needs for its task. The practical consequence: an agent that launches others does not hand on all of its own access.

*Separating what acts from what authorises.* Participants in the NCCoE consultation argue that the unresolved threat of prompt injection (an instruction hidden in a document or web page that diverts the agent) is a reason to keep probabilistic systems out of the primary authorisation decision. In organisational terms: the agent proposes and executes within the limits set; the decision to grant it a power, withdraw it or approve a sensitive action rests with a separate function, human or technical, that does not depend on the agent's reasoning. The "Identity and Privilege Abuse" entry in the OWASP ranking follows the same logic.

*Checking that human oversight is actually exercised.* Formal approval does not guarantee effective control. A human who systematically approves proposals he or she no longer understands remains "in the loop" without controlling anything. The IMDA speaks of automation bias and proposes to measure it: the rate at which humans reject or modify the agent's actions (a low rate may signal rubber-stamping) and reviewers' response times (a very short time may reveal automation bias or review fatigue). The AI Act shares the concern, but for high-risk systems only: Article 14(4)(b) provides that the persons assigned to oversight must be enabled to remain aware of the possible tendency of automatically relying or over-relying on the system's output. The IMDA also flags a further risk: when agents take over entry-level tasks, staff may lose basic skills and no longer know how to carry out critical processes manually when the agent fails or becomes unavailable. The organisation must therefore remain able to operate without its agents.

> Example (fictional and simplified): a Belgian electrical equipment distributor entrusts an AI agent with following up its supplier orders. To do so, the agent holds the credentials of the purchasing department's mailbox. A supplier replies demanding an advance payment of EUR 40,000 in exchange for a discount; the agent has the technical capability to confirm the deal by e-mail, but no written rule gives it the authorisation to do so. The company had provided for human approval of any commitment above EUR 5,000; over the last six months, however, the department head has approved every one of the agent's proposals in under ten seconds each. The ceiling exists on paper, but the control is no longer exercised. A register of agents, a written scope, monitoring of the rejection rate and a one-click suspension would have prevented the situation, or detected it sooner.

**In practice: an internal foundation**

A Belgian company that deploys AI agents can put in place, in proportion to its uses, the following general measures.

- Keep a register of agents: for each, its function, the underlying system or model, its provider, and the data and tools it accesses. The IMDA framework recommends that agent identities be issued and tracked by a central system, so as to spot forgotten agents and remove identities that are no longer needed.
- Designate an owner for each agent within the company, responsible for answering for its operation.
- Write down the scope of action: what the agent may do alone, what requires approval, what is forbidden, with figures for thresholds wherever possible.
- Require human approval for external actions (e-mail to a third party, contractual commitment, payment) or irreversible ones (deleting data), making sure the reviewer receives the information needed to decide, and measuring whether the control is effective.
- Provide for revocation and suspension: a known procedure, a reachable contact, a time limit. The IMDA also mentions shutdown measures and fallback solutions in the event of serious malfunction or compromise.
- Keep records of what the agent has done: logs of actions, tools called and approvals, protected against deletion. The retention period takes the GDPR into account where the logs contain personal data.
- Reassess after any substantial change: a change of model, a newly connected tool, a new data source, a wider scope.
- Provide a continuity plan that allows the company to operate without the agent, with people who can still carry out the process.
- Train users: the range of the agent's actions, common failure modes, limits. This training fits within the measures of Article 4 of the AI Act and can be integrated into the {{< lien "/blog/ai-act-article-4-ai-literacy-omnibus" >}}AI literacy programme{{< /lien >}} or into the [AI use policy](/blog/ai-use-policy-company-belgium/). Where the agent is used in a work context, the Belgian employment-law rules on informing the works council and on monitoring also apply.

The remedies open to the victim of harm caused by an AI, following the withdrawal of the AI liability directive, are the subject of a separate article: {{< lien "/blog/ai-liability-directive-withdrawn-victim-remedies" >}}the withdrawn directive and the remedies that remain{{< /lien >}}.

**Key takeaway**

The human oversight and logging requirements of Articles 12, 14 and 26 of the AI Act will apply to Annex III high-risk systems only from 2 December 2027, and do not concern an agent that is not classified as such. A register, a written scope, measured human approval, records and the ability to operate without the agent can be put in place now, on the basis of the reference frameworks.

A company that deploys or plans to deploy AI agents and wants to govern their use can [contact us](/ai-act-compliance/#contact).

*Source: Regulation (EU) 2024/1689 of 13 June 2024, Articles 3, 4, 5, 9, 12, 14, 25, 26, 27 and 50, consolidated text of 27 July 2026; Regulation (EU) 2026/1744 of 8 July 2026, OJ L of 24 July 2026; Regulation (EU) 2016/679, Articles 22, 32 and 33; IMDA (Singapore), Model AI Governance Framework for Agentic AI, version 1.5, 20 May 2026 (updated 5 June 2026); NIST NCCoE, Accelerating the Adoption of Software and AI Agent Identity and Authorization, 5 February 2026, and summary of comments; OWASP GenAI Security Project, Top 10 for Agentic Applications for 2026; NIST AI 100-1 (AI RMF 1.0, 2023); ISO/IEC 42001:2023.*
