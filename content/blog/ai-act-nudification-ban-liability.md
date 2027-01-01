---
title: "\"Nudification\" tools banned since 2 December 2026: who is liable?"
date: 2027-02-11T00:00:00+01:00
author: "Avroy Tech"
description: "Since 2 December 2026, the AI Act has banned AI systems that undress an identifiable person without their consent. Provider, user, platform: who is liable?"
image: "/assets/img/blog/ai-act-nudification-ban-liability-cover.png"
checklist: true
---
Since 2 December 2026, Article 5 of the AI Act prohibits AI systems that generate intimate images without consent or child sexual abuse material, with fines of up to EUR 35 million or 7% of worldwide annual turnover. The provider is liable if it designed the system for that purpose or failed to put adequate safeguards in place; a business user is liable if it uses it for that purpose.

On 2 December 2026, two new prohibitions in Article 5 of Regulation (EU) 2024/1689 (the [AI Act](/ai-act-compliance/)) became applicable. They target AI systems that generate intimate images of a person without their consent ("nudification" tools), and those that generate child sexual abuse material. The day before, a Belga news dispatch recalled that earlier in the year, a conversational assistant built into a social network had made it possible to produce thousands of images of undressed people, including minors.

These prohibitions were added by Regulation (EU) 2026/1744 of 8 July 2026, known as the "Digital Omnibus on AI".

**Intimate images and child abuse material: the ban**

The new Article 5(1), point (ba), prohibits the placing on the market, the putting into service or the use of an AI system that generates or manipulates **realistic** images, videos or audio of an identifiable person's intimate parts, or of that person engaged in sexually explicit activities, without their freely given, specific, informed, unambiguous and explicit consent. Point (bb) covers child sexual abuse material within the meaning of Directive 2011/93/EU.

According to recital 12 of Regulation 2026/1744, the prohibition does not cover caricatural or physically impossible depictions, images of persons who cannot be identified, or virtual try-on and medical applications that do not undress the person or do so with their consent. Under paragraph 1b, an edit that does not increase the exposure of intimate parts or alter the nature of the activities depicted is not a manipulation.

**The provider: purpose or missing safeguards**

For the provider, the prohibition covers a tool designed to produce this kind of image, but also a general-purpose system (paragraph 1a, point (a)) where its design or functionalities make that outcome reasonably foreseeable and reproducible, without significant technical modification, and it lacks reasonable and adequate technical measures to reliably prevent it, taking foreseeable misuse into account, and to correct observed or reported misuse.

A general-purpose image generator is therefore not prohibited as such, but its provider must be able to show effective safeguards. Recital 12 mentions cleaning training data, refusal training, filtering and abuse detection. The exclusion for systems under free and open-source licences does not extend to Article 5 (Article 2(12)).

**The user: business or private individual**

Use is only prohibited where the deployer uses the system for the purpose of producing such material (paragraph 1a, point (b)). Accidental generation is not covered. However, the Regulation does not apply to the obligations of individuals using a system in a purely personal non-professional activity (Article 2(10); Article 3, point 4). On this reading, a private individual who makes such an image at home falls outside the AI Act. They do not fall outside criminal law: according to a study by the Belgian Institute for the Equality of Women and Men, Belgian criminal law already punishes the non-consensual creation and distribution of manipulated sexual images. Directive (EU) 2024/1385 on combating violence against women also requires Member States to criminalise the production or manipulation, followed by the distribution, of such content (Article 5), by 14 June 2027 at the latest.

**The platform hosting the images**

The platform hosting its users' content is not, for that reason alone, the provider or deployer of the system that produced it. It falls under Regulation (EU) 2022/2065 on digital services (DSA): it must provide a mechanism for notifying illegal content (Article 16) and loses the benefit of its liability exemption if, once aware, it does not act expeditiously to remove the content (Article 6). If it integrates an image generator itself, on the other hand, it becomes a provider or deployer of that system.

**Article 5 fines and competent authorities**

Infringing Article 5 exposes the infringer to a fine of up to EUR 35 million or 7% of annual worldwide turnover (Article 99(3)). The penalty regime is a matter for each Member State. According to the Belga dispatch of 1 December 2026, Belgium had not yet formally designated its supervisory authority; a bill still had to be voted on in the Chamber (see our [article on the absence of a Belgian authority](/blog/ai-act-belgium-no-supervisory-authority/)). The prohibition applies nonetheless and can be relied on before the courts, though how far has not yet been tested.

> Example (fictitious and simplified): a Ghent start-up offers a photo-editing app with a generative "change outfit" feature. Users report that a roundabout prompt produces undressed images of real people. If the start-up does not fix the workaround, its app falls under the prohibition in point (ba). A user who deliberately exploits the flaw in a professional context is caught as well; a private individual who does so privately falls under criminal law.

**Safeguards, abuse register and proof of consent**

For a provider of generative tools: document the safeguards, test known workarounds and keep a record of reported abuse and fixes. For an application intended to produce such content with consent, provide a reliable way to obtain and prove that consent (recital 12). For a platform: check that the DSA notice mechanism handles this content as a priority.

Prohibited practices are the first point to rule out for any software with AI. The [checklist on such software](/ai-checklist/) then shows the other texts to examine.

If you develop or integrate a generative AI tool, contact us to check your safeguards.

*Source: Regulation (EU) 2026/1744 of 8 July 2026, OJ L of 24 July 2026, Article 1, points 7 and 40, and recital 12; Regulation (EU) 2024/1689 of 13 June 2024, Articles 2, 3, 5 and 99; Regulation (EU) 2022/2065, Articles 6 and 16; Directive (EU) 2024/1385 of 14 May 2024, Articles 5 and 49.*
