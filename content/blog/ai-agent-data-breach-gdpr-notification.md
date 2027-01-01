---
title: "A data breach carried out by an AI agent: what the first notification in Spain is a reminder of"
date: 2027-02-02T00:00:00+01:00
author: "Avroy Tech"
description: "Spain's data protection authority received its first notification of a breach carried out by an AI agent. GDPR and NIS2 duties for a business in Belgium."
image: "/assets/img/blog/ai-agent-data-breach-gdpr-notification-cover.png"
checklist: true
---
A data breach carried out by an AI agent is notified like any other: to the supervisory authority within 72 hours unless it is unlikely to result in a risk (Article 33 GDPR) and, for an entity covered by NIS2 facing a significant incident, with an early warning to the Centre for Cybersecurity Belgium (CCB) within 24 hours.

On 14 September 2026, the Spanish data protection authority (AEPD) announced on its blog that it had received its first notification of a personal data breach carried out by means of an **AI agent**. According to the organisation that notified the incident, a third party allegedly used an agent, built on a well-known language model, to chain together the stages of an attack: searching for vulnerabilities in generic files, logging in to the system successfully, exploring the application autonomously and then, once a flaw was found, modifying personal data and accessing invoices.

The post surrounds this information with caveats. The facts come from the notification and have yet to be analysed. The use of a given model does not mean that the model or its provider's infrastructure has been compromised. A single notification does not point to a trend. The post names neither the organisation nor its sector and does not give the number of people affected.

**Known techniques, a faster attack**

An AI agent does more than answer a question: it plans, uses tools, runs code and adapts its approach to achieve the goal it has been given. The AEPD notes that AI does not create new threats; it increases the speed, scale and adaptability of known techniques. The time available to detect and contain an intrusion shrinks accordingly. The authority calls on [controllers, processors](/tech-contracts/) and data protection officers to include attacks assisted or carried out by AI explicitly in their risk analysis: a generic reference to malware, phishing or unauthorised access is not enough.

**Notification to the APD within 72 hours**

The GDPR defines a **personal data breach** as a breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to, personal data (Article 4(12)). The definition says nothing about who causes it. Data modified and invoices accessed by an agent driven by an attacker fall within it. On a reading of the text, the same would apply to an agent deployed by the business itself that accessed or modified data beyond what it is allowed to do.

The obligations are well known. The controller notifies the breach to the supervisory authority within 72 hours of becoming aware of it, unless it is unlikely to result in a risk to the rights and freedoms of individuals (Article 33). In Belgium, that authority is the **Data Protection Authority** (APD/GBA). Where the risk is high, the data subjects are informed (Article 34). Every breach is documented internally, whether notified or not (Article 33(5)). Upstream, Article 32 requires technical and organisational measures appropriate to the risk, and changes in attack techniques are part of that risk.

**Early warning to the CCB under NIS2**

An entity covered by the Law of 26 April 2024 transposing the NIS2 Directive must also notify any significant incident to the Centre for Cybersecurity Belgium (CCB) on a tighter timetable, derived from Article 23 of Directive (EU) 2022/2555: an early warning within 24 hours, an incident notification within 72 hours, then a final report no later than one month afterwards. The two notifications, to the APD and to the CCB, are separate and each has its own criteria.

> Fictitious, simplified example: a Belgian company runs an invoicing platform for self-employed people. One Friday evening, its logs show that a test account, whose password had never been changed, was used for a series of unusually fast requests, which ended up changing several clients' bank details and downloading invoices. Whether the attack was run by hand or by an agent, the company must assess the risk, notify the APD within 72 hours unless the risk is unlikely, inform the clients if the risk is high (a changed IBAN can divert payments) and, if it is covered by NIS2, send an early warning to the CCB within 24 hours.

**Dormant accounts, access rights and deadlines**

The AEPD recommends reviewing risk analyses, response times and the management of identities and credentials. In concrete terms, a business can:

- check that its breach management procedure allows it to meet the GDPR's 72 hours, and NIS2's 24 hours if it is subject to it, against an attack that unfolds in minutes;
- remove dormant and test accounts, and limit the rights of API keys and access tokens to what is strictly necessary;
- apply the same discipline to its own AI agents: minimal access, logging of their actions, human approval for sensitive operations;
- update, where required, the data protection impact assessment (Article 35 GDPR) for processing entrusted to agents.

On 18 February 2026, the AEPD published guidance on agentic AI from a data protection perspective, which sets out possible measures for controllers and processors.

The rights of those affected are set out in the {{< lien "/data-breach" >}}data breach{{< /lien >}} guide.

The GDPR and NIS2 are not the only texts that provide for notifications or cover software with agents: the ["Software with AI" checklist](/ai-checklist/) presents the others, with the competent Belgian authority where it is known.

To review a data breach procedure or set a framework for the use of AI agents, contact us.

*Source: AEPD, blog post of 14 September 2026, "Primera notificación de una brecha de datos personales causada por un ataque ejecutado mediante un agente de IA"; Regulation (EU) 2016/679, Articles 4 and 32 to 35; Directive (EU) 2022/2555, Article 23; Belgian Law of 26 April 2024 establishing a framework for the cybersecurity of network and information systems of general interest for public security.*
