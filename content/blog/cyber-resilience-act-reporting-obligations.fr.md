---
title: "Cyber Resilience Act : le signalement est déjà obligatoire"
date: 2027-01-12T00:00:00+01:00
author: "Avroy Tech"
description: "Depuis le 11 septembre 2026, les fabricants de produits numériques doivent signaler en 24 heures failles exploitées et incidents graves, avant le reste du CRA."
image: "/assets/img/blog/cyber-resilience-act-reporting-obligations-cover.fr.png"
checklist: true
---
Depuis le 11 septembre 2026, tout fabricant d'un produit comportant des éléments numériques, y compris un produit mis sur le marché avant le 11 décembre 2027, doit signaler en 24 heures, puis 72 heures, les vulnérabilités activement exploitées et les incidents graves, par la plateforme unique de l'ENISA. Les exigences de conception ne suivront que le 11 décembre 2027.

Le 11 septembre 2026, l'ENISA (l'Agence de l'Union européenne pour la cybersécurité) a mis en service la plateforme unique de signalement prévue par le règlement (UE) 2024/2847 du 23 octobre 2024 sur la cyberrésilience, le Cyber Resilience Act (CRA). Le même jour, l'article 14 du règlement est devenu applicable : les fabricants doivent signaler les vulnérabilités activement exploitées et les incidents graves qui touchent leurs produits.

Les autres obligations des fabricants, dont les exigences de conception et l'évaluation de la conformité, ne s'appliquent qu'à partir du 11 décembre 2027 (article 71, paragraphe 2). Pour le signalement, il n'y a donc pas lieu d'attendre 2027.

**Fabricants et produits numériques visés**

Le règlement vise les **produits comportant des éléments numériques**, c'est-à-dire les produits logiciels ou matériels et leurs solutions de traitement de données à distance, dont l'utilisation prévue ou raisonnablement prévisible comprend une connexion à un dispositif ou à un réseau (articles 2, paragraphe 1, et 3, point 1). Un objet connecté, une application mobile, un logiciel installé chez le client ou un portefeuille matériel de crypto-actifs entrent dans cette définition.

L'obligation pèse sur le **fabricant** : celui qui développe ou fabrique le produit, ou le fait concevoir ou fabriquer, et le commercialise sous son nom ou sa marque, à titre onéreux, monétisé ou gratuit (article 3, point 13). Certains produits relèvent d'autres règles et sont exclus, notamment les dispositifs médicaux, les dispositifs de diagnostic in vitro et les véhicules soumis au règlement (UE) 2019/2144 (article 2, paragraphe 2).

L'article 69, paragraphe 3, applique en outre l'article 14 à tous les produits relevant du règlement, y compris ceux mis sur le marché avant le 11 décembre 2027. Un produit vendu depuis des années est donc déjà concerné, alors que les autres exigences ne le toucheront que s'il fait l'objet d'une modification substantielle à partir de cette date (article 69, paragraphe 2).

**Alerte à 24 heures, notification à 72 heures**

Deux événements déclenchent l'obligation. Le premier est la **vulnérabilité activement exploitée**, celle pour laquelle il existe des preuves fiables qu'un acteur malveillant l'a exploitée dans un système sans l'autorisation de son propriétaire (article 3, point 42). Le second est l'**incident grave** ayant des répercussions sur la sécurité du produit : celui qui entache ou peut entacher la capacité du produit à protéger la disponibilité, l'authenticité, l'intégrité ou la confidentialité de données ou de fonctions sensibles ou importantes, ou qui a conduit ou peut conduire à l'introduction ou à l'exécution d'un code malveillant (article 14, paragraphe 5).

La procédure suit trois étapes (article 14, paragraphes 2 et 4) :

1. une alerte précoce, au plus tard 24 heures après la prise de connaissance ;
2. une notification, au plus tard 72 heures après la prise de connaissance, avec les informations générales disponibles et les mesures correctives ou d'atténuation ;
3. un rapport final, au plus tard 14 jours après la mise à disposition d'une mesure corrective pour une vulnérabilité, et dans le mois qui suit la notification pour un incident grave.

Les notifications passent par la plateforme unique de signalement. Elles sont adressées au CSIRT (centre de réponse aux incidents de sécurité informatique) désigné comme coordinateur de l'État membre où le fabricant a son établissement principal, et mises en même temps à la disposition de l'ENISA (article 14, paragraphe 7). L'établissement principal est l'État où sont principalement prises les décisions relatives à la cybersécurité des produits ; à défaut, celui où le fabricant compte le plus de salariés dans l'Union. Pour la Belgique, le Centre pour la Cybersécurité Belgique (CCB) indique que le CSIRT national, en son sein, traite les notifications adressées à la Belgique. Un fabricant établi hors de l'Union suit l'ordre de rattachement du même paragraphe (mandataire, importateur, distributeur, puis utilisateurs).

Le fabricant doit aussi informer les utilisateurs touchés de la vulnérabilité ou de l'incident et des mesures qu'ils peuvent prendre (article 14, paragraphe 8).

> Exemple (fictif et simplifié) : une jeune société gantoise vend un thermostat connecté. Un vendredi à 18 heures, un client signale que des appareils ont été pris en main à distance via une faille du micrologiciel. L'alerte précoce est due au plus tard le samedi à 18 heures, la notification le lundi à 18 heures. Sans permanence le week-end, le délai est manqué avant toute analyse.

**Amende jusqu'à 15 millions d'euros**

L'article 64 laisse aux États membres le soin de fixer le régime des sanctions, mais plafonne l'amende administrative pour une violation de l'article 14 à 15 millions d'euros ou, pour une entreprise, à 2,5 % du chiffre d'affaires annuel mondial, le montant le plus élevé étant retenu. Le même événement peut, en outre, {{< lien "/blog/incident-reporting-single-entry-point-omnibus" >}}appeler d'autres notifications{{< /lien >}} : une notification d'incident au titre de NIS2 si le fabricant est lui-même une entité visée par cette législation, ou une notification de violation de données à l'Autorité de protection des données (article 33 du RGPD). Ces régimes ne se remplacent pas.

**Responsable désigné et permanence de week-end**

Désigner une personne responsable et une permanence capable de réagir dans les 24 heures, week-ends compris. Déterminer l'État de l'établissement principal et, pour un fabricant hors Union, l'ordre de rattachement applicable. Préparer des modèles d'alerte précoce, de notification et de rapport final. Prévoir dans les [contrats avec les fournisseurs de composants](/fr/tech-contracts/) une obligation d'informer rapidement de toute vulnérabilité exploitée. Organiser la communication vers les utilisateurs des produits déjà vendus.

Un logiciel qui intègre de l'IA relève souvent du CRA et du règlement IA à la fois. La [checklist « Logiciel avec IA »](/fr/checklist-ia/) montre comment ces textes se superposent.

Une entreprise qui fabrique ou commercialise des produits connectés ou des logiciels dans l'Union peut nous contacter pour mettre en place son signalement.

*Source : règlement (UE) 2024/2847 du 23 octobre 2024, JO L du 20 novembre 2024, articles 2, 3, 14, 64, 69 et 71 ; Commission européenne, page « CRA reporting », mise à jour du 23 novembre 2026 ; ENISA, communiqué du 11 septembre 2026.*
