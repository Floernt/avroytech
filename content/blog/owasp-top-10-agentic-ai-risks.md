---
title: "The OWASP top ten risks for AI agents, and the obligations they touch"
seoTitle: "OWASP Top 10 for AI agents: risks and legal duties"
date: 2027-02-03T00:00:00+01:00
author: "Avroy Tech"
description: "The OWASP Top 10 for agentic applications, mapped to the GDPR (art. 32), NIS2, the Cyber Resilience Act and the AI Act: where the obligations apply in practice."
image: "/assets/img/blog/owasp-top-10-agentic-ai-risks-cover.png"
checklist: true
---
The OWASP Top 10 for AI agents is not a legal standard. It describes risks that several texts require companies to manage, depending on the data processed and the company's status: the GDPR, NIS2, the Cyber Resilience Act and, for Annex III high-risk systems, the AI Act from 2 December 2027.

On 9 December 2025, the OWASP GenAI Security Project published the *Top 10 for Agentic Applications*, a list of ten risks specific to applications that plan and act on their own. OWASP is an application-security community. Its list provides a shared vocabulary for what legal texts require in general terms, such as "appropriate" security measures. A deployer of AI agents, already bound to reckon with the [AI Act](/ai-act-compliance/) and the GDPR, can use it to locate its obligations.

**Ten titles, from ASI01 to ASI10**

The English titles are those on the list's page on the OWASP website; the plain-language glosses are Avroy Tech's.

| Code | OWASP title | In plain terms |
|---|---|---|
| ASI01 | Agent Goal Hijack | objective diverted, for example by booby-trapped content |
| ASI02 | Tool Misuse and Exploitation | misuse of the tools within reach |
| ASI03 | Identity and Privilege Abuse | abuse of identities and privileges |
| ASI04 | Agentic Supply Chain Vulnerabilities | flaw in a third-party component, model or tool |
| ASI05 | Unexpected Code Execution (RCE) | code runs that nobody planned |
| ASI06 | Memory & Context Poisoning | memory or context corrupted |
| ASI07 | Insecure Inter-Agent Communication | unsecured exchanges between agents |
| ASI08 | Cascading Failures | a failure spreads from agent to agent |
| ASI09 | Human-Agent Trust Exploitation | the human's trust is exploited |
| ASI10 | Rogue Agents | agent compromised or drifting from its mission |

**Four texts, four scopes**

The GDPR applies as soon as an agent processes personal data. Article 32(1) and (2) requires the controller and the processor to implement technical and organisational measures ensuring a level of security appropriate to the risk, notably against destruction, loss, alteration or unauthorised disclosure of data. In the event of a breach, Article 33 requires notification to the supervisory authority ({{< lien "/blog/ai-agent-data-breach-gdpr-notification" >}}see the case of an AI agent{{< /lien >}}).

Directive (EU) 2022/2555 (NIS2), transposed in Belgium by the Law of 26 April 2024 establishing a framework for the cybersecurity of network and information systems of general interest for public security, covers only essential and important entities. They take appropriate and proportionate measures (Article 21 of the Directive; Article 30 of the Belgian Law) covering at least incident handling, continuity, supply chain security, cryptography and access control. The management body approves them and answers for them (Article 31 of the Belgian Law). Significant incidents are notified within 24 hours (early warning) and then 72 hours (Article 35).

Regulation (EU) 2024/2847, the Cyber Resilience Act (CRA), is aimed at the manufacturer of a product with digital elements, for example software sold with an embedded agent, not at the user of an agent. An agent supplied only as an online service is not necessarily such a product. The obligation to report actively exploited vulnerabilities and severe incidents (Article 14) has applied since 11 September 2026; most of the rest applies from 11 December 2027.

Finally, the AI Act contains security and oversight requirements, but most cover only high-risk systems, which Regulation (EU) 2026/1744 postponed to {{< lien "/blog/ai-act-high-risk-delay-december-2027" >}}2 December 2027 (Annex III) and 2 August 2028 (Annex I){{< /lien >}}. Article 15(5) requires those systems to be resilient against attempts by unauthorised third parties to alter their use by exploiting vulnerabilities, including data poisoning. Article 14(4)(b) requires that the people assigned to human oversight remain aware of the tendency to rely automatically on the output ("automation bias"); point (e) provides for the ability to interrupt the system. These are design requirements, compliance with which rests on the provider; the deployer has its own obligations under Article 26. The {{< lien "/blog/ai-act-article-4-ai-literacy-omnibus" >}}AI literacy measures of Article 4{{< /lien >}} already concern every deployer.

**Mapping risks to obligations**

This mapping, simplified by nature, gives the most direct points of contact.

- **ASI01 and ASI06** (hijacking, poisoning): Article 32 GDPR where personal data could be exfiltrated or altered; Article 15(5) of the AI Act for a high-risk system.
- **ASI02, ASI03 and ASI05** (tools, privileges, code): NIS2 access control and asset management (Article 21(2)(i)), security in acquisition, development and maintenance, including vulnerability handling (point (e)), and Article 32 GDPR. The principles under development at NIST on {{< lien "/blog/ai-agent-identity-authorisation-nist" >}}the identity and authorisation of agents{{< /lien >}} bear on all three.
- **ASI04** (supply chain): NIS2 (Article 21(2)(d)); for a manufacturer, the CRA.
- **ASI07 and ASI08** (communications, cascades): NIS2 encryption, incident handling and continuity (Article 21(2)(h), (b) and (c)); Article 15(4) of the AI Act for high-risk systems.
- **ASI09** (human trust): Article 14(4)(b) of the AI Act for high-risk systems; the AI literacy measures of Article 4.
- **ASI10** (compromised agent): incident handling and notification (NIS2; Article 33 GDPR) and the ability to interrupt the agent.

An OWASP risk does not automatically trigger an obligation: everything depends on the company's status (NIS2 entity or not), the data processed and the classification of the system.

> Example (fictional and simplified): a Belgian food-production company, an important entity under NIS2 (Annex II), entrusts an agent with reading supplier emails and preparing payments. A booby-trapped email contains hidden instructions (ASI01): the agent, whose rights are broad (ASI03), prepares a transfer to a fraudulent account and forwards client invoices. The company must assess a personal data breach (GDPR, Articles 32 and 33) and a possibly significant incident (early warning within 24 hours). Limited rights, human approval of payments and logging of actions would have reduced the damage and eased the notifications. The system is not high-risk: here the AI Act imposes only Article 4.

**The agent's perimeter and the company's status**

For each agent, set the ten risks against its perimeter: accessible personal data, connected tools, write permissions, third-party components. Reduce its rights to what its mission requires, have a person approve external or irreversible actions, keep records of its actions and plan how to interrupt it. Check whether the company is a NIS2 entity and whether it makes a product within the meaning of the CRA. Make the people who oversee the agent aware of the risk of approving by reflex. The overall framework is set out in {{< lien "/blog/ai-agents-governance-company" >}}the article on governing AI agents{{< /lien >}}.

The status of the company and of its customers determines whether NIS2, DORA or the CRA apply in addition to the AI Act. The ten questions in the ["Software with AI" checklist](/ai-checklist/) help check this.

A company that deploys AI agents with access to data or tools can [contact us](/ai-act-compliance/#contact) to map these risks.

*Source: OWASP GenAI Security Project, Top 10 for Agentic Applications, 9 December 2025; Regulation (EU) 2016/679, Articles 32 and 33; Directive (EU) 2022/2555, Articles 21 and 23; Belgian Law of 26 April 2024 establishing a framework for the cybersecurity of network and information systems of general interest for public security, Articles 30, 31 and 35; Regulation (EU) 2024/2847, Articles 14 and 71; Regulation (EU) 2024/1689, Articles 4, 14, 15 and 26, as amended by Regulation (EU) 2026/1744.*
