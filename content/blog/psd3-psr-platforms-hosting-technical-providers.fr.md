---
title: "PSD3 et PSR : ce qui change pour les plateformes, les hébergeurs et les prestataires techniques"
date: 2026-12-18T00:00:00+01:00
author: "Avroy Tech"
seoTitle: "PSD3 et PSR : plateformes, hébergeurs, prestataires IT"
description: "PSD3 et PSR adoptés : l'hébergeur averti d'une fraude pourra devoir indemniser la banque, et le prestataire technique répondre de ses manquements."
image: "/assets/img/blog/psd3-psr-platforms-hosting-technical-providers-cover.fr.png"
---
Le règlement européen sur les services de paiement (PSR) s'appliquera 21 mois après son entrée en vigueur, soit fin 2028 s'il est publié en janvier 2027. L'hébergeur qui laisse en ligne une fraude dont il a connaissance pourra alors devoir indemniser la banque qui a remboursé la victime.

Le 15 décembre 2026, le Parlement européen a approuvé la réforme des services de paiement. Elle se compose d'un règlement (*Payment Services Regulation*, PSR), qui fixe les règles de conduite et de responsabilité, et d'une troisième directive (PSD3), qui porte sur l'agrément et la surveillance des établissements de paiement. Au 16 décembre 2026, les deux textes n'étaient pas encore publiés au Journal officiel ; les articles cités ici sont ceux de la position du Conseil du 29 octobre 2026, que le Parlement a approuvée.

Les banques et les établissements de paiement sont les premiers concernés. Certains articles du PSR visent cependant des entreprises qui ne fournissent aucun service de paiement : hébergeurs (dont les plateformes en ligne), messageries et prestataires techniques (article 2, paragraphe 2).

**Usurpation d'identité : le remboursement par la banque**

Aujourd'hui, l'article VII.43 du Code de droit économique oblige le prestataire de services de paiement à rembourser une opération *non autorisée*. Le client qu'un escroc amène à valider lui-même un virement est moins bien protégé, puisqu'il a autorisé l'opération. L'article 60 du PSR vise une partie de ces cas. Lorsqu'un fraudeur se fait passer pour la banque du consommateur en utilisant les canaux de communication attribués à celle-ci, la banque rembourse le montant total de l'opération. Le consommateur doit l'avoir informée sans retard injustifié et avoir signalé la fraude à la police. À compter de cette information et de la réception du rapport de police, la banque a quinze jours ouvrables pour rembourser, ou pour refuser en justifiant ses soupçons de fraude ou de négligence grave, dont la preuve lui incombe.

Cette règle protège les consommateurs. Une société trompée par un faux conseiller bancaire ne peut pas s'en prévaloir, sauf si un État membre étend aux microentreprises la protection des consommateurs (article 27, paragraphe 3).

Selon la Banque nationale de Belgique, les virements frauduleux déclarés en 2025 ont atteint 307 millions d'euros, dont environ 70 % liés à une manipulation du payeur, toutes techniques confondues.

**L'indemnisation de la banque par l'hébergeur**

La banque qui a remboursé pourra se retourner contre l'hébergeur du contenu frauduleux. L'article 82, paragraphe 2, impose à celui-ci de l'indemniser lorsque trois éléments sont réunis :

- un contenu illicite est stocké sur son service ;
- ce contenu a donné lieu à une opération non autorisée ou à une fraude par usurpation visée à l'article 60 ;
- l'hébergeur ne remplit pas les conditions d'exonération de l'article 6, paragraphe 1, du règlement (UE) 2022/2065 sur les services numériques (DSA), parce qu'il connaissait le contenu illicite, ou des faits qui rendaient l'illicéité apparente, et ne l'a pas retiré promptement.

Aucun seuil de taille n'est prévu : la règle vaut pour un hébergeur de sites ou une place de marché belge comme pour un grand réseau social. Les banques devront par ailleurs signaler les contenus frauduleux par la procédure de notification du DSA (article 61, paragraphe 1). Un signalement suffisamment précis peut établir que l'hébergeur avait connaissance du contenu (article 16, paragraphe 3, du DSA), et le temps mis à le traiter pourra devenir un élément du litige. Le règlement n'impose pas pour autant de surveillance générale des contenus (considérant 137).

La portée de l'exonération fait déjà débat devant les tribunaux, comme le montre {{< lien "/blog/fraudulent-ads-social-network-liability-dsa" >}}un jugement allemand sur des publicités frauduleuses{{< /lien >}}.

**Prestataires techniques : une responsabilité plafonnée**

Le PSR définit le prestataire de services techniques comme celui qui soutient un service de paiement sans jamais entrer en possession des fonds (article 3, point 22). Une passerelle de paiement ou un éditeur de solution d'authentification peuvent entrer dans cette définition.

S'il ne fournit pas, dans le cadre de son contrat, les services nécessaires à l'authentification forte du client, ce prestataire répond du préjudice financier direct causé au bénéficiaire du paiement ou aux prestataires de services de paiement (article 59 et considérant 171). Sa responsabilité est proportionnée au manquement et ne dépasse pas le montant de l'opération. Si le prestataire technique fournit et vérifie lui-même les éléments d'authentification, la banque du payeur doit conclure avec lui un accord d'externalisation (article 94).

**Places de marché et agent commercial**

Une plateforme qui encaisse le prix pour le reverser au vendeur peut chercher à invoquer l'exclusion prévue pour l'agent commercial, qui place ces paiements hors du champ des règles. Le PSR la réserve à l'agent qui agit pour le seul payeur ou le seul bénéficiaire, et qui dispose d'une possibilité concrète de négocier ou de conclure la vente (article 2, paragraphe 3, point c). Les plateformes qui agissent à la fois pour les acheteurs et les vendeurs, sans véritable marge de négociation pour ceux-ci, ne devraient pas en bénéficier (considérant 10). L'Autorité bancaire européenne doit publier des orientations dans les douze mois de l'entrée en vigueur.

> Exemple fictif et simplifié : une place de marché liégeoise héberge la page d'un faux service client qui usurpe le nom d'une banque. La banque la signale le lundi ; la page reste en ligne jusqu'au vendredi. Le mercredi, un consommateur y communique ses codes et 4 000 euros quittent son compte. Si la banque doit le rembourser, elle pourra réclamer cette somme à la plateforme, en soutenant que celle-ci n'a pas agi promptement.

**Application après 21 ou 27 mois**

Les deux textes entrent en vigueur le vingtième jour suivant leur publication. Le PSR s'applique 21 mois plus tard (article 124), sans transposition. Avec une publication le 15 janvier 2027, par hypothèse, il s'appliquerait le 4 novembre 2028.

Deux règles s'écartent de ce délai. La vérification de la concordance entre le nom et le compte du bénéficiaire, étendue à tous les virements, s'applique après 27 mois (articles 51 et 58). L'assouplissement de l'authentification forte pour certains virements récurrents s'applique dès l'entrée en vigueur (article 92).

La Belgique aura 21 mois pour transposer la PSD3, ce qui suppose d'adapter la loi du 11 mars 2018 sur les établissements de paiement et de monnaie électronique. Le livre VII du Code de droit économique devrait aussi être revu, puisque le PSR sera directement applicable. Les établissements déjà agréés pourront poursuivre leurs activités jusqu'à 27 mois après l'entrée en vigueur, le temps que leur conformité soit vérifiée (PSD3, articles 43 et 44).

**Signalements horodatés, contrats et détention des fonds**

- Hébergeurs et plateformes : horodater chaque signalement de fraude et son traitement, et prévoir une voie rapide pour ceux des banques.
- Prestataires techniques : relire les clauses de responsabilité et de niveau de service liées à l'authentification.
- Places de marché : vérifier pour le compte de qui la plateforme agit et qui détient les fonds.
- Entreprises qui annoncent des services financiers : préparer leur numéro d'agrément ou d'enregistrement, que les très grandes plateformes et les très grands moteurs de recherche devront demander (article 62).

Pour revoir un contrat de prestation technique ou une procédure de signalement avant cette échéance, [contactez-nous](/fr/tech-contracts/#contact).

*Sources : position du Conseil en première lecture du 29 octobre 2026 sur le règlement concernant les services de paiement, document 8543/1/26 REV 1 (2023/0210(COD)), articles 2, 3, 27, 51, 57 à 62, 82, 92, 94 et 124 ; position du Conseil sur la directive PSD3, document 8535/1/26 REV 1 (2023/0209(COD)), articles 43, 44 et 49 ; Parlement européen, communiqué du 15 décembre 2026 ; règlement (UE) 2022/2065, articles 6 et 16 ; Code de droit économique, article VII.43 ; loi du 11 mars 2018 relative au statut et au contrôle des établissements de paiement et des établissements de monnaie électronique ; Banque nationale de Belgique, communiqué du 2 décembre 2026 sur la fraude aux paiements.*
