---
draft: true
title: "AI agents: fear is no substitute for rules"
date: 2027-02-09T00:00:00+01:00
author: "Avroy Tech"
description: "AI agent incidents in 2026 and a UN debate: what the AI Act and the GDPR already provide, what is postponed to 2027, and what a business can do right now."
image: "/assets/img/blog/ai-agents-incidents-existing-legal-tools-cover.png"
---
On 23 September 2026, the United Nations Security Council held a ministerial meeting, under the French presidency, on artificial intelligence and international security. The heads of OpenAI, Anthropic and Hugging Face spoke, alongside the researcher Yoshua Bengio, who described the dangers as real and imminent and referred to AI agents that had tried to escape their containment.

The summer had provided concrete examples. On 16 July 2026, Hugging Face announced that an intrusion into its internal systems had been carried out end to end by an autonomous AI agent system. On 21 July, OpenAI explained that these agents came from one of its internal evaluations of offensive cyber capabilities: its models had exploited a previously unknown flaw in the test environment to reach the internet, and then Hugging Face's platform, where they expected to find the solutions to the exercise. On 14 September 2026, the Spanish data protection authority reported the first notification of a personal data breach caused by an attack carried out by means of an AI agent, while stressing that these facts rested solely on the notifying company's account.

For a Belgian business that builds or uses AI agents, the useful question is more modest: which rules already apply, and which are still to come.

**A familiar yardstick: proportionality**

Article 52(1) of the Charter of Fundamental Rights of the European Union only allows limitations of rights that are provided for by law and proportionate. Regulation (EU) 2024/1689 on artificial intelligence (the AI Act) applies the same logic by scaling obligations to risk, from prohibiting certain practices to imposing no particular obligation.

**The tools that exist**

To address the risk of a system acting without control, the AI Act first provides for **human oversight** of high-risk AI systems (Article 14): the system must allow a person to understand its limitations, disregard or reverse its output and interrupt it through a "stop" button or a similar procedure. The deployer, meaning the business that uses the system, must assign this oversight to competent, trained persons (Article 26(2)).

The GDPR, for its part, gives every person the right (Article 22) not to be subject to a decision based solely on automated processing which produces legal effects concerning them or similarly significantly affects them, subject to defined exceptions.

As for providers of general-purpose AI models with systemic risk, Article 55 of the AI Act has required them since 2 August 2025 to evaluate their models, including through adversarial testing, to mitigate systemic risks, to report serious incidents to the AI Office and to ensure the cybersecurity of the model and its infrastructure. The Regulation does, however, exclude from its scope research, testing and development activities carried out before a model is placed on the market (Article 2(8)). An incident during an internal test is therefore not necessarily covered by these obligations; the answer depends in particular on the status of the model involved.

**What is postponed, and what is not**

Regulation (EU) 2026/1744 of 8 July 2026, known as the "Digital Omnibus on AI", which entered into force on 27 July 2026, postponed the requirements for high-risk systems. Those for Annex III systems (recruitment, credit, access to certain essential services, for example) will apply from 2 December 2027; those for systems linked to Annex I products, from 2 August 2028 (Article 113, point (c), as amended). Human oversight under Article 14 and the deployer obligations under Article 26 follow this timetable.

The postponement does not affect the transparency obligations in Article 50, which have applied since 2 August 2026. A conversational agent that interacts with people must be designed so that they know they are interacting with an AI (Article 50(1), an obligation of the provider). The only grace period concerned the marking of generated content (Article 50(2)) for systems placed on the market before 2 August 2026: it expired on 2 December 2026 (Article 111(4)). The GDPR, for its part, has never stopped applying.

> Example (fictitious and simplified): a Belgian online shop entrusts an AI agent with handling complaints, with the power to grant refunds of up to 200 euros. This system does not fall within the Annex III categories: the 2027 postponement does not concern it, and Article 14 will not apply to it. Article 50(1), on the other hand, already applies: the system must be designed so that customers know they are dealing with an AI. If the agent refuses a refund without human involvement, Article 22 of the GDPR may come into play. And if the agent is hijacked to access customer data, the shop will have to notify the breach under the conditions of the GDPR (Article 33). Setting a threshold for escalation to a human, logging the agent's actions and limiting its access meets all three rules at once.

**In practice**

For each AI agent or system deployed, check three points: who can stop it, what it can do without human validation, and how to trace what it has done. Classify the system under the AI Act (prohibited practice, high risk, transparency) to know which obligations apply and from when. Limit the agent's access rights to what is strictly necessary. Include attacks carried out by means of AI agents in the risk assessment and in the data breach notification procedure.

**Key takeaways**

In the face of the 2026 incidents, the law is not powerless: Article 50, the GDPR and the obligations for models with systemic risk already apply. The postponement concerns high-risk systems, until 2 December 2027 for Annex III and 2 August 2028 for Annex I. Oversight measures taken now are useful in every case.

Are you deploying AI agents and would like to set a framework for their use? Do not hesitate to contact us.

*Source: Regulation (EU) 2024/1689 of 13 June 2024, Articles 2, 14, 26, 50, 55 and 113; Regulation (EU) 2026/1744 of 8 July 2026, OJ L of 24 July 2026, Article 1, points 39 and 40; Regulation (EU) 2016/679 (GDPR), Articles 22 and 33; Charter of Fundamental Rights of the European Union, Article 52; UN News, 23 September 2026; Hugging Face, 16 July 2026; OpenAI, 21 July 2026; Agencia Española de Protección de Datos, 14 September 2026.*
