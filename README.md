# 🌿 Verdance — un jeu d’aventure pour apprendre le Green IT

**Verdance** est un jeu d’aventure-action 2D en pixel art, en vue de dessus, inspiré des grands jeux d’aventure des années 90. Il remplace le site de cours « Formation GreenIT – Master 2 » et sert à la fois de **support de cours** et d’**évaluation**.

Le monde de Verdance a été brûlé par l’Omnium, une machine-monde gloutonne. L’élève explore 10 régions, de la compréhension du problème jusqu’aux solutions : climat, limites planétaires, fabrication du matériel, réseaux, centres de données, IA, fin de vie et lois, éco-conception, mesure. Il parle aux habitants, combat des créatures qui l’attaquent avec des idées reçues, résout des escape games et replante 8 Graines-Mères. Le monde **reverdit** au fur et à mesure.

- **Durée** : environ 4 h pour la quête principale, 5 à 6 h pour un élève sérieux, environ 7 h 30 de contenu au total.
- **Contenu** : 10 régions, 62 personnages, 10 quêtes principales et 34 quêtes secondaires. Le jeu propose 9 donjons d’escape game et 57 énigmes, dont 80 questions de QCM. S’y ajoutent 12 questions ouvertes, 6 missions terrain, 101 fragments de Codex sourcés, 71 « bulles » de combat (vrai/faux) et 33 défis d’élite.
- **Technique** : HTML, CSS et JavaScript natifs, **sans dépendance, sans build, sans serveur**. Le pixel art et la musique sont **générés par le code** : aucune image, aucun son, aucune police téléchargée.
- **Bilan** : l’élève génère un **PDF** protégé contre la modification et signé, conservé dans son navigateur. Il vous l’envoie. Vous importez tous les PDF dans `correction.html` pour noter et exporter la classe en CSV.

---

## 1. Déployer sur GitHub Pages (5 minutes)

1. Créez un **nouveau dépôt** sur GitHub, par exemple `verdance`. Il peut être public.
2. Copiez **tout le contenu** de ce dossier à la racine du dépôt : `index.html`, `correction.html`, `css/`, `js/`, `docs/`, `README.md`.
   - Par l’interface web : *Add file › Upload files*, glissez les fichiers et dossiers, puis *Commit*.
   - Ou en ligne de commande : `git init`, `git add .`, `git commit -m "Verdance"`, `git remote add origin …`, `git push -u origin main`.
3. Dans le dépôt : **Settings › Pages › Build and deployment** → *Source* : **Deploy from a branch**, *Branch* : **main** et **/ (root)** → *Save*.
4. Après 1 à 2 minutes, le jeu est en ligne sur `https://<votre-compte>.github.io/verdance/`.
   - L’outil de correction se trouve sur `https://<votre-compte>.github.io/verdance/correction.html`.

> **Avant de déployer**, modifiez les codes secrets dans `js/content/config.js` (voir section 2).
>
> **Test en local** : les modules JavaScript ne fonctionnent pas en ouvrant `index.html` directement depuis le disque. Lancez un petit serveur dans le dossier, par exemple `python3 -m http.server`, puis ouvrez `http://localhost:8000`.

---

## 2. Configuration (`js/content/config.js`)

| Réglage | Rôle | À faire |
|---|---|---|
| `courseName`, `schoolName` | Titres affichés dans le jeu et sur le bilan | Personnalisez-les |
| `teacherCode` | Code du **mode enseignant** et de `correction.html` | **Changez-le** |
| `pdfOwnerPassword` | Mot de passe « propriétaire » du PDF : empêche sa modification dans les lecteurs PDF | **Changez-le** |
| `pdfUserPassword` | Mot de passe d’**ouverture** du PDF (optionnel) | Laissez `''` pour que l’élève puisse relire son bilan |
| `integritySecret` | Secret qui signe le bilan (code d’intégrité) | **Changez-le**, puis ne le modifiez plus de l’année : les anciens bilans ne seraient plus vérifiables |
| `grading` | Barème (voir section 5) | Ajustez si besoin |
| `resources` | Documents débloqués à la fin du jeu (cours complet, projet d’évaluation) | Déposez les PDF dans `ressources/` et listez-les ici |
| `openMinWords` | Nombre de mots conseillé pour les questions ouvertes | 25 par défaut |
| `videoMinSeconds` | Temps minimal avant de pouvoir valider une vidéo obligatoire | 45 s par défaut |

⚠ **Honnêteté technique** : sur un site statique, le code source est public. Un élève très motivé peut donc lire les mots de passe et le secret dans le code. Les protections (PDF verrouillé et code d’intégrité) arrêtent les retouches ordinaires, pas une fraude déterminée. C’est suffisant pour un usage en classe, et `correction.html` signale tout bilan dont les données ont été modifiées.

---

## 3. Utilisation en classe

1. Donnez le lien du jeu aux élèves. Chacun joue sur **son navigateur** : une session correspond à un joueur.
2. Au premier lancement, l’élève saisit son **prénom, son nom et son groupe** (texte libre) et choisit une difficulté. La difficulté est indiquée dans le bilan. Par défaut : **Apprentissage**. Le but est d’apprendre, pas d’être bon·ne en jeu vidéo :
   - dégâts réduits, moins de monstres, boss moins résistants ;
   - pas de chronomètre sur les parades et défis, et une erreur ne coûte pas de vie ;
   - après chaque parade ou défi, une carte « À retenir » explique la réponse ;
   - dans un QCM, après deux erreurs, la bonne réponse s’affiche avec son explication ;
   - dans une énigme, après deux essais ratés, un coup de pouce gratuit apparaît.
3. **Fil narratif et guidage** : Pousse, un esprit-graine, accompagne l’élève.
   - À l’arrivée dans chaque région, une carte de chapitre raconte l’histoire, annonce **ce que l’élève va apprendre** et donne la mission.
   - Après chaque Graine-Mère replantée, un bilan **« Ce que tu as appris »** résume 3 points clés et indique où aller ensuite.
   - La touche **H** (ou le bouton **?**) ouvre « Que dois-je faire ? » : l’objectif, la direction et la distance, comment faire, les étapes de la quête et l’histoire du chapitre.
   - La flèche jaune pointe toujours vers l’objectif, avec la distance en pas.
   - Si l’élève semble bloqué quelques minutes, Pousse lui rappelle son objectif.
4. La **sauvegarde est automatique** dans le navigateur. L’élève peut fermer et reprendre plus tard avec « Continuer », sur le **même navigateur et le même appareil**.
5. À tout moment, et automatiquement à la fin du jeu, l’élève génère son **bilan PDF** : *Menu (Échap) › Mon bilan*, ou *Écran-titre › Mes bilans*. Le PDF se télécharge et reste enregistré dans « Mes bilans », d’où il peut être retéléchargé.
6. L’élève **vous envoie le PDF** par e-mail, ENT ou dépôt de devoir. En secours, un export JSON est disponible.

**Commandes** :

| Action | Clavier | Autres |
|---|---|---|
| Se déplacer | ZQSD, WASD ou flèches | Manette ; joystick virtuel sur écran tactile |
| Attaquer | Espace ou J | |
| Interagir | E ou K | |
| Bouclier (parade de vérité) | Maj ou L | |
| Roulade | Ctrl ou U | |
| Menu | Échap | |
| Inventaire | I | |
| Carte | M | |
| Codex | C | |
| Journal | O | |
| **Que dois-je faire ?** | **H** ou F1 | bouton **?** sur écran tactile |

**Accessibilité** (*Options*) :
- taille et vitesse du texte ;
- réduction des animations (pas de secousses ni de particules) ;
- contraste renforcé ;
- modes « Apprentissage » (par défaut) et « Exploration » (aucun dégât) ;
- volumes réglables.

---

### Temps forts pédagogiques et ludiques

- **La Grande Fresque** (Steppes de l’Holocène, auprès de Dame Serre, avant le Temple de la Serre). C’est le moment le plus opportun : l’élève vient de voir l’Holocène, la Grande Accélération, la vidéo de J. Rockström et l’Épreuve des Carottes, et le temple qui suit porte sur l’effet de serre. En **glisser-déposer** (souris, tactile, ou clic carte puis clic colonne), il range 15 cartes dans la chaîne *activités → émissions → mécanismes → effets physiques → conséquences*. Il remet ensuite dans l’ordre la chaîne de son propre smartphone, puis lit quatre messages de prise de conscience et peut écrire ce qui l’a le plus surpris. Sa réflexion figure dans le bilan. Les cartes sont originales et modifiables dans `r_steppe.js › PUZZLES.fresque_verdance`.
- **Mon engagement** (fin du jeu, après le plan d’action) : l’élève coche une à trois actions concrètes, les formule avec ses mots, choisit une échéance et un indicateur. L’engagement figure dans le bilan PDF, dans `correction.html` et dans l’export CSV. Les actions proposées sont modifiables dans `story.js › COMMITMENTS`.
- **Temples façon Zelda** (les 8 temples à Graine-Mère). Chaque temple est une grille de 7 salles avec une carte en haut à gauche, une petite clé et une grande clé.
  - **Énigmes du cours** : elles ouvrent des portes, parfois à distance.
  - **Une salle signature par temple**, avec une mécanique propre liée à son thème. La réussir fait apparaître la petite clé, qui ouvre la porte à serrure :
    - Serre : pousser les gaz sur leur pouvoir de réchauffement (PRG) ;
    - Observatoire : régler 9 dalles sur l’état des limites planétaires ;
    - Fonderie : creuser un filon de métaux ;
    - Relais : trier ses données ;
    - Salle des Machines : éteindre les serveurs inutiles pour faire baisser la chaleur ;
    - Oracle : traverser des murs-mirages ;
    - Procès : trouver des pièces pour réparer un téléphone ;
    - Atelier : alléger une page web obèse.
  - **Plan en miroir** un temple sur deux.
  - **Salle des réponses** : une stèle affiche une idée reçue du cours, et l’élève pousse un bloc sur la dalle **VRAI** ou **FAUX**. C’est une question de cours transformée en mécanisme.
  - **Salle des cristaux** : l’élève frappe 4 cristaux **dans l’ordre** d’une séquence du cours (cycle de vie, chaîne de causes…), et la **grande clé** apparaît.
  - **Grande porte** : derrière, un Gardien à deux phases, qu’on ne bat qu’en parant ses bulles d’idées reçues.
  - **Suivi** : les réponses VRAI/FAUX et les erreurs sur les cristaux figurent dans le bilan.
  - **Modifier** : les séquences des cristaux sont dans `story.js › SEQUENCES`. Le guidage (flèche, objectif, touche H) suit pas à pas la progression dans le temple.
- **Exploration** : 9 coffres « à revisiter » marqués d’un 🔒, qui s’ouvrent avec un objet obtenu plus loin (fragments de feuille et graines). Un compteur (fragments, coffres, secrets) apparaît dans l’inventaire.
- **Mise en scène** : à la première arrivée dans une région, une courte cinématique survole le temple (désactivée avec « Réduire les animations »). Quand une région reverdit, ses habitants sautent de joie.

### Guide des solutions

**`SOLUTIONS.md`** contient toutes les réponses : le parcours de chaque quête, les solutions des 57 énigmes et quiz (avec l’endroit où elles se trouvent et le point « à retenir »), les 71 idées reçues des combats, les défis d’élite, les questions ouvertes, les missions terrain, les passages et les grottes secrètes.
- Il est **généré à partir du contenu** : après toute modification de `js/content/`, relancez `node tools/gen-solutions.mjs`.
- Un lien « 📘 Guide des solutions » apparaît dans l’aide du jeu (touche **H**). Pour le masquer, mettez `solutionsLink: ''` dans `config.js`.
- Attention : le dépôt étant public, ce fichier l’est aussi. Le suivi reste juste : une énigme réussie après plusieurs essais rapporte moins qu’une réussite au premier essai.

### Le support de cours PDF (`ressources/Cours-Green-IT.pdf`)

Un cours autonome, qui se lit sans le jeu : 4 modules, 9 chapitres, vidéos avec liens cliquables et repères horaires, activités pratiques, exercices et réponses commentées. Il est **généré** à partir du contenu du jeu (`js/content/`) et d’un fichier d’édition propre au cours (`tools/cours-edition.mjs` : titres, objectifs, consignes, réécritures).

- Régénérer après une modification du contenu : `node tools/gen-cours.mjs` (avec `npm i playwright` pour produire directement le PDF ; sinon, ouvrir `tools/out/cours-green-it.html` dans Chrome › Imprimer › PDF).
- Un contrôle bloque la génération si une formulation liée au jeu ou au tutoiement subsiste (`tools/out/nettoyage.log` liste ce qui a été retiré).

### Ressources de fin de jeu

À la fin du jeu, l’élève débloque les documents listés dans `config.js › resources` (dossier `ressources/`) :
- **Cours complet Green IT** (`ressources/Cours-Green-IT.pdf`) ;
- **Projet d’évaluation** « Green Campus & Sobriété numérique » (`ressources/Projet-evaluation-Green-IT-M2.pdf`).

Ils apparaissent sur l’écran de fin, dans l’onglet **📚 Ressources** du menu (verrouillé avant la fin) et sur l’écran-titre. L’enseignant y accède sans jouer : `?prof` ou *Options › Mode enseignant* sur l’écran-titre, ou en haut de `correction.html`. Pour remplacer un document, gardez le même nom de fichier.

### Le miroir et la Surchauffe (le déclic)

- **Le miroir** : au début d’une nouvelle partie, l’élève indique ses appareils et son rythme de renouvellement du smartphone. Le jeu affiche l’empreinte de fabrication (kg CO₂e, km en voiture, part du budget annuel de 2 t, matières extraites), puis le levier le plus efficace (garder son téléphone 2 ans de plus). Des rappels personnalisés reviennent à l’ouverture de certains chapitres. Facteurs et sources : `js/content/miroir.js`.
- **La Surchauffe** : une jauge sous la Verdance. Elle monte avec le temps de jeu actif et les erreurs, et baisse avec les bonnes réponses, les énigmes, les missions et les Graines-Mères. À 50, 70, 85 et 100 %, une alerte présente un **fait réel sourcé** (le choc), un **choix d’action** (le levier) et la **preuve** que ce levier marche. Au-delà de 45 %, l’écran rougit ; à 85 %, des coupures de réseau apparaissent. Elle n’entre pas dans la note. Réglages et alertes : `js/content/surchauffe.js`.
- Mode enseignant : boutons « Surchauffe +20 », « Déclencher une alerte », « Surchauffe figée ». Le bilan PDF indique le miroir et le parcours de Surchauffe.

### Témoins, espoirs et bascule

- **Témoins** : à la première entrée dans une région, une personne raconte ce qu’elle a vécu (inondations au Pakistan, coraux blanchis, mine de cobalt à Kolwezi, câble coupé aux Tonga, eau des centres de données à The Dalles, turbines à gaz de l’IA à Memphis, décharge d’Accra, PC abandonnés à la fin de Windows 10). Personnages fictifs, situations réelles, avec le fait et sa source. Le guide de la région y fait ensuite écho.
- **Espoirs chiffrés** : la synthèse de chaque Graine-Mère se termine par une réussite réelle (« Ça marche déjà »), sourcée.
- **La bascule** : après la 4e Graine-Mère, l’Omnium montre la trajectoire de l’empreinte du numérique (+45 % en 2030, presque ×3 en 2050, ADEME-Arcep). La Surchauffe monte, puis l’élève active deux leviers et voit la courbe plier (−16 % possible en 2030).
- Contenu modifiable : `js/content/temoins.js`.

### Outils réels branchés sur le jeu

- **Réseau électrique en direct** (Vigie, Marais) : intensité carbone et mix de l’électricité française en ce moment (RTE éCO2mix, données ouvertes sans clé), puis une question sur le calcul « carbon-aware ».
- **Ce site est-il vert ?** (Calorine, Citadelle) : l’élève teste un vrai domaine avec l’API de la Green Web Foundation.
- **Missions** : comparateur Impact CO₂ de l’ADEME (Steppes), calculateur EcoLogits (Désert), simulateur En-ROADS du MIT (Sanctuaire, après le plan d’action). Les réponses vont dans le bilan.
- Si un service ne répond pas (hors ligne, réseau filtré), le jeu affiche un lien vers l’outil officiel. Code : `js/core/live.js`. Les mêmes outils sont repris comme activités dans le cours PDF.
- **Régions reverdies** : plus aucune créature n’y apparaît ; celles présentes se dissipent à la replantation.

### Rappels espacés après chaque Graine-Mère

Après la synthèse « Ce que tu as appris » d’une région, Pousse pose **3 questions vrai/faux sur la région précédente** (le Village pour la première graine). Il pioche d’abord dans les idées reçues ratées en combat. Une erreur de rappel revient au rappel suivant (« revanche »). Les questions viennent des `STATEMENTS` de chaque région, il n’y a rien à rédiger en plus. Le score des rappels figure dans le bilan PDF.

### Débrief de fin de journée (`debrief.html`)

Des slides d’**échange uniquement** (aucun contenu de cours) pour clore la journée en 45 à 60 minutes : météo, surprises, avant/après, discussion à deux, engagements, idées pour l’école, lancement du projet. Chaque slide a des **notes d’animation** (ce qu’on dit, comment relancer, que faire si personne ne parle) : un animateur sans connaissance en Green IT peut le mener.
- Accès : `debrief.html` + code enseignant, ou via les ressources en mode enseignant et `correction.html`.
- Clavier : ← → pour naviguer, **N** pour les notes, **T** pour le minuteur, **F** pour le plein écran.
- **🖥 Vue animateur** : une 2e fenêtre avec les notes, synchronisée, pour votre écran pendant que la salle voit les slides.
- **🖨 Fiche animateur** : version imprimable (4 pages).
- Contenu modifiable dans `js/content/debrief.js`.

### Changer de PC : exporter / importer une partie

La partie est sauvegardée automatiquement **dans le navigateur** (rien n'est envoyé sur un serveur). Pour la reprendre sur un autre ordinateur ou un autre navigateur :

1. Sur l'ancien PC : écran-titre → **💾 Exporter la partie** (ou en jeu : Échap → Options → **📤 Exporter ma partie**). Un fichier `Verdance_sauvegarde_Prénom_date.json` est téléchargé ; les bilans déjà générés y sont inclus.
2. L'élève garde ce fichier (clé USB, mail, cloud).
3. Sur le nouveau PC : écran-titre → **📂 Importer** → choisir le fichier → confirmer → **▶ Continuer**.

L'import remplace la partie présente dans ce navigateur (une confirmation l'indique). Une actualisation forcée (Ctrl+F5 / Cmd+Maj+R) **n'efface pas** la sauvegarde.

## 4. Corriger avec `correction.html`

1. Ouvrez `correction.html` et saisissez le `teacherCode`.
2. **Glissez tous les PDF reçus** dans la zone prévue. Les fichiers JSON de secours sont aussi acceptés.
3. Pour chaque élève, l’outil affiche :
   - **✔ authentique** ou **⚠ modifié**, grâce au code d’intégrité ;
   - le temps de jeu, la verdance, les quêtes et la note automatique sur 16 ;
   - un avertissement si le **mode enseignant** a été utilisé sur sa partie.
4. Cliquez sur **Détail / noter** pour lire les **12 réponses ouvertes** et saisir vos notes. Le total des questions ouvertes est plafonné à 4.
5. Cliquez sur **Exporter la classe en CSV** pour obtenir un fichier qui s’ouvre dans Excel ou LibreOffice, avec le séparateur `;`.

Tout reste dans votre navigateur : aucune donnée n’est envoyée sur Internet. Si un élève envoie plusieurs bilans, seul le plus récent de sa partie est conservé.

---

## 5. Notation (note indicative sur 20)

| Bloc | Points | Calcul |
|---|---|---|
| **QCM et énigmes** | 10 | Réussite **au premier essai**, pondérée : énigmes principales ×3, secondaires ×1, défis de combat ×0,5. Une énigme non-QCM vaut 2 questions : 100 % si réussie du premier coup, 80 % en 2 essais, 60 % au-delà. Les énigmes **principales non tentées comptent 0**. Chaque indice coûte −0,25 pt, avec un maximum de −2. |
| **Progression et exploration** | 4 | Quêtes principales (62,5 %), quêtes secondaires (25 % : 80 % des quêtes secondaires suffisent pour le maximum), exploration et secrets (12,5 %). |
| **Engagement** | 2 | Dialogues **réellement lus** (40 % : une bulle passée trop vite compte comme « survolée »), vidéos obligatoires (30 %), missions terrain (30 %). |
| **Questions ouvertes** | 4 | **Votre note**, saisie dans `correction.html`. |

Le PDF contient aussi le détail de chaque QCM (réponses données et nombre d’essais), des énigmes (réussie ou abandonnée, essais, indices, durée), des quêtes (faite, en cours ou ignorée), le temps par région, les dialogues lus ou survolés, les PNJ jamais abordés, les combats, le taux d’exploration et les réponses aux missions terrain.

Tous les poids sont modifiables dans `config.js › grading`.

---

## 6. Modifier le contenu (sans toucher au moteur)

Tout le contenu pédagogique est dans **`js/content/`**. Ce sont des fichiers de **données** : seuls les textes entre guillemets sont à modifier.

| Fichier | Contenu |
|---|---|
| `config.js` | Réglages enseignant |
| `common.js` | Objets, **vidéos**, **missions terrain**, **questions ouvertes** (`QUESTIONS`), limites planétaires, textes d’intro et de fin |
| `r_village.js` … `r_sanctuaire.js` | Une région par fichier : PNJ et dialogues (`NPCS`), quêtes (`QUESTS`), énigmes et QCM (`PUZZLES`), Codex, fresques, bulles de combat (`STATEMENTS`), défis d’élite (`COMBAT`) |
| `story.js` | **Fil narratif** : cartes de chapitre (histoire, objectifs d’apprentissage, mission), bilans « Ce que tu as appris », cibles de la flèche, conseils « Comment faire ? » |
| `world.js` | Géographie : position des PNJ et lieux, passages entre régions, donjons, grottes |
| `mobs.js` | Bestiaire |

**Exemples courants** :

- **Changer une question ouverte** : dans `common.js › QUESTIONS`, modifiez `title` et `q`. Gardez l’identifiant (par ex. `q5_usage`) et la ligne `onDone`, qui fait avancer la quête.
- **Modifier un QCM** : dans le fichier de la région, cherchez `type: 'qcm'`. Chaque question a :
  - `q`, l’énoncé ;
  - `options`, la liste des réponses ;
  - `a`, l’index de la bonne réponse, **en partant de 0** ;
  - `explain`, l’explication affichée après la réponse.
  
  L’ordre des options est mélangé à l’affichage.
- **Ajouter une idée reçue en combat** : ajoutez une ligne dans `STATEMENTS` avec les champs suivants :
  - `v: false` pour une idée fausse, `v: true` pour un fait ;
  - `t`, l’affirmation ;
  - `x`, l’explication ;
  - `r`, la région, ou `'*'` pour toutes les régions.
- **Changer un chiffre** : cherchez-le dans le Codex (`CODEX`) et dans les dialogues de la région, et mettez à jour la source citée.
- **Mise en forme des textes** : `**gras**`, `*italique*` et `[lien](https://…)` sont acceptés.

Après modification, rechargez la page. En cas d’erreur de syntaxe (virgule ou guillemet oublié), la console du navigateur (F12) indique le fichier et la ligne.

**Mots-clés des scripts**, dans les champs `if` et `act`. Ils ne sont utiles que pour des modifications avancées :
- **conditions** : `flag:x`, `!flag:x`, `item:x`, `quest:x`, `done:x`, `step:x>=2`, `puzzle:x`, `seeds>=4`, combinables avec `&` (et) et `|` (ou) ;
- **actions** : `quest:x`, `step:x:n`, `done:x`, `give:objet`, `codex:id`, `puzzle:id`, `video:id`, `mission:id`, `open:id`, `graines:n`, `heal`, `flag:x`, `toast:texte`.

---

## 7. Mode enseignant

Pour l’activer :
- *Options › Mode enseignant*, puis saisissez le `teacherCode` ;
- ou ajoutez `?prof` à l’adresse (`…/index.html?prof`).

Un onglet **Enseignant** apparaît dans le menu, avec :
- la **téléportation** vers n’importe quelle région ;
- tous les objets clés ;
- l’ouverture de tous les passages ;
- l’invincibilité et la vitesse ;
- la replantation de graines ;
- l’accès direct au boss ;
- un bouton **Résoudre** dans chaque énigme ;
- la **couverture de l’inventaire** : la liste des 190 éléments de l’ancien site et l’endroit où chacun se trouve dans le jeu.

Son usage est signalé dans le bilan.

---

## 8. Documents de conception

- `docs/01-inventaire.md` : l’inventaire exhaustif de l’ancien site (190 éléments), avec les chiffres à mettre à jour ou à vérifier.
- `docs/02-game-design.md` : le game design et la table de correspondance contenu → jeu.
- `docs/03-mise-a-jour-contenu.md` : les chiffres actualisés, leurs sources et les points d’incertitude.

---

## 9. Données personnelles (RGPD)

- Seuls le prénom, le nom et le groupe (texte libre) sont saisis. Pas d’e-mail ni d’identifiant.
- **Aucune donnée ne quitte l’appareil de l’élève** : pas de serveur, pas de cookie, pas de traceur. Le jeu n’appelle aucun service externe, sauf les vidéos YouTube (youtube-nocookie.com), et **seulement si l’élève clique** pour en charger une.
- Les données sont stockées dans le `localStorage` du navigateur. L’élève peut les effacer en lançant une nouvelle partie ou en vidant les données du site.
- Le bilan PDF est transmis par l’élève lui-même. Côté enseignant, `correction.html` traite les fichiers localement.

---

## 10. Crédits et licences

- **Code, pixel art, musique et effets sonores** : originaux, générés procéduralement. Aucun asset tiers, aucun personnage protégé.
- **Polices** : polices système uniquement.
- **Vidéos** (chargées à la demande, hébergées par leurs auteurs sur YouTube) :
  - World Economic Forum (Johan Rockström) ;
  - TF1 Info ;
  - Christophe Cassou ;
  - ARTE ;
  - ADEME ;
  - Radio-Canada Info ;
  - Agence Concept Image ;
  - deux vidéos pédagogiques reprises de l’ancien cours.
- **Graphiques des fresques** : redessinés à partir des données sources citées dans le jeu (Copernicus, SDES, Potsdam Institute, EuChemS, AIE, decrypterlenergie.org, GreenIT.fr / The Shift Project…). Les images d’origine de l’ancien site ne sont pas reprises.
- Les chiffres sont datés et sourcés dans le Codex. Voir `docs/03-mise-a-jour-contenu.md`.
