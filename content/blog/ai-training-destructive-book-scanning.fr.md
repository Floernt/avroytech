---
draft: true
title: "Livres achetés, scannés puis détruits pour entraîner des IA : ce que dit le droit"
date: 2027-03-25T00:00:00+01:00
author: "Avroy Tech"
description: "Achat massif de livres d'occasion, numérisation pour entraîner une IA, destruction des exemplaires : ce que permettent le droit d'auteur belge et européen."
image: "/assets/img/blog/ai-training-destructive-book-scanning-cover.fr.png"
---
Le 27 juin 2026, la radio-télévision publique suisse (RTS) rapportait que des libraires d'occasion d'Allemagne, d'Espagne, de Bulgarie et du Royaume-Uni recevaient depuis début mai des commandes automatisées et massives d'une société canadienne de recyclage de livres, les ouvrages étant expédiés en Amérique du Nord. Selon plusieurs médias, ils serviraient à entraîner des modèles d'IA avant d'être jetés ; la société conteste les numériser ou les détruire.

La pratique est documentée dans un dossier judiciaire américain. Dans une ordonnance du 23 juin 2025 (n° C 24-05417 WHA), le tribunal fédéral du district nord de Californie relève qu'un développeur d'IA a acheté des millions de livres imprimés, souvent d'occasion, en a fait découper les pages pour les scanner, puis a jeté les exemplaires papier.

**Aux États-Unis : l'achat licite, la numérisation discutée**

Le tribunal a jugé que le développeur pouvait disposer des exemplaires acquis licitement, en vertu de la règle de la première vente (*first sale doctrine*, 17 U.S.C. § 109(a)). Il a admis au titre du *fair use* (l'usage loyal, exception générale du droit d'auteur américain) le remplacement des livres par des copies numériques destinées à la bibliothèque interne, ainsi que l'entraînement des modèles, mais pas la constitution d'une bibliothèque de copies piratées.

Le 25 juin 2025, un autre juge du même tribunal (n° 23-cv-03417-VC) a donné raison à un autre développeur faute de preuve du préjudice, tout en estimant que, dans la plupart des cas, entraîner un modèle sur des œuvres protégées sans autorisation est vraisemblablement illicite, notamment parce que les contenus générés risquent d'inonder le marché des œuvres (*market dilution*). Le 29 septembre 2026, une cour fédérale d'appel a refusé le *fair use* pour l'entraînement d'une IA non générative ([voir l'article consacré à cette décision](/fr/blog/ai-training-competitor-content-us-appeals-court/)).

**En Belgique, trois questions distinctes**

L'achat d'abord. Selon l'article XI.165, § 1er, du Code de droit économique, la première vente d'un exemplaire dans l'Union européenne par l'auteur ou avec son consentement épuise le droit de distribution de cet exemplaire dans l'Union. Revendre des livres d'occasion, même en très grand nombre, ne requiert donc pas l'accord des titulaires de droits.

La numérisation ensuite. Scanner un livre, c'est le reproduire, ce que le même article réserve à l'auteur. Le droit belge ne connaît pas de *fair use*, et la copie privée ne vise que les reproductions faites par une personne physique à des fins privées et non commerciales (article XI.190, 9°). L'exception pertinente est celle de la **fouille de textes et de données** (article XI.190, 20°, qui transpose l'article 4 de la directive (UE) 2019/790). Elle autorise la reproduction d'œuvres accessibles de manière licite, sauf si l'auteur s'y est expressément opposé de manière appropriée, et la conservation des copies aussi longtemps que nécessaire à la fouille. Le procédé lisible par machine n'est exigé que pour les contenus mis en ligne ; pour un livre imprimé, aucun juge belge n'a encore précisé la forme d'une réserve « appropriée ».

L'exception a d'autres limites. Le tribunal régional de Munich a jugé, le 31 juillet 2026, qu'elle ne couvre pas les œuvres mémorisées dans le modèle ([voir l'article consacré à cette décision](/fr/blog/ai-model-memorisation-copyright-reproduction/)). Une bibliothèque numérique conservée au-delà des besoins de la fouille n'est pas non plus couverte par le texte.

La destruction enfin. Le propriétaire d'un exemplaire peut en disposer. Le droit moral (article XI.165, § 2) permet à l'auteur de s'opposer à toute modification de son œuvre et à toute atteinte préjudiciable à son honneur ou à sa réputation. Il porte sur l'œuvre, qui, pour un livre édité en nombre, subsiste dans les autres exemplaires : le texte offre peu de prise contre la destruction d'exemplaires du commerce.

**Les règles sur le patrimoine**

Le règlement (CE) n° 116/2009 du 18 décembre 2008 soumet à autorisation l'exportation hors de l'Union des livres de plus de cent ans, isolés ou en collection, d'une valeur égale ou supérieure à 50 000 euros (article 2 et annexe I). La protection des biens culturels relève par ailleurs des Communautés ; en Communauté française, le décret du 17 mars 2022 portant protection du patrimoine culturel mobilier permet de classer certains biens comme trésors. Ces régimes ne visent qu'une petite partie des livres d'occasion.

> Exemple simplifié et fictif : un bouquiniste liégeois reçoit une offre de rachat de tout son stock, à expédier au Canada. La vente est licite. Mais si le lot comprend une collection d'ouvrages du XIXe siècle estimée à plus de 50 000 euros, il lui faudra une autorisation d'exportation.

**Ce que cela change pour les entreprises belges**

Un développeur d'IA qui scanne des livres en Belgique ne peut pas s'appuyer sur la règle américaine : chaque reproduction doit relever de l'exception de fouille, ce qui suppose de vérifier l'absence de réserve et de limiter la conservation des copies. S'il fournit un modèle d'IA à usage général, l'article 53, § 1er, du règlement (UE) 2024/1689 sur l'intelligence artificielle lui impose en outre une politique de respect du droit d'auteur, qui identifie et respecte notamment les réserves de droits (point c), et la publication d'un résumé suffisamment détaillé des contenus d'entraînement (point d).

**En pratique**

- Éditeurs : exprimer la réserve de fouille dans les métadonnées et conditions d'utilisation des contenus en ligne, et par une mention expresse dans les ouvrages imprimés.
- Développeurs : documenter l'origine des livres, la vérification des réserves et la suppression des copies après la fouille.
- Libraires : repérer les ouvrages anciens de valeur avant une vente en lot destinée à l'exportation.

**Ce qu'il faut retenir**

Acheter et revendre des livres d'occasion en masse est licite. Les scanner pour entraîner un modèle sans autorisation n'est permis que dans les limites de l'exception de fouille, et l'issue des litiges sur l'entraînement reste incertaine. La destruction des exemplaires échappe pour l'essentiel au droit d'auteur, mais l'exportation de livres anciens de valeur reste soumise à autorisation.

Vous êtes éditeur, libraire ou développeur d'IA et vous vous interrogez sur ces pratiques ? N'hésitez pas à nous contacter.

*Source : United States District Court for the Northern District of California, ordonnance du 23 juin 2025, n° C 24-05417 WHA, et ordonnance du 25 juin 2025, n° 23-cv-03417-VC ; Code de droit économique, articles XI.165 et XI.190 ; directive (UE) 2019/790, article 4 ; règlement (UE) 2024/1689, article 53 ; règlement (CE) n° 116/2009 du Conseil du 18 décembre 2008 ; décret de la Communauté française du 17 mars 2022.*
