<p align="center">
  <img src="logo.png" alt="Molotov TV" width="300">
</p>

# Molotov TV pour Home Assistant

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/hacs/integration)
[![Validate](https://github.com/renaudallard/homeassistant_molotov_tv/actions/workflows/validate.yml/badge.svg)](https://github.com/renaudallard/homeassistant_molotov_tv/actions/workflows/validate.yml)
[![hassfest](https://github.com/renaudallard/homeassistant_molotov_tv/actions/workflows/hassfest.yml/badge.svg)](https://github.com/renaudallard/homeassistant_molotov_tv/actions/workflows/hassfest.yml)
[![License](https://img.shields.io/badge/License-BSD%202--Clause-blue.svg)](LICENSE)
[![Maintenance](https://img.shields.io/badge/Maintenu%3F-oui-green.svg)](https://github.com/renaudallard/homeassistant_molotov_tv)

Intégration personnalisée non officielle qui apporte **Molotov TV** dans le navigateur de médias de votre Home Assistant. Parcourez les chaînes, regardez la télévision en direct, accédez aux replays et castez du contenu directement sur vos appareils Chromecast.

---

## ✨ Fonctionnalités

*   **📺 TV en direct & EPG :** Parcourez toutes vos chaînes avec des guides de programmes en temps réel.
*   **▶️ En direct :** Accédez rapidement à ce qui est diffusé en ce moment.
*   **⏪ Replay & VOD :** Accédez à la télévision de rattrapage (Catch-up TV) et au contenu de vidéo à la demande associés à vos chaînes. Quand le programme en cours sur une chaîne est aussi disponible à la demande, la chaîne propose en tête « ⏮ Replay depuis le début », qui le lit depuis sa première minute, même s'il avait été commencé.
*   **📼 Enregistrements :** Visualisez et lisez vos enregistrements dans le cloud, rangés par émission comme dans « Mes vidéos », et programmez l'enregistrement d'un programme du guide depuis le navigateur, l'épisode ou toute la série, et arrêtez celui d'une série, avec les mêmes choix que l'application Molotov (« Enregistrer l'épisode », « Enregistrer la série », « Arrêter d'enregistrer la série » ; nécessite un quota DVR).
*   **🔒 Contenu réservé :** Les chaînes et programmes réservés à l'option payante « Molotov Extra » apparaissent grisés et non lisibles.
*   **🕒 À venir :** Un programme trouvé par la recherche qui n'a pas encore été diffusé apparaît avec son jour et son heure, sans pouvoir être lu.
*   **🔍 Recherche avancée :**
    *   **Entité Texte :** Tapez votre recherche directement depuis le tableau de bord.
    *   **Clavier virtuel :** Naviguez et recherchez directement dans le navigateur de médias.
*   **📲 Casting :** Castez en toute fluidité vers les appareils Chromecast, en direct comme en replay, contenus protégés (DRM) compris :
    *   **Récepteur Arnor :** L'application que l'intégration ouvre sur le Chromecast. Un programme en cours choisi dans le guide y démarre depuis son début, celui où il a réellement commencé (dans la limite des quatre heures de rembobinage du direct), et sa barre de lecture montre le programme à l'écran, en direct comme depuis le début. Il cherche aussi les coupures publicitaires et affiche **Passer la pub : OK** sur le téléviseur : en différé sur une chaîne en direct, d'après les vignettes de la chaîne dont l'intégration lui donne l'adresse (pas sur les chaînes qui signalent leurs coupures, groupes TF1 et France Télévisions, ni sur celles sans publicité, dont OCS et les chaînes CINE+, enregistrements compris), sur M6, Gulli, Canal J, TIJI, Paris Première, Automoto, Toute l'Histoire et AB 1 d'après le noir qui sépare deux publicités (sur M6, Gulli, Paris Première, AB 1, Automoto et Toute l'Histoire, même à cheval sur deux segments de la vidéo, en direct comme dans un enregistrement), et dans un enregistrement, que l'intégration lui signale comme tel, avec, pour un enregistrement ancien sans vignettes dans son flux, les planches de vignettes que le service en garde ; sur Paris Première, M6 et T18, une coupure d'un enregistrement trouvée dans ces noirs est proposée là où l'émission s'arrête, d'après le logo de la chaîne et celui de l'émission, et finit là où elle reprend, d'après les vignettes, et en direct sur Paris Première, M6, Gulli, Canal J, TIJI, AB 1 et Automoto, une telle coupure finit 8 secondes avant le retour de l'émission, d'après le logo de la chaîne seulement, et là où ce logo, vu juste avant, disparaît de 90 secondes à 20 minutes autour d'au moins quatre noirs, trop peu ou trop espacés pour une coupure seuls, c'en est une aussi une fois placée ainsi.
*   **💻 Lecture locale :** Regardez directement dans Home Assistant via le panneau latéral dédié avec lecteur dash.js intégré.
*   **🔄 Auto-découverte :** Trouve automatiquement les appareils Chromecast sur votre réseau, par leur adresse IPv4 quand ils en ont une.
*   **🇫🇷 Audio en français :** La piste audio française (VF) est sélectionnée par défaut lorsqu'elle est disponible.

## 📋 Prérequis

*   **Home Assistant** (version 2025.10.0 ou ultérieure).
*   **Compte Molotov :** Un compte Molotov suffit pour les chaînes gratuites (France 2/3/4/5, Arte, BFMTV, CNEWS, LCP...). Certaines chaînes (TF1, etc.) nécessitent l'option payante « Molotov Extra », et les enregistrements (DVR) nécessitent un quota d'enregistrement.
*   **Adresse IP française :** Molotov 5.51 s'appuie sur le backend Fubo (`api-eu.fubo.tv`), où le marché de contenu suit l'IP de sortie de la requête. Home Assistant doit donc sortir sur une IP géolocalisée en France.
*   **Appareil Chromecast :** Requis pour caster du contenu sur votre téléviseur.

## 🚀 Installation

### Option 1 : HACS (Recommandé)

[![Ouvrir dans HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=renaudallard&repository=homeassistant_molotov_tv&category=integration)

Cette intégration n'est pas (encore) incluse par défaut dans HACS. Vous devez l'ajouter manuellement comme dépôt personnalisé.

1.  Ouvrez **HACS** dans Home Assistant.
2.  Cliquez sur les trois petits points (menu) en haut à droite.
3.  Sélectionnez **Dépôts personnalisés** (Custom repositories).
4.  Dans le champ "Dépôt", collez l'URL : `https://github.com/renaudallard/homeassistant_molotov_tv`
5.  Sélectionnez **Intégration** dans la liste déroulante "Catégorie".
6.  Cliquez sur **Ajouter**.
7.  Une fois ajouté, recherchez "Molotov TV" dans HACS et cliquez sur **Télécharger**.
8.  Redémarrez Home Assistant.

### Option 2 : Installation manuelle

1.  Téléchargez la dernière version.
2.  Copiez le dossier `custom_components/molotov_tv` dans le répertoire `config/custom_components/` de votre Home Assistant.
3.  Redémarrez Home Assistant.

## ⚙️ Configuration

1.  Allez dans **Paramètres** > **Appareils et services**.
2.  Cliquez sur **+ Ajouter une intégration** et recherchez **Molotov TV**.
3.  L'intégration affiche un **code** : sur **molotov.tv/tv** (ou dans etincelle : Paramètres > Connecter une TV), connectez-vous à votre compte Molotov et saisissez-le, comme pour relier un téléviseur. La page de Home Assistant continue d'elle-même une fois le code saisi ; un code non saisi à temps (cinq minutes) est remplacé par un nouveau à la demande.
    *   *Aucun mot de passe n'est demandé ni conservé : un compte qui exige un code reçu par email à chaque connexion se relie de la même façon. Si Molotov refuse le service depuis cette connexion (pays hors de sa zone, VPN ou abonnement), l'intégration le dit.*
    *   *Session : seul le jeton de rafraîchissement de la session est conservé, et l'intégration le renouvelle elle-même ; un redémarrage de Home Assistant ne demande donc rien. Si Molotov est injoignable au démarrage, Home Assistant réessaie de lui-même. Si Molotov n'accepte plus le jeton, Home Assistant propose de relier le compte de nouveau avec un nouveau code, sans avoir à supprimer puis recréer l'intégration.*
    *   *Appareil déclaré : l'intégration s'annonce auprès du backend avec un identifiant d'appareil créé pour elle à la liaison et conservé ensuite. Il reste le même après un redémarrage, un rechargement ou une nouvelle liaison, donc le compte ne se remplit pas d'appareils. L'appareil est déclaré sous le nom « Home Assistant ».*
    *   *Une intégration configurée avant avec un email et un mot de passe continue de s'en servir ; si Molotov demande alors un code par email, elle propose de relier le compte par code, et le mot de passe est oublié.*

### Options & Ajustements

Cliquez sur **Configurer** sur l'entrée de l'intégration pour accéder aux paramètres :
*   **Profil :** Pour un compte qui en a plusieurs, le profil Molotov que l'intégration utilise : « Continuer à regarder » et les pages d'accueil sont celles de ce profil. Par défaut, le premier du compte. Le changer recharge l'intégration.
*   **Cibles de cast :** Sélectionnez manuellement des entités `media_player` spécifiques si l'auto-découverte les manque.
*   **Hôtes de cast :** Ajoutez manuellement les adresses IP des appareils Chromecast (une par ligne) s'ils se trouvent sur un sous-réseau différent.

## 🎮 Utilisation

### Navigateur de médias
1.  Ouvrez l'onglet **Médias** dans Home Assistant.
2.  Sélectionnez **Molotov TV**.
3.  Naviguez parmi les dossiers principaux :
    *   **Recherche :** Utilisez la barre de recherche du navigateur de médias ou le clavier virtuel du dossier **Recherche** pour trouver du contenu.
    *   **En direct :** Voir les programmes en cours de diffusion, vos chaînes favorites d'abord.
    *   **Chaînes :** Parcourir la liste de toutes les chaînes.
    *   **Continuer à regarder :** Reprendre ce que vous avez commencé, sur n'importe quel appareil, du plus récent au plus ancien.
    *   **Enregistrements :** Accéder à vos enregistrements, rangés par émission.
4.  Cliquez sur un programme pour voir les détails et les options de lecture.

### Recherche via Entité
Une entité `text.molotov_tv_recherche` (ou similaire selon le nom de votre configuration) est créée.
1.  Ajoutez cette entité à votre tableau de bord.
2.  Entrez votre recherche (ex: "Arte").
3.  Les résultats seront mis à jour dans le dossier **Recherche** du navigateur de médias.

### Panneau latéral Molotov TV
L'intégration ajoute automatiquement une entrée **Molotov TV** dans la barre latérale de Home Assistant. Ce panneau offre :
*   **Onglet Direct :** Liste des chaînes avec le programme en cours et les horaires (EPG). Vos chaînes favorites viennent d'abord, dans votre ordre : elles se choisissent et se rangent dans l'application Molotov. Au-dessus, une rangée **Continuer à regarder** montre ce que vous avez commencé, sur n'importe quel appareil ; un clic le reprend où vous l'avez laissé. Elle n'apparaît pas quand il n'y a rien à reprendre. La liste se renouvelle d'elle-même toutes les cinq minutes tant qu'elle est à l'écran, et quand vous y revenez ; une chaîne dont le programme affiché vient de finir se lance en direct.
*   **Onglet Ce soir :** Guide des programmes de la soirée par chaîne avec indicateur de direct. Affiche les programmes commençant entre 20h et minuit, ainsi que ceux commençant avant 20h s'ils se terminent après 21h. En journée, affiche les ~30 chaînes couvertes par l'EPG. Pendant le prime time (à partir de 20h), les programmes en cours de toutes les chaînes abonnées s'ajoutent automatiquement.
*   **Onglet Enregistrements :** Vos enregistrements, rangés par émission comme dans « Mes vidéos » : une émission s'ouvre sur ses épisodes enregistrés, un enregistrement seul se lit directement.
*   **Replay par chaîne :** Cliquez sur le bouton "Replay" d'une chaîne pour voir et lire les programmes disponibles en replay ; une série s'ouvre sur ses épisodes. Quand le programme en cours est aussi disponible à la demande, « ⏮ Replay depuis le début » vient en tête.
*   **Enregistrement :** Le bouton d'enregistrement d'une chaîne (onglet Direct), d'un programme pas encore terminé (onglet Ce soir) ou d'un épisode à venir ouvre les mêmes choix que le navigateur de médias : enregistrer l'épisode, la série, ou arrêter celle-ci.
*   **Barres de progression :** Sous une chaîne de l'onglet Direct, où en est le programme en cours ; sous un film, un épisode ou un enregistrement déjà commencé, ce que vous en avez vu selon Molotov, sur n'importe quel appareil. Une série ou le dossier d'une émission se relit quand vous les rouvrez ; la liste des enregistrements avec **Actualiser**, au plus toutes les cinq minutes.
*   **Séries :** Une série s'ouvre, comme dans le navigateur de médias, sur l'épisode où la reprendre selon Molotov (« Reprendre S1 E3 »), puis ses épisodes disponibles, puis ceux **À venir** avec leur date : ces derniers s'enregistrent avec les mêmes choix.
*   **Recherche intégrée :** Barre de recherche pour trouver du contenu : une série s'ouvre sur ses épisodes, un film ou un programme se lit directement, une chaîne se lance en direct. Des séries de même titre sur plusieurs chaînes sont toutes proposées, avec le nom de leur chaîne quand elle est dans le guide.
*   **Sélecteur Chromecast :** Choisissez la cible de lecture (cet appareil ou un Chromecast) directement depuis l'en-tête.
*   **Lecture intégrée :** Cliquez sur une chaîne pour lancer la lecture directement dans le panneau. Le lecteur y affiche le titre de ce qu'il lit, même si autre chose passe sur un Chromecast. L'adresse du flux et le jeton de sa licence ne sont pas gardés dans l'historique de Home Assistant.
*   **Contrôles de lecture :** En lecture locale ou Chromecast, le panneau affiche les contrôles complets : début, retour 30s, retour 10s, play/pause, avance 30s, barre de progression et volume. Sur une chaîne en direct, la barre va du début à la fin du programme à l'écran, et passe au suivant quand il commence, comme le titre, qui suit en moins d'une minute sur Chromecast : un clic mène à l'heure qu'il désigne, et le bouton de début au début du programme, dans la limite des quatre heures de rembobinage. Quand vous regardez la chaîne en différé, **Revenir au direct** ramène au direct. Depuis le panneau, une lecture en pause, locale ou sur un Chromecast, le reste quand vous la déplacez, y compris avec ce dernier bouton, et un déplacement s'arrête au plus tard une seconde avant la fin d'un film ou d'un épisode. Dans une coupure publicitaire s'y ajoute **Passer la pub**, qui mène à la fin de celle-ci. En lecture locale, le panneau cherche les coupures comme le récepteur Arnor (même code) : celles que le flux signale (groupes TF1 et France Télévisions, et d'après leur forme groupe RMC et BFMTV ; sur TF1, TMC, TFX, TF1 Séries Films et LCI, jusqu'à 24 secondes avant le retour du logo de la chaîne, les publicités et bandes-annonces de la chaîne qui suivent étant lues sur les vignettes autour de la fin de chacune, ou jusqu'à 24 secondes avant la première ligne de sous-titres tapée en direct quand elle vient plus tôt, un journal pouvant s'ouvrir sans le logo ; cette suite n'est pas proposée là où les sous-titres n'ont pu être lus, ni là où, dans la minute qui suit la fin signalée, ils vont au rythme d'un dialogue, 27 lignes par minute ou plus, et le logo se voit à peine, 0,4 de sa part habituelle ou plus, sur au moins deux vignettes sur cinq, comme un film qui reprend sous un logo pâle), sur M6, Gulli, Canal J, TIJI, Paris Première, Automoto, Toute l'Histoire et AB 1 d'après le noir d'une demi-seconde qui sépare deux publicités (lu dans la taille des images de trois qualités de la vidéo, environ 11 Mo par heure, ou seulement autour des noirs que montre déjà la vidéo téléchargée par le lecteur quand il en garde au moins 20 secondes d'avance ; sur M6, Gulli, Paris Première, AB 1, Automoto et Toute l'Histoire, en direct comme dans un enregistrement, un noir à cheval sur deux segments de la vidéo compte aussi ; un segment dont l'en-tête donne à ses images une durée impossible, moins de 10 ms ou plus de 100, ne donne aucune coupure ; sur Paris Première, M6, Gulli, Canal J, TIJI, AB 1 et Automoto, une telle coupure finit 8 secondes avant le retour de l'émission vu sur les vignettes, d'après le logo de la chaîne seulement, une vignette où il se voit à peine (0,4 de sa part habituelle) comptant comme l'émission, comme au générique en noir et blanc d'un documentaire, et une ou deux vignettes sans logo ne retardant pas ce retour quand il se montre juste avant, ou se voit à peine dans les deux d'avant, le tout en 16 secondes, comme au début d'un film sur un mur blanc, ni trois quand la vignette d'avant le montre aussi nettement que l'émission, comme au générique d'un dessin animé où il clignote, puis un plan fixe qui touche ce retour (de quatre à quinze vignettes d'affilée, sans le logo mais où son coin se lit pareil, trois autres vignettes au plus avant le retour) comptant comme le début de l'émission, comme l'introduction d'un présentateur en plateau où le logo est dessiné autrement ; là où ce logo, vu juste avant, disparaît de 90 secondes à 20 minutes autour d'au moins quatre noirs à moins de trois minutes l'un de l'autre, trop peu ou trop espacés pour une coupure seuls, c'en est une aussi une fois placée d'après les vignettes), ailleurs d'après le logo de la chaîne dans ses vignettes, et dans un enregistrement d'après ses vignettes (pour un enregistrement ancien qui n'en a pas dans son flux, d'après les planches de vignettes que le service en garde ; là où elles sont à plus de 4 secondes l'une de l'autre, une coupure commence 8 secondes après la première sans le logo, et pas avant l'arrêt des sous-titres) et ses sous-titres (sur TF1, TMC, TFX et TF1 Séries Films, des sous-titres revenus plus de 90 secondes avant le logo peuvent être ceux de publicités : la coupure finit alors avec le logo, sauf si les vignettes le montrent faiblement entre-temps), puis d'après les noirs entre ses publicités, lus autour des coupures ainsi trouvées (sur Paris Première, M6 et T18, aussi là où le logo disparaît, et une coupure ainsi trouvée y va de là où l'émission s'arrête à là où elle reprend, d'après toutes les vignettes ; le bouton y vient là où le logo de la chaîne disparaît, ou celui de l'émission quand l'autre ne se lit pas, ou plus tard, jusqu'au premier noir, tant que l'un de ces logos se voit encore sur deux vignettes d'affilée dans les 12 secondes qui suivent ou reste plus de 32 secondes, M6 retirant le bandeau à côté du sien une cinquantaine de secondes avant ses publicités, et au premier ou au deuxième noir quand les vignettes ne disent pas où l'émission s'arrête, que ce logo a disparu plus de six minutes avant le premier noir, une émission pouvant ne montrer ni l'un ni l'autre, ou plus de 90 secondes si c'est celui de l'émission, qui peut disparaître bien avant les publicités, ou que l'émission est encore à l'écran entre-temps, une autre coupure, même seulement devinée, y finissant ou l'un de ces logos s'y voyant nettement plus de 32 secondes d'affilée ; celle qui durerait ainsi plus de vingt minutes finit à son avant-dernier noir) ; une coupure devinée d'après le logo s'arrête une demi-minute avant son retour, pour ne pas couper le début de l'émission, ou à la fin de celle lue dans les noirs si elle y entre, une fois que les vignettes ont placé celle-ci. Rien n'est cherché sur OCS et les chaînes CINE+, ni dans leurs enregistrements. Rien n'est sauté sans le bouton. Sur Chromecast, le bouton suit ce que le récepteur propose sur le téléviseur. Une bannière de chargement s'affiche lors du lancement d'un cast.
*   **Reprise après une erreur :** Si la lecture dans le panneau s'interrompt parce que l'adresse du flux ou sa licence n'est plus valable, le panneau en demande une nouvelle et reprend au même endroit : le même passage d'un film, la même heure d'une chaîne regardée en différé, sinon le direct. Il essaie cinq fois au plus, de plus en plus espacées sur une demi-minute, puis affiche l'erreur. Après une minute de lecture, une nouvelle interruption a droit à cinq autres essais. « Arrêter » ou un autre choix y met fin.
*   **Audio et sous-titres :** Les pistes choisies pendant une lecture dans le panneau sont retenues par le navigateur pour les suivantes, d'après leur langue et leur nature (audiodescription, malentendants) ; l'arrêt des sous-titres l'est aussi. Un enregistrement dont les sous-titres s'arrêtent avant la fin continue sans eux. Un programme qui n'a pas la piste retenue se lit en français, comme avant tout choix.
*   **Onglet En cours :** L'onglet "En cours" est toujours visible dans la barre d'onglets. Pendant la lecture, le bouton "Retour" ramène à la liste des chaînes tout en conservant le flux actif ; cliquez sur "En cours" pour revenir au lecteur. La barre d'onglets est défilable horizontalement pour rester accessible sur mobile.
*   **Mode plein écran :** Utilisez le bouton plein écran pour une expérience immersive (la barre latérale se masque automatiquement).
*   **Navigation libre :** Vous pouvez naviguer dans Home Assistant pendant une lecture sur Chromecast, elle continue. Une lecture locale s'arrête quand vous quittez le panneau.
*   **Lecture locale + Chromecast :** La lecture locale et le casting sur Chromecast fonctionnent simultanément et indépendamment. Arrêter la lecture locale ne coupe pas le Chromecast et inversement. Le service `media_player.media_stop` arrête le Chromecast sélectionné, et la lecture locale de toutes les pages seulement quand rien n'est casté ; `media_player.turn_off` arrête les deux.
*   **Lecture automatique :** Lors de la lecture d'un épisode de série (enregistrements, replays d'une chaîne ou résultats de recherche), l'épisode suivant se lance automatiquement à la fin du précédent, dans le panneau ou sur le Chromecast où passait celui-ci : celui diffusé ou enregistré après lui, ou le numéro suivant quand la série est rangée par numéros, puis la saison suivante, mais pas quand un cast est arrêté ou perdu avant la fin. Quand Molotov annonce lui-même un épisode suivant, c'est celui-là qui est lu, même après un épisode ouvert seul : une carte le propose dès le générique dans le lecteur du panneau, avec un compte à rebours, et **Lire maintenant** ou **Regarder le générique** y répondent ; ce dernier choix n'enchaîne pas. Sur un Chromecast, le générique n'est pas coupé : l'épisode suivant commence à la fin, sauf avec **Ne pas enchaîner**. C'est la page qui a lancé l'épisode qui le demande : elle doit rester ouverte et à l'écran jusque-là.

### Multi-utilisateurs
La lecture locale est isolée par session de navigateur grâce à un identifiant de session unique :
*   **Lecture privée :** Chaque onglet/navigateur génère un identifiant de session unique. La lecture locale n'affecte que la session qui l'a initiée.
*   **Flux libéré avec la page :** L'intégration lit au plus quatre flux à la fois par compte, Chromecasts compris. Celui d'un onglet fermé ou rechargé est libéré au bout d'une minute, celui d'un ordinateur en veille ou sans réseau au bout de deux minutes environ, de même que celui d'une lecture arrêtée pendant une coupure. Une coupure de moins d'une minute n'arrête rien, sauf dans un onglet caché, que Home Assistant ne reconnecte qu'une fois revenu à l'écran ; après une plus longue, il peut falloir relancer la lecture.
*   **Pas d'interférence :** Plusieurs utilisateurs peuvent lire simultanément des contenus différents en local sans conflit, chacun avec son propre flux.
*   **Chromecast partagé :** La lecture sur Chromecast reste visible par tous les utilisateurs (le Chromecast étant un appareil partagé).
*   **Multi-comptes :** Si plusieurs comptes Molotov sont configurés, un sélecteur d'entité apparaît dans l'en-tête du panneau pour choisir le compte à utiliser.

### Limitations sur mobile
La lecture locale n'est **pas disponible** sur les appareils mobiles (Android/iOS) via l'application Home Assistant Companion :
*   **Raison :** Les WebViews mobiles ne prennent pas en charge Widevine DRM, nécessaire pour décrypter les flux Molotov.
*   **Solution :** Sur mobile, utilisez le **Chromecast** pour regarder le contenu. Sélectionnez un Chromecast dans le menu déroulant du panneau.
*   **Détection automatique :** L'option "Cet appareil" est automatiquement désactivée sur mobile pour éviter les erreurs de lecture.

### Casting
Depuis le navigateur de médias, lorsque vous sélectionnez un programme, vous verrez une ligne **Caster sur …** par Chromecast trouvé sur le réseau ou ajouté dans les options. Pour regarder dans votre navigateur, utilisez le panneau latéral.

Pendant la lecture sur un Chromecast, le **Mode sonore** de la fenêtre du lecteur dans Home Assistant propose les pistes audio et les sous-titres du programme, avec l'audiodescription et les sous-titres pour malentendants quand il en a. Le panneau latéral les propose aussi, sous l'image du Chromecast.

### Multi-Chromecast
L'intégration permet de diffuser simultanément sur plusieurs Chromecasts :
*   **Sessions indépendantes :** Lancez une émission sur un Chromecast et une autre sur un second, chaque session est indépendante.
*   **Contrôles par session :** Play/pause, volume, barre de progression fonctionnent indépendamment pour chaque Chromecast.
*   **Barre multi-cast :** Lorsque plusieurs casts sont actifs, une barre en bas du panneau affiche tous les casts en cours sous forme de chips cliquables.
*   **Changement de focus :** Cliquez sur un chip pour basculer les contrôles vers ce Chromecast. Vous pouvez aussi utiliser la sélection de source dans Home Assistant.
*   **Arrêt individuel :** Chaque cast peut être arrêté indépendamment sans affecter les autres.
*   **Attribut `active_casts` :** Un dictionnaire exposé dans les attributs d'état contenant l'état de chaque session active.

### Fiabilité de connexion Chromecast
L'intégration surveille automatiquement la connexion avec vos Chromecasts pendant la lecture :
*   **Vérification périodique :** La connexion est vérifiée toutes les 30 secondes pour chaque cast actif.
*   **Reconnexion automatique :** En cas de perte de connexion, l'intégration essaie de se reconnecter automatiquement pendant deux minutes, avec un dernier essai à la fin. L'application Molotov n'est pas relancée si elle ne tourne plus sur le Chromecast.
*   **Commandes après une coupure :** Pause, avance et retour attendent que la lecture soit retrouvée avant d'être envoyés, et l'arrêt que l'application le soit, 5 secondes au plus une fois la connexion rétablie. Ils ne le sont jamais à une autre application affichée entre-temps. L'arrêt ferme l'application sur le Chromecast ; si cela échoue alors qu'il est toujours connecté, la session reste affichée pour pouvoir réessayer. Un cast demandé pendant un arrêt vers le même Chromecast attend que celui-ci soit terminé, et un arrêt demandé pendant un changement de contenu arrête le nouveau.
*   **Lancement pendant une coupure :** Si la connexion se coupe avant que le Chromecast ait reçu le nouveau programme, et qu'il joue encore le précédent lancé par l'intégration à son retour, le nouveau est lancé une nouvelle fois, une seule.
*   **Commandes refusées :** Une pause, une reprise ou un saut que le Chromecast refuse n'est pas affiché comme fait.
*   **Détection de prise de contrôle :** Si une autre application (YouTube, Netflix, etc.) prend le contrôle d'un Chromecast, la session Molotov correspondante se termine proprement sans tentative de reconnexion inutile.
*   **Cast depuis un autre appareil :** Si l'application etincelle d'un téléphone lance un autre programme sur le même Chromecast, la session se termine aussi : la position est enregistrée, et le téléviseur continue avec le nouveau programme.
*   **Arrêt intelligent :** Si un Chromecast est éteint ou inaccessible, la session se termine après deux minutes sans réponse : la position de lecture est enregistrée et le flux libéré. Il ne retarde pas non plus un rechargement de l'intégration.
*   **Une connexion par Chromecast :** Elle est fermée à la fin de la lecture, ou remplacée par celle du cast suivant. Deux casts demandés en même temps vers le même Chromecast se font l'un après l'autre, et le même contenu demandé deux fois n'est lancé qu'une fois.
*   **Attributs d'état :** Les attributs suivants sont exposés pendant le casting :
    *   `cast_target` : L'adresse IP du Chromecast ayant le focus.
    *   `cast_connected` : `true` si la connexion du cast focalisé est active, `false` sinon.
    *   `cast_error` : Message d'erreur en cas de problème de connexion.
    *   `active_casts` : Dictionnaire de tous les casts actifs avec leur état (titre, position, volume, etc.).
    *   `media_title` : Le titre de ce que lit le Chromecast ayant le focus. Sur une chaîne en direct, il change quand le programme suivant commence, ce qui peut déclencher vos automatisations qui l'écoutent.

### Changement de chaîne rapide (Zap)
Pendant la lecture sur Chromecast, vous pouvez changer de chaîne ou de programme instantanément :
*   **Pas de reconnexion :** Le changement réutilise la connexion existante.
*   **Détection automatique :** Si vous êtes déjà en train de caster, le système utilise automatiquement le changement rapide.
*   **Fallback :** En cas d'échec du changement rapide, ou si une autre application a pris le téléviseur entre-temps, une reconnexion complète est effectuée.

### Reprise de lecture (Continue Watching)
L'intégration mémorise automatiquement votre position pour le contenu VOD (replay, enregistrements) :
*   **Sauvegarde automatique :** La position est enregistrée lorsque vous arrêtez la lecture, y compris avec la télécommande du téléviseur, ou lancez autre chose sur le même Chromecast. Elle l'est aussi quand Home Assistant s'arrête ou que l'intégration est rechargée pendant un cast : le téléviseur continue alors la lecture seul. Pour ce qui est lu dans le panneau, elle est relevée toutes les dix secondes, à la pause, après un saut et quand vous l'arrêtez dans le panneau, et écrite sur le disque une demi-minute après le dernier relevé ou quand Home Assistant s'arrête.
*   **Reprise automatique :** Lors du relancement du même contenu, même depuis un autre endroit (enregistrements, page de la série, replays, recherche), la lecture reprend là où vous vous étiez arrêté. La position gardée par Molotov compte aussi, celle d'un film commencé sur votre téléphone ou dans l'application officielle : la plus avancée des deux est retenue. Un contenu vu ailleurs jusqu'à 15 secondes de sa fin ou de son générique reprend à son début ; vu ici jusqu'à sa fin, il y reprend aussi, même recommencé ailleurs depuis.
*   **Critères de sauvegarde :**
    *   Position sauvegardée ici uniquement après 60 secondes de visionnage ; Molotov la garde dès 10 secondes.
    *   Au-delà de 95% du contenu vu ici, il compte comme vu et reprendra à son début.
    *   Position non sauvegardée si l'épisode est arrêté pendant son générique de fin, une fois l'épisode suivant annoncé : il compte comme vu.
*   **Expiration :** Les positions sont automatiquement supprimées après 30 jours.
*   **TV en direct :** La reprise ne s'applique pas au contenu en direct.
*   **Sur les autres appareils :** Sur Chromecast comme dans le panneau, la position est aussi envoyée à Molotov pendant la lecture (replay, enregistrements), ce qui tient à jour « Continuer à regarder » dans l'application Molotov et sur vos autres appareils. Un épisode laissé dans son générique de fin y est indiqué comme vu, comme le fait l'application officielle.

## 🔒 Sécurité

*   **Encodage des entrées :** Les requêtes de recherche sont correctement encodées (URL-encoding) avant d'être envoyées à l'API pour éviter toute injection de paramètres.
*   **HTTPS uniquement :** Toutes les communications avec l'API Molotov utilisent HTTPS.
*   **Pas de mot de passe :** Le compte est relié par un code, comme un téléviseur ; l'intégration ne connaît pas le mot de passe (une intégration configurée avant par mot de passe le garde jusqu'à sa prochaine liaison par code).
*   **Jeton de session :** Le jeton de rafraîchissement de la session est conservé dans la configuration de l'intégration, dans le stockage de Home Assistant, pour rouvrir la session après un redémarrage sans rien demander ; le jeton d'accès reste en mémoire. Un arrêt ou un rechargement pendant un renouvellement attend la réponse de Molotov (20 s au plus), qui contient le nouveau jeton.
*   **Récepteur personnalisé :** Pour envoyer la position de lecture à Molotov, il reçoit le token d'accès de la session, et seulement pour une adresse de Molotov (fubo.tv ou molotov.tv). Il garde ce token, comme le jeton DRM, hors de l'état que le Chromecast donne aux autres appareils du réseau.

## 🏗️ Architecture

Le code suit une structure modulaire :
*   **`__init__.py`** : Configuration de l'intégration, enregistrement du panneau latéral et des plateformes.
*   **`const.py`** : Constantes, préfixes d'identifiants médias, chaîne user-agent.
*   **`models.py`** : Dataclasses partagées (`EpgProgram`, `EpgChannel`, `EpgData`, `BrowseAsset`).
*   **`config_flow.py`** : Flux de configuration (liaison par code + options).
*   **`api.py`** : Client HTTP Molotov avec retry automatique et gestion des tokens.
*   **`coordinator.py`** : Coordinateur HA pour les mises à jour EPG, parsing des données brutes. Le guide arrive par pages de 100 chaînes, toutes lues.
*   **`helpers.py`** : Identifiant d'appareil, parsing (timestamps, images, programmes EPG) et découverte des cibles de cast.
*   **`papi.py`** : Lecture des pages de Molotov (cartes, épisodes, replays, enregistrements, recherche).
*   **`browse.py`** : Construction de l'arborescence du navigateur de médias.
*   **`media_player.py`** : Entité media player HA, casting, lecture locale.
*   **`pages.py`** : Pages du panneau qui lisent un flux dans leur navigateur, pour le libérer quand elles disparaissent et recevoir la position de lecture.
*   **`playhead.py`** : Position de lecture gardée par Molotov : où reprendre, et envoi de celle du panneau.
*   **`text.py`** : Entité de recherche textuelle.
*   **`chromecast.py`** : Connexion, cast et reconnexion Chromecast.
*   **`cast_control.py`** : Commandes envoyées à ce qui joue sur un Chromecast.
*   **`cast_status.py`** : Lecture de ce que le statut d'un Chromecast dit du programme en cours, des pistes et des publicités.
*   **`storage.py`** : Stockage persistant des positions de reprise de lecture.
*   **`translations/`** : Traductions du flux de configuration (français, anglais).
*   **`panel/src/molotov-panel.js`** : Panneau LitElement frontend.
*   **`panel/src/recovery.js`** : Reprise de la lecture dans le panneau après une erreur.
*   **`panel/src/tracks.js`** : Audio et sous-titres choisis dans le panneau, retenus par le navigateur, et fin des sous-titres d'un enregistrement.
*   **`panel/src/up-next.js`** : Épisode suivant proposé pendant le générique, et son compte à rebours.

## 🛠️ Avancé

### Développement du panneau
Le panneau utilise LitElement et est bundlé avec esbuild.

```bash
cd panel
npm install
npm run build
```

Le fichier bundlé est généré dans `custom_components/molotov_tv/www/molotov-panel.js`. Le cache du navigateur est invalidé automatiquement à chaque rebuild grâce à un hash du contenu du fichier.

### Hébergement du récepteur personnalisé
Le "Récepteur Arnor" est la page web que le Chromecast ouvre pour lire ce que l'intégration lui envoie. Son code source vit dans un dépôt dédié : **[renaudallard/etincelle_receiver](https://github.com/renaudallard/etincelle_receiver)**. Les utilisateurs avancés peuvent héberger leur propre version (HTTPS), l'enregistrer comme récepteur personnalisé dans la [Google Cast SDK Console](https://cast.google.com/publish/), puis renseigner l'App ID obtenu dans `const.py`.

#### Contrôles à la télécommande
Sur un appareil doté d'une télécommande (Chromecast avec Google TV, Android TV), la lecture se pilote directement avec les flèches :

*   **◄ / ►** : recul de 10 s / avance de 30 s. Maintenir la touche accélère le défilement (le pas grandit tant que la touche reste enfoncée, jusqu'à un maximum), et l'aperçu affiche la position cible ainsi que la vitesse (×N). Les appuis s'accumulent et le saut n'est appliqué qu'une seule fois, à l'arrêt des appuis. Sur une chaîne en direct, le saut reste borné à la fenêtre de différé disponible.
*   **▼** : ouvre le menu (recul, avance, redémarrer, piste audio). Les entrées de saut y restent disponibles en secours sur les télécommandes qui ne transmettent pas les flèches.
*   **▲ / Retour** : ferme le menu.
*   **OK** : ouvre le menu, ou valide l'élément sélectionné.

## ⚠️ Clause de non-responsabilité

Ce projet est une intégration non officielle et n'est **pas affilié à, approuvé par, ou associé à Molotov TV**. Tous les noms de produits, logos et marques sont la propriété de leurs détenteurs respectifs.

## 📄 Licence

Ce projet est sous licence BSD 2-Clause. Voir le fichier [LICENSE](LICENSE) pour plus de détails.
