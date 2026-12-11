---
title: "Blocage DNS : Cloudflare coupe son résolveur 1.1.1.1 en Belgique le 2 janvier 2027"
date: 2026-12-11T00:00:00+01:00
author: "Avroy Tech"
description: "Plutôt que de bloquer des sites de streaming illégal, Cloudflare retire 1.1.1.1 de Belgique le 2 janvier 2027. Ce que dit l'ordonnance et ce qu'il faut vérifier."
image: "/assets/img/blog/cloudflare-dns-resolver-belgium-blocking-order-cover.fr.png"
---
Le 10 décembre 2026, Cloudflare a annoncé qu'à partir du 2 janvier 2027 son résolveur DNS public 1.1.1.1 ne répondrait plus aux requêtes provenant d'adresses IP géolocalisées en Belgique. L'entreprise présente ce retrait comme la seule manière d'échapper aux astreintes attachées à une ordonnance du tribunal de l'entreprise francophone de Bruxelles, qui lui impose de bloquer au niveau de son résolveur l'accès à des sites diffusant illégalement des compétitions sportives.

Pour une entreprise belge, la question est très concrète : un poste, un serveur, un routeur ou un objet connecté qui interroge encore 1.1.1.1 le 2 janvier ne pourra plus résoudre aucun nom de domaine. Les sites et les applications cesseront de se charger, sans message d'erreur explicite.

**L'ordonnance à l'origine du retrait**

Un résolveur DNS traduit un nom de domaine en adresse IP. Bloquer un site à ce niveau revient à refuser de donner l'adresse correspondant à son nom.

Selon Cloudflare, l'ordonnance a été rendue en mars 2025, à la demande de DAZN et de The 12th Player, titulaires de droits de diffusion sportive, sur une requête dont Cloudflare n'a été informée que quelques semaines plus tard. Elle vise les principaux fournisseurs d'accès à internet belges, mais aussi Cloudflare, Google et Cisco pour leurs résolveurs DNS publics. Elle est assortie d'une astreinte de 100 000 euros par jour de non-respect, plafonnée, toujours selon Cloudflare, à 20 millions d'euros par entreprise. Les recours introduits contre l'ordonnance n'ont pas abouti en première instance. Cloudflare a fait appel, mais indique que les astreintes commenceront à courir en janvier 2027, avant que l'appel ne puisse être examiné.

Le texte de l'ordonnance n'est pas publié. Les éléments qui précèdent viennent de la communication de Cloudflare et de la presse spécialisée.

**La base légale : l'injonction dynamique du Code de droit économique**

Depuis la loi du 19 juin 2022, les articles XVII.34/1 et suivants du Code de droit économique permettent au président du tribunal de l'entreprise de Bruxelles d'ordonner des mesures provisoires contre les atteintes en ligne au droit d'auteur et aux droits voisins, y compris à l'égard des intermédiaires dont les services sont utilisés pour commettre l'atteinte. Ces mesures sont dites « dynamiques » : un service spécialisé du SPF Économie peut être chargé de les adapter aux nouveaux noms de domaine ou aux copies des sites visés, sans nouvelle procédure.

Ce mécanisme prolonge l'article 8, paragraphe 3, de la directive 2001/29/CE, qui impose aux États membres de permettre aux titulaires de droits de demander une ordonnance contre les intermédiaires dont les services sont utilisés par un tiers pour porter atteinte à leurs droits. Le règlement (UE) 2022/2065 sur les services numériques (DSA) va dans le même sens : l'exemption de responsabilité du « simple transport » (article 4) ne fait pas obstacle à une injonction judiciaire, et le considérant 29 range expressément les services DNS parmi les services d'intermédiation concernés.

La loi du 20 avril 2026, en vigueur depuis le 17 mai 2026, a élargi ce régime. Le président peut désormais ordonner des mesures contre le contrevenant et contre tout intermédiaire dont les services sont utilisés lorsque l'atteinte n'a pas encore commencé mais qu'elle est imminente (article XVII.34/1, § 1er/1). Il peut aussi habiliter les agents du Service à adresser eux-mêmes à certains fournisseurs de services intermédiaires, désignés par renvoi à l'article 3 du DSA, des injonctions d'agir contre des contenus illicites et de fournir des informations au sens des articles 9 et 10 du DSA (article XVII.34/3, § 12). Le texte ne mentionne pas les résolveurs DNS en tant que tels.

Deux lectures s'opposent sur la portée de ces textes. Pour les titulaires de droits, un résolveur public est un intermédiaire comme un autre, et le blocage DNS est une mesure simple. Pour les opérateurs de résolveurs, la mesure est inefficace, puisqu'un utilisateur change de résolveur en quelques secondes, et disproportionnée, puisqu'elle oblige à transformer un service mondial non filtré en service filtré pays par pays. Les juridictions européennes ne tranchent pas de manière uniforme : selon Cloudflare, un tribunal allemand a rejeté une demande comparable, et le résolveur Quad9 s'est retiré de France dans un contexte proche. La cour d'appel de Bruxelles devra se prononcer sur la proportionnalité de la mesure.

**Ce que le retrait change pour une entreprise belge**

À partir du 2 janvier 2027, une requête adressée à 1.1.1.1 depuis une adresse IP considérée comme belge recevra une erreur. La géolocalisation des adresses IP étant imparfaite, Cloudflare prévient que des utilisateurs du nord de la France ou du sud des Pays-Bas pourraient aussi être touchés. Ses services Zero Trust et WARP ne sont pas concernés.

Le risque ne se limite pas aux ordinateurs. Cloudflare relève que son résolveur est utilisé en Belgique sur les réseaux d'organismes publics, d'hôpitaux, d'universités, de banques et d'opérateurs ferroviaires et énergétiques. Il est surtout présent là où personne ne regarde : un routeur configuré il y a plusieurs années, un serveur dont le redirecteur DNS pointe vers 1.1.1.1, un capteur ou un thermostat dont le résolveur est inscrit en dur dans le micrologiciel.

> Exemple (fictif et simplifié) : une PME liégeoise de maintenance industrielle a fait installer en 2022 un pare-feu dont le redirecteur DNS pointe vers 1.1.1.1. Le 4 janvier 2027, ses techniciens ne peuvent plus ouvrir la plateforme de planification en ligne ni recevoir leurs courriels, alors que la connexion internet fonctionne. Le prestataire qui a installé le pare-feu ne travaille plus pour l'entreprise, et personne ne fait le lien avec le résolveur avant plusieurs heures.

Le contrat peut aussi être en cause. Un prestataire informatique chargé de la gestion du réseau qui a configuré 1.1.1.1 devra, selon les termes de son contrat, procéder au changement. Un fabricant d'objets connectés dont le résolveur ne peut pas être modifié devra proposer une mise à jour, faute de quoi la conformité du produit pourrait être discutée.

**En pratique**

Vérifier, sur chaque réseau, si les requêtes passent par 1.1.1.1 : la page one.one.one.one/help indique « Connected to 1.1.1.1 : Yes » si c'est le cas. Contrôler ensuite les paramètres DHCP, les redirecteurs DNS des pare-feu et des serveurs, et la configuration des appareils fixes (imprimantes, caméras, capteurs, équipements industriels). Remplacer 1.1.1.1 par le résolveur du fournisseur d'accès ou par un autre résolveur avant le 2 janvier 2027. Interroger les fabricants des appareils dont le résolveur ne peut pas être modifié. Prévenir le service d'assistance interne, pour qu'une panne de résolution début janvier soit identifiée rapidement.

**Ce qu'il faut retenir**

Le 2 janvier 2027, le résolveur 1.1.1.1 cessera de fonctionner pour les adresses IP géolocalisées en Belgique, en raison d'une ordonnance de blocage fondée sur les articles XVII.34/1 et suivants du Code de droit économique et frappée d'appel. Toute infrastructure qui en dépend encore à cette date perdra l'accès aux sites et aux applications. L'inventaire et la modification prennent peu de temps s'ils sont faits avant cette date.

Vous gérez un réseau ou commercialisez des appareils connectés en Belgique ? N'hésitez pas à nous contacter.

*Source : Cloudflare, « Le retrait forcé de 1.1.1.1 par Cloudflare en Belgique », 10 décembre 2026 (blog.cloudflare.com/fr-fr/1111-withdrawal-from-belgium/) ; Code de droit économique, articles XVII.34/1 et suivants, dont l'article XVII.34/1, § 1er/1, et l'article XVII.34/3, § 12, insérés par la loi du 20 avril 2026 ; directive 2001/29/CE du 22 mai 2001, article 8, paragraphe 3 ; règlement (UE) 2022/2065 du 19 octobre 2022, article 4 et considérant 29.*
