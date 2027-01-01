---
title: "Une violation de données exécutée par un agent d'IA : ce que la première notification en Espagne rappelle"
date: 2027-02-02T00:00:00+01:00
author: "Avroy Tech"
description: "L'autorité espagnole a reçu la première notification d'une violation de données exécutée par un agent d'IA. Obligations RGPD et NIS2 d'une entreprise belge."
image: "/assets/img/blog/ai-agent-data-breach-gdpr-notification-cover.fr.png"
checklist: true
---
Une violation de données exécutée par un agent d'IA se notifie comme toute autre : à l'autorité de contrôle dans les 72 heures, sauf absence de risque (article 33 du RGPD), et, pour une entité soumise à NIS2 dont l'incident est significatif, par une alerte précoce au Centre pour la cybersécurité Belgique (CCB) dans les 24 heures.

Le 14 septembre 2026, l'autorité espagnole de protection des données (AEPD) a annoncé sur son blog avoir reçu sa première notification d'une violation de données personnelles exécutée au moyen d'un **agent d'IA**. Selon l'organisation qui a notifié l'incident, un tiers aurait utilisé un agent, reposant sur un modèle de langage connu, pour enchaîner les étapes d'une attaque : recherche de vulnérabilités dans des fichiers génériques, connexion réussie au système, exploration autonome de l'application, puis, une fois une faille trouvée, modification de données personnelles et accès à des factures.

Le billet entoure l'information de réserves. Les faits proviennent de la notification et doivent encore être analysés. L'usage d'un modèle déterminé ne signifie pas que ce modèle ou l'infrastructure de son fournisseur ont été compromis. Une notification isolée ne permet pas de parler de tendance. Le billet ne nomme ni l'organisation ni son secteur et n'indique pas le nombre de personnes touchées.

**Des techniques connues, une attaque plus rapide**

Un agent d'IA ne se contente pas de répondre à une question : il planifie, utilise des outils, exécute du code et adapte sa démarche pour atteindre l'objectif qu'on lui a fixé. L'AEPD relève que l'IA ne crée pas de menace nouvelle ; elle augmente la vitesse, l'échelle et la capacité d'adaptation de techniques connues. Le temps disponible pour détecter et contenir une intrusion se réduit d'autant. L'autorité appelle [les responsables du traitement, les sous-traitants](/fr/tech-contracts/) et les délégués à la protection des données à intégrer explicitement les attaques assistées ou exécutées par l'IA dans leur analyse de risques : une référence générique aux logiciels malveillants, à l'hameçonnage ou à l'accès non autorisé ne suffit pas.

**La notification à l'APD dans les 72 heures**

Le RGPD définit la **violation de données à caractère personnel** comme une violation de la sécurité entraînant, de manière accidentelle ou illicite, la destruction, la perte, l'altération, la divulgation non autorisée de données personnelles ou l'accès non autorisé à de telles données (article 4, point 12). La définition ne dit rien de l'auteur. Une modification de données et un accès à des factures par un agent piloté par un attaquant entrent dans ce cadre. Il en irait de même, à la lecture du texte, d'un agent déployé par l'entreprise elle-même qui consulterait ou modifierait des données en dehors de ce qui lui est permis.

Les obligations sont connues. Le responsable du traitement notifie la violation à l'autorité de contrôle dans les 72 heures après en avoir pris connaissance, sauf si elle n'est pas susceptible d'engendrer un risque pour les droits et libertés des personnes (article 33). En Belgique, cette autorité est l'**Autorité de protection des données** (APD). Si le risque est élevé, les personnes concernées sont informées (article 34). Toute violation est documentée en interne, qu'elle soit notifiée ou non (article 33, § 5). En amont, l'article 32 impose des mesures techniques et organisationnelles adaptées au risque, et l'évolution des techniques d'attaque fait partie de ce risque.

**L'alerte au CCB pour les entités NIS2**

Une entité qui relève de la loi du 26 avril 2024 transposant la directive NIS2 doit aussi notifier tout incident significatif au Centre pour la cybersécurité Belgique (CCB) selon un calendrier plus serré, issu de l'article 23 de la directive (UE) 2022/2555 : une alerte précoce dans les 24 heures, une notification d'incident dans les 72 heures, puis un rapport final au plus tard un mois après. Les deux notifications, à l'APD et au CCB, sont distinctes et ont chacune leurs critères.

> Exemple fictif et simplifié : une société belge édite une plateforme de facturation pour des indépendants. Un vendredi soir, ses journaux montrent qu'un compte de test, dont le mot de passe n'avait jamais été changé, a servi à une série de requêtes inhabituellement rapides, qui ont fini par modifier les coordonnées bancaires de plusieurs clients et télécharger des factures. Que l'attaque ait été menée à la main ou par un agent, la société doit évaluer le risque, notifier l'APD dans les 72 heures si le risque n'est pas improbable, informer les clients si le risque est élevé (un changement d'IBAN peut détourner des paiements) et, si elle relève de NIS2, adresser une alerte précoce au CCB dans les 24 heures.

**Comptes dormants, droits d'accès et délais**

L'AEPD recommande de réviser l'analyse de risques, les délais de réponse et la gestion des identités et des identifiants. Concrètement, une entreprise peut :

- vérifier que sa procédure de gestion des violations permet de tenir les 72 heures du RGPD, et les 24 heures de NIS2 si elle y est soumise, face à une attaque qui se déroule en quelques minutes ;
- supprimer les comptes dormants et de test, et limiter les droits des clés d'API et jetons d'accès à ce qui est strictement nécessaire ;
- appliquer la même discipline à ses propres agents d'IA : accès minimaux, journalisation de leurs actions, validation humaine pour les opérations sensibles ;
- mettre à jour, lorsqu'elle est requise, l'analyse d'impact relative à la protection des données (article 35 du RGPD) pour les traitements confiés à des agents.

L'AEPD a publié le 18 février 2026 des orientations sur l'IA agentique du point de vue de la protection des données, qui détaillent des mesures possibles pour les responsables et les sous-traitants.

Les droits des personnes touchées sont présentés dans le dossier {{< lien "/data-breach" >}}fuite de données{{< /lien >}}.

Le RGPD et NIS2 ne sont pas les seuls textes à prévoir des notifications ou à viser un logiciel doté d'agents : la [checklist « Logiciel avec IA »](/fr/checklist-ia/) présente les autres, avec l'autorité belge compétente lorsqu'elle est connue.

Pour vérifier une procédure de gestion des violations de données ou encadrer l'usage d'agents d'IA, contactez-nous.

*Source : AEPD, billet de blog du 14 septembre 2026, « Primera notificación de una brecha de datos personales causada por un ataque ejecutado mediante un agente de IA » ; règlement (UE) 2016/679, articles 4, 32 à 35 ; directive (UE) 2022/2555, article 23 ; loi du 26 avril 2024 établissant un cadre pour la cybersécurité des réseaux et des systèmes d'information d'intérêt général pour la sécurité publique.*
