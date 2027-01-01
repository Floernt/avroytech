---
title: "IA générative : pour un tribunal allemand, un modèle qui « mémorise » une œuvre la reproduit"
date: 2027-01-26T00:00:00+01:00
author: "Avroy Tech"
description: "Le tribunal régional de Munich juge qu'un modèle d'IA capable de restituer une chanson la reproduit. Portée en droit belge et européen du droit d'auteur."
image: "/assets/img/blog/ai-model-memorisation-copyright-reproduction-cover.fr.png"
checklist: true
---
Pour le tribunal régional de Munich I, un modèle qui restitue une œuvre de manière reconnaissable la contient, et sa mise à disposition est un acte de communication au public. Au 10 décembre 2026, le jugement du 31 juillet 2026 était frappé d'appel.

Le 31 juillet 2026, la 42e chambre civile du tribunal régional de Munich I a rendu un jugement de plusieurs centaines de paragraphes sur l'IA générative et le droit d'auteur (n° 42 O 763/25). Une société allemande de gestion collective des droits musicaux agissait contre un fournisseur américain de génération de musique par IA. À partir de requêtes reprenant les paroles originales, le titre et un style musical, sans autre indication sur la mélodie ou l'arrangement, le système restituait de manière reconnaissable cinq chansons de son répertoire et le refrain d'une sixième.

Le tribunal fait droit à l'essentiel des demandes et juge que, lorsqu'un modèle a « mémorisé » des œuvres au point de pouvoir les restituer de manière reconnaissable sur instruction simple, ces œuvres sont reproduites dans le modèle lui-même. Le droit allemand appliqué repose sur des notions harmonisées par le droit de l'Union, que le juge belge applique aussi.

**Le précédent munichois du 11 novembre 2025**

La même chambre avait déjà jugé, le 11 novembre 2025, que l'éditeur d'un assistant conversationnel reproduisait des paroles de chansons mémorisées par son modèle (n° 42 O 14139/24). D'après la base officielle de jurisprudence bavaroise, un appel contre le jugement de juillet 2026 était enregistré au 10 décembre 2026 devant le tribunal régional supérieur (Oberlandesgericht) de Munich : la décision n'est pas définitive à cette date.

**Reproduction dans le modèle et communication au public**

1. La **mémorisation** est une reproduction. Que l'œuvre soit fixée sous forme de paramètres et de valeurs de probabilité est indifférent : l'article 2 de la directive 2001/29/CE vise la reproduction « directe ou indirecte, provisoire ou permanente, par quelque moyen et sous quelque forme que ce soit ».
2. L'exception de **fouille de textes et de données** (article 4 de la directive (UE) 2019/790) couvre les {{< lien "/blog/ai-training-destructive-book-scanning" >}}reproductions faites pour préparer le corpus d'entraînement{{< /lien >}}, pas l'intégration des œuvres dans les paramètres du modèle, qui ne sert pas à analyser des données.
3. Cette exception suppose un accès licite, qui fait défaut lorsqu'une mesure technique de protection efficace a été contournée. Les enregistrements avaient été captés sur une plateforme vidéo par *stream ripping*, en contournant sa protection contre le téléchargement.
4. Offrir le modèle et l'application qui génère la musique ouvre l'accès aux œuvres mémorisées : le tribunal y voit un acte de communication au public, qu'un utilisateur consulte effectivement l'œuvre ou non. Il rejette en revanche la demande fondée sur le droit de mise à disposition au sens strict.
5. L'exception pour les reproductions provisoires (article 5, § 1er, de la directive 2001/29/CE) ne couvre pas le stockage temporaire en mémoire vive et sur les serveurs périphériques, qui a une valeur économique propre.
6. L'exonération des hébergeurs de l'article 6 du règlement (UE) 2022/2065 sur les services numériques (DSA) ne joue pas : ce que le modèle produit en réponse à une requête simple est une information du fournisseur, pas d'un utilisateur.

Le tribunal s'est aussi déclaré compétent pour l'entraînement réalisé aux États-Unis et y a écarté le *fair use* du droit américain.

**Les conséquences pour la distribution du modèle**

Si l'œuvre est reproduite dans le modèle, elle l'est dans chaque copie du modèle, et la mise à disposition du système donne accès à l'œuvre. L'exception de fouille, limitée à l'analyse de données, devient difficile à invoquer pour ce qui se trouve dans les paramètres. Le débat porte alors sur la présence et l'accessibilité de l'œuvre dans le modèle.

Dans {{< lien "/blog/chatbots-press-publishers-right-cjeu" >}}l'affaire C-250/25, première affaire d'IA générative{{< /lien >}} portée devant la Cour de justice, l'avocat général, après avoir proposé de déclarer irrecevables les questions sur l'entraînement, a estimé à titre surabondant, dans ses conclusions du 3 novembre 2026, que l'utilisation d'œuvres pour entraîner un grand modèle de langage relève en règle de l'exception de fouille. Ces conclusions ne lient pas la Cour, qui n'avait pas statué au 10 décembre 2026, et visent l'entraînement, pas la mémorisation. Les deux approches peuvent coexister (l'exception couvrirait l'entraînement, pas la conservation d'œuvres restituables), mais, au 10 décembre 2026, aucune juridiction de l'Union ne l'avait dit.

> Exemple fictif et simplifié : une entreprise belge affine un modèle ouvert sur des manuels techniques achetés à un éditeur, sans licence pour cet usage, puis le met à disposition de ses clients. S'il restitue des chapitres entiers sur simple demande, le raisonnement munichois conduirait à retenir une reproduction et une communication au public, sans exception de fouille pour ce qui est mémorisé.

**La définition large de l'article XI.165**

L'article XI.165, § 1er, du Code de droit économique reprend la définition large du droit de reproduction (« de quelque manière et sous quelque forme que ce soit, qu'elle soit directe ou indirecte, provisoire ou permanente ») et le droit de communication au public. L'article XI.190, 20°, transpose l'exception de fouille pour les œuvres « accessibles de manière licite », sauf réserve de l'auteur, exprimée par des procédés lisibles par machine pour les contenus en ligne. L'article XI.189, § 3, vise les reproductions provisoires sans signification économique indépendante, et l'article XI.291 sanctionne le contournement des mesures techniques efficaces. Au 10 décembre 2026, aucune décision belge publiée sur la mémorisation n'avait été repérée.

**Tests de restitution et garantie du fournisseur**

Une entreprise qui développe, affine ou distribue un modèle a intérêt à tester sa capacité à restituer des contenus protégés présents dans ses données d'entraînement, à documenter les mesures prises pour l'empêcher et à tracer l'origine de ces données. Celle qui intègre le modèle d'un tiers peut prévoir une garantie contractuelle contre les réclamations des titulaires de droits.

Le fournisseur d'un modèle et l'entreprise qui l'intègre ne répondent pas des mêmes obligations. La [checklist « Logiciel avec IA »](/fr/checklist-ia/) traite des modèles à usage général à l'étape 4 et du droit d'auteur dans le socle commun.

Si vous développez ou intégrez un modèle d'IA générative, écrivez-nous.

*Source : tribunal régional de Munich I (Landgericht München I), 42e chambre civile, jugement du 31 juillet 2026, n° 42 O 763/25 ; Code de droit économique, articles XI.165, XI.189, XI.190 et XI.291 ; CJUE, conclusions de l'avocat général du 3 novembre 2026, aff. C-250/25.*
