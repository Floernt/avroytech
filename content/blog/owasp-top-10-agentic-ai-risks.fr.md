---
draft: true
title: "Les dix risques des agents d'IA selon l'OWASP, et les obligations qu'ils touchent"
date: 2027-02-03T00:00:00+01:00
author: "Avroy Tech"
description: "Le Top 10 de l'OWASP pour les applications agentiques, rattaché au RGPD (art. 32), à NIS2, au Cyber Resilience Act et à l'AI Act : où sont les obligations."
image: "/assets/img/blog/owasp-top-10-agentic-ai-risks-cover.fr.png"
---
Le 9 décembre 2025, l'OWASP GenAI Security Project a publié le *Top 10 for Agentic Applications*, une liste de dix risques propres aux applications qui planifient et agissent par elles-mêmes. L'OWASP est une communauté de sécurité applicative : sa liste n'a aucune valeur juridique. Elle donne en revanche un vocabulaire commun pour décrire ce que des textes juridiques exigent en termes généraux, comme des mesures de sécurité « appropriées ». Un déployeur d'agents d'IA, qui doit déjà tenir compte de l'[AI Act](/fr/ai-act-compliance/) et du RGPD, peut s'en servir pour savoir où ses obligations s'appliquent concrètement.

**Les dix risques**

Les intitulés anglais sont ceux de l'OWASP ; la traduction est celle d'Avroy Tech.

| Code | Intitulé OWASP | En clair |
|---|---|---|
| ASI01 | Agent Goal Hijack | l'objectif de l'agent est détourné, par exemple par un contenu piégé qu'il lit |
| ASI02 | Tool Misuse | l'agent fait un usage abusif des outils auxquels il a accès |
| ASI03 | Identity & Privilege Abuse | abus d'identité et de privilèges |
| ASI04 | Agentic Supply Chain Vulnerabilities | faille dans un composant, un modèle ou un outil tiers |
| ASI05 | Unexpected Code Execution | exécution de code non prévue |
| ASI06 | Memory & Context Poisoning | corruption de la mémoire ou du contexte de l'agent |
| ASI07 | Insecure Inter-Agent Communication | échanges non sécurisés entre agents |
| ASI08 | Cascading Failures | une défaillance se propage d'agent en agent |
| ASI09 | Human-Agent Trust Exploitation | exploitation de la confiance que l'humain accorde à l'agent |
| ASI10 | Rogue Agents | agent compromis ou qui s'écarte de sa mission |

**Quatre textes, quatre portées**

Le RGPD s'applique dès qu'un agent traite des données personnelles. L'article 32, paragraphes 1 et 2, impose au responsable du traitement et au sous-traitant des mesures techniques et organisationnelles garantissant un niveau de sécurité adapté au risque, en tenant compte notamment de la destruction, de la perte, de l'altération ou de la divulgation non autorisée de données. En cas de violation, l'article 33 impose la notification à l'autorité de contrôle ({{< lien "/blog/ai-agent-data-breach-gdpr-notification" >}}voir le cas d'un agent d'IA{{< /lien >}}).

La directive (UE) 2022/2555 (NIS2), transposée en Belgique par la loi du 26 avril 2024 établissant un cadre pour la cybersécurité des réseaux et des systèmes d'information d'intérêt général pour la sécurité publique, ne vise que les entités essentielles et importantes. Celles-ci doivent prendre des mesures appropriées et proportionnées (article 21 de la directive ; article 30 de la loi belge), qui couvrent au moins la gestion des incidents, la continuité des activités, la sécurité de la chaîne d'approvisionnement, la cryptographie, le contrôle d'accès et la formation. L'organe de direction approuve ces mesures et répond de leur respect (article 31 de la loi belge). Les incidents significatifs se notifient en 24 heures (alerte précoce) puis 72 heures (article 35 de la loi belge).

Le règlement (UE) 2024/2847, dit Cyber Resilience Act (CRA), ne s'adresse pas à l'utilisateur d'un agent, mais au fabricant d'un produit comportant des éléments numériques, par exemple un logiciel vendu avec un agent intégré. Ses obligations de notification des vulnérabilités activement exploitées et des incidents graves (article 14) s'appliquent depuis le 11 septembre 2026 ; l'essentiel des autres dispositions, à partir du 11 décembre 2027.

L'AI Act, enfin, contient des exigences de sécurité et de contrôle, mais la plupart ne visent que les systèmes à haut risque. Le règlement (UE) 2026/1744 a reporté leur application au {{< lien "/blog/ai-act-high-risk-delay-december-2027" >}}2 décembre 2027 pour l'annexe III et au 2 août 2028 pour l'annexe I{{< /lien >}}. L'article 15, paragraphe 5, impose à ces systèmes de résister aux tentatives de tiers non autorisés d'altérer leur utilisation en exploitant leurs vulnérabilités, y compris par l'empoisonnement de données ou des exemples contradictoires. L'article 14, paragraphe 4, point b), veut que les personnes chargées du contrôle humain restent conscientes de la tendance à se fier automatiquement aux résultats du système (« biais d'automatisation »), et le point e) prévoit la possibilité de l'interrompre. L'obligation de maîtrise de l'IA de l'article 4, elle, s'applique déjà à tout déployeur.

**Où chaque risque rencontre une obligation**

Cette correspondance, par nature simplifiée, donne les points de contact les plus directs.

- **ASI01 et ASI06** (détournement, empoisonnement) : l'article 32 du RGPD si des données personnelles peuvent être exfiltrées ou altérées ; l'article 15, paragraphe 5, de l'AI Act pour un système à haut risque.
- **ASI02, ASI03 et ASI05** (outils, privilèges, code) : le contrôle d'accès et la gestion des actifs de NIS2 (article 21, paragraphe 2, points i) et e), de la directive), et la sécurité du traitement de l'article 32 du RGPD. Les principes en cours d'élaboration au NIST sur l'{{< lien "/blog/ai-agent-identity-authorisation-nist" >}}identité et les autorisations des agents{{< /lien >}} touchent ces trois risques.
- **ASI04** (chaîne d'approvisionnement) : la sécurité de la chaîne d'approvisionnement de NIS2 (article 21, paragraphe 2, point d)) ; pour un fabricant, le CRA.
- **ASI07 et ASI08** (communications et cascades) : le chiffrement, la gestion des incidents et la continuité de NIS2 (article 21, paragraphe 2, points h), b) et c)) ; la résilience aux défaillances de l'article 15, paragraphe 4, de l'AI Act pour le haut risque.
- **ASI09** (confiance de l'humain) : l'article 14, paragraphe 4, point b), de l'AI Act pour le haut risque ; la formation, au titre de l'article 4 de l'AI Act et de NIS2.
- **ASI10** (agent compromis) : la gestion et la notification des incidents (NIS2 ; article 33 du RGPD) et la capacité d'interrompre l'agent.

Cette correspondance ne dit pas qu'un risque OWASP déclenche automatiquement une obligation : tout dépend du statut de l'entreprise (entité NIS2 ou non), de la nature des données traitées et de la classification du système.

> Exemple (fictif et simplifié) : une société belge de comptabilité, entité importante au sens de NIS2, confie à un agent la lecture de courriels fournisseurs et la préparation de paiements. Un courriel piégé contient des instructions cachées (ASI01) : l'agent, qui dispose de droits étendus sur la comptabilité (ASI03), prépare un virement vers un compte frauduleux et transmet des factures de clients. La société doit apprécier une violation de données (RGPD, articles 32 et 33) et un incident possiblement significatif (alerte précoce dans les 24 heures). La limitation des droits de l'agent, la validation humaine des paiements et la journalisation de ses actions auraient réduit le dommage et facilité les notifications. Le système ne serait pas à haut risque : l'AI Act n'impose ici que l'article 4.

**En pratique**

Pour chaque agent déployé, croiser les dix risques avec son périmètre : données personnelles accessibles, outils connectés, droits d'écriture, composants tiers. Réduire les droits de l'agent à ce que sa mission exige, faire valider par un humain les actions externes ou irréversibles, conserver les traces de ce que l'agent a fait et prévoir comment l'interrompre. Vérifier si l'entreprise est une entité NIS2 et si elle fabrique un produit au sens du CRA. Former les personnes qui contrôlent l'agent à ne pas valider par réflexe.

**Ce qu'il faut retenir**

Le Top 10 de l'OWASP n'est pas une norme juridique : il décrit des risques que le RGPD (article 32), NIS2 (loi du 26 avril 2024), le CRA (notification depuis le 11 septembre 2026) et, pour le haut risque, l'AI Act (à partir du 2 décembre 2027) obligent déjà ou bientôt à maîtriser. Le cadre d'ensemble est exposé dans {{< lien "/blog/ai-agents-governance-company" >}}l'article consacré à la gouvernance des agents d'IA{{< /lien >}}.

Une entreprise qui déploie des agents d'IA ayant accès à des données ou à des outils peut nous [contacter](/fr/ai-act-compliance/#contact) pour cartographier ces risques.

*Source : OWASP GenAI Security Project, Top 10 for Agentic Applications, 9 décembre 2025 ; règlement (UE) 2016/679, articles 32 et 33 ; directive (UE) 2022/2555, articles 21 et 23 ; loi belge du 26 avril 2024 établissant un cadre pour la cybersécurité des réseaux et des systèmes d'information d'intérêt général pour la sécurité publique, articles 30, 31 et 35 ; règlement (UE) 2024/2847, articles 14 et 71 ; règlement (UE) 2024/1689, articles 4, 14 et 15, tel que modifié par le règlement (UE) 2026/1744.*
