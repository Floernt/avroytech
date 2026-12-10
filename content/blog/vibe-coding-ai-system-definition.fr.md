---
draft: true
title: "Un logiciel écrit avec l'IA est-il un « système d'IA » au sens de l'AI Act ?"
date: 2027-03-09T00:00:00+01:00
author: "Avroy Tech"
description: "Pour l'autorité néerlandaise, un logiciel écrit avec un assistant d'IA peut être un système d'IA. Ce qu'en disent l'AI Act et les lignes directrices de l'UE."
image: "/assets/img/blog/vibe-coding-ai-system-definition-cover.fr.png"
---
Le 12 novembre 2026, lors de la conférence « AI & Overheid » du média néerlandais iBestuur, le responsable de la surveillance du marché de l'IA à l'Autoriteit Persoonsgegevens (AP), l'autorité néerlandaise de protection des données, a soutenu que l'AI Act vise davantage de systèmes qu'on ne le pense. Selon le compte rendu publié par iBestuur le 25 novembre 2026, un logiciel écrit en grande partie avec des assistants de programmation comme Claude Code pourrait lui-même être un système d'IA, « même s'il s'agit simplement d'un formulaire web ». Au 10 décembre 2026, cette position n'était connue que par ce compte rendu, et non par une publication officielle de l'AP.

**Ce qu'a dit l'autorité néerlandaise**

Selon le compte rendu, un arbre de décision entraîné sur des données historiques est un système d'IA, et il en irait « en principe » de même pour la régression linéaire ou logistique. Seules les règles entièrement rédigées par des humains échapperaient à la définition. Un service informatique qui écrit son code largement avec des outils d'IA produirait donc vite des systèmes d'IA. L'AP insiste aussi sur les applications qui ont un impact réel sur des personnes.

**Ce que dit le texte**

L'article 3, point 1, du **règlement (UE) 2024/1689** (AI Act) définit le système d'IA comme « un système automatisé qui est conçu pour fonctionner à différents niveaux d'autonomie et peut faire preuve d'une capacité d'adaptation après son déploiement, et qui, pour des objectifs explicites ou implicites, déduit, à partir des entrées qu'il reçoit, la manière de générer des sorties telles que des prédictions, du contenu, des recommandations ou des décisions qui peuvent influencer les environnements physiques ou virtuels ». Le règlement (UE) 2026/1744 du 8 juillet 2026, dit « omnibus numérique sur l'IA », n'a pas modifié cette définition.

Le considérant 12 précise que la définition doit distinguer l'IA « des systèmes logiciels ou des approches de programmation traditionnels plus simples » et ne pas couvrir « les systèmes fondés sur les règles définies uniquement par les personnes physiques pour exécuter automatiquement des opérations ». Il rattache la capacité d'inférence à des techniques utilisées « lors de la construction d'un système d'IA », comme l'apprentissage automatique.

La proposition de la Commission d'avril 2021 (COM(2021) 206) renvoyait au contraire à une annexe I énumérant des techniques, dont les approches logiques et statistiques. Le Center for Data Innovation relevait en décembre 2021 qu'une simple macro Excel vérifiant l'adresse d'un candidat à une école serait alors devenue un système d'IA à haut risque. L'annexe a disparu du texte adopté.

**Ce que disent les lignes directrices de la Commission**

Les lignes directrices de la Commission sur la définition du système d'IA (C(2025) 5053 du 29 juillet 2025) ne sont pas contraignantes (point 7). Elles retiennent une lecture fondée sur le cycle de vie du système, qui comprend une phase de construction et une phase d'utilisation (point 10), et entendent l'inférence dans un sens qui englobe la phase de construction (point 31). Cela appuie la première affirmation de l'AP : un arbre de décision dont les seuils ont été appris sur des données a été construit par une technique d'IA, même s'il est ensuite figé.

Les mêmes lignes directrices nuancent le reste. Les méthodes d'optimisation établies, comme la régression linéaire ou logistique, ne dépassent pas le « traitement de données de base » et sortent de la définition (point 42). Ce traitement de base vise les systèmes qui suivent des règles fixes programmées par l'humain, sans apprentissage, raisonnement ni modélisation à aucun stade de leur cycle de vie (point 46). La qualification dépend de l'architecture et de la fonctionnalité du système examiné (point 61), sans liste automatique possible (point 62).

**Le code écrit avec une IA : deux lectures**

Une première lecture prolonge le raisonnement de l'AP. Le cycle de vie du logiciel inclut sa construction, et celle-ci a fait appel à un modèle qui infère. Si le développeur se borne à accepter ce que l'outil propose, les règles appliquées ne sont plus, au sens du considérant 12, « définies uniquement par les personnes physiques ».

Une seconde lecture distingue l'outil et son produit. L'inférence a lieu dans un autre système, le modèle de langage, qui reçoit la demande du développeur et produit du code. Le logiciel qui en résulte exécute des règles déterministes : il n'apprend rien, ne raisonne pas et ne modélise rien. Si le développeur a spécifié le comportement attendu, puis relu et validé le code, les règles sont les siennes. Cette lecture s'appuie sur les points 46 et 61 : un même logiciel ne changerait pas de nature selon l'outil qui a servi à l'écrire.

Au 10 décembre 2026, aucune juridiction ni la Commission n'avaient tranché la question. Deux points paraissent plus sûrs. Un logiciel qui intègre un modèle ou appelle une API d'IA pendant son fonctionnement infère lui-même. À l'inverse, le risque de qualification augmente lorsque le développeur ne définit pas les règles et laisse le modèle les choisir.

> Exemple fictif et simplifié : un service des ressources humaines demande à un assistant de programmation de « créer un outil qui note la performance des employés », sans fixer les critères ni leur pondération. Le modèle choisit les critères. Si l'outil était qualifié de système d'IA, il relèverait de l'annexe III, point 4, b), qui vise l'évaluation des performances dans les relations de travail, et un système de l'annexe III qui effectue un profilage de personnes physiques est toujours à haut risque (article 6, paragraphe 3, dernier alinéa). Les obligations correspondantes s'appliquent à partir du 2 décembre 2027.

**En pratique**

L'examen porte sur le logiciel lui-même : infère-t-il quelque chose lorsqu'il fonctionne (modèle intégré, appel à une API d'IA) ? Sa logique a-t-elle été apprise à partir de données ? Ses règles ont-elles été définies et validées par une personne ? Conserver les spécifications, les demandes adressées à l'assistant et la trace de la relecture humaine documente ce dernier point, surtout pour les outils qui touchent des personnes (recrutement, évaluation, accès à un service).

**Ce qu'il faut retenir**

La position de l'AP sur les modèles appris à partir de données trouve un appui dans les lignes directrices de la Commission. Son extension au code écrit avec une IA reste discutée et n'a pas été tranchée. Une entreprise qui définit elle-même les règles de ses logiciels et en garde la trace est la mieux placée pour défendre leur qualification, quelle que soit la lecture qui l'emportera.

Vous développez des outils avec des assistants de programmation et vous vous interrogez sur leur qualification au regard de l'AI Act ? N'hésitez pas à nous contacter.

*Sources : règlement (UE) 2024/1689 du 13 juin 2024 (AI Act), article 3, point 1, article 6, paragraphe 3, annexe III et considérant 12 ; règlement (UE) 2026/1744 du 8 juillet 2026, article 1er, point 40 ; Commission européenne, lignes directrices sur la définition d'un système d'intelligence artificielle, C(2025) 5053 du 29 juillet 2025 ; proposition COM(2021) 206 du 21 avril 2021, annexe I ; iBestuur, « AP: 'Meer systemen vallen onder de AI-verordening dan je denkt' », 25 novembre 2026.*
