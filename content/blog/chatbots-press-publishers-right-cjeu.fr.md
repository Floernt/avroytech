---
draft: true
title: "Chatbots et droit voisin des éditeurs de presse : ce que la Cour de justice doit trancher"
date: 2027-04-01T00:00:00+02:00
author: "Avroy Tech"
description: "Un chatbot qui reformule des articles de presse viole-t-il le droit voisin des éditeurs ? Deux affaires pendantes à la CJUE et leur portée en Belgique."
image: "/assets/img/blog/chatbots-press-publishers-right-cjeu-cover.fr.png"
---
Le 3 novembre 2026, deux affaires sur les assistants conversationnels (*chatbots*) et la presse ont avancé devant la Cour de justice de l'Union européenne. L'avocat général Szpunar présentait ses conclusions dans l'affaire C-250/25, première affaire d'IA générative portée devant la Cour, et le Journal officiel publiait les six questions posées par le tribunal de Pécs (Hongrie) dans l'affaire C-806/26 (JO C/2026/5481). Chacun des deux litiges oppose un éditeur hongrois de sites d'actualité au fournisseur irlandais d'un même chatbot d'IA générative.

**Le droit des éditeurs de presse**

L'article 15 de la **directive (UE) 2019/790** du 17 avril 2019 sur le droit d'auteur dans le marché unique numérique accorde aux éditeurs de publications de presse un droit voisin sur l'utilisation en ligne de leurs publications par les fournisseurs de services de la société de l'information. En droit belge, il figure aux articles XI.216/1 à XI.216/3 du Code de droit économique, insérés par la loi du 19 juin 2022.

L'éditeur a seul le droit d'autoriser la reproduction de sa publication et sa mise à disposition du public pour une utilisation en ligne (article XI.216/2, § 1er). Ce droit ne couvre ni les hyperliens, ni les mots isolés ou très courts extraits (§ 4), et il expire deux ans après la publication, à compter du 1er janvier suivant (article XI.216/3). Le texte belge ajoute deux mécanismes que l'article 15 de la directive ne prévoit pas : une obligation de négocier de bonne foi, avec un recours possible à une procédure de règlement des litiges devant l'Institut belge des services postaux et des télécommunications (IBPT) en l'absence d'accord (§ 2), et un droit de l'éditeur d'obtenir du prestataire, sur demande écrite, des informations sur l'exploitation de ses publications, dont le nombre de consultations et les revenus tirés (§ 3).

L'exception de fouille de textes et de données (article 4 de la directive) autorise les reproductions de contenus licitement accessibles pour en extraire des informations, sauf réserve expresse du titulaire. Pour les droits voisins, elle figure à l'article XI.217, 19°, du Code de droit économique : pour un contenu en ligne, la réserve doit être exprimée par des procédés lisibles par machine.

**Les conclusions de l'avocat général dans l'affaire C-250/25**

La juridiction hongroise y pose quatre questions : deux sur l'entraînement des modèles, deux sur les réponses du chatbot. Selon le communiqué de presse de la Cour (n° 155/26), l'avocat général propose de déclarer irrecevables les questions sur l'entraînement, faute de preuve que les articles de l'éditeur aient servi à entraîner les modèles en cause et parce que l'entraînement n'est pas une « utilisation en ligne ». Il suggère néanmoins que l'entraînement relève en règle générale de l'exception de fouille.

Sur les réponses, il estime que le droit de l'éditeur peut être violé lorsque le chatbot récupère une publication en temps réel et la réutilise pour répondre. Le droit voisin protège la forme d'expression de la publication, pas les faits rapportés. Deux éléments comptent : la licéité de l'accès (contournement d'un mur payant ou d'une mesure contre le moissonnage, par exemple) et la nature de la réponse, qui peut se borner à rapporter des faits ou reprendre la forme d'expression de manière reconnaissable, au point de dispenser l'utilisateur de lire l'original. Le droit de mise à disposition serait en règle violé lorsque cette forme est systématiquement reconnaissable dans les réponses. Le fournisseur en répondrait lorsque ces actes sont inhérents à son modèle économique ou qu'il n'a pas pris de mesures crédibles et efficaces pour les contrer.

Ces conclusions ne lient pas la Cour, qui n'avait pas statué au 10 décembre 2026.

**Les six questions de l'affaire C-806/26**

Le tribunal de Pécs demande si l'affichage d'un résumé ou d'un texte synthétisé nouveau, dont la publication source est identifiable, est une mise à disposition du public ; si l'entraînement, qui décompose le texte en *tokens* et en corrélations statistiques sans stocker le contenu d'origine, est une reproduction et, dans l'affirmative, s'il relève de l'exception de fouille ; si la requête d'un utilisateur qui contient la publication en est une reproduction ; enfin, si le silence de l'éditeur, ou l'absence de réserve expresse et appropriée au sens de l'article 4, § 3, de la directive, vaut consentement ou autorisation.

**Ce qui est en jeu pour les entreprises belges**

Les réponses intéresseront les éditeurs, qui négocient avec les fournisseurs d'IA, et les entreprises qui intègrent un chatbot dans leurs services de veille ou de synthèse d'actualité. Le **règlement (UE) 2024/1689** sur l'intelligence artificielle impose déjà aux fournisseurs de modèles d'IA à usage général une politique de respect du droit d'auteur, qui identifie et respecte les réserves exprimées au titre de l'article 4, § 3, de la directive 2019/790 (article 53, § 1er, c)). Sur la question voisine de la mémorisation d'œuvres dans un modèle, voir [notre article sur le jugement du tribunal régional de Munich](/fr/blog/ai-model-memorisation-copyright-reproduction/).

> Exemple simplifié et fictif : une jeune entreprise belge vend un résumé quotidien de l'actualité sectorielle, produit par un modèle de langage qui consulte des sites de presse en temps réel. Si ses résumés reprennent des passages entiers et dispensent de lire les articles, la grille de l'avocat général conduirait à y voir une utilisation soumise à l'autorisation des éditeurs ; s'ils se limitent aux faits, avec un lien vers la source, le risque paraît plus faible.

**En pratique**

Un éditeur a intérêt à exprimer dès maintenant sa réserve de fouille par des procédés lisibles par machine (fichier robots.txt, métadonnées, conditions d'utilisation), puisque le sort du silence est l'une des questions posées à la Cour, et à utiliser son droit d'information (article XI.216/2, § 3).

Une entreprise qui intègre un chatbot vérifie comment le système obtient les contenus de presse (accès licite, respect des réserves), si ses réponses reprennent la forme des articles, et qui supporte, dans le contrat avec le fournisseur, le risque d'une réclamation d'éditeur.

**Ce qu'il faut retenir**

Pour l'avocat général, un chatbot qui reformule des articles de presse n'empiète sur le droit voisin des éditeurs qu'à partir du moment où il reprend de manière reconnaissable leur forme d'expression, et non les seuls faits. La Cour devra aussi dire ce que vaut le silence de l'éditeur face à l'exception de fouille.

Vous êtes éditeur ou vous intégrez de l'IA générative dans vos services ? N'hésitez pas à nous contacter pour faire le point sur vos droits et vos risques.

*Source : CJUE, aff. C-250/25, conclusions de l'avocat général M. Szpunar du 3 novembre 2026 (communiqué de presse n° 155/26) ; CJUE, aff. C-806/26, demande de décision préjudicielle présentée par le Pécsi Törvényszék (Hongrie) le 20 juillet 2026, JO C/2026/5481 du 3 novembre 2026 ; directive (UE) 2019/790, articles 4 et 15 ; Code de droit économique, articles XI.216/1 à XI.216/3 et XI.217, 19°.*
