---
draft: true
title: "When an AI agent acts, is the company bound?"
date: 2027-02-10T00:00:00+01:00
author: "Avroy Tech"
description: "An AI agent places an order over budget: is the company bound? Representation, apparent authority, mistake: the readings under Belgian law and the 2027 Book 7."
image: "/assets/img/blog/ai-agent-acts-binding-company-belgian-law-cover.png"
---
On 23 September 2026, the Belgian Official Gazette published the Act of 22 July 2026 inserting Book 7, "Special contracts", into the Civil Code. From 1 September 2027, that Act repeals articles 1984 to 2010 of the former Civil Code and replaces them, for mandate, with articles 7.4.2 and 7.4.34 to 7.4.46. The same Act amends article 1.8 on representation. These texts will frame a question that every company deploying AI agents will meet (it is then a "deployer" within the meaning of the [AI Act](/ai-act-compliance/)): when an agent places an order, accepts an offer or amends an order, who is bound?

No Belgian text settles the question for AI agents. The readings in play rely on general rules; they are set out here without choosing between them, as at the date of writing (13 December 2026).

**Starting point: an agent is not a person**

An AI agent has no legal personality. The guide to enactment of the UNCITRAL Model Law on Automated Contracting (adopted in 2024 and recommended to States by General Assembly resolution 79/119) puts it this way: automated systems are tools with no independent will or legal personality, and their output is attributed to persons (paragraph 61). That text is not Belgian law.

**Three readings**

*First reading: the agent is a tool, and its statement is the company's.* The Civil Code (Book 5, in force since 1 January 2023) forms a contract by acceptance of an offer (article 5.18). Acceptance is "any statement or other conduct of the offeree that expresses agreement with the offer" (article 5.20; unofficial translation). There is then no representation: the order issued by the agent is the offer of the company that uses it. The UNCITRAL Model Law points the same way: an action carried out by an automated system is attributed to the person who uses the system for that purpose, and even if the outcome was unexpected (article 7, paragraphs 2 and 3), without settling the legal consequences of that attribution (paragraph 4), which are left to national law. What remains is a question of consent: a contract formed while one party's consent is missing is voidable (article 5.31), and mistake only grounds nullity if it is excusable and decisive, and the other party knew or ought to have known that it was decisive (article 5.34).

*Second reading: the reasoning of representation, by analogy.* Article 1.8 of the Civil Code defines representation as the authority of "a person" to perform a legal act with a third party on behalf of another. The text assumes a representative who is a person, which an agent is not. The analogical reading borrows its logic: if the representative exceeds its powers, the act does not bind the principal unless ratified (article 1.8, § 4). Until 31 August 2027, the former Civil Code says the same of mandate: the principal is bound by what was done beyond the authority given only if it ratified it "expressly or tacitly" (article 1998).

*Third reading: apparent authority.* The principal is also bound by the act of a representative without authority if the appearance of sufficient authority is attributable to it and the third party could reasonably take that appearance to be true; it is attributable to the principal if the principal freely contributed to it "by its statements or conduct, even if not at fault" (article 1.8, § 5). Does giving an agent a professional e-mail address and access to a supplier's portal help create that appearance? And does paragraph 5 apply where there is no "representative" within the meaning of the text? The question is not settled.

> Example (fictional and simplified): a Belgian company entrusts an AI agent with restocking its software licences, with an internal budget of EUR 5,000 per order. Having misread a price list, the agent orders licences worth EUR 40,000 from a supplier, which confirms the order.

On the first reading, the order is the company's offer and the contract is formed; the company would have to establish a defect of consent, yet article 5.34 excludes mistake that concerns only the price, unless it stems from a mistake about a decisive characteristic of the subject matter. On the second, the EUR 5,000 ceiling is a limit on authority: the order does not bind the company unless ratified, or unless there is apparent authority in the sense of the third reading. Paying the invoice without reservation may be read as tacit ratification.

**What Book 7 changes from 1 September 2027**

Article 7.4.2 defines the contract of mandate as a service contract whose main object is the performance by the provider of a legal act on behalf of the client. For a mandatary exceeding its authority, article 7.4.46 refers to article 1.8, §§ 4 and 5. The Act also supplements article 1.8, § 4: the third party may require the principal, within a reasonable period that it sets, to take a position, failing which the principal loses the right to ratify. Book 7 applies to legal acts and legal facts occurring after its entry into force; the earlier rules continue to govern the future effects of earlier acts and later acts relating to an obligation arising from an earlier act, unless the parties agree otherwise (article 49 of the Act). Until 31 August 2027, article 1.8 applies in its current wording; articles 5.18 to 5.34 have applied since 1 January 2023.

**Electronic contracts and liability**

Under Book XII of the Code of Economic Law, the provider of an information society service must give the recipient technical means to correct input errors before the order is placed (article XII.8) and acknowledge receipt of the order (article XII.9); between non-consumers, the parties may derogate by agreement, and these obligations do not apply to contracts concluded exclusively by exchange of e-mails (article XII.10). Is a correction tool designed for a human suitable for an agent? The question is open. As for damage caused to third parties, article 6.14 of the Civil Code (Book 6, in force since 1 January 2025) makes the person who exercises authority and supervision over another (the "commettant") liable without fault for that other person, the "préposé"; whether it extends to an AI system is not settled.

**In practice**

Set the agent's scope in writing (amounts, suppliers, types of contract) and translate it into technical limits; require human validation above a threshold; keep logs of its actions, as evidence of what it did and what it was allowed to do. Provide for the handling of orders placed by an agent in framework agreements with suppliers. React in writing and without delay to an unexpected order, before any payment or performance that could amount to ratification. These points belong to the [governance of AI agents in companies](/blog/ai-agents-governance-company/), of which [identity and authorisation management](/blog/ai-agent-identity-authorisation-nist/) is one part.

**Key takeaway**

Articles 1.8 and 5.18 to 5.34 of the Civil Code have applied since 1 January 2023; Book 7 on mandate applies from 1 September 2027. Attribution to the company of its AI agent's acts is not settled.

A company that entrusts purchasing or contractual commitments to an AI agent can [contact us](/ai-act-compliance/#contact).

*Source: Civil Code, Book 1 (Act of 28 April 2022), article 1.8; Book 5 (Act of 28 April 2022), articles 5.18, 5.20, 5.31, 5.34; Book 6 (Act of 7 February 2024), article 6.14; Act of 22 July 2026 inserting Book 7 (Belgian Official Gazette, 23 September 2026), articles 3, 45, 49, 50; former Civil Code, articles 1984 to 2010; Code of Economic Law, articles XII.8 to XII.10; UNCITRAL, Model Law on Automated Contracting and Guide to Enactment (2024); United Nations General Assembly resolution 79/119.*
