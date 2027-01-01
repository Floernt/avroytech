---
title: "Cyber Resilience Act: reporting is already mandatory"
date: 2027-01-12T00:00:00+01:00
author: "Avroy Tech"
description: "Since 11 September 2026, manufacturers of digital products must report exploited flaws and severe incidents within 24 hours, ahead of the rest of the CRA."
image: "/assets/img/blog/cyber-resilience-act-reporting-obligations-cover.png"
checklist: true
---
Since 11 September 2026, every manufacturer of a product with digital elements, including a product placed on the market before 11 December 2027, must report actively exploited vulnerabilities and severe incidents within 24 hours, then 72 hours, through ENISA's single reporting platform. The design requirements will only follow on 11 December 2027.

On 11 September 2026, ENISA (the European Union Agency for Cybersecurity) launched the single reporting platform provided for by Regulation (EU) 2024/2847 of 23 October 2024 on cyber resilience, the Cyber Resilience Act (CRA). On the same day, Article 14 of the Regulation became applicable: manufacturers must report actively exploited vulnerabilities and severe incidents affecting their products.

The manufacturers' other obligations, including the design requirements and conformity assessment, apply only from 11 December 2027 (Article 71(2)). For reporting, there is therefore no reason to wait until 2027.

**Manufacturers and digital products covered**

The Regulation covers **products with digital elements**, meaning software or hardware products and their remote data processing solutions, whose intended or reasonably foreseeable use includes a connection to a device or network (Articles 2(1) and 3, point 1). A connected device, a mobile app, software installed at the customer's premises or a hardware crypto-asset wallet all fall within that definition.

The obligation lies with the **manufacturer**: the person who develops or manufactures the product, or has it designed or manufactured, and markets it under its own name or trademark, whether for payment, monetisation or free of charge (Article 3, point 13). Certain products are governed by other rules and are excluded, in particular medical devices, in vitro diagnostic medical devices and vehicles subject to Regulation (EU) 2019/2144 (Article 2(2)).

Article 69(3) also applies Article 14 to all products within the scope of the Regulation, including those placed on the market before 11 December 2027. A product sold for years is therefore already concerned, whereas the other requirements will only reach it if it undergoes a substantial modification from that date (Article 69(2)).

**24-hour warning, 72-hour notification**

Two events trigger the obligation. The first is an **actively exploited vulnerability**, one for which there is reliable evidence that a malicious actor has exploited it in a system without the owner's permission (Article 3, point 42). The second is a **severe incident** having an impact on the security of the product: one that negatively affects or is capable of negatively affecting the product's ability to protect the availability, authenticity, integrity or confidentiality of sensitive or important data or functions, or that has led or is capable of leading to the introduction or execution of malicious code (Article 14(5)).

The procedure has three stages (Article 14(2) and (4)):

1. an early warning, no later than 24 hours after becoming aware;
2. a notification, no later than 72 hours after becoming aware, with the general information available and the corrective or mitigating measures;
3. a final report, no later than 14 days after a corrective measure is available for a vulnerability, and within one month of the notification for a severe incident.

Notifications go through the single reporting platform. They are addressed to the CSIRT (computer security incident response team) designated as coordinator of the Member State where the manufacturer has its main establishment, and made available to ENISA at the same time (Article 14(7)). The main establishment is the Member State where decisions on the cybersecurity of the products are mainly taken; failing that, the one where the manufacturer has the most employees in the Union. For Belgium, the Centre for Cybersecurity Belgium (CCB) states that the national CSIRT within it handles the notifications addressed to Belgium. A manufacturer established outside the Union follows the order of attachment in the same paragraph (authorised representative, importer, distributor, then users).

The manufacturer must also inform the affected users of the vulnerability or incident and of the measures they can take (Article 14(8)).

> Example (fictitious and simplified): a young company in Ghent sells a connected thermostat. On a Friday at 6 p.m., a customer reports that devices have been taken over remotely through a firmware flaw. The early warning is due by Saturday at 6 p.m. at the latest, the notification by Monday at 6 p.m. Without weekend cover, the deadline is missed before any analysis.

**Fines of up to EUR 15 million**

Article 64 leaves it to Member States to lay down the rules on penalties, but caps the administrative fine for a breach of Article 14 at EUR 15 million or, for an undertaking, 2.5% of total worldwide annual turnover, whichever is higher. The same event may also {{< lien "/blog/incident-reporting-single-entry-point-omnibus" >}}call for other notifications{{< /lien >}}: an incident notification under NIS2 if the manufacturer is itself an entity covered by that legislation, or a personal data breach notification to the Data Protection Authority (Article 33 GDPR). These regimes do not replace one another.

**A designated lead and weekend cover**

Appoint a responsible person and an on-call team able to react within 24 hours, weekends included. Determine the Member State of the main establishment and, for a manufacturer outside the Union, the applicable order of attachment. Prepare templates for the early warning, the notification and the final report. Include in [contracts with component suppliers](/tech-contracts/) an obligation to report any exploited vulnerability promptly. Organise communication to the users of products already sold.

Software that includes AI often comes under both the CRA and the AI Act. The ["Software with AI" checklist](/ai-checklist/) shows how these texts overlap.

A business that manufactures or sells connected products or software in the Union can contact us to set up its reporting.

*Source: Regulation (EU) 2024/2847 of 23 October 2024, OJ L of 20 November 2024, Articles 2, 3, 14, 64, 69 and 71; European Commission, "CRA reporting" page, updated 23 November 2026; ENISA, press release of 11 September 2026.*
