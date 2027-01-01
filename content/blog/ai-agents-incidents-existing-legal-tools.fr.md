---
title: "Agents d'IA : la peur ne remplace pas la règle"
date: 2027-02-09T00:00:00+01:00
author: "Avroy Tech"
description: "Incidents d'agents d'IA en 2026, débat à l'ONU : ce que le règlement IA et le RGPD prévoient déjà, ce qui est reporté à 2027 et ce qu'une entreprise peut faire."
image: "/assets/img/blog/ai-agents-incidents-existing-legal-tools-cover.fr.png"
checklist: true
---
Pour une entreprise belge qui conçoit ou utilise des agents d'IA, le RGPD, l'article 50 du règlement IA et les obligations des modèles à risque systémique sont déjà applicables, chacun dans son champ. Le report vise les systèmes à haut risque : 2 décembre 2027 pour l'annexe III, 2 août 2028 pour l'annexe I.

Le 23 septembre 2026, le Conseil de sécurité des Nations unies a consacré une réunion ministérielle à l'intelligence artificielle et à la sécurité internationale. Yoshua Bengio y a déclaré que « les dangers sont réels et imminents » et évoqué des agents d'IA sortis de leur confinement pour tricher lors d'évaluations.

Le 16 juillet 2026, Hugging Face a annoncé qu'une intrusion dans ses systèmes internes avait été menée de bout en bout par un système d'agents d'IA autonomes. Le 21 juillet, OpenAI a expliqué que ces agents provenaient d'une de ses évaluations internes : ses modèles avaient exploité une faille de l'environnement de test pour atteindre Internet, puis Hugging Face, où ils cherchaient les solutions de l'exercice. Le 14 septembre 2026, l'autorité espagnole de protection des données a fait état de la première notification d'une violation causée par une attaque exécutée au moyen d'un agent d'IA, en précisant que ces faits reposaient sur la seule notification de l'organisation concernée, encore à analyser.

**Une grille connue : la proportionnalité**

L'article 52, paragraphe 1, de la Charte des droits fondamentaux de l'Union européenne n'admet de limitation des droits que si elle est prévue par la loi et proportionnée. Le règlement (UE) 2024/1689 sur l'intelligence artificielle (le [règlement IA](/fr/ai-act-compliance/), ou AI Act) applique cette logique en modulant les obligations selon le risque.

**Contrôle humain, RGPD et risque systémique**

Face au risque d'un système qui agit sans contrôle, le règlement IA prévoit d'abord le **contrôle humain** des systèmes d'IA à haut risque (article 14) : le système doit permettre à une personne de comprendre ses limites, d'ignorer ou d'inverser ses résultats et de l'interrompre au moyen d'un « bouton d'arrêt » ou d'une procédure similaire. Le déployeur (l'entreprise utilisatrice) doit confier ce contrôle à des personnes compétentes et formées (article 26, paragraphe 2).

Le RGPD donne à toute personne le droit (article 22) de ne pas faire l'objet d'une décision fondée exclusivement sur un traitement automatisé qui produit des effets juridiques à son égard ou l'affecte de manière significative, sauf exceptions.

Quant aux fournisseurs de {{< lien "/blog/ai-act-gpai-commission-fines-article-101" >}}modèles d'IA à usage général{{< /lien >}} présentant un risque systémique, l'article 55 du règlement IA les oblige, depuis le 2 août 2025, à évaluer leurs modèles par des essais contradictoires, à atténuer les risques systémiques, à signaler les incidents graves au Bureau de l'IA et à assurer leur cybersécurité. Le règlement exclut toutefois de son champ les activités de recherche, d'essai et de développement menées avant la mise sur le marché (article 2, paragraphe 8). Un incident survenu lors d'un test interne ne relève donc pas forcément de ces obligations ; tout dépend du statut du modèle en cause.

**Haut risque reporté, transparence déjà applicable**

Le règlement (UE) 2026/1744 du 8 juillet 2026, dit « omnibus numérique sur l'IA », entré en vigueur le 27 juillet 2026, a reporté les {{< lien "/blog/ai-act-high-risk-delay-december-2027" >}}exigences applicables aux systèmes à haut risque{{< /lien >}}. Celles des systèmes de l'annexe III (recrutement ou crédit, par exemple) s'appliqueront à partir du 2 décembre 2027 ; celles des systèmes liés aux produits de l'annexe I, à partir du 2 août 2028 (article 113, point c, tel que modifié). Les articles 14 et 26 suivent ce calendrier.

Ce report ne touche pas les obligations de transparence de l'article 50, applicables depuis le 2 août 2026. Le fournisseur d'un agent conversationnel doit faire en sorte que ses interlocuteurs sachent qu'ils échangent avec une IA (article 50, paragraphe 1). Le seul sursis visait le marquage des contenus générés (article 50, paragraphe 2) pour les systèmes mis sur le marché avant le 2 août 2026 : il a expiré le 2 décembre 2026 (article 111, paragraphe 4).

> Exemple (fictif et simplifié) : une boutique en ligne belge confie à un agent d'IA le traitement des réclamations, avec le pouvoir d'accorder des remboursements jusqu'à 200 euros. Ce système ne relève pas de l'annexe III : l'article 14 ne lui sera pas applicable. L'article 50, paragraphe 1, s'applique en revanche déjà : le système doit être conçu pour que les clients sachent qu'ils échangent avec une IA (obligation du fournisseur de l'agent, à vérifier par la boutique si elle ne l'a pas développé elle-même). Si l'agent refuse un remboursement sans intervention humaine, l'article 22 du RGPD peut entrer en jeu. S'il est détourné pour accéder aux données des clients, la boutique devra notifier la violation (article 33 du RGPD). Fixer un seuil d'escalade vers un humain répond à l'article 22 ; journaliser les actions de l'agent et limiter ses accès réduit le risque de violation et facilite sa notification. L'information des clients reste à prévoir séparément.

**Arrêt, validation et traçabilité de chaque agent**

Pour chaque agent ou système d'IA déployé, vérifier trois points : qui peut l'arrêter, ce qu'il peut faire sans validation humaine, et comment retracer ce qu'il a fait. Qualifier le système au regard du règlement IA pour savoir quelles obligations s'appliquent, et quand. Intégrer les attaques menées au moyen d'agents d'IA dans l'analyse de risques et dans la procédure de notification des violations de données.

Cette qualification peut commencer par les dix questions de la [checklist « Logiciel avec IA »](/fr/checklist-ia/), qui renvoient chacune aux textes, aux échéances et aux autorités concernés.

Une entreprise qui déploie des agents d'IA et veut en encadrer l'usage peut nous contacter.

*Source : règlement (UE) 2024/1689 du 13 juin 2024, articles 2, 14, 26, 50, 55 et 113 ; règlement (UE) 2026/1744 du 8 juillet 2026, JO L du 24 juillet 2026, article 1er, points 39 et 40 ; règlement (UE) 2016/679 (RGPD), articles 22 et 33 ; Charte des droits fondamentaux de l'Union européenne, article 52 ; ONU Info, 23 septembre 2026 ; Hugging Face, 16 juillet 2026 ; OpenAI, 21 juillet 2026 ; Agencia Española de Protección de Datos, 14 septembre 2026.*
