---
title: "Entraîner une IA sur les contenus d'un concurrent : une cour d'appel américaine dit non"
date: 2026-12-31T00:00:00+01:00
author: "Avroy Tech"
description: "Une cour d'appel américaine refuse le fair use pour l'entraînement d'une IA sur les résumés d'un concurrent. En Belgique : fouille de textes et opt-out."
image: "/assets/img/blog/ai-training-competitor-content-us-appeals-court-cover.fr.png"
checklist: true
---
Une cour fédérale d'appel américaine refuse le fair use pour l'entraînement d'une IA non générative sur les contenus d'un concurrent, notamment parce que cet usage prive le titulaire d'un marché de licences en développement. En Belgique, l'exception de fouille de textes et de données (article XI.190, 20°, du Code de droit économique) ne joue plus lorsque le titulaire a exprimé une réserve lisible par machine.

Le 29 septembre 2026, la cour fédérale d'appel du troisième circuit des États-Unis a rendu un arrêt sur l'entraînement d'un système d'intelligence artificielle à partir d'œuvres protégées (n° 25-2153). Elle confirme la décision rendue en première instance le 11 février 2025 : la jeune entreprise de recherche juridique qui avait utilisé les résumés de décisions d'un grand éditeur juridique pour entraîner son outil ne peut pas invoquer le **fair use** (l'usage loyal, exception générale du droit d'auteur américain).

La décision est américaine. Elle intéresse néanmoins les entreprises belges qui développent ou intègrent des outils d'IA, parce qu'elle retient un argument qui peut aussi peser en Europe : l'existence d'un marché des licences de données d'entraînement.

**Des résumés de jurisprudence repris par un concurrent**

Un éditeur juridique enrichit sa base de jurisprudence de résumés rédigés par ses équipes (les *headnotes*). Une jeune entreprise veut construire un moteur de recherche juridique concurrent fondé sur l'IA. Pour entraîner son outil, elle fait appel à un prestataire, dont les rédacteurs préparent environ 25 000 mémos composés chacun d'une question juridique et de passages de décisions qui y répondent. Les questions sont formulées à partir des résumés de l'éditeur, plus commodes que les décisions elles-mêmes. Le tribunal de première instance a jugé la contrefaçon établie pour 2 243 résumés.

L'outil n'était pas une IA générative : il renvoyait des extraits de décisions existantes. La reprise des résumés passait en outre par un prestataire ; en appel, la jeune entreprise ne contestait plus que les actes de celui-ci lui soient imputables.

**Quatre facteurs du fair use, trois défavorables**

Le droit américain apprécie le fair use au regard de quatre facteurs. Trois ont joué contre la jeune entreprise.

L'usage était commercial et, au mieux, faiblement transformatif : les résumés servaient le même but que chez l'éditeur, aider des juristes à trouver les décisions pertinentes. La reprise portait sur le texte intégral des résumés et n'était pas nécessaire, puisque les décisions de justice étaient librement accessibles ; copier les résumés était seulement plus commode, ce qui ne justifie pas la copie. Enfin, l'usage nuisait au marché de l'œuvre.

Sur ce dernier point, la cour retient deux préjudices. Le premier touche le marché d'origine : l'outil concurrent captait la valeur des résumés, argument commercial de l'abonnement de l'éditeur. Le second touche un **marché dérivé potentiel**, celui des licences de résumés comme données d'entraînement, que la cour décrit comme en développement rapide. Le fait que l'éditeur n'ait encore accordé aucune licence à des tiers ne prouve pas que ce marché n'existe pas ; il utilisait d'ailleurs lui-même ses résumés pour entraîner ses propres outils.

Seul le deuxième facteur, la nature des œuvres, penchait légèrement en faveur de la jeune entreprise : des résumés de décisions de justice sont des œuvres à caractère largement factuel.

La cour distingue expressément cette affaire des litiges en cours sur les {{< lien "/blog/ai-model-memorisation-copyright-reproduction" >}}modèles d'IA générative{{< /lien >}}, qui produisent une expression nouvelle et où la question du caractère transformatif se pose autrement. L'arrêt ne tranche donc pas ces litiges.

**Fouille de textes et réserve du titulaire**

Le fair use n'existe pas en droit européen. L'utilisation d'œuvres pour entraîner un modèle s'examine principalement sous l'angle de l'exception de **fouille de textes et de données**, prévue par l'article 4 de la directive (UE) 2019/790 du 17 avril 2019 et transposée à l'article XI.190, 20°, du Code de droit économique. Cette disposition permet la reproduction d'œuvres accessibles de manière licite aux fins de fouille, sauf si l'auteur s'y est expressément opposé de manière appropriée. Pour les contenus mis en ligne, le texte belge précise que cette réserve n'est appropriée que si elle est exprimée par des procédés lisibles par machine. Une exception parallèle couvre l'extraction du contenu d'une base de données protégée par le **droit sui generis du producteur** (article XI.310, § 3, 2°), qui peut s'ajouter au droit d'auteur indépendamment de l'originalité des contenus.

L'arrêt américain ne lie pas le juge belge. Il montre cependant comment un juge apprécie le préjudice lorsqu'un ayant droit démontre l'existence d'un marché de licences. Rien n'empêche qu'un argument de ce type soit invoqué dans un litige européen, par exemple pour évaluer un dommage ; la manière dont un juge belge le recevrait reste incertaine.

Le **règlement (UE) 2024/1689 sur l'intelligence artificielle** pousse dans le même sens. Son article 53, § 1, impose aux fournisseurs de modèles d'IA à usage général de mettre en place une politique de respect du droit d'auteur, notamment pour identifier et respecter les réserves de droits (point c), et de publier un résumé suffisamment détaillé des contenus utilisés pour l'entraînement (point d).

> Exemple fictif et simplifié : une legaltech belge entraîne un assistant sur des notes de jurisprudence publiées par une revue en ligne, au motif que les décisions elles-mêmes sont publiques. Les décisions le sont, les notes de l'éditeur non. Si la revue a exprimé une réserve lisible par machine (dans les métadonnées de ses pages, par exemple), l'exception de fouille ne joue plus.

**Sources d'entraînement et garanties du prestataire**

- Cartographier les sources d'entraînement : origine, conditions d'utilisation, présence d'une réserve de fouille lisible par machine.
- Lorsque les données sont constituées par un prestataire, exiger des garanties contractuelles sur la licéité des sources et une clause de garantie en cas de réclamation de tiers.
- Préférer, lorsque c'est possible, les sources primaires libres de droits (ici, les décisions elles-mêmes) aux contenus éditoriaux qui les accompagnent.

L'origine des données d'entraînement est l'un des points à vérifier avant de commercialiser un produit en Europe. La [checklist « Logiciel avec IA »](/fr/checklist-ia/) recense les textes européens et belges qui peuvent s'y appliquer.

Une entreprise qui développe un produit fondé sur l'IA peut nous contacter pour sécuriser ses données d'entraînement.

*Source : United States Court of Appeals for the Third Circuit, 29 septembre 2026, n° 25-2153 (appel de l'U.S. District Court for the District of Delaware, n° 1:20-cv-00613).*
