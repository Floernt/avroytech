---
title: "Voix clonée par IA : obtenir l'identité de celui qui l'exploite"
date: 2027-02-16T00:00:00+01:00
author: "Avroy Tech"
description: "Un juge parisien a ordonné à une plateforme vidéo de révéler qui exploitait la voix clonée d'un comédien. Quelles voies pour identifier l'auteur en Belgique ?"
image: "/assets/img/blog/ai-voice-clone-identify-channel-operator-cover.fr.png"
checklist: true
---
Un juge peut ordonner à une plateforme de révéler l'identité de celui qui exploite une voix clonée, si l'action envisagée n'est pas manifestement vouée à l'échec et si la mesure est proportionnée. En Belgique, la demande passe par le Code judiciaire (articles 584 et 877) et s'inscrit dans l'article 10 du règlement sur les services numériques (DSA).

Le 2 juillet 2026, le juge des référés du tribunal judiciaire de Paris a ordonné à l'exploitant d'une grande plateforme de partage de vidéos de communiquer les données d'identification du titulaire d'une chaîne anonyme (RG n° 26/53258). La chaîne diffusait des lectures de textes de philosophie dites par une voix de synthèse. Un comédien y reconnaissait la sienne ; une expertise privée concluait que la voix lui correspondait et qu'elle avait été produite par un générateur vocal. Il ne pouvait pourtant agir contre personne : ni la chaîne ni ses vidéos n'indiquaient qui les publiait.

La décision est française, mais la difficulté qu'elle règle se pose dans les mêmes termes en Belgique.

**L'ordonnance parisienne du 2 juillet 2026**

Le comédien agissait sur la base de l'article 145 du code de procédure civile français, qui permet d'obtenir avant tout procès une [mesure d'instruction](/fr/it-disputes/) lorsqu'il existe un « motif légitime ». Le juge a retenu ce motif : l'action envisagée, fondée sur les droits de l'artiste-interprète, n'était pas manifestement vouée à l'échec, et l'anonymat de la chaîne empêchait le comédien de l'intenter.

Sur le fond, l'ordonnance reste prudente. Elle constate qu'aucune loi et aucune jurisprudence, française ou européenne, ne qualifie de reproduction (ni n'exclut de cette qualification) l'utilisation d'enregistrements d'un artiste pour générer une voix par IA. Le juge ne tranche pas la question.

Les mesures ordonnées sont graduées. La plateforme doit communiquer les nom, prénom, adresse, adresses électroniques et numéros de téléphone renseignés par le titulaire du compte. Les adresses IP et les données de connexion ne sont dues qu'à défaut, au nom de la proportionnalité. Le juge a aussi différé, pour un an au plus, l'information du titulaire prévue par l'article 10, paragraphe 5, du règlement (UE) 2022/2065 sur les services numériques (DSA), pour éviter qu'il ne renforce son anonymat. Les frais sont restés à charge du demandeur, la mesure ne servant que ses intérêts probatoires.

**Référé et production de documents en Belgique**

Le DSA s'applique en Belgique comme en France. Son article 10 ne crée pas le pouvoir d'ordonner la communication de données : il encadre les injonctions de fournir des informations sur un utilisateur déterminé, émises par une autorité judiciaire ou administrative sur la base du droit de l'Union ou du droit national. La plateforme doit informer l'autorité de la suite donnée et, en principe, l'utilisateur concerné.

Le fondement national se trouve dans le Code judiciaire. En cas d'urgence, le président du tribunal statuant en référé peut ordonner des mesures provisoires (article 584). Une fois une procédure engagée, le juge peut ordonner à un tiers de produire un document lorsqu'il existe des présomptions graves, précises et concordantes qu'il détient la preuve d'un fait pertinent (articles 877 et suivants). Comme à Paris, la demande gagne à être limitée aux données strictement nécessaires : le règlement général sur la protection des données (RGPD) ne fait pas obstacle à une communication ordonnée par un juge, mais il impose la minimisation.

**Droit voisin, personnalité et obligation de signalement**

Le livre XI du Code de droit économique réserve à l'artiste-interprète le droit exclusif d'autoriser la reproduction de sa prestation (article XI.205). La question que le juge parisien a laissée ouverte se pose donc aussi en droit belge : générer une voix à partir d'enregistrements est-il une reproduction ? Au 10 décembre 2026, aucune décision belge publiée ne la tranchait.

La voix est aussi un attribut de la personnalité. Le Code de droit économique protège expressément l'image (article XI.174), pas la voix ; la protection passe alors par le droit au respect de la vie privée (article 22 de la Constitution, article 8 de la Convention européenne des droits de l'homme) et par le RGPD, puisqu'une voix qui permet d'identifier une personne est une donnée à caractère personnel.

Enfin, depuis le 2 août 2026, l'article 50, paragraphe 4, du règlement (UE) 2024/1689 (règlement IA) oblige le déployeur d'un système d'IA (ce qui exclut l'usage purement personnel et non professionnel, article 3, point 4) qui génère un hypertrucage (*deepfake*), y compris un contenu audio, à indiquer que le contenu a été généré ou manipulé artificiellement (voir notre [article sur l'article 50](/fr/blog/ai-act-article-50-transparency-obligations/) et celui sur [l'exception artistique et satirique](/fr/blog/ai-act-deepfake-satire-artistic-exception/)).

> Exemple (fictif et simplifié) : une comédienne de doublage bruxelloise découvre qu'une chaîne de podcasts publie des « contes du soir » dits avec sa voix clonée, sans aucune mention d'IA. Elle fait dresser un constat par un huissier de justice, notifie les contenus à la plateforme, puis demande en justice la communication de l'identité du titulaire du compte. Une fois l'exploitant connu, elle peut agir contre lui sur le terrain de la vie privée et du RGPD, et soutenir que ses prestations enregistrées ont été reproduites sans autorisation, en sachant que ce dernier point reste discuté.

**Constat, notification et données à demander**

Conserver la preuve avant tout : captures, liens, dates, et idéalement un constat d'huissier de justice. Signaler le contenu par le mécanisme de notification de l'article 16 du DSA. Si la plateforme refuse de le retirer, ce refus peut être contesté par sa procédure interne de réclamation (article 20) ou devant un {{< lien "/blog/dsa-out-of-court-dispute-settlement-belgium" >}}organe de règlement extrajudiciaire certifié{{< /lien >}} (article 21), gratuitement ou pour une somme symbolique. Si l'auteur reste inconnu, cibler la demande d'identification sur les données utiles (identité déclarée, adresse électronique, téléphone) avant les adresses IP, et anticiper que les frais de cette étape préalable peuvent rester à charge du demandeur.

L'éditeur d'un outil de synthèse vocale relève, de son côté, des règles sur les contenus générés par IA, présentées à l'étape 3 de la [checklist « Logiciel avec IA »](/fr/checklist-ia/).

Une personne dont la voix ou l'image circule sans autorisation dans des contenus générés par IA peut nous écrire pour préparer la demande d'identification.

*Source : tribunal judiciaire de Paris, ordonnance de référé du 2 juillet 2026, RG n° 26/53258 ; règlement (UE) 2022/2065, articles 10, 16, 20 et 21 ; règlement (UE) 2024/1689, article 50, paragraphe 4 ; Code judiciaire, articles 584 et 877 ; Code de droit économique, articles XI.174 et XI.205.*
