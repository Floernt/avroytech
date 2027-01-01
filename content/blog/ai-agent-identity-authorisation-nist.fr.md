---
title: "Identité et autorisations des agents d'IA : les principes en cours d'élaboration au NIST"
seoTitle: "Identité et autorisations des agents d'IA : les principes du NIST"
date: 2027-01-27T00:00:00+01:00
author: "Avroy Tech"
description: "Le NIST a publié en octobre 2026 dix principes proposés pour l'identité des agents d'IA. Ce qu'ils disent, ce qu'ils ne sont pas, et le lien avec le règlement IA."
image: "/assets/img/blog/ai-agent-identity-authorisation-nist-cover.fr.png"
checklist: true
---
Les dix principes publiés par le NIST pour l'identité des agents d'IA sont une proposition initiale, non une norme. Leur idée centrale, une identité distincte et des pouvoirs qui ne font que décroître le long de la chaîne de délégation, peut s'appliquer dès aujourd'hui à un agent déployé en Belgique.

Le 27 octobre 2026, le National Institute of Standards and Technology (NIST) américain a publié sur son blog consacré à la cybersécurité un texte intitulé « Design Tenets for Agent Identity Management Systems ». Ses quatre auteurs viennent de plusieurs services du NIST, dont le National Cybersecurity Center of Excellence (NCCoE), le centre qui met à l'épreuve des solutions de sécurité avec des partenaires industriels, et de l'organisme MITRE. Le texte propose dix principes de conception pour gérer l'identité et les autorisations des agents d'IA. Pour une entreprise belge qui commence à déployer des agents, il offre un vocabulaire précis, que l'on peut rapprocher des obligations du [règlement IA](/fr/ai-act-compliance/) sans les confondre avec elles.

**Une proposition initiale, sans valeur de norme**

Le point de départ est une note conceptuelle du NCCoE de février 2026, « Accelerating the Adoption of Software and AI Agent Identity and Authorization », qui a recueilli plus de 600 réponses. Les dix principes en découlent. Leurs auteurs les présentent comme un ensemble initial et proposé, un point de départ à appliquer selon le risque, et reconnaissent que les normes et technologies actuelles ne les satisfont pas toutes. Ils serviront de repères pour les démonstrations que le NCCoE prévoit sur l'identité des agents.

Il ne s'agit donc ni d'une norme, ni d'une règle de droit, ni d'un texte européen. Selon le résumé des commentaires publié par le NCCoE, celui-ci prévoit de diffuser ensuite un projet de description de projet, ouvert à commentaires, avant de passer aux démonstrations. Un billet de blog ne lie personne ; son intérêt tient à la netteté des distinctions.

**Dix principes en trois groupes**

*Identité et délégation.* Chaque agent reçoit une identité vérifiable, distincte de celle des personnes et des comptes de service, et reste lié à la personne ou à l'organisation à l'origine de sa tâche. Lorsqu'un agent confie une partie de sa mission à un sous-agent, les pouvoirs ne peuvent que diminuer, jamais augmenter.

*Autorisations.* Un agent ne détient aucun droit permanent lorsqu'il est inactif. Il reçoit le minimum nécessaire à la tâche, pour une durée limitée, et chaque action est contrôlée au moment où elle est tentée, de sorte que l'accès peut être révoqué. Le NIST propose aussi que l'auteur de la tâche émette des « mandats » signés, qui fixent le résultat voulu et les limites, et que des seuils de risque renvoient certaines actions à un humain disposant du contexte pour décider. Le mot « mandat » est employé ici au sens technique, et non au sens du droit belge, que l'on examine dans un autre article de cette série.

*Architecture et preuve.* Le système qui décide de ce que l'agent tente doit être séparé de celui qui décide de ce qu'il est autorisé à faire, et les décisions d'accès reposent d'abord sur des mécanismes déterministes : un signal probabiliste peut les éclairer, il ne les tranche pas. Un suivi continu détecte les dérives, et un enregistrement horodaté, inaltérable et tenu indépendamment de l'agent conserve l'identité, l'intention déléguée et les actions.

**Rapprochements avec le règlement IA et le RGPD**

Ces principes ne correspondent pas article par article au règlement IA, et plusieurs de ses dispositions pertinentes ne visent que les systèmes à haut risque, dont les exigences s'appliqueront, pour l'annexe III, à partir du 2 décembre 2027 (règlement (UE) 2026/1744). L'article 12 du règlement (UE) 2024/1689 impose à ces systèmes de permettre l'enregistrement automatique d'événements ; l'article 14 prévoit un contrôle humain, y compris la conscience du biais d'automatisation (paragraphe 4, point b) ; l'article 26, paragraphe 6, oblige le déployeur à conserver les journaux qu'il contrôle pendant au moins six mois, sauf disposition contraire du droit de l'Union ou du droit national. Pour les autres agents, l'obligation de sécuriser le traitement de données personnelles (article 32 du RGPD) et l'obligation de prendre des mesures pour favoriser la maîtrise de l'IA (article 4 du règlement IA, tel que modifié par le règlement 2026/1744) restent les points d'appui, sans exiger d'identité distincte par agent. La préoccupation du NIST pour les approbations données par habitude rejoint le [cadre singapourien pour l'IA agentique](/fr/blog/singapore-agentic-ai-governance-framework/), qui insiste lui aussi sur la supervision effective.

> Exemple (fictif et simplifié) : une société belge confie à un agent d'achat le renouvellement de fournitures auprès de ses fournisseurs habituels. L'agent utilise le compte d'un acheteur, avec tous ses droits, et délègue la comparaison de prix à un sous-agent qui hérite du même accès. Il passe une commande hors budget. Le journal indique « l'acheteur » comme auteur, sans distinguer ce que l'acheteur a fait de ce que l'agent a fait. Selon les principes du NIST, l'agent aurait disposé d'une identité propre, d'un accès limité au catalogue et à un plafond de commande, d'un accès réduit pour le sous-agent, et d'un renvoi vers un humain au-delà du plafond. La question de savoir si la société est engagée envers le fournisseur relève d'une autre analyse, abordée {{< lien "/blog/ai-agent-acts-binding-company-belgian-law" >}}dans un article distinct{{< /lien >}}.

**Comptes propres, accès limités, journaux protégés**

Pour chaque agent déployé, vérifier s'il agit sous un compte qui lui est propre ou sous celui d'une personne ; lister ce qu'il peut faire et lui retirer le reste ; limiter la durée de ses accès et savoir les révoquer ; fixer les actions qui exigent une validation humaine, avec le contexte nécessaire pour en juger ; conserver des journaux que l'agent ne peut pas modifier. Le cadre général de gouvernance est exposé dans l'[article consacré à la gouvernance des agents en entreprise](/fr/blog/ai-agents-governance-company/).

Ces principes sont techniques. Les textes européens et belges qui peuvent viser le logiciel dans lequel l'agent fonctionne sont recensés dans la [checklist « Logiciel avec IA »](/fr/checklist-ia/).

Une entreprise qui déploie des agents d'IA et veut en encadrer les accès peut [nous contacter](/fr/ai-act-compliance/#contact).

*Source : NIST, Cybersecurity Insights, « Design Tenets for Agent Identity Management Systems », 27 octobre 2026 (https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems) ; NCCoE, résumé des commentaires sur la note conceptuelle (https://pages.nist.gov/nccoe-ai-identity/summary-of-comments.html) ; règlement (UE) 2024/1689, articles 4, 12, 14 et 26 ; règlement (UE) 2026/1744 ; règlement (UE) 2016/679, article 32.*
