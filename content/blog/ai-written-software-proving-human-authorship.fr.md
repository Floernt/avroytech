---
title: "Logiciel développé avec l'IA : comment prouver qu'un humain l'a écrit ?"
date: 2027-03-16T00:00:00+01:00
author: "Avroy Tech"
description: "Un juge anversois rappelle qu'il faudra prouver la part humaine d'un code écrit avec l'IA. Le cadre légal, les preuves utiles et les outils de traçabilité."
image: "/assets/img/blog/ai-written-software-proving-human-authorship-cover.fr.png"
checklist: true
---
Celui qui invoque le droit d'auteur sur un logiciel doit pouvoir montrer la part humaine du code et la manière dont il en a acquis les droits, comme l'a relevé à titre incident le président du tribunal de l'entreprise d'Anvers le 4 novembre 2026. Le versionnement et les contrats de cession en fournissent les éléments.

Le 4 novembre 2026, le président du tribunal de l'entreprise d'Anvers, saisi d'une action en cessation, a débouté un éditeur belge qui reprochait à un laboratoire français d'utiliser sans licence valable un module logiciel de gestion de laboratoire concédé en 2019. Selon le compte rendu publié par le site ICT Rechtswijzer, la demande a été rejetée parce que le demandeur n'avait pas produit le code source, ce qui empêchait d'apprécier l'originalité du programme. Le président a ajouté, à titre incident, que les développeurs recourant couramment aux bibliothèques et à l'assistance de l'IA, celui qui invoque le droit d'auteur devra démontrer que le code a été écrit par un être humain qui a pu lui céder ses droits. Rien n'indiquait pourtant, selon ce compte rendu, que le module litigieux avait été écrit avec une IA.

Au 10 décembre 2026, la décision, rendue comme en référé, restait isolée. L'observation rappelle néanmoins que prouver l'existence du logiciel à une date donnée ne suffit pas : il faut montrer quelle part du code procède des choix créatifs d'une personne identifiable, et que ses droits ont été transmis à celui qui les invoque.

**L'auteur d'un logiciel, une personne physique**

Les programmes d'ordinateur sont protégés par les articles XI.294 et suivants du **Code de droit économique**, qui transposent la directive 2009/24/CE. L'article XI.295 protège le programme « s'il est original, en ce sens qu'il est une création intellectuelle propre à son auteur ». Pour la Cour de justice, une création est originale lorsqu'elle reflète la personnalité de son auteur, exprimée par des choix libres et créatifs (CJUE, 16 juillet 2009, Infopaq, C-5/08 ; CJUE, 1er décembre 2011, Painer, C-145/10).

Selon l'article XI.170, « le titulaire originaire du droit d'auteur est la personne physique qui a créé l'oeuvre » : une société ne détient des droits que si une personne physique les lui a transmis. Pour les programmes créés par des employés ou agents dans l'exercice de leurs fonctions, l'article XI.296 présume l'employeur cessionnaire des droits patrimoniaux, sauf disposition contraire. Cette présomption ne vise ni les indépendants ni les sous-traitants : à l'égard de l'auteur, les contrats se prouvent par écrit (article XI.167).

Une IA n'est pas une personne physique. Il s'en déduit que le code qu'elle génère sans apport créatif humain n'a pas d'auteur (voir aussi l'article consacré [aux créations assistées par l'IA](/fr/blog/ai-assisted-creations-copyright/)).

**Trois niveaux de preuve**

1. L'existence et l'antériorité du code : dépôt auprès d'un tiers, horodatage, dépôt i-DEPOT auprès de l'Office Benelux de la propriété intellectuelle, historique du dépôt de code. Cette preuve ne dit rien de l'auteur ni de l'originalité.
2. La part humaine : isoler ce qui provient des bibliothèques tierces, ce qui a été généré par une IA et accepté tel quel, et ce qui résulte des choix du développeur (architecture, structure des modules, réécriture d'une proposition de l'assistant).
3. La chaîne des droits : présomption de l'article XI.296 pour les employés, contrat de cession pour les prestataires, conditions d'utilisation de l'outil d'IA pour les sorties générées.

> Exemple fictif et simplifié : une jeune entreprise belge fait développer sa plateforme par un indépendant, puis reprend le projet avec deux salariés qui utilisent un assistant de programmation. Trois ans plus tard, un concurrent copie une partie du code. Pour agir en contrefaçon, elle devra montrer qui a écrit quels fichiers, que le contrat de l'indépendant prévoyait une cession, et que les parties revendiquées ne sont ni des bibliothèques libres ni des propositions de l'IA acceptées telles quelles. Si l'historique du code commence par un import unique, la démonstration devient très difficile.

**Git, revues de code et spécifications**

Le versionnement (Git ou équivalent) identifie l'auteur et la date de chaque modification. Revues de code, spécifications et notes d'architecture documentent la conception. Les historiques de conversation avec l'assistant montrent ce qui a été demandé à l'IA et ce que le développeur a fait de ses propositions. Ils jouent dans les deux sens : ils peuvent prouver que le développeur a dirigé et réécrit le travail, ou qu'il s'est contenté d'accepter ce que l'IA produisait.

**Nomenclature du CRA et documentation du règlement IA**

Le **règlement (UE) 2024/2847** (Cyber Resilience Act) impose aux fabricants de produits comportant des éléments numériques une nomenclature des logiciels (*software bill of materials*) couvrant au moins les dépendances de niveau supérieur (annexe I, partie II, point 1). Cette liste sépare aussi le code tiers du code propre. Elle s'impose à partir du 11 décembre 2027, alors que [l'obligation de signalement](/fr/blog/cyber-resilience-act-reporting-obligations/) s'applique depuis le 11 septembre 2026 (article 71).

Le **règlement IA** impose, pour les systèmes d'IA à haut risque, une documentation technique (article 11) et l'enregistrement automatique des événements (article 12). La qualification d'un logiciel écrit avec un assistant restait discutée au 10 décembre 2026 ([voir cet article](/fr/blog/vibe-coding-ai-system-definition/)) ; l'entreprise qui documente déjà son développement pour ces textes dispose d'une partie de la preuve de ses droits.

**Enregistrements attribués et cession de droits écrite**

Adopter une politique d'usage des assistants de programmation. Conserver avec le code les historiques de conversation des projets importants. Préférer des enregistrements granulaires, attribués à leur auteur réel, aux imports massifs. Tenir à jour la liste des bibliothèques et de leurs licences. Prévoir une cession de droits écrite pour chaque prestataire et une clause sur l'usage de l'IA dans les contrats de développement.

Un logiciel écrit avec l'IA n'est pas toujours un logiciel qui contient de l'IA. Si le produit en intègre, la [checklist « Logiciel avec IA »](/fr/checklist-ia/) indique les textes applicables au-delà du droit d'auteur.

Une entreprise qui développe son logiciel avec l'IA peut nous contacter pour vérifier que la chaîne de ses droits est documentée.

*Source : Prés. trib. entr. Anvers (cessation), 4 novembre 2026, inédit, rapporté sur ictrechtswijzer.be ; Code de droit économique, articles XI.167, XI.170, XI.294 à XI.296 ; directive 2009/24/CE ; CJUE, C-5/08 et C-145/10 ; règlement (UE) 2024/2847, annexe I, partie II, et article 71 ; règlement (UE) 2024/1689, articles 11 et 12.*
