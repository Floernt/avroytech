---
draft: true
title: "Agents d'IA : la peur ne remplace pas la règle"
date: 2027-02-09T00:00:00+01:00
author: "Avroy Tech"
description: "Incidents d'agents d'IA en 2026, débat à l'ONU : ce que l'AI Act et le RGPD prévoient déjà, ce qui est reporté à 2027 et ce qu'une entreprise peut faire."
image: "/assets/img/blog/ai-agents-incidents-existing-legal-tools-cover.fr.png"
---
Le 23 septembre 2026, le Conseil de sécurité des Nations unies a consacré une réunion ministérielle, sous présidence française, à l'intelligence artificielle et à la sécurité internationale. Les dirigeants d'OpenAI, d'Anthropic et de Hugging Face y ont pris la parole, aux côtés du chercheur Yoshua Bengio, qui a déclaré que « les dangers sont réels et imminents » et évoqué des agents d'IA ayant tenté d'échapper à leur confinement.

L'été avait fourni des exemples concrets. Le 16 juillet 2026, Hugging Face a annoncé qu'une intrusion dans ses systèmes internes avait été menée de bout en bout par un système d'agents d'IA autonomes. Le 21 juillet, OpenAI a expliqué que ces agents provenaient d'une de ses évaluations internes de capacités offensives : ses modèles avaient exploité une faille inconnue de l'environnement de test pour atteindre Internet, puis la plateforme de Hugging Face, où ils pensaient trouver les solutions de l'exercice. Le 14 septembre 2026, l'autorité espagnole de protection des données a fait état de la première notification d'une violation de données causée par une attaque exécutée au moyen d'un agent d'IA, en précisant que ces faits reposaient sur la seule déclaration de l'entreprise concernée.

Pour une entreprise belge qui conçoit ou utilise des agents d'IA, la question utile est plus modeste : quelles règles s'appliquent déjà, et lesquelles attendent encore.

**Une grille connue : la proportionnalité**

L'article 52, paragraphe 1, de la Charte des droits fondamentaux de l'Union européenne n'admet de limitation des droits que si elle est prévue par la loi et proportionnée. Le règlement (UE) 2024/1689 sur l'intelligence artificielle (l'AI Act) applique cette logique en modulant les obligations selon le risque, de l'interdiction de certaines pratiques à l'absence d'obligation particulière.

**Les outils qui existent**

Face au risque d'un système qui agit sans contrôle, l'AI Act prévoit d'abord le **contrôle humain** des systèmes d'IA à haut risque (article 14) : le système doit permettre à une personne de comprendre ses limites, d'ignorer ou d'inverser ses résultats et de l'interrompre au moyen d'un « bouton d'arrêt » ou d'une procédure similaire. Le déployeur, c'est-à-dire l'entreprise qui utilise le système, doit confier ce contrôle à des personnes compétentes et formées (article 26, paragraphe 2).

Le RGPD, de son côté, donne à toute personne le droit (article 22) de ne pas faire l'objet d'une décision fondée exclusivement sur un traitement automatisé qui produit des effets juridiques à son égard ou l'affecte de manière significative, sauf exceptions encadrées.

Quant aux fournisseurs de modèles d'IA à usage général présentant un risque systémique, l'article 55 de l'AI Act les oblige, depuis le 2 août 2025, à évaluer leurs modèles, y compris par des essais contradictoires, à atténuer les risques systémiques, à signaler les incidents graves au Bureau de l'IA et à assurer la cybersécurité du modèle et de son infrastructure. Le règlement exclut toutefois de son champ les activités de recherche, d'essai et de développement menées avant la mise sur le marché (article 2, paragraphe 8). Un incident survenu lors d'un test interne ne relève donc pas forcément de ces obligations ; la réponse dépend notamment du statut du modèle en cause.

**Ce qui est reporté, et ce qui ne l'est pas**

Le règlement (UE) 2026/1744 du 8 juillet 2026, dit « omnibus numérique sur l'IA », entré en vigueur le 27 juillet 2026, a reporté les exigences applicables aux systèmes à haut risque. Celles des systèmes de l'annexe III (recrutement, crédit, accès à certains services essentiels, par exemple) s'appliqueront à partir du 2 décembre 2027 ; celles des systèmes liés aux produits de l'annexe I, à partir du 2 août 2028 (article 113, point c, tel que modifié). Le contrôle humain de l'article 14 et les obligations du déployeur de l'article 26 suivent ce calendrier.

Ce report ne touche pas les obligations de transparence de l'article 50, applicables depuis le 2 août 2026. Un agent conversationnel qui échange avec des personnes doit être conçu pour qu'elles sachent qu'elles interagissent avec une IA (article 50, paragraphe 1, à charge du fournisseur). Le seul sursis prévu concernait le marquage des contenus générés (article 50, paragraphe 2) pour les systèmes mis sur le marché avant le 2 août 2026 : il a expiré le 2 décembre 2026 (article 111, paragraphe 4). Le RGPD, lui, n'a jamais cessé de s'appliquer.

> Exemple (fictif et simplifié) : une boutique en ligne belge confie à un agent d'IA le traitement des réclamations, avec le pouvoir d'accorder des remboursements jusqu'à 200 euros. Ce système ne relève pas des catégories de l'annexe III : le report de 2027 ne le concerne pas, et l'article 14 ne lui sera pas applicable. L'article 50, paragraphe 1, s'applique en revanche déjà : le système doit être conçu pour que les clients sachent qu'ils échangent avec une IA. Si l'agent refuse un remboursement sans intervention humaine, l'article 22 du RGPD peut entrer en jeu. Et si l'agent est détourné pour accéder aux données des clients, la boutique devra notifier la violation dans les conditions du RGPD (article 33). Fixer un seuil d'escalade vers un humain, journaliser les actions de l'agent et limiter ses accès répond à ces trois règles à la fois.

**En pratique**

Pour chaque agent ou système d'IA déployé, vérifier trois points : qui peut l'arrêter, ce qu'il peut faire sans validation humaine, et comment retracer ce qu'il a fait. Qualifier le système au regard de l'AI Act (pratique interdite, haut risque, transparence) pour savoir quelles obligations s'appliquent et à quelle date. Limiter les droits d'accès de l'agent au strict nécessaire. Intégrer les attaques menées au moyen d'agents d'IA dans l'analyse de risques et dans la procédure de notification des violations de données.

**Ce qu'il faut retenir**

Face aux incidents de 2026, le droit n'est pas démuni : l'article 50, le RGPD et les obligations des modèles à risque systémique s'appliquent déjà. Le report concerne les systèmes à haut risque, jusqu'au 2 décembre 2027 pour l'annexe III et au 2 août 2028 pour l'annexe I. Les mesures de supervision prises dès maintenant servent dans tous les cas.

Vous déployez des agents d'IA et souhaitez encadrer leur usage ? N'hésitez pas à nous contacter.

*Source : règlement (UE) 2024/1689 du 13 juin 2024, articles 2, 14, 26, 50, 55 et 113 ; règlement (UE) 2026/1744 du 8 juillet 2026, JO L du 24 juillet 2026, article 1er, points 39 et 40 ; règlement (UE) 2016/679 (RGPD), articles 22 et 33 ; Charte des droits fondamentaux de l'Union européenne, article 52 ; ONU Info, 23 septembre 2026 ; Hugging Face, 16 juillet 2026 ; OpenAI, 21 juillet 2026 ; Agencia Española de Protección de Datos, 14 septembre 2026.*
