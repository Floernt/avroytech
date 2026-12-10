---
draft: true
title: "Open-source software and product liability: the exclusion and its limits"
date: 2027-03-30T00:00:00+02:00
author: "Avroy Tech"
description: "Open-source software supplied outside a commercial activity escapes product liability. What the exclusion covers, and who is liable once it is integrated."
image: "/assets/img/blog/open-source-software-product-liability-exclusion-cover.png"
---
Since 9 December 2026, software has been a product for the purposes of liability for defective products. **Directive (EU) 2024/2853** of 23 October 2024 says so expressly (Article 4(1)) and applies to products placed on the market or put into service after that date. One category of software nevertheless escapes the regime: free and open-source software "developed or supplied outside the course of a commercial activity" (Article 2(2)). The boundary of this exclusion is less clear than it looks, and it does not protect the business that integrates such software into its own products.

**The EU text and its Belgian version**

In Belgium, the transposition bill (DOC 56 1784) rewrites Articles 6.41 et seq. of the Civil Code. New Article 6.42(2)(4°) lists among products "software, unless it is free and open-source software developed or supplied outside an economic activity". The text was adopted by the Justice Committee on 2 December 2026 (DOC 56 1784/006) and its substantive rules take effect on 9 December 2026 (Article 20). As at 10 December 2026, it had not yet been published in the Belgian Official Gazette: the published law will be authoritative. The overall regime is covered in [our article on liability for software and AI](/blog/product-liability-software-ai-belgium/).

The Belgian text says "economic activity" where the French version of the directive says "commercial activity", and the explanatory memorandum uses both expressions. Since the directive is a maximum harmonisation measure (Article 3), a Belgian court will have to read the concept in line with the EU text.

**Where the boundary lies**

According to recital 14, developing or contributing to free and open-source software is not making it available on the market. Nor is publishing it in an open repository, unless this happens in the course of a commercial activity. Supply by a non-profit organisation is in principle outside a commercial context.

The directive does apply, however, where the software is supplied in exchange for a price, or for personal data used other than exclusively for improving its security, compatibility or interoperability. Being free of charge is therefore not enough: making available on the market covers any supply "whether in return for payment or free of charge" in the course of a commercial activity (Article 4(7)).

Some situations remain open. Take a publisher that releases a community edition of its software free of charge and sells, alongside it, an enterprise edition or a support contract. A first reading sticks to the two criteria in recital 14: with no price and no data collection for other purposes, the free edition would remain outside the regime. A second reading considers that this edition serves the publisher's commercial activity and therefore falls within the directive. As at 10 December 2026, neither the Court of Justice nor any Belgian court had settled the point.

**Open-source software integrated into a product**

The exclusion benefits the developer of the open-source software, not those who use it. According to recital 15, where a manufacturer integrates, as a component in the course of its commercial activity, open-source software supplied outside any commercial activity, that manufacturer can be held liable for the defect in that software, but not the developer, who has placed nothing on the market.

The Belgian bill follows this logic: the manufacturer's liability covers damage caused by a defective component integrated under its control (draft Article 6.47(1), second subparagraph), and it cannot limit that liability towards the injured person by contract (draft Article 6.51). Any recourse it may have against the author of the open-source component will be governed by the general law and will have to reckon with the disclaimers of warranty and liability in the most widely used open-source licences, such as the MIT, Apache 2.0 or GPL licences.

**Regulation (EU) 2024/2847** on cyber resilience (the Cyber Resilience Act) points the same way. It requires manufacturers to exercise due diligence when integrating third-party components, including open-source components not made available on the market (Article 13(5)), and provides a lighter regime for the "open-source software steward", the legal person that provides systematic and sustained support for the development of open-source software intended for commercial activities (Article 3(14) and Article 24). These rules apply from 11 December 2027 (Article 71).

> Simplified, fictitious example: a Liège start-up has been selling a connected irrigation unit since April 2027. Its embedded software relies on an open-source library maintained by volunteers and published free of charge. A defect in that library jams a valve open and floods a customer's cellar. The customer can sue the start-up, as manufacturer of the unit, without proving fault. The volunteers, who placed nothing on the market, are not liable under product liability rules.

**In practice**

For a manufacturer that integrates open-source components, the basic step is an inventory of the components, their versions and their updates (a software bill of materials), supplemented by testing, a patching policy and, where appropriate, suitable insurance.

A publisher that itself releases open-source software should distinguish what it supplies free of charge from what it sells, and check whether its free edition collects personal data beyond what its security, compatibility or interoperability requires: that criterion alone can bring a free release within the regime.

**Key takeaways**

Where open-source software is integrated into a product that is sold, the manufacturer of that product is liable to the injured person for its defects. The exclusion only protects the developer acting outside any commercial activity, and being free of charge is not decisive on its own.

Do you integrate or publish open-source software and want to assess your exposure? Please do not hesitate to contact us.

*Source: Directive (EU) 2024/2853 of 23 October 2024, OJ L of 18 November 2024, Articles 2, 3 and 4 and recitals 14 and 15; Belgian Chamber of Representatives, DOC 56 1784/001 (bill) and 1784/006 (text adopted in committee, 2 December 2026); Regulation (EU) 2024/2847 of 23 October 2024, Articles 3, 13, 24 and 71.*
