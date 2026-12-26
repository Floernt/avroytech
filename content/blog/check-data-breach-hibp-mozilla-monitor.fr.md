---
title: "Fuite de données : vérifier avec Have I Been Pwned et Mozilla Monitor"
date: "2026-12-30T00:00:00+01:00"
draft: true
author: "Avroy Tech"
description: "Vérifier une fuite de données avec Have I Been Pwned et Mozilla Monitor : fonctionnement, alertes, limites et fuites absentes au 26 décembre 2026."
image: "/assets/img/blog/check-data-breach-hibp-mozilla-monitor-cover.fr.png"
notice: "**Bases en évolution (situation au 26 décembre 2026).** Les listes de fuites et les conditions des deux services changent. L'absence d'une fuite décrite ici peut ne plus être exacte."
---
Have I Been Pwned et Mozilla Monitor permettent de vérifier gratuitement si une adresse électronique apparaît dans des fuites de données qu'ils ont recensées. Un résultat positif donne un point de départ. Une recherche sans résultat ne prouve pas que l'adresse ou les autres données sont restées à l'abri.

La question s'est posée en Belgique en cette fin décembre 2026 : au 26 décembre, les fuites du SPF Finances et de bpost ne figuraient dans les listes publiques d'aucun des deux services. Safeonweb, le service du Centre pour la Cybersécurité Belgique destiné au public, [cite néanmoins ce type d'outils](https://safeonweb.be/fr/mes-donnees-ont-ete-volees) parmi les moyens de vérification.

**L'adresse électronique comme clé de recherche**

[Have I Been Pwned](https://haveibeenpwned.com/), souvent abrégé HIBP, est édité par une société établie en Australie. La personne saisit son adresse et obtient la liste des fuites publiques où elle a été retrouvée. Les mots de passe ne sont pas rattachés aux adresses : le service [ne dit pas](https://haveibeenpwned.com/FAQs) quel mot de passe correspond à quel compte.

[Mozilla Monitor](https://support.mozilla.org/fr/kb/mozilla-monitor-faq) s'appuie sur les données de HIBP, pour des fuites rendues publiques depuis 2007. Une recherche est possible sans compte. Un compte Mozilla donne accès aux alertes et à un rapport détaillé. Mozilla a mis fin le 17 décembre 2025 à son offre payante [Monitor Plus](https://support.mozilla.org/en-US/kb/monitor-plus-shutting-down), qui comprenait le retrait de données chez des courtiers. La surveillance gratuite des fuites continue.

**Les alertes pour les fuites à venir**

Les deux services peuvent prévenir lorsqu'une adresse apparaît dans une fuite ajoutée plus tard. Chez HIBP, l'[abonnement aux alertes](https://haveibeenpwned.com/NotifyMe) est gratuit et passe par un lien de vérification envoyé à l'adresse surveillée. Personne ne peut donc s'abonner aux alertes d'une adresse qu'il ne contrôle pas.

Les alertes de Mozilla Monitor proviennent de l'adresse breach-alerts@mozilla.com. Un message qui se présente comme une alerte et réclame un mot de passe ou un paiement mérite la méfiance. En 2021, lors d'une fuite touchant un réseau social, [l'Autorité de protection des données](https://www.autoriteprotectiondonnees.be/citoyen/actualites/2021/04/07/fuite-de-donnees-facebook-l-apd-intervient-et-encourage-les-citoyens-a-faire-valoir-leurs-droits) avait mentionné HIBP et mis en garde contre les faux sites de vérification. Saisir soi-même l'adresse du service dans le navigateur évite de passer par un lien reçu.

**Le test d'un mot de passe**

HIBP propose aussi [Pwned Passwords](https://haveibeenpwned.com/Passwords), qui indique si un mot de passe figure dans des fuites connues. Selon le service, le mot de passe est transformé en empreinte sur l'appareil et seuls les cinq premiers caractères de cette empreinte sont transmis.

Un mot de passe signalé peut être abandonné partout où il a servi. L'absence de signalement ne le rend pas sûr pour autant : il peut être court, facile à deviner ou présent dans une fuite que le service ne connaît pas.

**Une réponse négative sans valeur de preuve**

HIBP précise lui-même ne disposer que d'une petite partie des fuites. Certaines ne sont jamais révélées, d'autres n'ont pas encore été chargées. Mozilla indique la même limite pour sa propre base.

Les fuites dites sensibles, celles dont la seule appartenance à un site peut nuire à la personne, n'apparaissent pas dans la recherche publique. HIBP les montre au titulaire de l'adresse après vérification. Mozilla Monitor les réserve aux comptes dont l'adresse est vérifiée. Des adresses peuvent aussi être exclues des résultats à la demande de leur titulaire.

Les autres catégories de données sont peu ou pas couvertes. HIBP ne charge des numéros de téléphone que dans des cas limités, sans les relier aux adresses, et ne conserve pas les noms. Pour savoir si un numéro de compte ou un numéro de registre national a été exposé, l'organisation touchée reste l'interlocuteur, au besoin par une demande d'accès fondée sur l'article 15 du RGPD.

**Les incidents belges de décembre 2026**

Le SPF Finances a écrit aux personnes concernées par courrier ou par eBox. Dans son [communiqué mis à jour le 23 décembre 2026](https://fin.belgium.be/fr/news/mise-jour-23122026-le-spf-finances-victime-dune-cyberattaque), il indique que ses agents ne peuvent pas confirmer par téléphone ou par courriel qu'une personne est concernée. Un appel qui prétend le contraire peut donc être écarté et signalé sur fraud.safeonweb.be.

Prenons un exemple fictif et simplifié. Karim saisit son adresse sur les deux services, qui ne signalent aucune fuite. Il conclut d'abord qu'il n'est pas touché, puis trouve dans son eBox un courrier d'une administration annonçant le contraire. Le courrier l'emporte : les services ne connaissaient pas cet incident. Karim peut alors appliquer les {{< lien "/blog/data-breach-victim-first-steps" >}}gestes adaptés à chaque donnée volée{{< /lien >}}.

**Les données confiées aux deux services**

Une vérification implique elle-même un traitement de données. HIBP déclare ne pas enregistrer les recherches comme des résultats, mais des journaux techniques, conservés jusqu'à 31 jours, peuvent contenir la saisie, le navigateur et parfois l'adresse IP. Ses données sont hébergées aux États-Unis.

Pour une fuite venant d'une administration ou d'un autre organisme public, des règles particulières s'ajoutent, exposées dans l'article sur les {{< lien "/blog/public-authority-data-breach-rights" >}}droits face à une autorité publique{{< /lien >}}. Les démarches générales figurent dans le dossier [fuite de données](/fr/fuite-de-donnees/).

Pour savoir ce que détient une organisation dont la fuite a exposé une adresse, la personne concernée peut nous contacter.

*Source : Have I Been Pwned (FAQ, politique de confidentialité, liste publique des fuites) ; Mozilla (FAQ de Mozilla Monitor, page d'aide sur la fin de Monitor Plus, liste des fuites) ; Safeonweb ; Autorité de protection des données, actualité du 7 avril 2021 ; SPF Finances, communiqué mis à jour le 23 décembre 2026 ; règlement (UE) 2016/679, article 15. Pages consultées le 26 décembre 2026.*
