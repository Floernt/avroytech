---
title: "Le cadre singapourien pour l'IA agentique : ce qu'une entreprise européenne peut en reprendre"
seoTitle: "Agents d'IA : le cadre de gouvernance de Singapour"
date: 2027-01-20T00:00:00+01:00
author: "Avroy Tech"
description: "Le cadre de l'IMDA de Singapour pour l'IA agentique, en quatre dimensions : ce qu'il recommande, et ce qu'une entreprise belge peut en reprendre face au règlement IA."
image: "/assets/img/blog/singapore-agentic-ai-governance-framework-cover.fr.png"
checklist: true
---
Le cadre de Singapour pour les agents d'IA n'a pas de force obligatoire en Belgique, mais une entreprise peut s'en inspirer. Pour le contrôle humain et la journalisation, le [règlement IA](/fr/ai-act-compliance/) n'exige des mesures comparables que des systèmes à haut risque, à partir du 2 décembre 2027 pour l'annexe III.

Le 22 janvier 2026, à Davos, l'Infocomm Media Development Authority (IMDA) de Singapour a lancé un *Model AI Governance Framework for Agentic AI*. La version 1.5, publiée le 20 mai 2026 et mise à jour le 5 juin 2026, ajoute notamment les risques systémiques et multi-agents, des pratiques contre le biais d'automatisation et un développement sur la perte de savoir-faire. Ce texte n'est pas une loi : il rassemble des bonnes pratiques pour les organisations qui développent des agents d'IA ou utilisent des solutions agentiques de tiers. L'article [Gouverner les agents d'IA en entreprise](/fr/blog/ai-agents-governance-company/) situe ce cadre parmi les autres référentiels.

**Les quatre dimensions du cadre**

La première dimension consiste à évaluer et à délimiter les risques en amont. Le cadre retient, comme facteurs d'impact, le domaine d'emploi, l'accès aux données sensibles et aux systèmes externes, l'étendue des actions possibles et leur réversibilité : un agent qui envoie des courriels à des tiers est plus difficile à rattraper qu'un agent qui replanifie une réunion.

La deuxième vise une responsabilité humaine effective : l'organisation qui déploie un agent, et les personnes qui le supervisent, restent responsables de ses actions. Le cadre recommande des points de validation humaine pour les actions à fort enjeu ou irréversibles (suppression de données, envoi de communications, paiements) et un audit régulier de l'efficacité de cette supervision.

La troisième porte sur les contrôles techniques, de la conception au suivi après déploiement : contrôles d'accès, garde-fous, journalisation, tests, surveillance continue. La quatrième concerne les utilisateurs, qui doivent savoir ce que l'agent peut faire, à quelles données il accède et quelles sont leurs responsabilités, avec une formation pour ceux qui l'intègrent à leur travail. Les quatre dimensions forment un processus itératif : une anomalie détectée conduit à réévaluer les étapes précédentes.

**Biais d'automatisation et validation de pure forme**

Le cadre traite du biais d'automatisation, la tendance à trop se fier à un système automatisé, surtout lorsqu'il a bien fonctionné jusque-là. Exiger d'un humain qu'il valide en continu les actions d'un agent peut y conduire, ainsi qu'à la lassitude face aux alertes. Le cadre propose donc de mesurer l'effectivité du contrôle : un faible taux de refus ou de modification des actions de l'agent peut révéler une validation de pure forme, et un temps de réponse très court un biais d'automatisation ou une fatigue de relecture. Il demande aussi que les superviseurs aient l'expertise nécessaire pour juger ce que fait l'agent.

Le règlement IA y fait écho pour les systèmes à haut risque. L'article 14, paragraphe 4, point b), prévoit que les mesures de contrôle humain permettent à la personne qui l'exerce de rester consciente de la tendance à se fier automatiquement ou excessivement aux résultats du système (le « biais d'automatisation »). L'article 26, paragraphe 2, impose au déployeur de confier ce contrôle à des personnes ayant la compétence, la formation et l'autorité nécessaires.

**La perte de savoir-faire**

Lorsque des agents reprennent les tâches d'entrée de carrière, qui servaient aussi à former les nouveaux collaborateurs, les utilisateurs peuvent perdre la maîtrise des opérations de base. Le cadre y voit un risque de continuité d'activité : en cas de panne de l'agent, plus personne ne sait exécuter à la main un processus critique. Il recommande d'identifier les compétences de base de chaque fonction et de prévoir la formation et l'exposition au travail qui les maintiennent.

**Formation pour tous, contrôle pour le haut risque**

L'article 4 du règlement IA, tel que réécrit par le règlement (UE) 2026/1744, impose aux fournisseurs et aux déployeurs de {{< lien "/blog/ai-act-article-4-ai-literacy-omnibus" >}}prendre des mesures pour favoriser la maîtrise de l'IA{{< /lien >}} de leur personnel : la formation des utilisateurs, quatrième dimension du cadre, s'y rattache. Les articles 12 (journalisation), 14 (contrôle humain) et 26 (obligations des déployeurs) ne visent en revanche que les systèmes à haut risque. Au 13 décembre 2026, ils s'appliquent à partir du 2 décembre 2027 pour ceux de l'annexe III et du 2 août 2028 pour ceux de l'annexe I, comme le détaille {{< lien "/blog/ai-act-high-risk-delay-december-2027" >}}l'article consacré au report{{< /lien >}}. Un agent qui trie des candidatures relève de cette catégorie ; un agent qui prépare des brouillons de courriels n'en relève en principe pas, et le cadre de l'IMDA reste alors une source d'inspiration, non une obligation. Sur l'identité et les autorisations des agents, voir aussi {{< lien "/blog/ai-agent-identity-authorisation-nist" >}}l'article consacré aux travaux du NIST{{< /lien >}}.

> Exemple (fictif et simplifié) : une société belge de distribution confie à un agent le traitement des demandes de remboursement. Elle fixe par écrit un seuil au-delà duquel un gestionnaire doit valider, et relève chaque mois la proportion de décisions de l'agent que les gestionnaires modifient. Si ce taux tombe presque à zéro et que les validations prennent quelques secondes, elle y voit un signal d'alerte et réexamine le dispositif. Elle conserve aussi une procédure manuelle, que l'équipe applique quelques jours par an, pour que le service puisse fonctionner sans l'agent.

**Seuils écrits et fonctionnement sans l'agent**

Fixer par écrit, pour chaque agent, ce qu'il peut faire seul, ce qui requiert une validation humaine et ce qui lui est interdit. Mesurer l'effectivité de la validation plutôt que la présumer. Prévoir un mode dégradé pour les processus critiques. Déterminer si l'agent relève d'un système à haut risque, ce qui fixe les obligations du règlement IA et leur date. Les règles déjà applicables en cas d'incident figurent dans {{< lien "/blog/ai-agents-incidents-existing-legal-tools" >}}l'article sur les outils juridiques existants{{< /lien >}}.

Le cadre de Singapour ne dit rien des obligations européennes. Pour un agent proposé en Belgique, la [checklist « Logiciel avec IA »](/fr/checklist-ia/) aide à les identifier.

Une entreprise qui déploie des agents d'IA et souhaite en encadrer la supervision peut [nous contacter](/fr/ai-act-compliance/#contact).

*Source : IMDA (Singapour), Model AI Governance Framework for Agentic AI, version 1.5, publiée le 20 mai 2026 et mise à jour le 5 juin 2026 ; communiqué de l'IMDA du 22 janvier 2026 ; règlement (UE) 2024/1689 du 13 juin 2024, articles 4, 12, 14, 26 et 113 ; règlement (UE) 2026/1744 du 8 juillet 2026, JO L du 24 juillet 2026.*
