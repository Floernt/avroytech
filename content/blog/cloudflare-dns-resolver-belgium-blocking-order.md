---
title: "DNS blocking: Cloudflare shuts down its 1.1.1.1 resolver in Belgium on 2 January 2027"
seoTitle: "Cloudflare pulls 1.1.1.1 from Belgium on 2 January 2027"
date: 2026-12-11T00:00:00+01:00
author: "Avroy Tech"
description: "Rather than block illegal streaming sites, Cloudflare is pulling 1.1.1.1 from Belgium on 2 January 2027. What the order says and what businesses should check."
image: "/assets/img/blog/cloudflare-dns-resolver-belgium-blocking-order-cover.png"
---
On 10 December 2026, Cloudflare announced that from 2 January 2027 its public DNS resolver 1.1.1.1 will stop answering queries from IP addresses geolocated in Belgium. The company presents the withdrawal as the only way to avoid the penalty payments attached to an [order of the French-speaking Enterprise Court](/it-disputes/) of Brussels, which requires it to block, at resolver level, access to sites that illegally stream sports competitions.

In a Belgian business, a workstation, server, router or connected device that still queries 1.1.1.1 on 2 January will no longer be able to resolve any domain name. Websites and applications will stop loading, with no explicit error message.

**The order behind the withdrawal**

A DNS resolver translates a domain name into an IP address. Blocking a site at that level means refusing to return the address that matches its name.

According to Cloudflare, the order was issued in March 2025 at the request of DAZN and The 12th Player, holders of sports broadcasting rights, on an application of which Cloudflare was only informed a few weeks later. It targets the main Belgian internet access providers, but also Cloudflare, Google and Cisco for their public DNS resolvers. It carries a penalty payment of EUR 100,000 per day of non-compliance, capped, again according to Cloudflare, at EUR 20 million per company. The challenges brought against the order did not succeed at first instance. Cloudflare has appealed, but states that the penalty payments will start to accrue in January 2027, before the appeal can be heard.

The text of the order has not been published. The information above comes from Cloudflare's statement and the specialist press.

**The legal basis: the dynamic injunction in the Code of Economic Law**

Since the Law of 19 June 2022, Articles XVII.34/1 et seq. of the Belgian Code of Economic Law allow the President of the Brussels Enterprise Court to order provisional measures against online infringements of copyright and related rights, including against intermediaries whose services are used to commit the infringement. These measures are called "dynamic": a specialised service of the FPS Economy can be tasked with extending them to new domain names or copies of the targeted sites, without new proceedings.

This mechanism builds on Article 8(3) of Directive 2001/29/EC, which requires Member States to allow rightholders to apply for an injunction against intermediaries whose services are used by a third party to infringe their rights. Regulation (EU) 2022/2065 on digital services (DSA) points the same way: the "mere conduit" liability exemption (Article 4) does not prevent a court injunction, and Recital 29 expressly lists DNS services among the intermediary services concerned.

The Law of 20 April 2026, in force since 17 May 2026, widened this regime. The President can now order measures against the infringer and against any intermediary whose services are used where the infringement has not yet begun but is imminent (Article XVII.34/1(1/1)). The President can also authorise the Service's officials to issue, themselves, to certain intermediary service providers, identified by reference to Article 3 of the DSA, orders to act against illegal content and orders to provide information within the meaning of Articles 9 and 10 of the DSA (Article XVII.34/3(12)). The text does not mention DNS resolvers as such.

Two readings of these texts are in conflict. For rightholders, a public resolver is an intermediary like any other, and DNS blocking is a simple measure. For resolver operators, the measure is ineffective, since a user can switch resolver in seconds, and disproportionate, since it forces a global unfiltered service to become a service filtered country by country. European courts are not ruling uniformly: according to Cloudflare, a German court rejected a comparable request, and the Quad9 resolver withdrew from France in a similar context. The Brussels Court of Appeal will have to rule on {{< lien "/blog/website-blocking-proportionality" >}}the proportionality of the measure{{< /lien >}}.

**What the withdrawal changes for a Belgian business**

From 2 January 2027, a query sent to 1.1.1.1 from an IP address regarded as Belgian will receive an error. Because IP geolocation is imperfect, Cloudflare warns that users in northern France or the southern Netherlands could also be affected. Its Zero Trust and WARP services are not concerned.

The risk is not limited to computers. Cloudflare notes that its resolver is used in Belgium on the networks of public bodies, hospitals, universities, banks, and rail and energy operators. Above all, it sits where nobody looks: a router configured several years ago, a server whose DNS forwarder points to 1.1.1.1, a sensor or thermostat whose resolver is hard-coded into the firmware.

> Example (fictitious and simplified): an industrial maintenance SME in Liège had a firewall installed in 2022 whose DNS forwarder points to 1.1.1.1. On 4 January 2027, its technicians can no longer open the online scheduling platform or receive their emails, although the internet connection works. The contractor who installed the firewall no longer works for the company, and nobody makes the link with the resolver for several hours.

Contracts may also come into play. An IT service provider in charge of network management that configured 1.1.1.1 may, depending on the terms of its contract, have to make the change. A manufacturer of connected devices whose resolver cannot be changed will need to offer an update, failing which the conformity of the product could be called into question.

**In practice**

Check, on each network, whether queries go through 1.1.1.1: the page one.one.one.one/help shows "Connected to 1.1.1.1: Yes" if they do. Then check DHCP settings, the DNS forwarders of firewalls and servers, and the configuration of fixed devices (printers, cameras, sensors, industrial equipment). Replace 1.1.1.1 with the access provider's resolver or another resolver before 2 January 2027. Ask the manufacturers of devices whose resolver cannot be changed. Alert the internal help desk, so that a resolution failure in early January is identified quickly.

**Key takeaways**

From 2 January 2027, a query sent to 1.1.1.1 from an IP address treated as Belgian will receive an error, and, according to Cloudflare, the appeal cannot be heard before then. The resolver therefore needs to be changed before that date.

A manufacturer of connected devices whose resolver is hard-coded, or a business whose network provider no longer responds, can contact us.

*Source: Cloudflare blog post on the withdrawal of 1.1.1.1 from Belgium, 10 December 2026 (blog.cloudflare.com/1111-withdrawal-from-belgium/); Belgian Code of Economic Law, Articles XVII.34/1 et seq., including Article XVII.34/1(1/1) and Article XVII.34/3(12), inserted by the Law of 20 April 2026; Directive 2001/29/EC of 22 May 2001, Article 8(3); Regulation (EU) 2022/2065 of 19 October 2022, Article 4 and Recital 29.*
