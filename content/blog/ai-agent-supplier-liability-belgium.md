---
title: "The AI agent went over budget: what recourse against its supplier?"
date: 2027-02-17T00:00:00+01:00
author: "Avroy Tech"
seoTitle: "AI agent over budget: what recourse against its supplier?"
description: "AI agent over budget: under Belgian law, recourse against the supplier depends on what it guaranteed and on whether its limitation clauses are valid."
image: "/assets/img/blog/ai-agent-supplier-liability-belgium-cover.png"
checklist: true
---
When an AI agent exceeds the budget it was given and the company has to pay, its recourse under Belgian law lies mainly against the agent's supplier, on the basis of their contract. It depends on what that supplier guaranteed and on whether the clauses limiting its liability are valid. The agent itself is not a person and cannot be held to anything.

The case is discussed in an interview released on 15 December 2026 by the venture capital firm a16z: a traveller sets a limit of 300 dollars, the agent buys a ticket for 1,000 dollars. The guest, Deborah DeMott, professor at Duke University, was the Reporter for the *Restatement (Third) of Agency*, an American reference work on agency law. {{< lien "/blog/ai-agent-acts-binding-company-belgian-law" >}}Whether the company is bound by its agent's order{{< /lien >}} is a preliminary question, dealt with separately; what follows assumes that it is.

**The indemnity owed by a human agent**

Under American law, an agent who exceeds their authority and thereby causes a loss to their principal must indemnify the principal. In an article forthcoming in the *Harvard Journal of Law & Technology*, Deborah DeMott notes two effects of this rule: it provides the means to make good the loss, and it encourages the agent to stay within its limits. Both are missing for an AI agent.

Under Belgian law, a mandatary (the agent under a contract of mandate) is liable for faults committed in performing the mandate (Article 1992 of the former Civil Code, for mandates concluded before 1 September 2027). Mandates concluded from that date are service contracts within the meaning of Article 7.4.2 of the Civil Code. Here too, the rule presupposes a person who can be held liable. A provider that undertakes to buy on its customer's behalf, using an AI agent to do so, may come close to being a mandatary. The supplier of a tool that the customer configures is closer to a {{< lien "/blog/saas-agreement-belgian-law" >}}SaaS agreement{{< /lien >}}.

**Guaranteed limit or best efforts**

Article 5.72 of the Civil Code distinguishes two obligations. If the supplier guarantees that the agent will not exceed the configured limit, the obligation is one of result: if the limit is exceeded, the supplier's fault is presumed, barring force majeure. If it promises its best efforts, the obligation is one of means and the customer must prove fault.

**The AI model supplied by a third party**

An agent may rely on another company's model. The fault of the persons the supplier calls on to perform its obligation is attributable to it (Article 5.229). So is non-performance due to the use of a defective thing, barring force majeure (Article 5.230). Whether this second article applies to an AI model remains debatable.

**Limitation clauses between businesses**

The customer may claim damages covering its entire loss (Article 5.86), limited, save for intentional fault, to what was foreseeable in principle when the contract was concluded (Article 5.87).

The contract may reduce this right. Article 5.89 of the Civil Code allows exemption clauses, even for gross negligence if they so provide. It deems unwritten those that cover intentional fault or harm to life or physical integrity, and those that deprive the contract of its substance.

Article VI.91/5 of the Code of Economic Law presumes, among others, two types of clauses between businesses to be unfair, unless proven otherwise (unofficial translations):

- those that release a business from liability for its wilful misconduct, its gross negligence or, barring force majeure, "any non-performance of the essential commitments that form the subject matter of the contract" (point 6);
- those that "inappropriately" limit the other party's rights in the event of non-performance (point 4).

An unfair clause is void (Article VI.91/6). These rules apply neither to financial services nor to public procurement contracts (Article VI.91/1).

{{< lien "/blog/product-liability-software-ai-belgium" >}}Directive (EU) 2024/2853{{< /lien >}} on defective products covers software, but compensates only certain types of damage suffered by natural persons (Articles 5 and 6), not a company's overpriced order.

**A 35,000-euro overrun**

> Fictitious and simplified example: a Belgian company sets its purchasing agent's limit at 5,000 euros per order. The agent orders licences worth 40,000 euros and the company has to pay. The supplier's terms promise compliance with the limits set by the customer and cap its liability at the fees for the last twelve months, i.e. 6,000 euros.

The promise points towards an obligation of result. The 6,000-euro cap reduces the claim without removing it: it therefore seems harder to argue that the cap deprives the contract of its substance (Article 5.89) or releases the supplier from its essential commitments (point 6). The company may above all argue that it is inappropriate (point 4) or creates a manifest imbalance in light of the contract as a whole (Article VI.91/3). The outcome is uncertain. The 35,000 euros are the excess over the limit, and the loss may be lower, depending on how useful the licences are. Misconfiguration by the company could also reduce the damages.

**Separate cap, logs and insurance**

Three points can be negotiated before deployment. The contract can classify compliance with the limits as an obligation of result and attach to it a liability cap of its own, in proportion to the amounts the agent can commit. It can give the customer access to the agent's logs, which help with proof. Finally, it can require an insurance certificate. In the interview, Deborah DeMott says she has read that brokers are increasingly unable to place coverage for AI-related liability.

**Formal notice and notification of the defect**

Article 5.83 of the Civil Code in principle requires formal notice before damages are claimed. If the contract is a service contract (Article 7.4.1) concluded from 1 September 2027, Article 7.4.18 adds notification of the lack of conformity within a reasonable time, running from when the customer discovered it or should have discovered it, and at the earliest from delivery. After that time, the customer can no longer rely on it, unless the provider knew of the defect and kept silent. Exceeding a limit could be such a defect.

Before negotiating these clauses, customer and supplier would do well to know which texts govern the agent being sold: the ["Software with AI" checklist](/ai-checklist/) maps them.

A business that is negotiating the supply of an AI agent, or dealing with the aftermath of an unexpected order, can [write to us](/tech-contracts/#contact).

*Source: Civil Code, Articles 5.72, 5.83, 5.86, 5.87, 5.89, 5.229, 5.230, 7.4.1, 7.4.2 and 7.4.18; Law of 22 July 2026, Belgian Official Gazette of 23 September 2026, Articles 49 (transitional rules) and 50 (entry into force); former Civil Code, Article 1992; Code of Economic Law, Articles VI.91/1 and VI.91/3 to VI.91/6; Directive (EU) 2024/2853, Articles 5 and 6; D. A. DeMott, ["When Agentic AI Met the Common Law of Agency"](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6838660), forthcoming; [a16z AI Policy Brief](https://a16zpolicy.substack.com/p/what-agency-law-teaches-us-about), 15 December 2026.*
