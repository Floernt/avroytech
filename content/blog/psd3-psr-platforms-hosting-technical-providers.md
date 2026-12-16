---
title: "PSD3 and PSR: what changes for platforms, hosting providers and technical service providers"
date: 2026-12-18T00:00:00+01:00
author: "Avroy Tech"
seoTitle: "PSD3 and PSR: platforms, hosts and tech providers"
description: "PSD3 and the PSR are adopted: hosts that ignore reported fraud may have to compensate the bank, and technical providers may be liable for failures."
image: "/assets/img/blog/psd3-psr-platforms-hosting-technical-providers-cover.png"
---
The EU Payment Services Regulation (PSR) will apply 21 months after its entry into force, that is in late 2028 if it is published in January 2027. A host that leaves online a fraud it knows about may then have to compensate the bank that refunded the victim.

On 15 December 2026, the European Parliament approved the reform of payment services. It consists of a regulation (the Payment Services Regulation, PSR), which sets the rules on conduct and liability, and a third directive (PSD3), which deals with the authorisation and supervision of payment institutions. As of 16 December 2026, neither text had been published in the Official Journal; the articles cited here are those of the Council position of 29 October 2026, which Parliament approved.

Banks and payment institutions are the first concerned. Some articles of the PSR, however, are addressed to businesses that provide no payment service at all: hosting providers (including online platforms), messaging services and technical service providers (Article 2(2)).

**Impersonation fraud: refund by the bank**

Today, Article VII.43 of the Belgian Code of Economic Law requires the payment service provider to refund an *unauthorised* transaction. A customer whom a fraudster persuades to approve a transfer is less well protected, having authorised the transaction. Article 60 of the PSR covers some of these cases. Where a fraudster poses as the consumer's bank using the communication channels attributed to that bank, the bank refunds the full amount of the transaction. The consumer must have notified it without undue delay and reported the fraud to the police. From that notification and receipt of the police report, the bank has fifteen business days to refund, or to refuse by justifying its suspicions of fraud or gross negligence, which it must prove.

This rule protects consumers. A company deceived by a fake bank adviser cannot rely on it, unless a Member State extends consumer protection to microenterprises (Article 27(3)).

According to the National Bank of Belgium, fraudulent credit transfers reported in 2025 reached EUR 307 million, around 70% of which involved manipulation of the payer, all techniques combined.

**Compensation of the bank by the host**

A bank that has paid a refund will be able to turn to the host of the fraudulent content. Article 82(2) requires the host to compensate it where three elements are present:

- illegal content is stored on its service;
- that content gave rise to an unauthorised transaction or to impersonation fraud within the meaning of Article 60;
- the host does not meet the conditions for exemption in Article 6(1) of Regulation (EU) 2022/2065 on digital services (DSA), because it knew of the illegal content, or of facts making the illegality apparent, and did not remove it expeditiously.

There is no size threshold: the rule applies to a Belgian web host or marketplace as it does to a large social network. Banks will also have to report fraudulent content through the DSA notice procedure (Article 61(1)). A sufficiently precise notice can establish that the host knew of the content (Article 16(3) DSA), and the time taken to deal with it may become an issue in the dispute. The regulation does not, however, impose any general monitoring of content (recital 137).

The scope of the exemption is already being debated in court, as shown by {{< lien "/blog/fraudulent-ads-social-network-liability-dsa" >}}a German judgment on fraudulent advertisements{{< /lien >}}.

**Technical service providers: capped liability**

The PSR defines a technical service provider as one that supports a payment service without at any time entering into possession of the funds (Article 3(22)). A payment gateway or a vendor of authentication software may fall within this definition.

If it fails to provide, within the remit of its contract, the services needed for strong customer authentication, the provider is liable for the direct financial damage caused to the payee or to the payment service providers (Article 59 and recital 171). Its liability is proportionate to the failure and does not exceed the amount of the transaction. Where the technical service provider itself provides and verifies the authentication elements, the payer's bank must enter into an outsourcing agreement with it (Article 94).

**Marketplaces and the commercial agent exclusion**

A platform that collects the price and passes it on to the seller may seek to rely on the commercial agent exclusion, which takes these payments outside the rules. The PSR reserves it for an agent acting for the payer only or the payee only, and having actual scope to negotiate or conclude the sale (Article 2(3)(c)). Platforms acting for both buyers and sellers, without any real margin for them to negotiate, should not benefit from it (recital 10). The European Banking Authority must issue guidelines within twelve months of entry into force.

> Simplified, fictitious example: a marketplace in Liège hosts the page of a fake customer service misusing the name of a bank. The bank reports it on Monday; the page stays online until Friday. On Wednesday, a consumer enters their codes there and EUR 4,000 leaves their account. If the bank has to refund them, it will be able to claim that sum from the platform, arguing that the platform did not act expeditiously.

**Application after 21 or 27 months**

Both texts enter into force on the twentieth day following publication. The PSR applies 21 months later (Article 124), without transposition. Assuming publication on 15 January 2027, it would apply from 4 November 2028.

Two rules depart from that period. Verification that the payee's name matches the account, extended to all credit transfers, applies after 27 months (Articles 51 and 58). The relaxation of strong authentication for certain recurring credit transfers applies from entry into force (Article 92).

Belgium will have 21 months to transpose PSD3, which means adapting the Law of 11 March 2018 on payment institutions and electronic money institutions. Book VII of the Code of Economic Law is also likely to need revision, since the PSR will be directly applicable. Institutions already authorised may continue their activities for up to 27 months after entry into force, while their compliance is checked (PSD3, Articles 43 and 44).

**Time-stamped notices, contracts and holding funds**

- Hosts and platforms: time-stamp every fraud report and how it is handled, and set up a fast track for those sent by banks.
- Technical service providers: review the liability and service level clauses relating to authentication.
- Marketplaces: check on whose behalf the platform acts and who holds the funds.
- Businesses advertising financial services: have their authorisation or registration number ready, as very large platforms and search engines will have to ask for it (Article 62).

To review a technical services contract or a notice-handling procedure before that date, [contact us](/tech-contracts/#contact).

*Sources: Council position at first reading of 29 October 2026 on the regulation on payment services, document 8543/1/26 REV 1 (2023/0210(COD)), Articles 2, 3, 27, 51, 57 to 62, 82, 92, 94 and 124; Council position on the PSD3 directive, document 8535/1/26 REV 1 (2023/0209(COD)), Articles 43, 44 and 49; European Parliament, press release of 15 December 2026; Regulation (EU) 2022/2065, Articles 6 and 16; Belgian Code of Economic Law, Article VII.43; Law of 11 March 2018 on the status and supervision of payment institutions and electronic money institutions; National Bank of Belgium, press release of 2 December 2026 on payment fraud.*
