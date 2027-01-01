---
title: "Entraîner une IA sur des données de santé : l'utilisation secondaire selon l'EHDS"
date: 2027-06-01T00:00:00+02:00
author: "Avroy Tech"
description: "Dès 2029, l'EHDS permettra d'entraîner des algorithmes sur des données de santé, sur autorisation. Finalités admises, interdits et contraintes pratiques."
image: "/assets/img/blog/ehds-secondary-use-ai-training-health-data-cover.fr.png"
checklist: true
---
À partir de 2029 (2031 pour certaines catégories de données), un développeur d'IA pourra demander l'accès à des données de santé pour entraîner un algorithme, dans un environnement de traitement sécurisé, avec publication des résultats sous forme anonymisée et sans les usages que l'article 54 du règlement EHDS interdit. Avant ces dates, le cadre applicable reste celui décrit dans [l'article consacré au calendrier du règlement](/fr/blog/european-health-data-space-26-march-2027/).

Le règlement (UE) 2025/327 relatif à l'espace européen des données de santé (EHDS) est applicable depuis le 26 mars 2027, mais son chapitre IV, qui organise l'utilisation secondaire des données de santé électroniques, ne s'applique pour l'essentiel qu'à partir du 26 mars 2029, et seulement à partir du 26 mars 2031 pour certaines catégories de données, dont les données génétiques et génomiques et les données d'essais cliniques (article 105, qui renvoie à l'article 51, § 1er). Ce chapitre intéresse directement les développeurs d'IA : il range l'entraînement d'algorithmes parmi les finalités pour lesquelles un accès aux données peut être accordé.

**Une finalité reconnue, sous conditions**

L'article 53, § 1er, e), vise la recherche scientifique dans les secteurs de la santé ou des soins qui contribue à la santé publique ou aux évaluations des technologies de la santé, ou qui garantit un niveau élevé de qualité et de sécurité des soins, des médicaments ou des dispositifs médicaux, « dans le but d'en faire bénéficier les utilisateurs finals ». Cette recherche comprend les activités de développement et d'innovation pour les produits ou services (point i) et « la formation, les essais et l'évaluation d'algorithmes, notamment dans les dispositifs médicaux, les dispositifs médicaux de diagnostic in vitro, les systèmes d'IA et les applications de santé numérique » (point ii).

Une entreprise privée peut présenter une demande d'accès (article 67, § 1er) : seules les finalités des points a) à c) sont réservées au secteur public (article 53, § 2). Le projet doit toutefois servir une finalité de santé.

**Usages exclus par l'article 54**

L'article 54 interdit notamment d'utiliser les données obtenues pour prendre des décisions préjudiciables à une personne, pour l'exclure d'un contrat d'assurance ou de crédit ou en modifier les conditions, pour des activités de publicité ou de marketing ou pour mettre au point des produits nocifs. Un outil de tarification d'assurance entraîné sur ces données est donc exclu.

**La procédure : demande, autorisation, environnement sécurisé**

La demande, adressée à l'organisme responsable de l'accès aux données de santé, décrit notamment la finalité, les données demandées et les garanties contre la réidentification (article 67, § 2). L'organisme vérifie notamment la proportionnalité de la demande, sa conformité à l'article 6, § 1er, du RGPD et l'expertise du demandeur (article 68, § 1er). Il statue dans les trois mois d'une demande complète, prolongeables de trois mois (article 68, § 4).

Trois règles pèsent directement sur un projet d'entraînement :

- les données sont fournies anonymisées lorsque la finalité peut être atteinte ainsi ; des données pseudonymisées ne sont accessibles que si le demandeur démontre que des données anonymisées ne suffisent pas (article 66, §§ 2 et 3) ;
- le traitement a lieu dans un environnement de traitement sécurisé, dont seules des données à caractère non personnel peuvent être téléchargées (article 73, §§ 1er et 2) ;
- toute tentative de réidentification est interdite, et les résultats doivent être rendus publics, sous forme anonymisée, dans les 18 mois qui suivent la fin du traitement, délai que l'organisme peut prolonger dans des cas justifiés (article 61, §§ 3 et 4).

S'y ajoutent des redevances proportionnées au coût de la mise à disposition (article 62) et le droit de toute personne de refuser, sans motif, l'utilisation secondaire de ses données (article 71), ce qui peut peser sur la représentativité des jeux de données.

**Sortie du modèle et publication des résultats**

L'entraînement se déroule dans l'environnement de l'organisme. Le règlement ne dit pas expressément si les paramètres d'un modèle entraîné peuvent en sortir au titre des données à caractère non personnel : la réponse dépendra vraisemblablement des exigences techniques que la Commission devait fixer par actes d'exécution au plus tard le 26 mars 2027 (article 73, § 5) et du risque que le modèle restitue des données d'entraînement.

L'obligation de publication porte sur « les résultats ou l'aboutissement » de l'utilisation secondaire, notion que le règlement ne définit pas. Son articulation avec le secret d'affaires du développeur reste à préciser : l'article 52 vise les données protégées que communiquent les détenteurs, pas le modèle de l'utilisateur.

En Belgique, au 10 décembre 2026, l'Agence des données de (soins de) santé se présentait comme l'organisme chargé de l'utilisation secondaire, sans désignation formelle publiée ; la liste des organismes communiqués à la Commission, qui devait être rendue publique après le 26 mars 2027 (article 55, § 6), permet de vérifier la situation actuelle.

> Exemple simplifié et fictif : une jeune entreprise gantoise développe un logiciel qui repère des signes de rétinopathie sur des images de fond d'œil. À partir de 2029, elle obtient l'accès à des images pseudonymisées, en justifiant pourquoi des données anonymisées ne suffiraient pas, entraîne son modèle dans l'environnement sécurisé et publie ses résultats anonymisés dans les 18 mois. Si elle voulait ensuite vendre à des assureurs un score de risque tiré du même modèle, elle se heurterait vraisemblablement à l'article 54.

**Choix de la finalité et des données**

- Rattacher chaque projet à une finalité de l'article 53, § 1er, et vérifier qu'aucun usage commercial envisagé ne tombe sous l'article 54.
- Documenter dès maintenant pourquoi des données pseudonymisées seraient nécessaires, plutôt que des données anonymisées.
- Préparer la politique de publication des résultats et identifier ce qui relève du secret d'affaires.

Un logiciel de santé fondé sur l'IA relève souvent aussi du règlement sur les dispositifs médicaux et du règlement IA. L'étape 7 de la [checklist « Logiciel avec IA »](/fr/checklist-ia/) les réunit.

Un développeur d'IA qui envisage d'entraîner un modèle sur des données de santé peut nous écrire pour préparer sa demande d'accès.

*Source : règlement (UE) 2025/327 du 11 février 2025 relatif à l'espace européen des données de santé, JO L du 5 mars 2025, articles 51 à 55, 61, 62, 66 à 68, 71, 73 et 105.*
