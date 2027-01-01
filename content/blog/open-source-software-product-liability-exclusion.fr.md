---
title: "Logiciel libre et responsabilité du fait des produits : l'exclusion et ses limites"
date: 2027-03-30T00:00:00+02:00
author: "Avroy Tech"
description: "Le logiciel libre fourni hors activité commerciale échappe à la responsabilité du fait des produits. Portée de l'exclusion, et qui répond en cas d'intégration."
notice: "**Texte voté, pas encore en vigueur (situation au 18 décembre 2026).** Les références à la loi belge visent le projet de loi adopté par la Chambre le 15 décembre 2026 (DOC 56 1784/007), qui doit encore être sanctionné par le Roi et publié au Moniteur belge. Le gouvernement ayant démissionné le 12 décembre 2026, ce calendrier peut encore évoluer, dans un délai que nous ne pouvons pas préciser à ce stade. La loi publiée fera foi."
image: "/assets/img/blog/open-source-software-product-liability-exclusion-cover.fr.png"
checklist: true
---
Lorsqu'un logiciel libre est intégré dans un produit vendu, c'est le fabricant de ce produit qui répond de ses défauts envers la victime. L'exclusion des logiciels libres ne protège que le développeur qui agit hors de toute activité commerciale.

Depuis le 9 décembre 2026, un logiciel est un produit au sens de la responsabilité du fait des produits défectueux. La **directive (UE) 2024/2853** du 23 octobre 2024 le dit expressément (article 4, point 1) et s'applique aux produits mis sur le marché ou mis en service après cette date. Une catégorie de logiciels échappe pourtant au régime : les logiciels libres et ouverts « développés ou fournis en dehors du cadre d'une activité commerciale » (article 2, paragraphe 2). Sa frontière est moins nette qu'il n'y paraît, et elle ne protège pas l'entreprise qui intègre ces logiciels.

**« Activité commerciale » ou « activité économique »**

En Belgique, le projet de loi de transposition (DOC 56 1784) réécrit les articles 6.41 et suivants du Code civil. Le futur article 6.42, § 2, 4°, range parmi les produits « les logiciels s'ils ne sont pas des logiciels libres et ouverts développés ou fournis en dehors d'une activité économique ». Le texte a été adopté par la Chambre le 15 décembre 2026 (DOC 56 1784/007) et ses règles de fond produiront leurs effets au 9 décembre 2026 (article 20). Au 18 décembre 2026, il n'était pas encore publié au Moniteur belge : la loi publiée fera foi. Le régime d'ensemble est présenté dans [l'article consacré à la responsabilité du fait des logiciels et de l'IA](/fr/blog/product-liability-software-ai-belgium/).

Le texte belge dit « activité économique » là où la directive dit « activité commerciale ». La directive étant d'harmonisation maximale (article 3), le juge belge devra lire la notion conformément au texte européen.

**Prix, données personnelles et version payante**

Selon le considérant 14, développer un logiciel libre, y contribuer ou le publier dans un dépôt ouvert (*repository*) n'est pas le mettre à disposition sur le marché, sauf dans le cadre d'une activité commerciale. La fourniture par une organisation à but non lucratif est en principe hors du contexte commercial.

La directive s'applique en revanche lorsque le logiciel est fourni contre un prix, ou contre des données à caractère personnel utilisées à d'autres fins que la seule amélioration de sa sécurité, de sa compatibilité ou de son interopérabilité. La gratuité ne suffit donc pas : la mise à disposition sur le marché vise toute fourniture « à titre onéreux ou gratuit » dans le cadre d'une activité commerciale (article 4, point 7).

Certaines situations restent ouvertes. Un éditeur publie gratuitement une version communautaire de son logiciel et vend, à côté, une version entreprise ou un contrat d'assistance. Une première lecture s'en tient aux deux critères du considérant 14 : sans prix ni collecte de données à d'autres fins, la version gratuite resterait hors du régime. Une seconde lecture considère que cette version sert l'activité commerciale de l'éditeur et relève donc de la directive. Au 10 décembre 2026, ni la Cour de justice ni une juridiction belge n'avaient tranché.

**Le logiciel libre intégré dans un produit**

L'exclusion profite au développeur du logiciel libre, pas à celui qui l'utilise. Selon le considérant 15, lorsqu'un fabricant intègre comme composant, dans le cadre de son activité commerciale, un logiciel libre fourni hors de tout cadre commercial, ce fabricant peut être tenu pour responsable du défaut de ce logiciel, mais pas le développeur, qui n'a rien mis sur le marché.

Le projet belge suit cette logique : la responsabilité du fabricant couvre le dommage causé par un composant défectueux intégré sous son contrôle (article 6.47, § 1er, alinéa 2, en projet), et il ne peut pas la limiter par contrat envers la victime (article 6.51 en projet). Son {{< lien "/blog/product-liability-software-component-recourse-waiver" >}}éventuel recours contre l'auteur du composant libre{{< /lien >}} relèvera du droit commun et devra compter avec les [clauses d'exclusion de garantie et de responsabilité](/fr/tech-contracts/) des licences libres les plus répandues, comme les licences MIT, Apache 2.0 ou GPL.

Le **règlement (UE) 2024/2847** sur la cyberrésilience (*Cyber Resilience Act*) va dans le même sens. Il impose au fabricant une diligence raisonnable lorsqu'il intègre des composants tiers, y compris des composants libres non mis à disposition sur le marché (article 13, paragraphe 5), et prévoit un régime allégé pour l'« intendant de logiciels ouverts » (article 3, point 14, et article 24). Ces règles s'appliquent à partir du 11 décembre 2027 (article 71).

> Exemple simplifié et fictif : une jeune entreprise liégeoise vend depuis avril 2027 un boîtier d'arrosage connecté. Son logiciel embarqué repose sur une bibliothèque libre maintenue par des bénévoles et publiée gratuitement. Un défaut de cette bibliothèque bloque une vanne en position ouverte et inonde la cave d'un client. Le client peut agir contre la jeune entreprise, fabricant du boîtier, sans prouver de faute. Les bénévoles, qui n'ont rien mis sur le marché, ne répondent pas sur ce fondement.

**Nomenclature logicielle et collecte de données**

Pour le fabricant qui intègre des composants libres, la mesure de base est l'inventaire des composants, de leurs versions et de leurs mises à jour (une nomenclature logicielle, ou *software bill of materials*), complété par des tests, une politique de correctifs et, le cas échéant, une assurance adaptée.

L'éditeur qui publie lui-même du logiciel libre a intérêt à distinguer ce qu'il fournit gratuitement de ce qu'il vend, et à vérifier si sa version gratuite collecte des données personnelles au-delà de ce qu'exigent sa sécurité, sa compatibilité ou son interopérabilité : ce seul critère peut faire entrer une diffusion gratuite dans le régime.

L'exclusion ne vaut que pour la responsabilité du fait des produits. Pour un logiciel libre qui intègre de l'IA, la [checklist « Logiciel avec IA »](/fr/checklist-ia/) aide à repérer les autres textes à examiner.

Une entreprise qui intègre un logiciel libre dans son produit, ou qui publie elle-même du logiciel libre, peut nous contacter.

*Source : directive (UE) 2024/2853 du 23 octobre 2024, JO L du 18 novembre 2024, articles 2, 3 et 4 et considérants 14 et 15 ; Chambre des représentants, DOC 56 1784/001 (projet de loi), 1784/006 (texte adopté en commission, 2 décembre 2026) et 1784/007 (texte adopté en séance plénière, 15 décembre 2026) ; règlement (UE) 2024/2847 du 23 octobre 2024, articles 3, 13, 24 et 71.*
