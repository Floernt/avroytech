---
title: "Marquage des contenus IA : les exceptions de l'article 50, § 2, lues par la Commission"
date: 2026-12-29T00:00:00+01:00
author: "Avroy Tech"
description: "Code source, usages B2B, contenus éphémères : les lignes directrices de la Commission élargissent les cas où le marquage des contenus IA n'est pas requis."
image: "/assets/img/blog/ai-act-article-50-2-marking-exceptions-cover.fr.png"
checklist: true
---
L'article 50, § 2, du règlement IA s'applique à tous les systèmes d'IA générative depuis le 2 décembre 2026 au plus tard. Les exclusions et dispenses des lignes directrices de la Commission (code source, sorties très courtes, usages industriels et B2B, contenus éphémères) reposent sur des conditions qu'il faut pouvoir prouver, et sur une interprétation que la Cour de justice n'a pas encore confirmée.

Le 2 décembre 2026, le dernier sursis accordé aux fournisseurs d'IA générative pour marquer leurs contenus a expiré. Le règlement (UE) 2026/1744 avait laissé jusqu'à cette date aux systèmes mis sur le marché avant le 2 août 2026 ; les autres y sont tenus depuis le 2 août. Les lignes directrices de la Commission sur l'article 50 du règlement (UE) 2024/1689 ([règlement IA](/fr/ai-act-compliance/), ou AI Act), publiées au Journal officiel le 12 novembre 2026 (C/2026/6005), précisent ce qui doit être marqué. Elles écartent du marquage plusieurs catégories de contenus que le texte du règlement ne mentionne pas.

**Marquage lisible par machine et trois exceptions**

L'article 50, § 2, impose aux fournisseurs de systèmes d'IA qui génèrent des contenus audio, image, vidéo ou texte de veiller à ce que ces contenus soient **marqués dans un format lisible par machine** et détectables comme générés ou manipulés par une IA. Le règlement prévoit trois exceptions : le système remplit une fonction d'assistance à la mise en forme standard (*standard editing*), il ne modifie pas de manière substantielle les données fournies par le déployeur ou leur sémantique, ou son usage est autorisé par la loi à des fins de lutte contre les infractions pénales.

L'obligation pèse sur le **fournisseur** du système (celui qui le développe ou le met sur le marché sous son nom), pas sur l'utilisateur. L'entreprise qui commercialise sous sa marque un produit intégrant un modèle tiers peut en devenir fournisseur (article 3, point 3).

**Code source, sorties courtes et usages B2B**

La Commission lit d'abord largement les deux premières exceptions (points 90 à 92). Relèvent de la mise en forme standard ou de la modification non substantielle la correction orthographique et grammaticale, le léger polissage stylistique, la traduction automatique, la transcription de conversations, les conversions de format, le recadrage mineur ou la réduction de bruit. Restent soumis au marquage les résumés générés par IA, la réécriture qui change le style, la structure ou le sens d'un texte, l'insertion ou le retrait de personnes dans une image et la synthèse d'une voix réelle.

Elle exclut ensuite du champ de la disposition des contenus qui ne servent pas l'objectif de l'article, permettre aux personnes de distinguer un contenu artificiel (points 64 à 68) :

- les sorties très courtes : mots isolés, légendes d'images, textes alternatifs, libellés d'interface ;
- le **code source**, y compris ses commentaires, ainsi que les scripts, fichiers de configuration, JSON, YAML, requêtes SQL et spécifications d'API ;
- les échanges de machine à machine sans exposition humaine, comme la communication entre agents d'IA ;
- les sorties intermédiaires d'un flux de production fermé (cinéma, jeu vidéo, publicité), seule la version finale devant être marquée ;
- les recommandations qui se bornent à sélectionner ou classer des contenus existants.

Elle admet enfin trois tempéraments fondés sur la proportionnalité. Les applications **industrielles ou entre entreprises** peuvent être dispensées de marquage si trois conditions cumulatives sont réunies : sortie strictement technique, destinée à un nombre limité et prédéfini de professionnels au sein du fournisseur et du déployeur, et non destinée à sortir de l'entreprise, avec des garde-fous contre les abus (point 87). Les systèmes destinés au public et aux consommateurs en sont exclus. Les contenus générés en temps réel et consommés immédiatement, sans enregistrement (jeu vidéo, réalité virtuelle), peuvent être dispensés si le marquage n'est pas techniquement faisable et si l'utilisateur est informé de leur origine artificielle (point 88). Un marquage limité aux métadonnées peut suffire pour un système embarqué dans un produit dont les sorties ne peuvent pas en être extraites, comme un système de navigation de véhicule (point 86).

**Des lignes directrices sans force contraignante**

Les lignes directrices ne sont pas contraignantes : seule la Cour de justice de l'Union européenne peut donner une interprétation qui fait autorité (point 5). Une autorité de surveillance du marché ou un juge pourrait donc retenir une lecture plus stricte. Les sanctions prévues pour {{< lien "/blog/ai-act-article-50-transparency-obligations" >}}un manquement à l'article 50{{< /lien >}} vont jusqu'à 15 millions d'euros ou 3 % du chiffre d'affaires annuel mondial, le montant le plus élevé étant retenu ; pour les PME et jeunes entreprises, c'est le montant le moins élevé (point 152, renvoyant à l'article 99).

Les dispenses du point 87 reposent sur des conditions de fait (nombre d'utilisateurs, cloisonnement, absence de diffusion externe) que le fournisseur doit pouvoir démontrer. Une sortie qui quitte le périmètre prévu fait perdre le bénéfice de la dispense.

> Exemple fictif et simplifié : un éditeur belge fournit à un fabricant industriel un outil qui génère des fiches de maintenance à partir des données des machines. Les fiches sont consultées par une équipe de techniciens identifiés, dans un environnement cloisonné : la dispense B2B peut jouer. Si le fabricant décide de publier ces fiches sur son portail client, la condition de non-diffusion externe tombe et la version publiée doit être marquée.

**Classement des sorties et preuve des dispenses**

- Recenser les sorties de chaque système générateur et les classer : hors champ, couvertes par une exception, soumises au marquage.
- Pour chaque dispense invoquée, consigner par écrit le raisonnement et les mesures techniques qui la justifient (droits d'accès, cloisonnement, absence d'export).
- Revoir ce classement lorsqu'une fonctionnalité change l'usage des sorties, par exemple un bouton de partage ou d'export.
- Prévoir dans les contrats avec les clients B2B l'engagement de ne pas diffuser à l'extérieur les sorties non marquées.

Une sortie dispensée de marquage ne dispense pas le produit des autres textes : la [checklist « Logiciel avec IA »](/fr/checklist-ia/) passe en revue, étape par étape, ceux qui peuvent le viser.

Un fournisseur de système d'IA générative qui se demande si ses sorties doivent être marquées peut nous contacter.

*Source : Communication de la Commission, lignes directrices relatives aux obligations de transparence de l'article 50 du règlement (UE) 2024/1689, JO C/2026/6005 du 12 novembre 2026 ; règlement (UE) 2024/1689, article 50, § 2.*
