---
title: "Marking AI content: the Article 50(2) exceptions as read by the Commission"
date: 2026-12-29T00:00:00+01:00
author: "Avroy Tech"
description: "Source code, B2B uses, ephemeral content: the Commission's guidelines widen the cases in which AI-generated content does not need to be machine-readably marked."
image: "/assets/img/blog/ai-act-article-50-2-marking-exceptions-cover.png"
checklist: true
---
Article 50(2) of the AI Act has applied to all generative AI systems since 2 December 2026 at the latest. The exclusions and exemptions in the Commission's guidelines (source code, very short outputs, industrial and B2B uses, ephemeral content) rest on conditions that must be provable, and on an interpretation the Court of Justice has not yet confirmed.

On 2 December 2026, the last grace period granted to providers of generative AI for marking their content expired. Regulation (EU) 2026/1744 had given systems placed on the market before 2 August 2026 until that date; all others have been bound since 2 August. The Commission's guidelines on Article 50 of Regulation (EU) 2024/1689 (the [AI Act](/ai-act-compliance/)), published in the Official Journal on 12 November 2026 (C/2026/6005), set out what must be marked. They exclude from marking several categories of content that the text of the regulation does not mention.

**Machine-readable marking and three exceptions**

Article 50(2) requires providers of AI systems that generate audio, image, video or text content to ensure that this content is **marked in a machine-readable format** and detectable as artificially generated or manipulated. The regulation provides three exceptions: the system performs an assistive function for standard editing, it does not substantially alter the input data provided by the deployer or its semantics, or its use is authorised by law to detect, prevent, investigate or prosecute criminal offences.

The obligation falls on the **provider** of the system (the party that develops it or places it on the market under its own name), not on the user. A business that markets under its own brand a product integrating a third-party model may become its provider (Article 3, point 3).

**Source code, short outputs and B2B uses**

First, the Commission reads the first two exceptions broadly (points 90 to 92). Standard editing or non-substantial alteration covers spelling and grammar correction, minor stylistic polishing, machine translation, transcription of conversations, format conversions, minor cropping and noise reduction. AI-generated summaries, rewriting that changes the style, structure or meaning of a text, inserting or removing people in an image and synthesising a real person's voice remain subject to marking.

Second, it excludes from the scope of the provision content that does not serve its purpose, which is to enable people to distinguish artificial content (points 64 to 68):

- very short outputs: single words, image captions, alt text, interface labels;
- **source code**, including its comments, as well as scripts, configuration files, JSON, YAML, SQL queries and API specifications;
- machine-to-machine exchanges with no human exposure, such as communication between AI agents;
- intermediate outputs of a closed production workflow (film, video games, advertising), only the final version having to be marked;
- recommendations that merely select or rank existing content.

Finally, it accepts three adjustments based on proportionality. **Industrial or business-to-business** applications may be exempted from marking if three cumulative conditions are met: the output is strictly technical, intended for a limited, predefined number of professionals within the provider and the deployer, and not intended to leave the company, with safeguards against misuse (point 87). Public-facing and consumer-facing systems are excluded from this. Content generated in real time and consumed immediately, without being recorded (video games, virtual reality), may be exempted if marking is not technically feasible and the user is informed of its artificial origin (point 88). Metadata-only marking may suffice for a system embedded in a product whose outputs cannot be extracted from it, such as a vehicle navigation system (point 86).

**Guidelines without binding force**

The guidelines are not binding: only the Court of Justice of the European Union can give an authoritative interpretation (point 5). A market surveillance authority or a court could therefore take a stricter reading. Penalties for {{< lien "/blog/ai-act-article-50-transparency-obligations" >}}breaching Article 50{{< /lien >}} reach EUR 15 million or 3% of total worldwide annual turnover, whichever is higher; for SMEs and start-ups, whichever is lower (point 152, referring to Article 99).

The point 87 exemptions rest on factual conditions (number of users, segregation, no external dissemination) that the provider must be able to demonstrate. An output that leaves the intended perimeter loses the benefit of the exemption.

> Fictional, simplified example: a Belgian software publisher supplies an industrial manufacturer with a tool that generates maintenance sheets from machine data. The sheets are consulted by an identified team of technicians in a segregated environment: the B2B exemption may apply. If the manufacturer decides to publish those sheets on its customer portal, the no-external-dissemination condition falls away and the published version must be marked.

**Classifying outputs and documenting exemptions**

- List the outputs of each generative system and classify them: out of scope, covered by an exception, subject to marking.
- For each exemption relied on, record in writing the reasoning and the technical measures that support it (access rights, segregation, no export).
- Review that classification when a feature changes how outputs are used, for example a share or export button.
- Include in contracts with B2B customers an undertaking not to disseminate unmarked outputs externally.

An output exempt from marking does not exempt the product from the other texts: the ["Software with AI" checklist](/ai-checklist/) goes through those that may cover it, step by step.

A provider of a generative AI system that wonders whether its outputs must be marked can contact us.

*Source: Commission Communication, guidelines on the transparency obligations under Article 50 of Regulation (EU) 2024/1689, OJ C/2026/6005 of 12 November 2026; Regulation (EU) 2024/1689, Article 50(2).*
