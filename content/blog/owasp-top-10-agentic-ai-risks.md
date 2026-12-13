---
draft: true
title: "The OWASP top ten risks for AI agents, and the obligations they touch"
date: 2027-02-03T00:00:00+01:00
author: "Avroy Tech"
description: "The OWASP Top 10 for agentic applications, mapped to the GDPR (art. 32), NIS2, the Cyber Resilience Act and the AI Act: where the obligations apply in practice."
image: "/assets/img/blog/owasp-top-10-agentic-ai-risks-cover.png"
---
On 9 December 2025, the OWASP GenAI Security Project published the *Top 10 for Agentic Applications*, a list of ten risks specific to applications that plan and act on their own. OWASP is an application-security community: its list has no legal value. It does, however, provide a shared vocabulary for what legal texts require in general terms, such as "appropriate" security measures. A deployer of AI agents, who already has to reckon with the [AI Act](/ai-act-compliance/) and the GDPR, can use it to see where its obligations apply in practice.

**The ten risks**

The titles are OWASP's; the plain-language glosses are Avroy Tech's.

| Code | OWASP title | In plain terms |
|---|---|---|
| ASI01 | Agent Goal Hijack | the agent's objective is diverted, for example by booby-trapped content it reads |
| ASI02 | Tool Misuse | the agent misuses the tools it has access to |
| ASI03 | Identity & Privilege Abuse | abuse of identities and privileges |
| ASI04 | Agentic Supply Chain Vulnerabilities | a flaw in a third-party component, model or tool |
| ASI05 | Unexpected Code Execution | code runs that nobody planned |
| ASI06 | Memory & Context Poisoning | the agent's memory or context is corrupted |
| ASI07 | Insecure Inter-Agent Communication | unsecured exchanges between agents |
| ASI08 | Cascading Failures | a failure spreads from agent to agent |
| ASI09 | Human-Agent Trust Exploitation | the trust people place in the agent is exploited |
| ASI10 | Rogue Agents | an agent is compromised or drifts from its mission |

**Four texts, four scopes**

The GDPR applies as soon as an agent processes personal data. Article 32(1) and (2) requires the controller and the processor to implement technical and organisational measures ensuring a level of security appropriate to the risk, taking account in particular of accidental or unlawful destruction, loss, alteration or unauthorised disclosure of data. In the event of a breach, Article 33 requires notification to the supervisory authority ({{< lien "/blog/ai-agent-data-breach-gdpr-notification" >}}see the case of an AI agent{{< /lien >}}).

Directive (EU) 2022/2555 (NIS2), transposed in Belgium by the Law of 26 April 2024 establishing a framework for the cybersecurity of network and information systems of general interest for public security, covers only essential and important entities. They must take appropriate and proportionate measures (Article 21 of the Directive; Article 30 of the Belgian Law), covering at least incident handling, business continuity, supply chain security, cryptography, access control and training. The management body approves these measures and answers for compliance with them (Article 31 of the Belgian Law). Significant incidents are notified within 24 hours (early warning) and then 72 hours (Article 35 of the Belgian Law).

Regulation (EU) 2024/2847, the Cyber Resilience Act (CRA), is not addressed to the user of an agent but to the manufacturer of a product with digital elements, for example software sold with an embedded agent. Its obligation to report actively exploited vulnerabilities and severe incidents (Article 14) has applied since 11 September 2026; most of its other provisions apply from 11 December 2027.

Finally, the AI Act contains security and oversight requirements, but most of them cover high-risk systems only. Regulation (EU) 2026/1744 postponed their application to {{< lien "/blog/ai-act-high-risk-delay-december-2027" >}}2 December 2027 for Annex III and 2 August 2028 for Annex I{{< /lien >}}. Article 15(5) requires those systems to be resilient against attempts by unauthorised third parties to alter their use by exploiting system vulnerabilities, including data poisoning and adversarial examples. Article 14(4)(b) requires that the people assigned to human oversight remain aware of the tendency to rely automatically on the system's output ("automation bias"), and point (e) provides for the ability to interrupt the system. The AI literacy obligation in Article 4, by contrast, already applies to every deployer.

**Where each risk meets an obligation**

This mapping, simplified by nature, gives the most direct points of contact.

- **ASI01 and ASI06** (hijacking, poisoning): Article 32 GDPR where personal data could be exfiltrated or altered; Article 15(5) of the AI Act for a high-risk system.
- **ASI02, ASI03 and ASI05** (tools, privileges, code): the access control and asset management measures of NIS2 (Article 21(2)(i) and (e) of the Directive) and the security of processing under Article 32 GDPR. The principles under development at NIST on {{< lien "/blog/ai-agent-identity-authorisation-nist" >}}the identity and authorisation of agents{{< /lien >}} bear on all three.
- **ASI04** (supply chain): NIS2 supply chain security (Article 21(2)(d)); for a manufacturer, the CRA.
- **ASI07 and ASI08** (communications and cascades): the encryption, incident handling and business continuity measures of NIS2 (Article 21(2)(h), (b) and (c)); the resilience to faults required by Article 15(4) of the AI Act for high-risk systems.
- **ASI09** (human trust): Article 14(4)(b) of the AI Act for high-risk systems; training, under Article 4 of the AI Act and NIS2.
- **ASI10** (compromised agent): incident handling and notification (NIS2; Article 33 GDPR) and the ability to interrupt the agent.

This mapping does not mean that an OWASP risk automatically triggers an obligation: everything depends on the company's status (NIS2 entity or not), the nature of the data processed and the classification of the system.

> Example (fictional and simplified): a Belgian accounting firm, an important entity under NIS2, entrusts an agent with reading supplier emails and preparing payments. A booby-trapped email contains hidden instructions (ASI01): the agent, which holds broad rights over the accounting system (ASI03), prepares a transfer to a fraudulent account and forwards client invoices. The firm must assess a personal data breach (GDPR, Articles 32 and 33) and a possibly significant incident (early warning within 24 hours). Limiting the agent's rights, requiring human approval of payments and logging its actions would have reduced the damage and eased the notifications. The system would not be high-risk: here the AI Act imposes only Article 4.

**In practice**

For each deployed agent, set the ten risks against its perimeter: accessible personal data, connected tools, write permissions, third-party components. Reduce the agent's rights to what its mission requires, have a person approve external or irreversible actions, keep records of what the agent did and plan how to interrupt it. Check whether the company is a NIS2 entity and whether it makes a product within the meaning of the CRA. Train the people who oversee the agent not to approve by reflex.

**Key takeaway**

The OWASP Top 10 is not a legal standard: it describes risks that the GDPR (Article 32), NIS2 (Law of 26 April 2024), the CRA (reporting since 11 September 2026) and, for high-risk systems, the AI Act (from 2 December 2027) already or soon require companies to manage. The overall framework is set out in {{< lien "/blog/ai-agents-governance-company" >}}the article on governing AI agents{{< /lien >}}.

A company that deploys AI agents with access to data or tools can [contact us](/ai-act-compliance/#contact) to map these risks.

*Source: OWASP GenAI Security Project, Top 10 for Agentic Applications, 9 December 2025; Regulation (EU) 2016/679, Articles 32 and 33; Directive (EU) 2022/2555, Articles 21 and 23; Belgian Law of 26 April 2024 establishing a framework for the cybersecurity of network and information systems of general interest for public security, Articles 30, 31 and 35; Regulation (EU) 2024/2847, Articles 14 and 71; Regulation (EU) 2024/1689, Articles 4, 14 and 15, as amended by Regulation (EU) 2026/1744.*
