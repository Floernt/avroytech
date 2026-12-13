---
draft: true
title: "Quand un agent d'IA agit, l'entreprise est-elle engagée ?"
date: 2027-02-10T00:00:00+01:00
author: "Avroy Tech"
description: "Un agent d'IA passe une commande hors budget : l'entreprise est-elle liée ? Représentation, apparence, erreur : lectures en droit belge, livre 7 de 2027."
image: "/assets/img/blog/ai-agent-acts-binding-company-belgian-law-cover.fr.png"
---
Le 23 septembre 2026, le Moniteur belge a publié la loi du 22 juillet 2026 insérant le livre 7 « Les contrats spéciaux » dans le Code civil. À partir du 1er septembre 2027, cette loi abroge les articles 1984 à 2010 de l'ancien Code civil et les remplace, pour le mandat, par les articles 7.4.2 et 7.4.34 à 7.4.46. La même loi modifie l'article 1.8 sur la représentation. Ces textes serviront de cadre à une question que rencontrera toute entreprise qui déploie des agents d'IA (elle est alors un « déployeur » au sens de l'[AI Act](/fr/ai-act-compliance/)) : lorsqu'un agent commande, accepte une offre ou modifie une commande, qui est engagé ?

Aucun texte belge ne la tranche pour les agents d'IA. Les lectures en présence s'appuient sur des règles générales ; elles sont exposées ici sans être départagées, au 13 décembre 2026.

**Le point de départ : un agent n'est pas une personne**

L'agent d'IA n'a pas de personnalité juridique. Le guide d'application de la loi type de la CNUDCI sur la contractualisation automatisée (adoptée en 2024, recommandée aux États par la résolution 79/119 de l'Assemblée générale) le formule ainsi : les systèmes automatisés sont des outils sans volonté propre ni personnalité juridique, dont les résultats s'attribuent à des personnes (point 61). Ce texte n'est pas belge ; il sert de point de comparaison.

**Trois lectures en présence**

*Première lecture : l'agent est un outil, et sa déclaration est celle de l'entreprise.* Le Code civil (livre 5, en vigueur depuis le 1er janvier 2023) forme le contrat par l'acceptation d'une offre (article 5.18). L'acceptation est « toute déclaration ou autre comportement du destinataire de l'offre qui exprime l'accord sur celle-ci » (article 5.20). Il n'y a alors pas de représentation : l'ordre émis par l'agent est l'offre de l'entreprise qui l'utilise. La loi type de la CNUDCI va dans ce sens : l'action d'un système automatisé est attribuée à la personne qui l'utilise à cette fin, et le résultat n'échappe pas à l'attribution au seul motif qu'il était inattendu (article 7, paragraphes 2 et 3). Reste une question de consentement : le contrat formé alors que le consentement d'une partie fait défaut est frappé de nullité relative (article 5.31), et l'erreur n'est une cause de nullité que si elle est excusable et déterminante, et que l'autre partie connaissait ou devait connaître ce caractère déterminant (article 5.34).

*Deuxième lecture : le raisonnement de la représentation, par analogie.* L'article 1.8 du Code civil définit la représentation comme l'habilitation d'« une personne » à accomplir un acte juridique avec un tiers pour le compte d'une autre. Le texte suppose un représentant qui soit une personne, ce que l'agent n'est pas. La lecture par analogie en reprend la logique : si le représentant excède ses pouvoirs, l'acte ne lie pas le représenté, sauf ratification (article 1.8, § 4). L'ancien Code civil dit de même du mandat : le mandant n'est tenu de ce qui a été fait au-delà du pouvoir donné que s'il l'a ratifié « expressément ou tacitement » (article 1998).

*Troisième lecture : l'apparence.* Le représenté est lié par l'acte d'un représentant sans pouvoir si l'apparence d'un pouvoir suffisant lui est imputable et si le tiers pouvait raisonnablement la tenir pour vraie ; elle est imputable au représenté s'il y a contribué librement « par ses déclarations ou son comportement, même non fautifs » (article 1.8, § 5). Doter son agent d'une adresse professionnelle et d'un accès au portail d'un fournisseur contribue-t-il à créer cette apparence ? Et le paragraphe 5 joue-t-il sans « représentant » au sens du texte ? La question n'est pas tranchée.

> Exemple (fictif et simplifié) : une société belge confie à un agent d'IA le réassort de ses licences logicielles, avec un budget interne de 5 000 euros par commande. Après avoir mal lu un tarif, l'agent commande des licences pour 40 000 euros chez un fournisseur, qui confirme la commande.

Dans la première lecture, la commande est l'offre de la société et le contrat est formé ; la société devrait établir un vice du consentement, or l'article 5.34 écarte l'erreur qui ne concerne que le prix, sauf erreur sur une caractéristique déterminante de l'objet. Dans la deuxième, le plafond de 5 000 euros est une limite de pouvoir : la commande ne lie pas la société, sauf ratification, ou sauf apparence au sens de la troisième lecture. Payer la facture sans réserve peut être lu comme une ratification tacite.

**Ce que change le livre 7 à partir du 1er septembre 2027**

L'article 7.4.2 définit le contrat de mandat comme un contrat de service portant principalement sur l'accomplissement par le prestataire d'un acte juridique pour le compte du client. L'article 7.4.46 renvoie, pour l'excès de pouvoir du mandataire, à l'article 1.8, §§ 4 et 5. La loi complète aussi l'article 1.8, § 4 : le tiers peut exiger du représenté, dans un délai raisonnable qu'il fixe, qu'il prenne position, faute de quoi celui-ci perd le droit de ratifier. Le livre 7 s'applique aux actes juridiques et faits juridiques survenus après son entrée en vigueur ; les effets futurs des actes antérieurs restent soumis aux règles antérieures, sauf accord contraire des parties (article 49 de la loi). Les articles 1.8 (dans sa version actuelle) et 5.18 à 5.34 s'appliquent, eux, déjà.

**Contrat électronique et responsabilité**

Dans le livre XII du Code de droit économique, le prestataire d'un service de la société de l'information doit offrir au destinataire les moyens techniques de corriger ses erreurs de saisie avant la commande (article XII.8) et accuser réception de celle-ci (article XII.9) ; entre non-consommateurs, la convention peut y déroger (article XII.10). Un outil de correction conçu pour un humain convient-il à un agent ? La question est ouverte. Quant au dommage causé à des tiers, l'article 6.14 du Code civil (livre 6, en vigueur depuis le 1er janvier 2025) rend le commettant responsable sans faute du fait de son « préposé », une personne ; son extension à un système d'IA n'est pas réglée.

**En pratique**

Fixer par écrit le périmètre de l'agent (montants, fournisseurs, types de contrats) et le traduire en limites techniques ; exiger une validation humaine au-delà d'un seuil ; conserver les journaux de ses actions, preuve de ce qu'il a fait et de ce qui lui était permis. Prévoir, dans les conventions-cadres avec les fournisseurs, le traitement des ordres passés par un agent. Réagir par écrit et sans délai à une commande inattendue, avant tout paiement ou exécution qui pourrait valoir ratification. Ces points relèvent de la [gouvernance des agents d'IA en entreprise](/fr/blog/ai-agents-governance-company/), dont la {{< lien "/blog/ai-agent-identity-authorisation-nist" >}}gestion des identités et des autorisations{{< /lien >}} est un volet.

**Ce qu'il faut retenir**

L'article 1.8 et les articles 5.18 à 5.34 du Code civil s'appliquent depuis le 1er janvier 2023 ; le livre 7 sur le mandat s'y ajoutera le 1er septembre 2027. L'imputation à l'entreprise des actes de son agent d'IA n'est pas tranchée.

Une entreprise qui confie des achats ou des engagements contractuels à un agent d'IA peut [nous contacter](/fr/ai-act-compliance/#contact).

*Source : Code civil, livre 1er (loi du 28 avril 2022), article 1.8 ; livre 5 (loi du 28 avril 2022), articles 5.18, 5.20, 5.31, 5.34 ; livre 6 (loi du 7 février 2024), article 6.14 ; loi du 22 juillet 2026 insérant le livre 7 (M.B. du 23 septembre 2026), articles 3, 45, 49, 50 ; ancien Code civil, articles 1984 à 2010 ; Code de droit économique, articles XII.8 à XII.10 ; CNUDCI, loi type sur la contractualisation automatisée et guide d'application (2024) ; résolution 79/119 de l'Assemblée générale des Nations unies.*
