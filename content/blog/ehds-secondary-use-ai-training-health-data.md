---
title: "Training an AI on health data: secondary use under the EHDS"
date: 2027-06-01T00:00:00+02:00
author: "Avroy Tech"
description: "From 2029, the EHDS will allow algorithms to be trained on health data under a data permit. Permitted purposes, prohibited uses and practical constraints."
image: "/assets/img/blog/ehds-secondary-use-ai-training-health-data-cover.png"
checklist: true
---
From 2029 (2031 for certain categories of data), an AI developer will be able to apply for access to health data to train an algorithm, in a secure processing environment, with the results published in anonymised form and without the uses that Article 54 of the EHDS Regulation prohibits. Before those dates, the applicable framework remains the one described in [the article on the Regulation's timetable](/blog/european-health-data-space-26-march-2027/).

Regulation (EU) 2025/327 on the European Health Data Space (EHDS) has applied since 26 March 2027, but its Chapter IV, which governs the secondary use of electronic health data, only applies, for the most part, from 26 March 2029, and only from 26 March 2031 for certain categories of data, including genetic and genomic data and clinical trial data (Article 105, referring to Article 51(1)). That chapter is of direct interest to AI developers: it lists the training of algorithms among the purposes for which access to data may be granted.

**A recognised purpose, subject to conditions**

Article 53(1)(e) covers scientific research related to the health or care sectors that contributes to public health or health technology assessment, or that ensures high levels of quality and safety of healthcare, medicinal products or medical devices, "with the aim of benefiting end-users". Such research includes development and innovation activities for products or services (point (i)) and "training, testing and evaluation of algorithms, including in medical devices, in vitro diagnostic medical devices, AI systems and digital health applications" (point (ii)).

A private company may submit a health data access application (Article 67(1)): only the purposes in points (a) to (c) are reserved for the public sector (Article 53(2)). The project must nevertheless serve a health purpose.

**Uses excluded by Article 54**

Article 54 prohibits, among other things, using the data obtained to take decisions detrimental to a person, to exclude a person from an insurance or credit contract or modify its terms, for advertising or marketing activities or to develop harmful products. An insurance pricing tool trained on these data is therefore excluded.

**The procedure: application, data permit, secure environment**

The application, addressed to the health data access body, describes, among other things, the purpose, the data requested and the safeguards against re-identification (Article 67(2)). The body checks, among other things, that the application is proportionate, that it complies with Article 6(1) GDPR and that the applicant has the required expertise (Article 68(1)). It decides within three months of a complete application, extendable by three months (Article 68(4)).

Three rules bear directly on a training project:

- data are provided in anonymised form where the purpose can be achieved that way; pseudonymised data are only available if the applicant shows that anonymised data would not suffice (Article 66(2) and (3));
- processing takes place in a secure processing environment, from which only non-personal data may be downloaded (Article 73(1) and (2));
- any attempt at re-identification is prohibited, and the results must be made public, in anonymised form, within 18 months of the end of the processing, a period the body may extend in justified cases (Article 61(3) and (4)).

In addition, there are fees proportionate to the cost of making the data available (Article 62) and every person's right to opt out, without giving reasons, of the secondary use of their data (Article 71), which may affect the representativeness of datasets.

**Model export and publication of results**

Training takes place within the body's environment. The Regulation does not say expressly whether the parameters of a trained model may leave it as non-personal data: the answer will probably depend on the technical requirements the Commission was to lay down by implementing acts by 26 March 2027 (Article 73(5)) and on the risk that the model reproduces training data.

The publication obligation covers "the results or output" of the secondary use, a notion the Regulation does not define. How it fits with the developer's trade secrets remains to be clarified: Article 52 concerns the protected data supplied by data holders, not the user's model.

In Belgium, as at 10 December 2026, the Health Data Agency presented itself as the body responsible for secondary use, without any published formal designation; the list of bodies notified to the Commission, which was to be made public after 26 March 2027 (Article 55(6)), makes it possible to check the current position.

> Simplified, fictitious example: a Ghent start-up develops software that detects signs of retinopathy in fundus images. From 2029, it obtains access to pseudonymised images, explaining why anonymised data would not suffice, trains its model in the secure environment and publishes its anonymised results within 18 months. If it later wanted to sell insurers a risk score derived from the same model, it would probably run up against Article 54.

**Choosing the purpose and the data**

- Link each project to a purpose in Article 53(1), and check that no planned commercial use falls under Article 54.
- Document now why pseudonymised data, rather than anonymised data, would be needed.
- Prepare the policy for publishing results and identify what is a trade secret.

AI-based health software often also comes under the Medical Devices Regulation and the AI Act. Step 7 of the ["Software with AI" checklist](/ai-checklist/) brings them together.

An AI developer planning to train a model on health data can write to us to prepare its access application.

*Source: Regulation (EU) 2025/327 of 11 February 2025 on the European Health Data Space, OJ L of 5 March 2025, Articles 51 to 55, 61, 62, 66 to 68, 71, 73 and 105.*
