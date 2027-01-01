---
title: "Is software written with AI an \"AI system\" under the AI Act?"
date: 2027-03-09T00:00:00+01:00
author: "Avroy Tech"
description: "For the Dutch authority, software written with an AI assistant may be an AI system. What the AI Act and the Commission's guidelines say about that view."
image: "/assets/img/blog/vibe-coding-ai-system-definition-cover.png"
checklist: true
---
According to the Dutch data protection authority (AP), software written with a coding assistant can be an AI system; as at 10 December 2026, neither a court nor the Commission had settled the question. The risk is clearer where the software calls a model while running or where the developer lets the model choose the rules.

On 12 November 2026, at the "AI & Overheid" conference held by the Dutch publication iBestuur, the head of AI market surveillance at the Autoriteit Persoonsgegevens (AP), the Dutch data protection authority, argued, according to the report published by iBestuur on 25 November 2026, that software written largely with coding assistants such as Claude Code can itself be an AI system, "even if it is simply a web form". As at 10 December 2026, this position was known only from that report.

**The Dutch authority's position**

According to the report, a decision tree trained on historical data is an AI system, as is "in principle" linear or logistic regression; only rules written entirely by humans would fall outside the definition. The AP adds that not every form is therefore high-risk, and stresses applications that have a real impact on people.

**Inference in the AI Act definition**

Article 3(1) of **Regulation (EU) 2024/1689** (the [AI Act](/ai-act-compliance/)) defines an AI system as a machine-based system that, for explicit or implicit objectives, "infers, from the input it receives, how to generate outputs such as predictions, content, recommendations, or decisions". Regulation (EU) 2026/1744 of 8 July 2026 (the "digital omnibus on AI") did not amend it.

Recital 12 excludes "systems that are based on the rules defined solely by natural persons to automatically execute operations" and links the capability to infer to techniques used "while building an AI system", such as machine learning. The Commission's proposal of April 2021 (COM(2021) 206), by contrast, referred to an Annex I listing techniques, including logic-based and statistical approaches; the Center for Data Innovation pointed out in December 2021 that a simple Excel macro checking the address of an applicant to a school would then be a high-risk AI system. The annex was dropped from the adopted text.

**Life cycle and exclusions: the Commission's reading**

The Commission's guidelines (C(2025) 5053 of 29 July 2025), which are not binding (point 7), adopt a lifecycle-based reading, from building to use (point 10), and understand inference in a sense that encompasses the building phase (point 31). This reading supports the view that a decision tree whose thresholds were learned from data falls within the definition, even once frozen.

Point 42, however, excludes systems used to improve mathematical optimisation or to accelerate well-established optimisation methods, such as linear or logistic regression: although they infer, they do not go beyond "basic data processing". Basic data processing covers fixed human-programmed rules, without learning, reasoning or modelling (point 46). Classification depends on the architecture and functionality of the system (point 61).

**Code written with AI: two readings**

A first reading extends the AP's reasoning: building the software involved a model that infers, and if the developer merely accepts whatever the tool proposes, the rules applied are no longer "defined solely by natural persons".

A second reading separates the tool from its product: inference takes place in the language model, and the resulting software executes deterministic rules and learns nothing. If the developer specified, reviewed and approved the code, the rules are the developer's own. This reading relies on points 46 and 61: the same software would not change its nature depending on the tool used to write it.

As at 10 December 2026, neither a court nor the Commission had settled the question. Two markers seem more settled. Software that embeds a model or calls an AI API while running involves inference at the use stage, which brings it markedly closer to the definition. The risk also increases where the developer lets the model choose the rules.

> Simplified, fictitious example: an HR department asks a coding assistant to "build a tool that scores employee performance", without setting the criteria. The model chooses them. If the tool were classified as an AI system, it would fall under point 4(b) of Annex III, which covers performance evaluation at work. Evaluating a person's performance at work is profiling (Article 4(4) GDPR, to which Article 3(52) of the AI Act refers), and an Annex III system that performs profiling is always high-risk (Article 6(3), last subparagraph). The corresponding obligations apply from 2 December 2027.

**Examining the software and review records**

The analysis looks at the software itself: does it infer anything while running, was its logic learned from data, were its rules defined and approved by a person? Keeping the specifications, the requests sent to the assistant and a record of human review documents that last point.

If the software is indeed an AI system, or if it processes personal data, the ["Software with AI" checklist](/ai-checklist/) shows which texts to examine next.

A team that develops its tools with a coding assistant can contact us to determine whether any of them is an AI system.

*Sources: Regulation (EU) 2024/1689 (AI Act), Articles 3 and 6, Annex III, recital 12; Regulation (EU) 2026/1744, Article 1, point 40; Regulation (EU) 2016/679, Article 4; Commission guidelines C(2025) 5053 of 29 July 2025; COM(2021) 206, Annex I; iBestuur, "AP: 'Meer systemen vallen onder de AI-verordening dan je denkt'", 25 November 2026.*
