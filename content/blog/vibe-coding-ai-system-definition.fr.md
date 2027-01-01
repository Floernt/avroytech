---
title: "Un logiciel écrit avec l'IA est-il un « système d'IA » au sens du règlement IA ?"
date: 2027-03-09T00:00:00+01:00
author: "Avroy Tech"
description: "Pour l'autorité néerlandaise, un logiciel écrit avec un assistant d'IA peut être un système d'IA. Ce qu'en disent le règlement IA et les lignes directrices de l'UE."
image: "/assets/img/blog/vibe-coding-ai-system-definition-cover.fr.png"
checklist: true
---
Selon l'autorité néerlandaise de protection des données (AP), un logiciel écrit avec un assistant de programmation peut être un système d'IA ; au 10 décembre 2026, ni une juridiction ni la Commission n'avaient tranché. Le risque est plus net si le logiciel appelle un modèle en fonctionnement ou si le développeur laisse le modèle choisir les règles.

Le 12 novembre 2026, lors de la conférence « AI & Overheid » du média néerlandais iBestuur, le responsable de la surveillance du marché de l'IA à l'Autoriteit Persoonsgegevens (AP), l'autorité néerlandaise de protection des données, a soutenu, selon le compte rendu publié par iBestuur le 25 novembre 2026, qu'un logiciel écrit en grande partie avec des assistants de programmation comme Claude Code peut lui-même être un système d'IA, « même s'il s'agit simplement d'un formulaire web ». Au 10 décembre 2026, cette position n'était connue que par ce compte rendu.

**La position de l'autorité néerlandaise**

Selon le compte rendu, un arbre de décision entraîné sur des données historiques est un système d'IA, comme « en principe » la régression linéaire ou logistique ; seules les règles entièrement rédigées par des humains y échapperaient. L'AP précise que tout formulaire n'est pas pour autant à haut risque, et insiste sur les applications qui ont un impact réel sur des personnes.

**L'inférence dans la définition du règlement IA**

L'article 3, point 1, du **règlement (UE) 2024/1689** ([règlement IA](/fr/ai-act-compliance/), ou AI Act) définit le système d'IA comme un système automatisé qui, pour des objectifs explicites ou implicites, « déduit, à partir des entrées qu'il reçoit, la manière de générer des sorties telles que des prédictions, du contenu, des recommandations ou des décisions ». Le règlement (UE) 2026/1744 du 8 juillet 2026 (« omnibus numérique sur l'IA ») ne l'a pas modifiée.

Le considérant 12 exclut « les systèmes fondés sur les règles définies uniquement par les personnes physiques pour exécuter automatiquement des opérations » et rattache la capacité d'inférence à des techniques utilisées « lors de la construction d'un système d'IA », comme l'apprentissage automatique. La proposition de la Commission d'avril 2021 (COM(2021) 206) renvoyait au contraire à une annexe I énumérant des techniques, dont les approches logiques et statistiques ; le Center for Data Innovation relevait en décembre 2021 qu'une simple macro Excel vérifiant l'adresse d'un candidat à une école serait alors un système d'IA à haut risque. L'annexe a disparu du texte adopté.

**Cycle de vie et exclusions selon la Commission**

Les lignes directrices de la Commission (C(2025) 5053 du 29 juillet 2025), non contraignantes (point 7), retiennent une lecture fondée sur le cycle de vie du système, de sa construction à son utilisation (point 10), et entendent l'inférence dans un sens qui englobe la phase de construction (point 31). Cette lecture appuie l'idée qu'un arbre de décision aux seuils appris sur des données relève de la définition, même figé.

Le point 42 exclut toutefois les systèmes qui servent à améliorer l'optimisation mathématique ou à accélérer des méthodes d'optimisation bien établies, comme la régression linéaire ou logistique : bien qu'ils infèrent, ils ne dépassent pas le « traitement de données de base ». Ce traitement de base vise les règles fixes programmées par l'humain, sans apprentissage, raisonnement ni modélisation (point 46). La qualification dépend de l'architecture et de la fonctionnalité du système (point 61).

**Le code écrit avec une IA : deux lectures**

Une première lecture prolonge le raisonnement de l'AP : la construction du logiciel a fait appel à un modèle qui infère, et si le développeur se borne à accepter ce que l'outil propose, les règles appliquées ne sont plus « définies uniquement par les personnes physiques ».

Une seconde lecture distingue l'outil et son produit : l'inférence a lieu dans le modèle de langage, et le logiciel qui en résulte exécute des règles déterministes et n'apprend rien. Si le développeur a spécifié, relu et validé le code, les règles sont les siennes. Cette lecture s'appuie sur les points 46 et 61 : un même logiciel ne changerait pas de nature selon l'outil qui a servi à l'écrire.

Au 10 décembre 2026, ni une juridiction ni la Commission n'avaient tranché la question. Deux repères paraissent plus sûrs. Un logiciel qui intègre un modèle ou appelle une API d'IA pendant son fonctionnement fait intervenir une inférence au stade de l'utilisation, ce qui le rapproche nettement de la définition. Le risque augmente aussi lorsque le développeur laisse le modèle choisir les règles.

> Exemple fictif et simplifié : un service des ressources humaines demande à un assistant de programmation de « créer un outil qui note la performance des employés », sans fixer les critères. Le modèle les choisit. Si l'outil était qualifié de système d'IA, il relèverait de l'annexe III, point 4, b), qui vise l'évaluation des performances au travail. Or évaluer le rendement au travail d'une personne est un profilage (article 4, point 4, du RGPD, auquel renvoie l'article 3, point 52, du règlement IA), et un système de l'annexe III qui effectue un profilage est toujours à haut risque (article 6, paragraphe 3, dernier alinéa). Les obligations correspondantes s'appliquent à partir du 2 décembre 2027.

**Examen du logiciel et traces de relecture**

L'examen porte sur le logiciel lui-même : infère-t-il quelque chose lorsqu'il fonctionne, sa logique a-t-elle été apprise sur des données, ses règles ont-elles été définies et validées par une personne ? Conserver les spécifications, les demandes adressées à l'assistant et la trace de la relecture humaine documente ce dernier point.

Si le logiciel est bien un système d'IA, ou s'il traite des données personnelles, la [checklist « Logiciel avec IA »](/fr/checklist-ia/) indique les textes à examiner ensuite.

Une équipe qui développe ses outils avec un assistant de programmation peut nous contacter pour déterminer si l'un d'eux est un système d'IA.

*Sources : règlement (UE) 2024/1689 (règlement IA), articles 3 et 6, annexe III, considérant 12 ; règlement (UE) 2026/1744, article 1er, point 40 ; règlement (UE) 2016/679, article 4 ; lignes directrices de la Commission C(2025) 5053 du 29 juillet 2025 ; COM(2021) 206, annexe I ; iBestuur, « AP: 'Meer systemen vallen onder de AI-verordening dan je denkt' », 25 novembre 2026.*
