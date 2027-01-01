---
title: "Generative AI: for a German court, a model that \"memorises\" a work reproduces it"
date: 2027-01-26T00:00:00+01:00
author: "Avroy Tech"
description: "The Munich Regional Court holds that an AI model able to output a song reproduces that song. What this means under Belgian and European Union copyright law."
image: "/assets/img/blog/ai-model-memorisation-copyright-reproduction-cover.png"
checklist: true
---
For the Munich Regional Court I, a model that outputs a work recognisably contains it, and making it available is an act of communication to the public. As at 10 December 2026, the judgment of 31 July 2026 was under appeal.

On 31 July 2026, the 42nd civil chamber of the Munich Regional Court I handed down a judgment running to several hundred paragraphs on generative AI and copyright (No 42 O 763/25). A German collective management organisation for music rights had sued a US provider of AI music generation. In response to prompts containing the original lyrics, the title and a musical style, with no further instructions on melody or arrangement, the system output recognisable versions of five songs from the organisation's repertoire and the chorus of a sixth.

The court granted most of the claims and held that, where a model has "memorised" works to the point that it can output them recognisably in response to a simple prompt, those works are reproduced in the model itself. The German law applied rests on concepts harmonised by EU law, which Belgian courts apply too.

**The Munich precedent of 11 November 2025**

On 11 November 2025, the same chamber had already held that the publisher of a conversational assistant reproduced song lyrics memorised by its model (No 42 O 14139/24). According to the official Bavarian case-law database, an appeal against the July 2026 judgment was registered as at 10 December 2026 before the Higher Regional Court (Oberlandesgericht) of Munich: the decision is not final at that date.

**Reproduction in the model, communication to the public**

1. **Memorisation** is reproduction. It makes no difference that the work is fixed in the form of parameters and probability values: Article 2 of Directive 2001/29/EC covers "direct or indirect, temporary or permanent reproduction by any means and in any form".
2. The **text and data mining** exception (Article 4 of Directive (EU) 2019/790) covers {{< lien "/blog/ai-training-destructive-book-scanning" >}}reproductions made to prepare the training corpus{{< /lien >}}, not the incorporation of the works into the model's parameters, which does not serve to analyse data.
3. That exception requires lawful access, which is lacking where an effective technological protection measure has been circumvented. The recordings had been captured from a video platform by stream ripping, circumventing its protection against downloading.
4. Offering the model and the music-generating application opens access to the memorised works: the court treats this as an act of communication to the public, whether or not any user actually accesses the work. It did, however, dismiss the claim based on the making-available right in the strict sense.
5. The exception for temporary reproductions (Article 5(1) of Directive 2001/29/EC) does not cover temporary storage in working memory and on edge servers, which has independent economic value.
6. The hosting exemption in Article 6 of Regulation (EU) 2022/2065 on digital services (DSA) does not apply: what the model produces in response to a simple prompt is the provider's own information, not a user's.

The court also held that it had jurisdiction over the training carried out in the United States and rejected the US fair use defence for it.

**Consequences for distributing the model**

If the work is reproduced in the model, it is reproduced in every copy of the model, and making the system available gives access to the work. The mining exception, limited to data analysis, becomes hard to rely on for what sits in the parameters. The debate then turns on whether the work is present and accessible in the model.

In {{< lien "/blog/chatbots-press-publishers-right-cjeu" >}}Case C-250/25, the first generative AI case{{< /lien >}} brought before the Court of Justice, the Advocate General, having proposed that the questions on training be declared inadmissible, took the view for the sake of completeness, in his opinion of 3 November 2026, that using works to train a large language model is, as a rule, covered by the mining exception. That opinion does not bind the Court, which had not ruled as at 10 December 2026, and concerns training, not memorisation. The two approaches can coexist (the exception would cover training, not the retention of works that can be output), but, as at 10 December 2026, no EU court had said so.

> Fictitious, simplified example: a Belgian company fine-tunes an open model on technical manuals bought from a publisher, without a licence for that use, then makes it available to its clients. If the model outputs entire chapters on simple request, the Munich reasoning would lead to a finding of reproduction and communication to the public, with no mining exception for what is memorised.

**The broad definition in Article XI.165**

Article XI.165(1) of the Code of Economic Law sets out the broad definition of the reproduction right ("in any manner and in any form, whether direct or indirect, temporary or permanent") and the right of communication to the public. Article XI.190, 20°, transposes the mining exception for works that are "lawfully accessible", unless the author has reserved them, by machine-readable means for online content. Article XI.189(3) covers temporary reproductions with no independent economic significance, and Article XI.291 penalises the circumvention of effective technological measures. As at 10 December 2026, no published Belgian decision on memorisation had been identified.

**Output testing and supplier warranty**

A business that develops, fine-tunes or distributes a model has good reason to test its ability to output protected content present in its training data, to document the measures taken to prevent it and to trace the origin of that data. A business that integrates a third party's model can provide for a contractual warranty against rightholders' claims.

The provider of a model and the business that integrates it do not have the same obligations. The ["Software with AI" checklist](/ai-checklist/) deals with general-purpose models in step 4 and with copyright in the common core.

If you develop or integrate a generative AI model, write to us.

*Source: Munich Regional Court I (Landgericht München I), 42nd civil chamber, judgment of 31 July 2026, No 42 O 763/25; Belgian Code of Economic Law, Articles XI.165, XI.189, XI.190 and XI.291; CJEU, Opinion of the Advocate General of 3 November 2026, Case C-250/25.*
