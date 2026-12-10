---
draft: true
title: "European Health Data Space: what applies on 26 March 2027"
date: 2027-03-23T00:00:00+01:00
author: "Avroy Tech"
description: "The European Health Data Space Regulation applies from 26 March 2027, but its substantive obligations arrive in 2029 and 2031. The timeline explained."
image: "/assets/img/blog/european-health-data-space-26-march-2027-cover.png"
---
Regulation (EU) 2025/327 of 11 February 2025 on the European Health Data Space (EHDS), published in the Official Journal on 5 March 2025, "shall apply from 26 March 2027" (Article 105). Yet the same Article 105 postpones to 2029, 2031 and even 2035 most of what directly concerns health software publishers and AI developers.

**Two uses of data, two regimes**

The Regulation first organises the **primary use** of electronic health data, that is, their use to treat the patient: individuals' rights of access and portability, exchange of records between providers and between Member States, and requirements for electronic health record (EHR) systems. It then organises **secondary use**, access to data for other purposes such as research, innovation or the training of algorithms, through national health data access bodies.

**What starts on 26 March 2027**

The 2027 deadline is mainly institutional. By that date, each Member State must notify the Commission of the identity of its digital health authorities (Article 19(1)), its health data access bodies (Article 55(6)) and its national contact point for secondary use (Article 75(1)), as well as its rules on penalties (Article 99). The Commission, for its part, must adopt several implementing acts by the same date, including the templates for data access applications and data permits (Article 70) and the requirements for secure processing environments (Article 73(5)).

A literal reading of Article 105 also makes applicable from 26 March 2027 the provisions of the chapter on EHR systems that it does not postpone, such as the ban on misleading claims about the intended purpose, interoperability or security of an EHR system (Article 28). Their practical reach remains limited as long as the essential requirements and common specifications for those systems do not apply.

**What awaits 2029, 2031 and 2035**

Individuals' rights (Articles 3 to 15), the harmonised software components of EHR systems and the rule that an EHR system may be placed on the market only if it complies (Articles 25 and 26) apply:

- from 26 March 2029 for the first group of priority data categories (including patient summaries and ePrescriptions) and the EHR systems intended to process them;
- from 26 March 2031 for the second group (including medical imaging and laboratory results), and for EHR systems manufactured and used in healthcare institutions or offered as a service.

Secondary use (Chapter IV) applies from 26 March 2029, except for certain data categories, such as genetic data, which follow in 2031. Third countries will be able to join the European secondary-use infrastructure, HealthData@EU, only from 26 March 2035.

**What this changes for software publishers and AI developers**

Software is an EHR system if it allows data in the priority categories to be stored, exchanged, converted or viewed and is intended for use by healthcare providers or patients (Article 2). The regime therefore targets medical record, prescription or results software, not general-purpose software used in a hospital (Article 25(2)).

For AI developers, secondary use will open a supervised access route: Article 53(1)(e)(ii) allows access to data for training, testing and evaluating algorithms, including in AI systems and medical devices. Access requires a data permit issued by the competent body, and Article 54 prohibits, in particular, using the data for advertising or to exclude people from insurance or credit. Until 2029, these mechanisms do not exist: access to health data remains governed by the GDPR, in particular its Article 9, and by national law.

In Belgium, the Health Data Agency was created by a law of 14 March 2023 and states that its operations are designed to align with the EHDS. As at 10 December 2026, no official source consulted reported the designation of the Belgian authorities under the Regulation.

> Simplified, fictitious example: a Brussels start-up is developing an AI tool that helps general practitioners prioritise appointment requests. It wants to train it on medical record data. In April 2027, the EHDS does not yet give it any right of access: it must negotiate with healthcare providers and find a legal basis under the GDPR. From 2029, it will be able to apply for a data permit from the competent Belgian body, for processing carried out in a secure environment.

**In practice**

- Classify each piece of software: EHR system, wellness application, medical device, high-risk AI system, or several at once.
- Put 2029 and 2031 in compliance roadmaps, depending on the data categories processed.
- Follow the Commission implementing acts due by 26 March 2027, which will set, among other things, the forms and technical requirements for secondary access.
- Review the marketing material for EHR systems now in the light of Article 28.

**Key takeaways**

26 March 2027 mainly puts in place the authorities and the Commission's tools. The obligations of EHR system manufacturers and patients' rights follow in 2029 and 2031 depending on the data categories, and secondary access to data for training AI models will open only from 2029.

Are you developing health software or an AI model trained on health data? Feel free to contact us.

*Source: Regulation (EU) 2025/327 of the European Parliament and of the Council of 11 February 2025 on the European Health Data Space, OJ L of 5 March 2025, Articles 2, 19, 25, 26, 28, 53 to 55, 70, 73, 75, 99 and 105.*
