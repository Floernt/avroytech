---
title: "Les dix risques des agents d'IA selon l'OWASP, et les obligations qu'ils touchent"
seoTitle: "OWASP Top 10 agents d'IA : risques et obligations"
date: 2027-02-03T00:00:00+01:00
author: "Avroy Tech"
description: "Le Top 10 de l'OWASP pour les applications agentiques, rattaché au RGPD (art. 32), à NIS2, au Cyber Resilience Act et au règlement IA : où sont les obligations."
image: "/assets/img/blog/owasp-top-10-agentic-ai-risks-cover.fr.png"
checklist: true
---
Le Top 10 de l'OWASP pour les agents d'IA n'est pas une norme juridique. Il décrit des risques que plusieurs textes obligent à maîtriser, selon les données traitées et le statut de l'entreprise : le RGPD, NIS2, le Cyber Resilience Act et, pour les systèmes à haut risque de l'annexe III, le règlement IA à partir du 2 décembre 2027.

Le 9 décembre 2025, l'OWASP GenAI Security Project a publié le *Top 10 for Agentic Applications*, une liste de dix risques propres aux applications qui planifient et agissent par elles-mêmes. L'OWASP est une communauté de sécurité applicative. Sa liste donne un vocabulaire commun pour décrire ce que des textes exigent en termes généraux, comme des mesures de sécurité « appropriées ». Un déployeur d'agents d'IA, déjà tenu de composer avec le [règlement IA](/fr/ai-act-compliance/) et le RGPD, peut s'en servir pour situer ses obligations.

**Dix intitulés, de ASI01 à ASI10**

Les intitulés anglais sont ceux de la page de la liste sur le site de l'OWASP ; les précisions en français sont d'Avroy Tech.

| Code | Intitulé OWASP | En clair |
|---|---|---|
| ASI01 | Agent Goal Hijack | objectif détourné, par exemple par un contenu piégé |
| ASI02 | Tool Misuse and Exploitation | usage abusif des outils accessibles |
| ASI03 | Identity and Privilege Abuse | abus d'identités et de privilèges |
| ASI04 | Agentic Supply Chain Vulnerabilities | faille dans un composant, un modèle ou un outil tiers |
| ASI05 | Unexpected Code Execution (RCE) | exécution de code non prévue |
| ASI06 | Memory & Context Poisoning | corruption de la mémoire ou du contexte |
| ASI07 | Insecure Inter-Agent Communication | échanges non sécurisés entre agents |
| ASI08 | Cascading Failures | défaillance qui se propage d'agent en agent |
| ASI09 | Human-Agent Trust Exploitation | exploitation de la confiance de l'humain |
| ASI10 | Rogue Agents | agent compromis ou écarté de sa mission |

**Quatre textes, quatre portées**

Le RGPD s'applique dès qu'un agent traite des données personnelles. L'article 32, paragraphes 1 et 2, impose au responsable du traitement et au sous-traitant des mesures techniques et organisationnelles garantissant un niveau de sécurité adapté au risque, notamment contre la destruction, la perte, l'altération ou la divulgation non autorisée de données. En cas de violation, l'article 33 impose la notification à l'autorité de contrôle ({{< lien "/blog/ai-agent-data-breach-gdpr-notification" >}}voir le cas d'un agent d'IA{{< /lien >}}).

La directive (UE) 2022/2555 (NIS2), transposée en Belgique par la loi du 26 avril 2024 établissant un cadre pour la cybersécurité des réseaux et des systèmes d'information d'intérêt général pour la sécurité publique, ne vise que les entités essentielles et importantes. Celles-ci prennent des mesures appropriées et proportionnées (article 21 de la directive ; article 30 de la loi belge) couvrant au moins la gestion des incidents, la continuité, la chaîne d'approvisionnement, la cryptographie et le contrôle d'accès. L'organe de direction les approuve et en répond (article 31 de la loi belge). Les incidents significatifs se notifient en 24 heures (alerte précoce) puis 72 heures (article 35).

Le règlement (UE) 2024/2847, dit Cyber Resilience Act (CRA), vise le fabricant d'un produit comportant des éléments numériques, par exemple un logiciel vendu avec un agent intégré, et non l'utilisateur d'un agent. Un agent fourni seulement comme service en ligne n'est pas forcément un tel produit. Les obligations de notification des vulnérabilités activement exploitées et des incidents graves (article 14) s'appliquent depuis le 11 septembre 2026 ; l'essentiel du reste, à partir du 11 décembre 2027.

Le règlement IA contient enfin des exigences de sécurité et de contrôle, mais la plupart ne visent que les systèmes à haut risque, reportés au {{< lien "/blog/ai-act-high-risk-delay-december-2027" >}}2 décembre 2027 (annexe III) et au 2 août 2028 (annexe I){{< /lien >}} par le règlement (UE) 2026/1744. L'article 15, paragraphe 5, demande à ces systèmes de résister aux tentatives de tiers non autorisés d'altérer leur utilisation en exploitant leurs vulnérabilités, y compris par l'empoisonnement de données. L'article 14, paragraphe 4, point b), veut que les personnes chargées du contrôle humain restent conscientes de la tendance à se fier automatiquement aux résultats (« biais d'automatisation ») ; le point e) prévoit la possibilité d'interrompre le système. Ce sont des exigences de conception, dont le respect incombe au fournisseur ; le déployeur a ses propres obligations à l'article 26. Les mesures de {{< lien "/blog/ai-act-article-4-ai-literacy-omnibus" >}}maîtrise de l'IA de l'article 4{{< /lien >}} concernent déjà tout déployeur.

**Correspondance entre risques et obligations**

Cette correspondance, par nature simplifiée, donne les points de contact les plus directs.

- **ASI01 et ASI06** (détournement, empoisonnement) : l'article 32 du RGPD si des données personnelles peuvent être exfiltrées ou altérées ; l'article 15, paragraphe 5, du règlement IA pour un système à haut risque.
- **ASI02, ASI03 et ASI05** (outils, privilèges, code) : le contrôle d'accès et la gestion des actifs de NIS2 (article 21, paragraphe 2, point i)), la sécurité de l'acquisition, du développement et de la maintenance, vulnérabilités comprises (point e)), et l'article 32 du RGPD. Les principes en cours d'élaboration au NIST sur l'{{< lien "/blog/ai-agent-identity-authorisation-nist" >}}identité et les autorisations des agents{{< /lien >}} touchent ces trois risques.
- **ASI04** (chaîne d'approvisionnement) : NIS2 (article 21, paragraphe 2, point d)) ; pour un fabricant, le CRA.
- **ASI07 et ASI08** (communications, cascades) : chiffrement, gestion des incidents et continuité de NIS2 (article 21, paragraphe 2, points h), b) et c)) ; article 15, paragraphe 4, du règlement IA pour le haut risque.
- **ASI09** (confiance de l'humain) : article 14, paragraphe 4, point b), du règlement IA pour le haut risque ; les mesures de maîtrise de l'IA de l'article 4.
- **ASI10** (agent compromis) : gestion et notification des incidents (NIS2 ; article 33 du RGPD) et capacité d'interrompre l'agent.

Un risque OWASP ne déclenche pas automatiquement une obligation : tout dépend du statut de l'entreprise (entité NIS2 ou non), des données traitées et de la classification du système.

> Exemple (fictif et simplifié) : une entreprise belge de production alimentaire, entité importante au sens de NIS2 (annexe II), confie à un agent la lecture des courriels fournisseurs et la préparation des paiements. Un courriel piégé contient des instructions cachées (ASI01) : l'agent, dont les droits sont étendus (ASI03), prépare un virement vers un compte frauduleux et transmet des factures de clients. L'entreprise doit apprécier une violation de données (RGPD, articles 32 et 33) et un incident possiblement significatif (alerte précoce dans les 24 heures). Des droits limités, une validation humaine des paiements et la journalisation des actions auraient réduit le dommage et facilité les notifications. Le système n'est pas à haut risque : le règlement IA n'impose ici que l'article 4.

**Périmètre de l'agent et statut de l'entreprise**

Pour chaque agent, croiser les dix risques avec son périmètre : données personnelles accessibles, outils connectés, droits d'écriture, composants tiers. Réduire ses droits à ce que sa mission exige, faire valider par un humain les actions externes ou irréversibles, conserver les traces de ses actions et prévoir comment l'interrompre. Vérifier si l'entreprise est une entité NIS2 et si elle fabrique un produit au sens du CRA. Sensibiliser les personnes qui contrôlent l'agent au risque de valider par réflexe. Le cadre d'ensemble figure dans {{< lien "/blog/ai-agents-governance-company" >}}l'article consacré à la gouvernance des agents d'IA{{< /lien >}}.

Le statut de l'entreprise et celui de ses clients déterminent si NIS2, DORA ou le CRA s'ajoutent au règlement IA. Les dix questions de la [checklist « Logiciel avec IA »](/fr/checklist-ia/) permettent de le vérifier.

Une entreprise qui déploie des agents d'IA ayant accès à des données ou à des outils peut nous [contacter](/fr/ai-act-compliance/#contact) pour cartographier ces risques.

*Source : OWASP GenAI Security Project, Top 10 for Agentic Applications, 9 décembre 2025 ; règlement (UE) 2016/679, articles 32 et 33 ; directive (UE) 2022/2555, articles 21 et 23 ; loi belge du 26 avril 2024 établissant un cadre pour la cybersécurité des réseaux et des systèmes d'information d'intérêt général pour la sécurité publique, articles 30, 31 et 35 ; règlement (UE) 2024/2847, articles 14 et 71 ; règlement (UE) 2024/1689, articles 4, 14, 15 et 26, tel que modifié par le règlement (UE) 2026/1744.*
