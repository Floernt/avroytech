---
draft: true
title: "Logiciel développé avec l'IA : comment prouver qu'un humain l'a écrit ?"
date: 2027-03-16T00:00:00+01:00
author: "Avroy Tech"
description: "Un juge anversois exige de prouver qu'un humain a écrit le code revendiqué. Le cadre légal, les preuves utiles et les outils de traçabilité des développeurs."
image: "/assets/img/blog/ai-written-software-proving-human-authorship-cover.fr.png"
---
Le 4 novembre 2026, le président du tribunal de l'entreprise d'Anvers, saisi d'une action en cessation, a débouté un éditeur belge qui reprochait à un laboratoire français de continuer à utiliser, sans licence valable, un module logiciel de gestion de laboratoire concédé en 2019. Selon les comptes rendus publiés de la décision, le motif principal tient à la preuve : le demandeur n'avait pas produit le code source, de sorte que le juge ne pouvait pas apprécier l'originalité du programme. Le président a ajouté que, les développeurs recourant couramment aux bibliothèques et à l'assistance de l'IA, celui qui invoque le droit d'auteur doit démontrer que le code a été écrit par un être humain, et par un être humain qui a pu lui céder ses droits.

La décision est isolée et rendue comme en référé, mais sa conséquence pratique est claire : prouver que le logiciel existait à une date donnée ne suffit pas. Il faut montrer quelle part du code revendiqué procède des choix créatifs d'une personne identifiable, et que ses droits ont été transmis à celui qui les invoque.

**Le cadre légal**

Les programmes d'ordinateur sont protégés par les articles XI.294 et suivants du **Code de droit économique**, qui transposent la directive 2009/24/CE. L'article XI.295 prévoit que le programme est protégé « s'il est original, en ce sens qu'il est une création intellectuelle propre à son auteur ». Pour la Cour de justice, une création est originale lorsqu'elle reflète la personnalité de son auteur, exprimée par des choix libres et créatifs (CJUE, 16 juillet 2009, Infopaq, C-5/08 ; CJUE, 1er décembre 2011, Painer, C-145/10). La fonctionnalité d'un programme, son langage de programmation et le format de ses fichiers de données ne sont pas protégés en tant que tels (CJUE, 2 mai 2012, SAS Institute, C-406/10).

Selon l'article XI.170, « le titulaire originaire du droit d'auteur est la personne physique qui a créé l'oeuvre » : une société ne détient des droits que si une personne physique les lui a transmis. Pour les programmes créés par des employés ou agents dans l'exercice de leurs fonctions, l'article XI.296 présume que l'employeur est cessionnaire des droits patrimoniaux, sauf disposition contraire. Cette présomption ne vise pas les indépendants ni les sociétés de développement sous-traitantes : à l'égard de l'auteur, les contrats se prouvent par écrit (article XI.167).

Une IA n'est pas une personne physique. Il s'en déduit que le code qu'elle génère sans apport créatif humain n'a pas d'auteur (voir aussi notre article sur [les créations assistées par l'IA](/fr/blog/ai-assisted-creations-copyright/)).

**Trois niveaux de preuve**

L'observation du juge invite à organiser la preuve en trois niveaux.

1. L'existence et l'antériorité du code : dépôt auprès d'un tiers, horodatage, dépôt i-DEPOT auprès de l'Office Benelux de la propriété intellectuelle, historique du dépôt de code. Cette preuve ne dit rien de l'auteur ni de l'originalité.
2. La part humaine : isoler ce qui provient des bibliothèques tierces, ce qui a été généré par une IA et accepté tel quel, et ce qui résulte des choix du développeur (architecture, structure des modules, réécriture d'une proposition de l'assistant).
3. La chaîne des droits : présomption de l'article XI.296 pour les employés, contrat de cession pour les prestataires, conditions d'utilisation de l'outil d'IA pour les sorties générées.

> Exemple fictif et simplifié : une jeune entreprise belge fait développer sa plateforme par un indépendant, puis reprend le projet avec deux salariés qui utilisent un assistant de programmation. Trois ans plus tard, un concurrent copie une partie du code. Pour agir en contrefaçon, l'entreprise devra montrer qui a écrit quels fichiers, que le contrat de l'indépendant contenait une cession de droits, et que les parties revendiquées ne se réduisent ni à des bibliothèques libres ni à des propositions de l'IA acceptées telles quelles. Si l'historique du code commence par un import unique venu d'un autre environnement, la démonstration devient très difficile.

**Les outils de preuve existent déjà**

Le versionnement (Git ou équivalent) identifie l'auteur et la date de chaque modification. Les revues de code, spécifications et notes d'architecture documentent les choix de conception. Les historiques de conversation avec l'assistant montrent ce qui a été demandé à l'IA et ce que le développeur a fait de ses propositions. Ils jouent dans les deux sens : ils peuvent prouver que le développeur a dirigé et réécrit le travail, ou qu'il s'est contenté d'accepter ce que l'IA produisait. Leur absence n'aidera pas, en tout cas, celui qui supporte la charge de la preuve.

**La traçabilité exigée par d'autres textes**

Le **règlement (UE) 2024/2847 sur la cyberrésilience** (Cyber Resilience Act) impose aux fabricants de produits comportant des éléments numériques une nomenclature des logiciels (*software bill of materials*) couvrant au moins les dépendances de niveau supérieur (annexe I, partie II, point 1). Cette liste des bibliothèques sépare aussi le code tiers du code propre. Elle s'impose à partir du 11 décembre 2027, alors que [l'obligation de signalement](/fr/blog/cyber-resilience-act-reporting-obligations/) s'applique depuis le 11 septembre 2026 (article 71).

Le **règlement (UE) 2024/1689 sur l'intelligence artificielle** (AI Act) impose, pour les systèmes d'IA à haut risque, une documentation technique (article 11) et l'enregistrement automatique des événements (article 12). La qualification d'un logiciel écrit avec un assistant reste discutée ([voir cet article](/fr/blog/vibe-coding-ai-system-definition/)) ; l'entreprise qui documente déjà son développement pour ces textes dispose d'une partie de la preuve de ses droits.

**En pratique**

Adopter une politique interne d'usage des assistants de programmation (outils autorisés, conditions, traçabilité). Conserver avec le code les historiques de conversation des projets importants. Préférer des enregistrements granulaires, attribués à leur auteur réel, aux imports massifs. Tenir à jour la liste des bibliothèques et de leurs licences. Prévoir une cession de droits écrite pour chaque prestataire, une clause sur l'usage de l'IA dans les contrats de développement, et lire les conditions d'utilisation de l'outil d'IA.

**Ce qu'il faut retenir**

La décision anversoise du 4 novembre 2026 attend de celui qui invoque ses droits qu'il produise le code, démontre la part humaine et établisse la manière dont il en a acquis les droits. Cette preuve se construit pendant le développement : au moment du litige, il est souvent trop tard pour la reconstituer.

Vous développez des logiciels avec l'aide de l'IA et souhaitez sécuriser vos droits ou vos contrats de développement ? N'hésitez pas à nous contacter.

*Source : Prés. trib. entr. Anvers, 4 novembre 2026 (action en cessation) ; Code de droit économique, articles XI.167, XI.170, XI.294, XI.295 et XI.296 ; directive 2009/24/CE du 23 avril 2009 ; CJUE, 16 juillet 2009, C-5/08 ; CJUE, 1er décembre 2011, C-145/10 ; CJUE, 2 mai 2012, C-406/10 ; règlement (UE) 2024/2847 du 23 octobre 2024, annexe I, partie II, et article 71 ; règlement (UE) 2024/1689 du 13 juin 2024, articles 11 et 12.*
