---
title: "Training an AI on a competitor's content: a US appeals court says no"
date: 2026-12-31T00:00:00+01:00
author: "Avroy Tech"
description: "A US federal appeals court rejects fair use for training an AI on a competitor's summaries. What applies in Belgium: text and data mining and the opt-out."
image: "/assets/img/blog/ai-training-competitor-content-us-appeals-court-cover.png"
checklist: true
---
A US federal appeals court has rejected fair use for training a non-generative AI on a competitor's content, in particular because that use deprives the rightholder of a developing licensing market. In Belgium, the text and data mining exception (Article XI.190, 20°, of the Code of Economic Law) no longer applies where the rightholder has expressed a machine-readable reservation.

On 29 September 2026, the United States Court of Appeals for the Third Circuit handed down a judgment on training an artificial intelligence system on copyright-protected works (no. 25-2153). It upholds the first-instance decision of 11 February 2025: the legal research start-up that had used a major legal publisher's case summaries to train its tool cannot rely on **fair use**, the general exception in US copyright law.

The judgment is American. It is nonetheless relevant to Belgian businesses that develop or integrate AI tools, because it accepts an argument that may also carry weight in Europe: the existence of a market for licensing training data.

**Case-law headnotes reused by a competitor**

A legal publisher enriches its case law database with summaries written by its staff (the *headnotes*). A start-up wants to build a competing AI-based legal search engine. To train its tool, it engages a contractor whose writers prepare around 25,000 memos, each made up of a legal question and passages from judgments that answer it. The questions are framed using the publisher's summaries, which are more convenient than the judgments themselves. The first-instance court found infringement established for 2,243 summaries.

The tool was not generative AI: it returned excerpts from existing judgments. The summaries were also taken via a contractor; on appeal, the start-up no longer disputed that the contractor's acts were attributable to it.

**Four fair use factors, three unfavourable**

US law assesses fair use against four factors. Three went against the start-up.

The use was commercial and, at best, minimally transformative: the summaries served the same purpose as at the publisher, helping lawyers find relevant judgments. The copying covered the full text of the summaries and was not necessary, since the judgments were freely available; copying the summaries was merely easier, which does not justify copying. Finally, the use harmed the market for the work.

On that last point, the court identifies two harms. The first concerns the original market: the competing tool captured the value of the summaries, a selling point of the publisher's subscription. The second concerns a **potential derivative market**, that of licensing summaries as training data, which the court describes as rapidly developing. The fact that the publisher had not yet licensed its summaries to third parties does not prove that the market does not exist; it was in any case using them to train its own tools.

Only the second factor, the nature of the works, leaned slightly in the start-up's favour: summaries of court judgments are largely factual works.

The court expressly distinguishes this case from pending {{< lien "/blog/ai-model-memorisation-copyright-reproduction" >}}litigation over generative AI models{{< /lien >}}, which produce new expression and where the question of transformative use arises differently. The judgment therefore does not decide that litigation.

**Text mining and the rightholder's reservation**

Fair use does not exist in European law. Using works to train a model is examined mainly under the **text and data mining** exception, laid down in Article 4 of Directive (EU) 2019/790 of 17 April 2019 and transposed in Article XI.190, 20°, of the Belgian Code of Economic Law. That provision permits the reproduction of lawfully accessible works for the purposes of text and data mining, unless the author has expressly reserved that use in an appropriate manner. For content made publicly available online, the Belgian text specifies that such a reservation is appropriate only if it is expressed by machine-readable means. A parallel exception covers the extraction of the contents of a database protected by the **database maker's sui generis right** (Article XI.310, § 3, 2°), which may apply on top of copyright regardless of whether the content is original.

The US judgment does not bind Belgian courts. It does show how a court assesses harm when a rightholder demonstrates that a licensing market exists. Nothing prevents an argument of this kind from being raised in European litigation, for instance to assess damages; how a Belgian court would receive it remains uncertain.

**Regulation (EU) 2024/1689 on artificial intelligence** points in the same direction. Article 53(1) requires providers of general-purpose AI models to put in place a policy to comply with copyright law, in particular to identify and respect reservations of rights (point (c)), and to publish a sufficiently detailed summary of the content used for training (point (d)).

> Fictional, simplified example: a Belgian legaltech trains an assistant on case notes published by an online law review, on the grounds that the judgments themselves are public. The judgments are; the publisher's notes are not. If the review has expressed a machine-readable reservation (in its page metadata, for example), the text and data mining exception no longer applies.

**Training sources and contractor warranties**

- Map training sources: origin, terms of use, presence of a machine-readable text and data mining reservation.
- Where data is compiled by a contractor, require contractual warranties on the lawfulness of the sources and an indemnity in the event of a third-party claim.
- Where possible, prefer rights-free primary sources (here, the judgments themselves) to the editorial content that accompanies them.

The origin of the training data is one of the points to check before marketing a product in Europe. The ["Software with AI" checklist](/ai-checklist/) lists the European and Belgian texts that may apply to it.

A business that develops an AI-based product can contact us to secure its training data.

*Source: United States Court of Appeals for the Third Circuit, 29 September 2026, no. 25-2153 (appeal from the U.S. District Court for the District of Delaware, no. 1:20-cv-00613).*
