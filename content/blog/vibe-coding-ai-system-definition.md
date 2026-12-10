---
draft: true
title: "Is software written with AI an \"AI system\" under the AI Act?"
date: 2027-03-09T00:00:00+01:00
author: "Avroy Tech"
description: "For the Dutch authority, software written with an AI assistant may be an AI system. What the AI Act and the Commission's guidelines say about that view."
image: "/assets/img/blog/vibe-coding-ai-system-definition-cover.png"
---
On 12 November 2026, at the "AI & Overheid" conference held by the Dutch publication iBestuur, the head of AI market surveillance at the Autoriteit Persoonsgegevens (AP), the Dutch data protection authority, argued that the AI Act covers more systems than people think. According to the report published by iBestuur on 25 November 2026, software written largely with coding assistants such as Claude Code could itself be an AI system, "even if it is simply a web form". As at 10 December 2026, this position was known only from that report, not from an official AP publication.

**What the Dutch authority said**

According to the report, a decision tree trained on historical data is an AI system, and the same would apply "in principle" to linear or logistic regression. Only rules written entirely by humans would fall outside the definition. An IT department that writes its code largely with AI tools would therefore quickly be producing AI systems. The AP also stresses applications that have a real impact on people.

**What the text says**

Article 3(1) of **Regulation (EU) 2024/1689** (the AI Act) defines an AI system as "a machine-based system that is designed to operate with varying levels of autonomy and that may exhibit adaptiveness after deployment, and that, for explicit or implicit objectives, infers, from the input it receives, how to generate outputs such as predictions, content, recommendations, or decisions that can influence physical or virtual environments". Regulation (EU) 2026/1744 of 8 July 2026, known as the "digital omnibus on AI", did not amend that definition.

Recital 12 states that the definition should distinguish AI "from simpler traditional software systems or programming approaches" and should not cover "systems that are based on the rules defined solely by natural persons to automatically execute operations". It links the capability to infer to techniques used "while building an AI system", such as machine learning.

The Commission's proposal of April 2021 (COM(2021) 206), by contrast, referred to an Annex I listing techniques, including logic-based and statistical approaches. The Center for Data Innovation pointed out in December 2021 that a simple Excel macro checking whether an applicant lives in a school's catchment area would then have become a high-risk AI system. The annex was dropped from the adopted text.

**What the Commission's guidelines say**

The Commission's guidelines on the definition of an AI system (C(2025) 5053 of 29 July 2025) are not binding (point 7). They adopt a lifecycle-based reading covering a building phase and a use phase (point 10), and understand inference in a sense that encompasses the building phase (point 31). This supports the AP's first statement: a decision tree whose thresholds were learned from data was built using an AI technique, even if it is then frozen.

The same guidelines qualify the rest. Established optimisation methods, such as linear or logistic regression, do not go beyond "basic data processing" and fall outside the definition (point 42). Basic data processing covers systems that follow fixed human-programmed rules, without learning, reasoning or modelling at any stage of their lifecycle (point 46). Classification depends on the architecture and functionality of the system concerned (point 61), and no automatic list is possible (point 62).

**Code written with AI: two readings**

A first reading extends the AP's reasoning. The software's lifecycle includes its building phase, and that phase relied on a model that infers. If the developer merely accepts whatever the tool proposes, the rules applied are no longer, in the words of recital 12, "defined solely by natural persons".

A second reading separates the tool from its product. Inference takes place in another system, the language model, which receives the developer's request and produces code. The resulting software executes deterministic rules: it learns nothing, does not reason and models nothing. If the developer specified the expected behaviour, then reviewed and approved the code, the rules are the developer's own. This reading relies on points 46 and 61: the same software would not change its nature depending on the tool used to write it.

As at 10 December 2026, neither the courts nor the Commission had settled the question. Two points seem more settled. Software that embeds a model or calls an AI API while running does infer. Conversely, the risk of qualification increases where the developer does not define the rules and lets the model choose them.

> Simplified, fictitious example: an HR department asks a coding assistant to "build a tool that scores employee performance", without setting the criteria or their weighting. The model chooses the criteria. If the tool were classified as an AI system, it would fall under point 4(b) of Annex III, which covers performance evaluation in work relationships, and an Annex III system that performs profiling of natural persons is always high-risk (Article 6(3), last subparagraph). The corresponding obligations apply from 2 December 2027.

**In practice**

The analysis looks at the software itself: does it infer anything while running (embedded model, call to an AI API)? Was its logic learned from data? Were its rules defined and approved by a person? Keeping the specifications, the requests sent to the assistant and a record of human review documents that last point, especially for tools that affect people (recruitment, evaluation, access to a service).

**Key takeaways**

The AP's position on models learned from data finds support in the Commission's guidelines. Its extension to code written with AI remains debated and has not been settled. A company that defines the rules of its software itself and keeps a record of doing so is best placed to defend their classification, whichever reading prevails.

Are you developing tools with coding assistants and wondering how they are classified under the AI Act? Feel free to contact us.

*Sources: Regulation (EU) 2024/1689 of 13 June 2024 (AI Act), Article 3(1), Article 6(3), Annex III and recital 12; Regulation (EU) 2026/1744 of 8 July 2026, Article 1, point 40; European Commission, Guidelines on the definition of an artificial intelligence system, C(2025) 5053 of 29 July 2025; proposal COM(2021) 206 of 21 April 2021, Annex I; iBestuur, "AP: 'Meer systemen vallen onder de AI-verordening dan je denkt'", 25 November 2026.*
