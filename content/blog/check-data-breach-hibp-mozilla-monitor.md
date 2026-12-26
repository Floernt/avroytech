---
title: "Data breach check: Have I Been Pwned and Mozilla Monitor"
date: "2026-12-30T00:00:00+01:00"
draft: true
author: "Avroy Tech"
description: "Data breach check with Have I Been Pwned and Mozilla Monitor: how they work, alerts, limits and breaches missing as at 26 December 2026."
image: "/assets/img/blog/check-data-breach-hibp-mozilla-monitor-cover.png"
notice: "**Databases keep changing (position at 26 December 2026).** The breach lists and the terms of both services change. The absence of a breach described here may no longer be accurate."
---
Have I Been Pwned and Mozilla Monitor allow anyone to check free of charge whether an email address appears in data breaches they have recorded. A positive result gives a starting point. A search with no result does not show that the address or other data have remained safe.

The question arose in Belgium in late December 2026: on 26 December, the breaches at FPS Finance and bpost did not appear in the public lists of either service. Safeonweb, the public-facing service of the Centre for Cybersecurity Belgium, nevertheless [mentions tools of this kind](https://safeonweb.be/fr/mes-donnees-ont-ete-volees) (in French) as a way of checking.

**The email address as search key**

[Have I Been Pwned](https://haveibeenpwned.com/), often shortened to HIBP, is published by a company based in Australia. The user enters an address and receives the list of public breaches in which it has been found. Passwords are not attached to addresses: the service [does not say](https://haveibeenpwned.com/FAQs) which password goes with which account.

[Mozilla Monitor](https://support.mozilla.org/fr/kb/mozilla-monitor-faq) relies on HIBP data, for breaches made public since 2007. A search is possible without an account. A Mozilla account gives access to alerts and a detailed report. On 17 December 2025, Mozilla ended its paid [Monitor Plus](https://support.mozilla.org/en-US/kb/monitor-plus-shutting-down) offer, which included the removal of data held by data brokers. Free breach monitoring continues.

**Alerts for future breaches**

Both services can send a warning when an address appears in a breach added later. At HIBP, [subscribing to alerts](https://haveibeenpwned.com/NotifyMe) is free and requires a verification link sent to the monitored address. Nobody can therefore sign up for alerts on an address they do not control.

Mozilla Monitor alerts come from breach-alerts@mozilla.com. A message presented as an alert that asks for a password or a payment deserves suspicion. In 2021, during a breach affecting a social network, the [Belgian Data Protection Authority](https://www.autoriteprotectiondonnees.be/citoyen/actualites/2021/04/07/fuite-de-donnees-facebook-l-apd-intervient-et-encourage-les-citoyens-a-faire-valoir-leurs-droits) mentioned HIBP and warned against fake checking websites. Typing the service's address into the browser avoids relying on a link received.

**Testing a password**

HIBP also offers [Pwned Passwords](https://haveibeenpwned.com/Passwords), which shows whether a password appears in known breaches. According to the service, the password is turned into a hash on the user's device and only the first five characters of that hash are sent.

A flagged password can be dropped everywhere it has been used. The absence of a flag does not make it safe: it may be short, easy to guess or present in a breach unknown to the service.

**A negative result proves nothing**

HIBP itself states that it holds only a small subset of breaches. Some are never disclosed, others have not yet been loaded. Mozilla points to the same limit for its own database.

So-called sensitive breaches, where the mere fact of belonging to a site can harm the person, do not appear in public searches. HIBP shows them to the owner of the address after verification. Mozilla Monitor reserves them for accounts with a verified address. Addresses may also be excluded from results at their owner's request.

Other categories of data are barely covered, if at all. HIBP loads telephone numbers only in limited cases, without linking them to addresses, and does not keep names. To find out whether a bank account number or a national register number has been exposed, the organisation affected remains the point of contact, if necessary through an access request under Article 15 GDPR.

**The Belgian incidents of December 2026**

FPS Finance wrote to the persons concerned by post or through eBox. In its [statement updated on 23 December 2026](https://fin.belgium.be/fr/news/mise-jour-23122026-le-spf-finances-victime-dune-cyberattaque) (in French), it states that its staff cannot confirm by telephone or email that a person is affected. A call claiming otherwise can therefore be disregarded and reported at fraud.safeonweb.be.

Take a fictitious and simplified example. Karim enters his address on both services, which report no breach. He first concludes that he is not affected, then finds in his eBox a letter from a public body announcing the opposite. The letter prevails: the services did not know of that incident. Karim can then take the {{< lien "/blog/data-breach-victim-first-steps" >}}steps suited to each kind of stolen data{{< /lien >}}.

**Data entrusted to the two services**

A check itself involves processing data. HIBP states that searches are not stored as result data, but technical logs, kept for up to 31 days, may contain what was typed, the browser and sometimes the IP address. Its data are hosted in the United States.

Where a breach comes from a government department or another public body, specific rules apply in addition, set out in the article on {{< lien "/blog/public-authority-data-breach-rights" >}}rights against a public authority{{< /lien >}}. The general procedures appear in the [data breach](/data-breach/) guide.

To find out what an organisation holds after its breach exposed an address, the person concerned may contact us.

*Source: Have I Been Pwned (FAQ, privacy policy, public breach list); Mozilla (Mozilla Monitor FAQ, help page on the end of Monitor Plus, breach list); Safeonweb; Data Protection Authority, news item of 7 April 2021; FPS Finance, statement updated on 23 December 2026; Regulation (EU) 2016/679, Article 15. Pages consulted on 26 December 2026.*
