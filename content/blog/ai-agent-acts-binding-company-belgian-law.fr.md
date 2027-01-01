---
title: "Quand un agent d'IA agit, l'entreprise est-elle engagée ?"
date: 2027-02-10T00:00:00+01:00
author: "Avroy Tech"
description: "Un agent d'IA passe une commande hors budget : l'entreprise est-elle liée ? Représentation, apparence, erreur : lectures en droit belge, livre 7 de 2027."
image: "/assets/img/blog/ai-agent-acts-binding-company-belgian-law-cover.fr.png"
checklist: true
---
Aucun texte belge ne dit si une entreprise est engagée par les actes de son agent d'IA. Trois lectures s'appuient sur les règles générales du Code civil (l'agent comme outil, la représentation par analogie, l'apparence), et elles ne mènent pas toujours au même résultat.

Le 23 septembre 2026, le Moniteur belge a publié la loi du 22 juillet 2026 insérant le livre 7 « Les contrats spéciaux » dans le Code civil. À partir du 1er septembre 2027, cette loi abroge les articles 1984 à 2010 de l'ancien Code civil et les remplace, pour le mandat, par les articles 7.4.2 et 7.4.34 à 7.4.46. Pour une entreprise qui déploie des agents d'IA (un « déployeur » au sens du [règlement IA](/fr/ai-act-compliance/)), ces textes encadrent la question suivante : lorsqu'un agent commande ou accepte une offre, qui est engagé ?

Les trois lectures sont exposées ici sans être départagées, en l'état du droit au 13 décembre 2026.

**L'absence de personnalité juridique de l'agent**

L'agent d'IA n'a pas de personnalité juridique. Selon le guide d'application de la loi type de la CNUDCI sur la contractualisation automatisée (2024, recommandée aux États par la résolution 79/119 de l'Assemblée générale), les systèmes automatisés sont des outils sans volonté propre ni personnalité juridique, dont les résultats s'attribuent à des personnes (point 61).

**Outil, représentation ou apparence**

*Première lecture : l'agent est un outil, et sa déclaration est celle de l'entreprise.* Le Code civil (livre 5, en vigueur depuis le 1er janvier 2023) forme le contrat par l'acceptation d'une offre (article 5.18), c'est-à-dire « toute déclaration ou autre comportement du destinataire de l'offre qui exprime l'accord sur celle-ci » (article 5.20). Il n'y a alors pas de représentation : l'ordre émis par l'agent est l'offre de l'entreprise qui l'utilise. La loi type de la CNUDCI va dans ce sens : l'action d'un système automatisé est attribuée à la personne qui l'utilise à cette fin, même si le résultat était inattendu (article 7, paragraphes 2 et 3), sans régler les conséquences juridiques de cette attribution (paragraphe 4), qui relèvent du droit national. Reste le consentement : le contrat formé sans le consentement d'une partie est frappé de nullité relative (article 5.31) ; l'erreur n'annule que si elle est excusable, déterminante, et que l'autre partie connaissait ou devait connaître ce caractère (article 5.34).

*Deuxième lecture : le raisonnement de la représentation, par analogie.* L'article 1.8 du Code civil définit la représentation comme l'habilitation d'« une personne » à accomplir un acte juridique avec un tiers pour le compte d'une autre. Le texte suppose un représentant qui soit une personne, ce que l'agent n'est pas ; l'analogie en reprend la logique : si le représentant excède ses pouvoirs, l'acte ne lie pas le représenté, sauf ratification (article 1.8, § 4). Jusqu'au 31 août 2027, l'ancien Code civil dit de même du mandat : le mandant n'est tenu de ce qui a été fait au-delà du pouvoir donné que s'il l'a ratifié « expressément ou tacitement » (article 1998).

*Troisième lecture : l'apparence.* Le représenté est lié par l'acte d'un représentant sans pouvoir si l'apparence d'un pouvoir suffisant lui est imputable et si le tiers pouvait raisonnablement la tenir pour vraie ; elle l'est s'il y a contribué librement « par ses déclarations ou son comportement, même non fautifs » (article 1.8, § 5). Deux points restent ouverts : savoir si doter l'agent d'une adresse professionnelle et d'un accès au portail d'un fournisseur crée cette apparence, et si le paragraphe 5 joue en l'absence de « représentant ».

> Exemple (fictif et simplifié) : une société belge confie à un agent d'IA le réassort de ses licences logicielles, avec un budget interne de 5 000 euros par commande. Après avoir mal lu un tarif, l'agent commande des licences pour 40 000 euros chez un fournisseur, qui confirme la commande.

Dans la première lecture, la commande est l'offre de la société et le contrat est formé ; la société devrait établir un vice du consentement, or l'article 5.34 écarte l'erreur qui ne concerne que le prix, sauf erreur sur une caractéristique déterminante de l'objet. Dans la deuxième, le plafond de 5 000 euros limite le pouvoir : la commande ne lie pas la société, sauf ratification ou apparence. Payer la facture sans réserve peut valoir ratification tacite. Si la société est engagée, son {{< lien "/blog/ai-agent-supplier-liability-belgium" >}}recours contre le fournisseur de l'agent{{< /lien >}} dépend de leur contrat.

**Le livre 7 dès le 1er septembre 2027**

Le mandat devient un contrat de service portant principalement sur l'accomplissement d'un acte juridique pour le compte du client (article 7.4.2). Pour l'excès de pouvoir du mandataire, l'article 7.4.46 renvoie à l'article 1.8, §§ 4 et 5. La loi complète aussi l'article 1.8, § 4 : le tiers peut exiger du représenté, dans un délai raisonnable qu'il fixe, qu'il prenne position, faute de quoi celui-ci perd le droit de ratifier. Le livre 7 s'applique aux actes et faits juridiques postérieurs à son entrée en vigueur ; les règles antérieures continuent de régir les effets futurs des actes antérieurs et les actes postérieurs qui se rapportent à une obligation née d'un acte antérieur, sauf accord contraire (article 49 de la loi). Jusqu'au 31 août 2027, l'article 1.8 s'applique dans sa rédaction actuelle ; les articles 5.18 à 5.34 s'appliquent depuis le 1er janvier 2023.

**Contrat électronique et responsabilité**

Dans le livre XII du Code de droit économique, le prestataire d'un service de la société de l'information doit offrir au destinataire les moyens techniques de corriger ses erreurs de saisie avant la commande (article XII.8) et accuser réception de celle-ci (article XII.9) ; entre non-consommateurs, la convention peut y déroger, et ces obligations ne s'appliquent pas aux contrats conclus exclusivement par échange de courriers électroniques (article XII.10). Des moyens de correction pensés pour une saisie humaine conviennent-ils à un agent ? Question (encore) ouverte. Pour le dommage causé à des tiers, l'article 6.14 (livre 6, en vigueur depuis le 1er janvier 2025) rend le commettant responsable sans faute de son « préposé », une personne ; l'extension à un système d'IA n'est pas réglée.

**Périmètre écrit et réaction aux commandes inattendues**

Fixer par écrit le périmètre de l'agent (montants, fournisseurs, types de contrats) et le traduire en limites techniques ; exiger une validation humaine au-delà d'un seuil ; conserver les journaux de ses actions. Prévoir dans les conventions-cadres le traitement des ordres passés par un agent. Réagir par écrit et sans délai à une commande inattendue, avant tout paiement ou exécution valant ratification. Ces points relèvent de la [gouvernance des agents d'IA en entreprise](/fr/blog/ai-agents-governance-company/), dont la [gestion des identités et des autorisations](/fr/blog/ai-agent-identity-authorisation-nist/) est un volet.

Le droit des contrats n'épuise pas le sujet pour l'éditeur de l'agent : la [checklist « Logiciel avec IA »](/fr/checklist-ia/) recense les textes européens et belges qui peuvent viser son produit.

Une entreprise qui confie des achats ou des engagements contractuels à un agent d'IA peut [nous contacter](/fr/ai-act-compliance/#contact).

*Source : Code civil, articles 1.8, 5.18, 5.20, 5.31, 5.34 (lois du 28 avril 2022) et 6.14 (loi du 7 février 2024) ; loi du 22 juillet 2026 insérant le livre 7 (M.B. du 23 septembre 2026), articles 3, 45, 49, 50 ; ancien Code civil, articles 1984 à 2010 ; Code de droit économique, articles XII.8 à XII.10 ; CNUDCI, loi type sur la contractualisation automatisée et guide d'application (2024) ; résolution 79/119 de l'Assemblée générale des Nations unies.*
