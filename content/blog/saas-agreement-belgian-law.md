---
title: "SaaS agreements under Belgian law: the key clauses"
date: 2026-12-23T00:00:00+01:00
author: "Avroy Tech"
seoTitle: "SaaS agreements under Belgian law: the key clauses"
description: "SaaS agreements under Belgian law: best efforts or result, limitation of liability, customer data and switching without charges under the Data Act."
image: "/assets/img/blog/saas-agreement-belgian-law-cover.png"
draft: false
checklist: true
---
From 12 January 2027, no switching charges may be billed to a SaaS customer that changes provider, and the notice required to initiate switching may not exceed two months.

From 12 January 2027, a software-as-a-service (SaaS) provider will no longer be able to charge switching fees to a customer that leaves it for a competitor or for its own servers (Regulation (EU) 2023/2854, the Data Act, Article 29). Yet many [SaaS agreements](/tech-contracts/) still provide for exit fees, long notice periods or return of data at the provider's discretion. Most guides available online reason under French or common law; Belgian law has its own rules.

A SaaS agreement has no specific legal regime under Belgian law. It is governed by general contract law (Book 5 of the Civil Code, in force since 1 January 2023), the control of unfair terms between businesses (Code of Economic Law), the GDPR and the Data Act. Five clauses carry most of the risk: service levels, liability, unilateral changes, customer data and exit.

**Service levels: result or best efforts**

Article 5.72 of the Civil Code distinguishes an obligation of result, which requires the debtor to achieve a specific result, from an obligation of means, which only requires it to use the means needed to achieve it. The difference affects proof: if a promised result is not achieved, the provider's fault is presumed; for an obligation of means, the customer must show that the provider did not do what was required. The parties may characterise their obligations themselves.

In a SaaS agreement, this characterisation is decided in the service levels (Service Level Agreement, SLA). A monthly measured availability rate, with service credits, is a commitment to a result on that specific point. Wording such as "the provider will use reasonable efforts to ensure availability of the service" is a best-efforts commitment. The customer should check how availability is measured, what is excluded from the calculation (scheduled maintenance, incidents at a third-party host) and whether service credits are the only remedy provided.

**Liability caps and unfair terms**

A clause limiting or excluding liability is valid in principle. Article 5.89 of the Civil Code sets its limits: it cannot exclude liability for intentional fault, nor for fault causing harm to a person's life or physical integrity, and it cannot deprive the contract of its substance. A clause capping at one euro the liability of a provider whose service is the very object of the contract would be open to that last objection.

Between businesses, the Code of Economic Law adds its own test: a clause is unfair if it creates a manifest imbalance between the parties' rights and obligations (Article VI.91/3). The text supplements this test with a black list of clauses prohibited in all circumstances (Article VI.91/4) and a grey list of clauses presumed unfair unless proven otherwise (Article VI.91/5). These rules have been in force since 1 December 2020.

**Changes to the service or price**

SaaS terms often reserve the provider's right to change features, terms or prices. The grey list covers a clause allowing a business to change the price, characteristics or terms of the contract unilaterally without a valid reason (Article VI.91/5, 1°). A change clause is therefore not prohibited, but it is presumed unfair if it rests on no valid reason. A clause that states the grounds for change, provides for notice and gives the customer a right to terminate is easier to defend.

**Customer data: reuse and processing**

Three questions arise. The first is use: may the provider reuse the customer's data, for instance to improve its products or train an AI model? The contract should say so. Between businesses, the Data Act {{< lien "/blog/data-act-unfair-terms-existing-contracts-2027" >}}presumes unfair a unilaterally imposed clause{{< /lien >}} that prevents the other party from using the data it provided or generated, or from obtaining a copy (Article 13(5)).

The second is the GDPR: a provider processing personal data on the customer's behalf is its processor, and a contract complying with Article 28 is mandatory, with its rules on engaging other processors.

The third is exit, which the Data Act now governs.

**Switching provider under the Data Act**

Chapter VI of the Data Act organises switching between providers of data processing services, a category that covers SaaS. The contract must allow the customer to initiate switching with a notice period of no more than two months, and provide for a transitional period during which the provider assists it and exports its data (Articles 23 and 25). Until 12 January 2027, switching charges may not exceed the costs directly linked to the switch; from that date, they are prohibited (Article 29). Ordinary service fees remain payable.

The Data Act provides a lighter regime for services whose main features have been custom-built for one customer, and for versions supplied for testing purposes (Article 31).

> Simplified, fictitious example: a logistics company in Namur has used a SaaS warehouse management system since 2024. The three-year contract provides for six months' notice, exit fees equal to 20% of the last annual subscription and return of data "in a format defined by the provider". Under the Data Act, the company can initiate switching with no more than two months' notice, and exit fees can no longer be charged for a switch initiated after 12 January 2027. The three-year term and the subscription fees due until the agreed end date remain a matter for negotiation and general contract law.

**Points to check before 12 January 2027**

- Check whether service levels are measurable commitments and what the contract provides when they are not met.
- Test the liability cap against Article 5.89 of the Civil Code and the lists in Articles VI.91/4 and VI.91/5.
- Review unilateral change clauses: grounds, notice, right to terminate.
- Set out what use the provider may make of the data and attach a processing agreement complying with Article 28 GDPR.
- Bring exit clauses into line with the Data Act before 12 January 2027: notice, switching assistance, export formats, removal of switching charges.

Where the service includes an AI feature, the contract must also take account of the AI Act and the texts specific to the customer's sector. The ["Software with AI" checklist](/ai-checklist/) shows which ones to examine.

A provider reviewing its SaaS terms, or a customer negotiating a contract with its provider, can [write to us](/tech-contracts/#contact).

*Sources: Belgian Civil Code, Articles 5.72 and 5.89; Code of Economic Law, Articles VI.91/3 to VI.91/5; Regulation (EU) 2016/679, Article 28; Regulation (EU) 2023/2854 of 13 December 2023, Articles 13, 23, 25, 29 and 31.*
