---
draft: true
title: "\"Nudification\" tools banned since 2 December 2026: who is liable?"
date: 2027-02-11T00:00:00+01:00
author: "Avroy Tech"
description: "Since 2 December 2026, the AI Act has banned AI systems that undress an identifiable person without their consent. Provider, user, platform: who is liable?"
image: "/assets/img/blog/ai-act-nudification-ban-liability-cover.png"
---
On 2 December 2026, two new prohibitions in Article 5 of Regulation (EU) 2024/1689 on artificial intelligence (the AI Act) became applicable. They target AI systems that generate intimate images of a person without their consent ("nudification" tools), and those that generate child sexual abuse material. The day before, a Belga news dispatch recalled that earlier in the year, a conversational assistant built into a social network had made it possible to produce thousands of images of undressed people, including minors.

These prohibitions were added by Regulation (EU) 2026/1744 of 8 July 2026, known as the "Digital Omnibus on AI". The question is who is liable when such an image is produced.

**What is prohibited**

The new Article 5(1), point (ba), prohibits the placing on the market, the putting into service or the use of an AI system that generates or manipulates **realistic** images, videos, audio or similar material of an identifiable person's intimate parts, or of that person engaged in sexually explicit activities, without their freely given, specific, informed, unambiguous and explicit consent. Point (bb) covers child sexual abuse material within the meaning of Directive 2011/93/EU.

Recital 12 of Regulation 2026/1744 sets out the scope of the prohibition: it does not cover caricatural or physically impossible depictions, images of persons who cannot be identified, or virtual try-on and medical applications that do not undress the person or do so with their consent. Under paragraph 1b, an edit that does not increase the exposure of intimate parts or alter the nature of the activities depicted is not a manipulation.

**The provider: purpose or missing safeguards**

For whoever places the system on the market, the prohibition applies in two cases (paragraph 1a, point (a)). The first is a tool designed to produce this kind of image. The second covers a general-purpose system where its design or functionalities make that outcome reasonably foreseeable and reproducible, without significant technical modification, and it lacks reasonable and adequate technical measures to reliably prevent it, taking foreseeable misuse into account, and to correct observed or reported misuse.

A general-purpose image generator is therefore not prohibited as such, but its provider must be able to show effective safeguards. Recital 12 gives examples: cleaning training data, refusal training, filtering prompts and outputs, abuse detection, reporting mechanisms. Systems released under free and open-source licences are not shielded: the exclusion that applies to them does not extend to the practices in Article 5 (Article 2(12)).

**The user: business or private individual**

Use is only prohibited where the deployer uses the system for the purpose of producing such material (paragraph 1a, point (b)). Accidental generation is not covered. A deployer is anyone using a system under its own authority, except in the course of a personal non-professional activity (Article 3, point 4), and the Regulation does not apply to the obligations of individuals using it in a purely personal non-professional activity (Article 2(10)). On this reading, a private individual who makes such an image at home falls outside the AI Act. They do not fall outside criminal law: the Belgian Institute for the Equality of Women and Men points out that the Belgian Criminal Code already punishes the non-consensual creation and distribution of manipulated sexual images. At EU level, Directive (EU) 2024/1385 on combating violence against women requires Member States to criminalise the production or manipulation, followed by the distribution, of such content (Article 5), by 14 June 2027 at the latest.

**The platform hosting the images**

The platform hosting content posted by its users is not, for that reason alone, the provider or deployer of the system that produced it. It falls under Regulation (EU) 2022/2065 on digital services (DSA): it must provide a mechanism for notifying illegal content (Article 16) and loses the benefit of its liability exemption if, once aware, it does not act expeditiously to remove the content (Article 6). If it integrates an image generator itself, on the other hand, it becomes a provider or deployer of that system.

**Penalties, and who imposes them**

Infringing an Article 5 prohibition exposes the infringer to an administrative fine of up to EUR 35 million or 7% of annual worldwide turnover (Article 99(3)). The penalty regime is a matter for each Member State. According to the Belga dispatch of 1 December 2026, Belgium had not yet formally designated its supervisory authority; a bill still had to be voted on in the Chamber (see our [article on the absence of a Belgian authority](/blog/ai-act-belgium-no-supervisory-authority/)). The prohibition applies nonetheless; it can be relied on before the courts, though how far has not yet been tested.

> Example (fictitious and simplified): a Ghent start-up offers a photo-editing app with a generative "change outfit" feature. Users report that a roundabout prompt produces undressed images of real people. If the start-up does not fix the workaround, its app falls under the prohibition in point (ba). A user who deliberately exploits the flaw in a professional context is caught as well; a private individual who does so privately falls under criminal law.

**In practice**

For a provider of generative tools: document the safeguards, test known workarounds and keep a record of reported abuse and the fixes made. For an application intended to produce such content with consent, provide a reliable way to obtain and prove that consent (recital 12). For a platform: check that the DSA notice mechanism handles this content as a priority.

**Key takeaways**

The provider of a generative system is caught by the prohibition if it designed the system to produce such images or failed to put adequate safeguards in place. A business user is liable if it uses the tool for that purpose, a private individual falls under criminal law, and the platform hosting the images falls under the DSA.

Are you developing or integrating a generative AI tool and would like to check your safeguards? Do not hesitate to contact us.

*Source: Regulation (EU) 2026/1744 of 8 July 2026, OJ L of 24 July 2026, Article 1, points 7 and 40, and recital 12; Regulation (EU) 2024/1689 of 13 June 2024, Articles 2, 3, 5 and 99; Regulation (EU) 2022/2065, Articles 6 and 16; Directive (EU) 2024/1385 of 14 May 2024, Articles 5 and 49.*
