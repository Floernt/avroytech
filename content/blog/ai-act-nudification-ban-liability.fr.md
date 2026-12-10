---
draft: true
title: "Outils de « nudification » interdits depuis le 2 décembre 2026 : qui est responsable ?"
date: 2027-02-11T00:00:00+01:00
author: "Avroy Tech"
description: "Depuis le 2 décembre 2026, l'AI Act interdit les systèmes qui dénudent une personne sans son consentement. Fournisseur, utilisateur, plateforme : qui répond ?"
image: "/assets/img/blog/ai-act-nudification-ban-liability-cover.fr.png"
---
Le 2 décembre 2026, deux nouvelles interdictions de l'article 5 du règlement (UE) 2024/1689 sur l'intelligence artificielle (l'AI Act) sont devenues applicables. Elles visent les systèmes d'IA qui génèrent des images intimes d'une personne sans son consentement (outils de « nudification »), et ceux qui génèrent du matériel pédopornographique. La veille, une dépêche Belga rappelait qu'en début d'année, un assistant conversationnel intégré à un réseau social avait permis de produire des milliers d'images de personnes dénudées, dont des mineures.

Ces interdictions ont été ajoutées par le règlement (UE) 2026/1744 du 8 juillet 2026, dit « omnibus numérique sur l'IA ». Reste à savoir qui répond lorsqu'une telle image est produite.

**Ce qui est interdit**

Le nouvel article 5, paragraphe 1, point b bis, interdit la mise sur le marché, la mise en service ou l'utilisation d'un système d'IA qui génère ou manipule des images, vidéos, contenus audio ou matériels similaires **réalistes** représentant les parties intimes d'une personne identifiable, ou cette personne se livrant à des activités sexuellement explicites, sans son consentement libre, spécifique, éclairé, univoque et explicite. Le point b ter vise le matériel pédopornographique au sens de la directive 2011/93/UE.

Le considérant 12 du règlement 2026/1744 précise la portée de l'interdiction : elle ne couvre ni les représentations caricaturales ou physiquement impossibles, ni les images de personnes non identifiables, ni les applications d'essayage virtuel ou médicales qui ne dénudent pas ou le font avec le consentement de la personne. Selon le paragraphe 1 ter, une retouche qui n'accroît pas la visibilité des parties intimes ni ne modifie la nature des activités représentées n'est pas une manipulation.

**Le fournisseur : intention ou défaut de garde-fous**

Pour celui qui met le système sur le marché, l'interdiction joue dans deux cas (paragraphe 1 bis, point a). Le premier est celui d'un outil conçu pour produire ce type d'images. Le second vise un système généraliste lorsque sa conception ou ses fonctionnalités rendent ce résultat raisonnablement prévisible et reproductible, sans modification technique importante, et qu'il ne dispose pas de mesures techniques raisonnables et adéquates pour l'empêcher de manière fiable, en tenant compte des détournements prévisibles, et pour corriger les abus observés ou signalés.

Un générateur d'images généraliste n'est donc pas interdit en soi, mais son fournisseur doit pouvoir démontrer des garde-fous efficaces. Le considérant 12 cite des exemples : nettoyage des données d'entraînement, entraînement au refus, filtrage des requêtes et des résultats, détection des abus, mécanismes de signalement. Les systèmes diffusés sous licence libre ne sont pas à l'abri : l'exclusion prévue pour eux ne s'applique pas aux pratiques de l'article 5 (article 2, paragraphe 12).

**L'utilisateur : professionnel ou particulier**

L'utilisation n'est interdite que si le déployeur se sert du système dans le but de produire ce matériel (paragraphe 1 bis, point b). Une production accidentelle n'est pas visée. Le déployeur est celui qui utilise un système sous sa propre autorité, hors activité personnelle non professionnelle (article 3, point 4), et le règlement ne s'applique pas aux obligations des particuliers qui l'utilisent dans un cadre strictement personnel (article 2, paragraphe 10). Dans cette lecture, le particulier qui fabrique une telle image chez lui échappe à l'AI Act. Il n'échappe pas au droit pénal : l'Institut pour l'égalité des femmes et des hommes rappelle que le Code pénal belge punit déjà la création et la diffusion, sans consentement, d'images à caractère sexuel manipulées. Au niveau européen, la directive (UE) 2024/1385 sur la violence à l'égard des femmes impose aux États membres d'incriminer la production ou la manipulation, puis la diffusion, de tels contenus (article 5), au plus tard le 14 juin 2027.

**La plateforme qui héberge les images**

La plateforme qui héberge des contenus publiés par ses utilisateurs n'est pas, de ce seul fait, fournisseur ou déployeur du système qui les a produits. Elle relève du règlement (UE) 2022/2065 sur les services numériques (DSA) : elle doit offrir un mécanisme de notification des contenus illicites (article 16) et perd le bénéfice de son exonération de responsabilité si, une fois informée, elle n'agit pas promptement pour retirer le contenu (article 6). Si elle intègre elle-même un générateur d'images, elle devient en revanche fournisseur ou déployeur de ce système.

**Les sanctions, et qui les prononce**

La violation d'une interdiction de l'article 5 expose à une amende administrative pouvant aller jusqu'à 35 millions d'euros ou 7 % du chiffre d'affaires annuel mondial (article 99, paragraphe 3). Le régime des sanctions relève de chaque État membre. Selon la dépêche Belga du 1er décembre 2026, la Belgique n'avait pas encore formellement désigné son autorité de surveillance ; un projet de loi devait encore être voté à la Chambre (voir notre [article sur l'absence d'autorité belge](/fr/blog/ai-act-belgium-no-supervisory-authority/)). L'interdiction s'applique néanmoins ; elle peut être invoquée devant le juge, avec une portée qui n'a pas encore été éprouvée.

> Exemple (fictif et simplifié) : une jeune pousse gantoise propose une application de retouche photo avec une fonction générative de « changement de tenue ». Des utilisateurs signalent qu'une formulation détournée produit des images dénudées de personnes réelles. Si la jeune pousse ne corrige pas le contournement, son application tombe sous l'interdiction du point b bis. L'utilisateur qui exploite volontairement la faille dans un cadre professionnel est lui-même visé ; le particulier qui le fait à titre privé relève du droit pénal.

**En pratique**

Pour un fournisseur d'outils génératifs : documenter les garde-fous, tester les contournements connus et tenir un registre des abus signalés et des corrections apportées. Pour une application destinée à produire de tels contenus avec consentement, prévoir un moyen fiable de le recueillir et de le prouver (considérant 12). Pour une plateforme : vérifier que le mécanisme de notification du DSA traite ces contenus en priorité.

**Ce qu'il faut retenir**

Le fournisseur d'un système génératif répond de l'interdiction s'il l'a conçu pour produire de telles images ou s'il n'a pas mis en place de garde-fous adéquats. L'utilisateur professionnel répond s'il s'en sert dans ce but, le particulier relève du droit pénal, et la plateforme qui héberge les images relève du DSA.

Vous développez ou intégrez un outil d'IA générative et souhaitez vérifier vos garde-fous ? N'hésitez pas à nous contacter.

*Source : règlement (UE) 2026/1744 du 8 juillet 2026, JO L du 24 juillet 2026, article 1er, points 7 et 40, et considérant 12 ; règlement (UE) 2024/1689 du 13 juin 2024, articles 2, 3, 5 et 99 ; règlement (UE) 2022/2065, articles 6 et 16 ; directive (UE) 2024/1385 du 14 mai 2024, articles 5 et 49.*
