---
title: "Identity and authorisation of AI agents: the principles being developed at NIST"
seoTitle: "AI agent identity and authorisation: the NIST principles"
date: 2027-01-27T00:00:00+01:00
author: "Avroy Tech"
description: "In October 2026 NIST published ten proposed design tenets for AI agent identity. What they say, what they are not, and how they relate to the AI Act."
image: "/assets/img/blog/ai-agent-identity-authorisation-nist-cover.png"
checklist: true
---
The ten principles published by NIST for the identity of AI agents are an initial proposal, not a standard. Their central idea, a distinct identity and powers that only decrease along the delegation chain, can already be applied to an agent deployed in Belgium.

On 27 October 2026, the US National Institute of Standards and Technology (NIST) published on its cybersecurity blog a text entitled "Design Tenets for Agent Identity Management Systems". Its four authors come from several NIST units, including the National Cybersecurity Center of Excellence (NCCoE), the centre that tests security solutions with industry partners, and from the MITRE organisation. The text proposes ten design principles for managing the identity and authorisations of AI agents. For a Belgian business starting to deploy agents, it offers a precise vocabulary that can be compared with the obligations of the [AI Act](/ai-act-compliance/) without being confused with them.

**An initial proposal, not a standard**

The starting point is an NCCoE concept paper of February 2026, "Accelerating the Adoption of Software and AI Agent Identity and Authorization", which drew more than 600 responses. The ten tenets build on those responses. Their authors describe them as an initial, proposed set, a starting point to be applied according to risk, and acknowledge that current standards and technology do not yet meet all of them. They will serve as guideposts for the NCCoE's planned demonstrations on agent identity.

This is therefore not a standard, a rule of law or a European text. According to the summary of comments published by the NCCoE, it plans next to release a draft project description for comment before moving on to demonstrations. A blog post binds no one; its interest lies in the sharpness of its distinctions.

**Ten tenets in three groups**

*Identity and delegation.* Each agent receives a verifiable identity, distinct from that of people and service accounts, and stays linked to the person or organisation that started its task. When an agent hands part of its mission to a sub-agent, the authority can only narrow, never grow.

*Authorisation.* An agent holds no standing rights while idle. It receives the minimum needed for the task, for a limited time, and each action is checked when it is attempted, so that access can be revoked. NIST also proposes that the originator of the task issue signed "mandates" setting the intended outcome and the limits, and that risk thresholds route certain actions to a human who has the context to decide. The word "mandate" is used here in its technical sense, not in the sense of Belgian law, which another article in this series examines.

*Architecture and evidence.* The system that decides what the agent attempts must be separate from the one that decides what it is allowed to do, and access decisions rest primarily on deterministic mechanisms: a probabilistic signal may inform them but does not settle them. Continuous monitoring detects drift, and an append-only, tamper-evident record, kept independently of the agent, preserves its identity, the delegated intent and its actions.

**Parallels with the AI Act and the GDPR**

These principles do not map article by article onto the AI Act, and several of its relevant provisions concern only high-risk systems, whose requirements will apply, for Annex III, from 2 December 2027 (Regulation (EU) 2026/1744). Article 12 of Regulation (EU) 2024/1689 requires such systems to allow automatic recording of events; Article 14 provides for human oversight, including awareness of automation bias (paragraph 4, point (b)); Article 26(6) requires the deployer to keep the logs under its control for at least six months, unless otherwise provided in Union or national law. For other agents, the duty to secure the processing of personal data (Article 32 GDPR) and the obligation to take measures to promote AI literacy (Article 4 of the AI Act, as amended by Regulation 2026/1744) remain the anchor points, and neither requires a separate identity for each agent. NIST's concern about approvals given out of habit echoes the [Singapore framework for agentic AI](/blog/singapore-agentic-ai-governance-framework/), which also stresses effective oversight.

> Example (fictional and simplified): a Belgian company entrusts a purchasing agent with renewing supplies from its usual suppliers. The agent uses a buyer's account, with all of that buyer's rights, and delegates price comparison to a sub-agent that inherits the same access. It places an order outside the budget. The log names "the buyer" as the author, without distinguishing what the buyer did from what the agent did. Under the NIST tenets, the agent would have had its own identity, access limited to the catalogue and an order ceiling, narrower access for the sub-agent, and escalation to a human above the ceiling. Whether the company is bound towards the supplier is a separate analysis, addressed {{< lien "/blog/ai-agent-acts-binding-company-belgian-law" >}}in a separate article{{< /lien >}}.

**Own accounts, limited access, protected logs**

For each agent deployed, check whether it acts under its own account or under a person's; list what it may do and withdraw the rest; limit the duration of its access and know how to revoke it; set the actions that require human validation, with the context needed to judge them; keep logs the agent cannot alter. The general governance framework is set out in the [article on governing AI agents in a company](/blog/ai-agents-governance-company/).

These principles are technical. The European and Belgian texts that may cover the software in which the agent runs are listed in the ["Software with AI" checklist](/ai-checklist/).

A company that deploys AI agents and wants to frame their access can [contact us](/ai-act-compliance/#contact).

*Source: NIST, Cybersecurity Insights, "Design Tenets for Agent Identity Management Systems", 27 October 2026 (https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems); NCCoE, summary of comments on the concept paper (https://pages.nist.gov/nccoe-ai-identity/summary-of-comments.html); Regulation (EU) 2024/1689, Articles 4, 12, 14 and 26; Regulation (EU) 2026/1744; Regulation (EU) 2016/679, Article 32.*
