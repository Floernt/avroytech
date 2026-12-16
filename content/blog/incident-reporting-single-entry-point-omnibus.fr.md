---
title: "Un guichet unique pour notifier les incidents cyber et les violations de données ?"
date: 2027-05-13T00:00:00+02:00
author: "Avroy Tech"
description: "L'omnibus numérique veut réunir les notifications d'incidents (RGPD, NIS2, DORA, eIDAS). Point unique européen ou points nationaux : où en est le texte."
image: "/assets/img/blog/incident-reporting-single-entry-point-omnibus-cover.fr.png"
---
La Commission voulait un point de notification unique géré par l'ENISA ; le Conseil préfère des points d'entrée nationaux, utilisés 30 mois après l'entrée en vigueur de l'omnibus numérique. Dans les deux cas, les obligations de fond et les autorités compétentes restent celles de chaque texte.

Le 21 octobre 2026, le Conseil de l'Union européenne a arrêté son mandat de négociation sur l'**omnibus numérique**, la proposition de la Commission du 19 novembre 2025 (COM(2025) 837, procédure 2025/0360(COD)). Parmi les modifications du RGPD et des règles sur les cookies, déjà présentées dans [l'article consacré à la position du Conseil](/fr/blog/digital-omnibus-gdpr-council-position/), figure un chantier plus discret : un guichet unique pour les notifications d'incidents qu'exigent aujourd'hui plusieurs textes européens.

**Un même incident, plusieurs notifications**

Plusieurs actes de l'Union imposent de notifier le même événement à des autorités différentes, par des canaux différents. Une entreprise belge victime d'une intrusion peut devoir notifier :

- la violation de données à caractère personnel à l'Autorité de protection des données (APD), dans les 72 heures, sauf absence de risque (article 33 du RGPD) ;
- l'incident significatif au Centre pour la cybersécurité Belgique (CCB) si elle relève de la loi NIS2, avec une alerte précoce dans les 24 heures, une notification dans les 72 heures et un rapport final dans le mois (article 23 de la directive (UE) 2022/2555) ;
- l'incident majeur lié aux TIC à son autorité compétente si elle est une entité financière soumise à DORA (article 19 du règlement (UE) 2022/2554) ;
- et, pour un prestataire de services de confiance ou une entité critique, les incidents prévus par le règlement eIDAS (n° 910/2014) ou par la directive (UE) 2022/2557.

Chaque texte a ses seuils, ses délais et ses formulaires. Depuis le 11 septembre 2026, les fabricants de produits numériques utilisent aussi la {{< lien "/blog/cyber-resilience-act-reporting-obligations" >}}plateforme unique de signalement de l'ENISA{{< /lien >}} prévue par le Cyber Resilience Act (règlement (UE) 2024/2847).

**Un point unique européen géré par l'ENISA**

La Commission proposait d'ajouter à la directive NIS2 un article 23 bis : l'ENISA (l'agence de l'Union pour la cybersécurité) aurait développé et géré un point d'entrée unique, éventuellement bâti sur la plateforme du Cyber Resilience Act. Une notification déposée par ce point aurait pu servir à remplir les obligations de plusieurs textes. L'ENISA devait le tester, et la Commission publier au Journal officiel un avis constatant son bon fonctionnement avant toute utilisation. L'obligation de notifier par ce point devait s'appliquer 18 mois après l'entrée en vigueur du règlement, ou 24 mois si la Commission constatait un défaut de fonctionnement.

**Des points d'entrée nationaux selon le Conseil**

Le Conseil (document 14756/26) remplace ce point européen par un **point d'entrée national**, que chaque État membre établit et gère (nouvel article 23 ter de la directive NIS2). Chaque État le configure selon ses structures et la répartition des compétences entre ses autorités et s'efforce de le rendre interopérable avec ceux des autres États. Le texte précise que la création du point d'entrée ne modifie pas nécessairement la répartition des fonctions entre autorités ; on peut en déduire qu'en Belgique, l'APD, le CCB ou l'autorité financière devraient rester destinataires de la notification qui les concerne, sous réserve de l'organisation que retiendra le législateur belge.

L'ENISA garderait deux rôles. Elle gérerait un **point d'information** qui aide l'entreprise à identifier ses obligations et l'oriente vers le bon point national, sans recevoir aucune notification. Elle adresserait aux États des recommandations non contraignantes dans les 12 mois de l'entrée en vigueur et développerait, dans les 18 mois, une solution logicielle libre (open source) utilisable pour bâtir les points nationaux.

Le Conseil conserve le pont avec le Cyber Resilience Act que prévoyait la proposition : le signalement d'un incident grave par un fabricant au titre de l'article 14, § 3, de ce règlement vaudrait communication des informations correspondantes au titre de l'article 23, § 4, de la directive NIS2 s'il les contient.

L'obligation de notifier par le point d'entrée national s'appliquerait 30 mois après l'entrée en vigueur du règlement. Comme dans la proposition, en cas d'impossibilité technique d'utiliser ce point, l'entreprise notifierait par d'autres moyens, que les destinataires doivent rendre publics.

**Critères et délais propres à chaque texte**

Le guichet ne modifie que le canal de notification. Chaque texte garde ses critères et ses délais, sous réserve des modifications propres au RGPD (seuil de risque élevé et délai de 96 heures dans le texte du Conseil). Au 10 décembre 2026, le Parlement européen n'avait pas arrêté sa position, et le règlement n'était pas adopté : le texte final peut encore s'écarter du mandat du Conseil.

> Exemple simplifié et fictif : une société liégeoise de services informatiques, entité importante au sens de NIS2, découvre un vendredi qu'un rançongiciel a chiffré ses serveurs et exfiltré les données de ses clients. Aujourd'hui, elle adresse une alerte précoce au CCB dans les 24 heures et notifie la violation à l'APD dans les 72 heures, par deux procédures distinctes. Si le texte du Conseil est adopté, elle pourrait, après le délai de 30 mois, déposer ses notifications par le point d'entrée belge, qui les acheminerait vers chacune des deux autorités, selon leurs délais respectifs.

**Cartographie des autorités et modèles de notification**

En attendant, une entreprise a intérêt à cartographier les textes qui s'appliquent à elle et les autorités à notifier, à harmoniser ses procédures internes autour du délai le plus court qui la concerne et à préparer des modèles de notification qui réunissent les informations demandées par chaque texte.

Une entreprise soumise à plusieurs obligations de notification d'incident peut nous contacter pour organiser ses procédures.

*Sources : proposition de règlement « omnibus numérique », COM(2025) 837 du 19 novembre 2025, procédure 2025/0360(COD) ; Conseil de l'Union européenne, mandat de négociation, document 14756/26 du 22 octobre 2026 (considérants 49 à 57, articles 6 à 9 et 11) ; directive (UE) 2022/2555, article 23 ; règlement (UE) 2016/679, article 33 ; règlement (UE) 2022/2554, article 19 ; règlement (UE) 2024/2847, article 14.*
