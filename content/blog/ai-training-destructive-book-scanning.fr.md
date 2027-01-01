---
title: "Livres achetés, scannés puis détruits pour entraîner des IA : ce que dit le droit"
date: 2027-03-25T00:00:00+01:00
author: "Avroy Tech"
description: "Achat massif de livres d'occasion, numérisation pour entraîner une IA, destruction des exemplaires : ce que permettent le droit d'auteur belge et européen."
image: "/assets/img/blog/ai-training-destructive-book-scanning-cover.fr.png"
checklist: true
---
Acheter et revendre des livres d'occasion en masse est licite. Les scanner pour entraîner un modèle n'est permis que dans les limites de l'exception de fouille, et l'exportation de livres anciens de valeur reste soumise à autorisation.

Le 27 juin 2026, la télévision publique suisse (RTS) rapportait que des libraires d'occasion allemands, espagnols, bulgares et britanniques recevaient depuis début mai des commandes automatisées en grand nombre d'une société canadienne de recyclage de livres, qui expédiait les ouvrages en Amérique du Nord. Selon plusieurs médias, ils serviraient à entraîner des modèles d'IA avant d'être jetés ; la société conteste les numériser ou les détruire.

La pratique est documentée aux États-Unis. Dans une ordonnance du 23 juin 2025 (n° C 24-05417 WHA), le tribunal fédéral du district nord de Californie relève qu'un développeur d'IA a acheté des millions de livres imprimés, en a fait découper les pages pour les scanner, puis a jeté les exemplaires papier.

**Aux États-Unis : l'achat licite, la numérisation discutée**

Le tribunal a jugé que le développeur pouvait disposer des exemplaires acquis licitement, en vertu de la règle de la première vente (*first sale doctrine*, 17 U.S.C. § 109(a)). Il a admis au titre du *fair use* (l'usage loyal, exception générale du droit d'auteur américain) le remplacement des livres par des copies numériques destinées à la bibliothèque interne, ainsi que l'entraînement des modèles, mais pas la constitution d'une bibliothèque de copies piratées.

Le 25 juin 2025, un autre juge du même tribunal (n° 23-cv-03417-VC) a donné raison à un autre développeur faute de preuve du préjudice, tout en estimant que, dans la plupart des cas, entraîner un modèle sur des œuvres protégées sans autorisation est vraisemblablement illicite. Le 29 septembre 2026, une cour fédérale d'appel a refusé le *fair use* pour une IA non générative ([voir l'article consacré à cette décision](/fr/blog/ai-training-competitor-content-us-appeals-court/)).

**Achat, numérisation et destruction en droit belge**

L'achat d'abord. Selon l'article XI.165, § 1er, du Code de droit économique, la première vente d'un exemplaire dans l'Union par l'auteur ou avec son consentement épuise le droit de distribution de cet exemplaire dans l'Union. La revente de livres d'occasion, même massive, ne requiert donc pas l'accord des titulaires de droits.

La numérisation ensuite. Scanner un livre, c'est le reproduire, ce que le même article réserve à l'auteur. Le droit belge ne connaît pas de *fair use*, et la copie privée ne vise que les reproductions faites par une personne physique à des fins privées et non commerciales (article XI.190, 9°). L'exception pertinente est celle de la **fouille de textes et de données** (article XI.190, 20°, qui transpose l'article 4 de la directive (UE) 2019/790). Elle autorise la reproduction d'œuvres accessibles de manière licite, sauf si l'auteur s'y est expressément opposé de manière appropriée, et la conservation des copies aussi longtemps que nécessaire à la fouille. Le procédé lisible par machine n'est exigé que pour les contenus mis en ligne ; pour un livre imprimé, aucun juge belge n'avait encore précisé, au 10 décembre 2026, la forme d'une réserve « appropriée ».

L'exception a d'autres limites. Le tribunal régional de Munich a jugé, le 31 juillet 2026, qu'elle ne couvre pas les œuvres mémorisées dans le modèle ([voir l'article consacré à cette décision](/fr/blog/ai-model-memorisation-copyright-reproduction/)). Une bibliothèque numérique conservée au-delà des besoins de la fouille n'est pas non plus couverte par le texte.

La destruction enfin. Le propriétaire d'un exemplaire peut en disposer. Le droit moral (article XI.165, § 2) permet à l'auteur de s'opposer à toute modification de son œuvre et à toute atteinte préjudiciable à son honneur ou à sa réputation. Il porte sur l'œuvre, qui, pour un livre édité en nombre, subsiste dans les autres exemplaires : le texte offre peu de prise contre la destruction d'exemplaires du commerce.

**Exportation de livres de plus de cent ans**

Le règlement (CE) n° 116/2009 du 18 décembre 2008 soumet à autorisation l'exportation hors de l'Union des livres de plus de cent ans, isolés ou en collection, d'une valeur égale ou supérieure à 50 000 euros (article 2 et annexe I). La protection des biens culturels relève par ailleurs des Communautés ; en Communauté française, le décret du 17 mars 2022 portant protection du patrimoine culturel mobilier permet de classer certains biens comme trésors.

> Exemple simplifié et fictif : un bouquiniste liégeois reçoit une offre de rachat de tout son stock, à expédier au Canada. La vente est licite. Mais si le lot comprend une collection d'ouvrages du XIXe siècle estimée à plus de 50 000 euros, il lui faudra une autorisation d'exportation.

**Exception de fouille et obligations du règlement IA**

Un développeur d'IA qui scanne des livres en Belgique ne peut pas s'appuyer sur la règle américaine : chaque reproduction doit relever de l'exception de fouille. S'il fournit un modèle d'IA à usage général, le règlement (UE) 2024/1689 lui impose aussi une politique de respect du droit d'auteur, notamment des réserves de droits, et la publication d'un résumé suffisamment détaillé des contenus d'entraînement (article 53, § 1er, c et d).

**Éditeurs, développeurs, libraires : mesures par métier**

- Éditeurs : exprimer la réserve de fouille par des procédés lisibles par machine en ligne et par une mention expresse dans les ouvrages imprimés.
- Développeurs : documenter l'origine des livres, la vérification des réserves et la suppression des copies après la fouille.
- Libraires : repérer les ouvrages anciens de valeur avant une vente en lot destinée à l'exportation.

Le développeur trouvera la fouille de textes et de données dans le socle commun de la [checklist « Logiciel avec IA »](/fr/checklist-ia/), à côté des autres textes qui peuvent viser son produit.

Un éditeur qui veut exprimer sa réserve de fouille, un libraire qui prépare une vente de stock à l'export ou un développeur d'IA qui scanne des livres peut nous contacter.

*Source : U.S. District Court, N.D. California, ordonnance du 23 juin 2025, n° C 24-05417 WHA, et ordonnance du 25 juin 2025, n° 23-cv-03417-VC ; Code de droit économique, articles XI.165 et XI.190 ; directive (UE) 2019/790, article 4 ; règlement (UE) 2024/1689, article 53 ; règlement (CE) n° 116/2009 du Conseil du 18 décembre 2008 ; décret de la Communauté française du 17 mars 2022.*
