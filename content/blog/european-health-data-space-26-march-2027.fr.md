---
draft: true
title: "Espace européen des données de santé : ce qui s'applique le 26 mars 2027"
date: 2027-03-23T00:00:00+01:00
author: "Avroy Tech"
description: "Le règlement sur l'espace européen des données de santé s'applique le 26 mars 2027, mais ses obligations de fond arrivent en 2029 et 2031. Le calendrier."
image: "/assets/img/blog/european-health-data-space-26-march-2027-cover.fr.png"
---
Le règlement (UE) 2025/327 du 11 février 2025 relatif à l'espace européen des données de santé (EEDS, ou EHDS en anglais), publié au Journal officiel le 5 mars 2025, « est applicable à partir du 26 mars 2027 » (article 105). Le même article 105 reporte pourtant à 2029, 2031 et même 2035 l'essentiel de ce qui concerne directement les éditeurs de logiciels de santé et les développeurs d'IA.

**Deux usages des données, deux régimes**

Le règlement organise d'abord l'**utilisation primaire** des données de santé électroniques, c'est-à-dire leur usage pour soigner le patient : droits d'accès et de portabilité des personnes, échange de dossiers entre prestataires et entre États membres, exigences applicables aux systèmes de dossiers médicaux électroniques (DME). Il organise ensuite l'**utilisation secondaire**, l'accès aux données à d'autres fins, comme la recherche, l'innovation ou l'entraînement d'algorithmes, par l'intermédiaire d'organismes nationaux responsables de l'accès aux données de santé.

**Ce qui démarre le 26 mars 2027**

L'échéance de 2027 est surtout institutionnelle. Au plus tard à cette date, chaque État membre communique à la Commission l'identité de ses autorités de santé numérique (article 19, § 1er), de ses organismes responsables de l'accès aux données de santé (article 55, § 6) et de son point de contact national pour l'utilisation secondaire (article 75, § 1er), ainsi que son régime de sanctions (article 99). La Commission doit, pour sa part, adopter à la même date plusieurs actes d'exécution, notamment les modèles de demande d'accès et d'autorisation de traitement des données (article 70) et les exigences applicables aux environnements de traitement sécurisés (article 73, § 5).

Une lecture littérale de l'article 105 rend aussi applicables dès le 26 mars 2027 les dispositions du chapitre sur les systèmes de DME qu'il ne reporte pas, comme l'interdiction des allégations trompeuses sur la destination, l'interopérabilité ou la sécurité d'un système de DME (article 28). Leur portée pratique reste limitée tant que les exigences essentielles et les spécifications communes de ces systèmes ne s'appliquent pas.

**Ce qui attend 2029, 2031 et 2035**

Les droits des personnes physiques (articles 3 à 15), les composants logiciels harmonisés des systèmes de DME et la règle selon laquelle un système de DME ne peut être mis sur le marché que s'il est conforme (articles 25 et 26) s'appliquent :

- le 26 mars 2029 pour la première série de catégories prioritaires de données (notamment le dossier patient et la prescription électronique) et les systèmes de DME destinés à les traiter ;
- le 26 mars 2031 pour la seconde série (dont l'imagerie médicale et les résultats de laboratoire), ainsi que pour les systèmes de DME fabriqués et utilisés dans les établissements de soins ou proposés en tant que service.

L'utilisation secondaire (chapitre IV) s'applique le 26 mars 2029, à l'exception de certaines catégories de données, comme les données génétiques, visées en 2031. Les pays tiers ne pourront rejoindre l'infrastructure européenne d'accès secondaire, DonnéesDeSanté@UE (HealthData@EU), qu'à partir du 26 mars 2035.

**Ce que cela change pour les éditeurs et les développeurs d'IA**

Un logiciel est un système de DME s'il permet de stocker, d'échanger, de convertir ou de consulter des données appartenant aux catégories prioritaires et s'il est destiné à servir aux prestataires de soins ou aux patients (article 2). Le régime vise donc les logiciels de dossier médical, de prescription ou de résultats, pas les logiciels à usage général utilisés à l'hôpital (article 25, § 2).

Pour les développeurs d'IA, l'utilisation secondaire ouvrira une voie d'accès encadrée : l'article 53, § 1er, e), ii), autorise l'accès aux données à des fins de formation, d'essai et d'évaluation d'algorithmes, y compris dans les systèmes d'IA et les dispositifs médicaux. L'accès passe par une autorisation de traitement délivrée par l'organisme compétent, et l'article 54 interdit notamment l'usage des données à des fins de publicité ou pour exclure des personnes d'une assurance ou d'un crédit. Jusqu'en 2029, ces mécanismes n'existent pas : l'accès aux données de santé reste régi par le RGPD, en particulier son article 9, et par le droit national.

En Belgique, l'Agence des données de (soins de) santé a été créée par une loi du 14 mars 2023 et indique avoir conçu son fonctionnement pour s'aligner sur l'EHDS. Au 10 décembre 2026, aucune source officielle consultée ne faisait état de la désignation des autorités belges au titre du règlement.

> Exemple simplifié et fictif : une jeune entreprise bruxelloise développe un outil d'IA qui aide les médecins généralistes à prioriser les demandes de rendez-vous. Elle veut l'entraîner sur des données de dossiers médicaux. En avril 2027, l'EHDS ne lui donne encore aucun droit d'accès : elle doit négocier avec des prestataires de soins et trouver une base légale dans le RGPD. À partir de 2029, elle pourra demander une autorisation de traitement à l'organisme belge compétent, pour un traitement réalisé dans un environnement sécurisé.

**En pratique**

- Qualifier chaque logiciel : système de DME, application de bien-être, dispositif médical, système d'IA à haut risque, ou plusieurs à la fois.
- Inscrire 2029 et 2031 dans les feuilles de route de conformité, selon les catégories de données traitées.
- Suivre les actes d'exécution de la Commission attendus pour le 26 mars 2027, qui fixeront notamment les formulaires et les exigences techniques d'accès secondaire.
- Relire dès maintenant la documentation commerciale des systèmes de DME au regard de l'article 28.

**Ce qu'il faut retenir**

Le 26 mars 2027 met surtout en place les autorités et les outils de la Commission. Les obligations des fabricants de systèmes de DME et les droits des patients suivent en 2029 et 2031 selon les catégories de données, et l'accès secondaire aux données pour entraîner des modèles d'IA ne sera ouvert qu'à partir de 2029.

Vous développez un logiciel de santé ou un modèle d'IA entraîné sur des données de santé ? N'hésitez pas à nous contacter.

*Source : règlement (UE) 2025/327 du Parlement européen et du Conseil du 11 février 2025 relatif à l'espace européen des données de santé, JO L du 5 mars 2025, articles 2, 19, 25, 26, 28, 53 à 55, 70, 73, 75, 99 et 105.*
