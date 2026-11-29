// =============================================================
// cours-edition.mjs — ÉDITION DU COURS PDF (indépendant du jeu)
// Tout ce qui est propre au support de cours : titres, objectifs,
// ordre des chapitres, consignes, réécritures. Le contenu factuel
// (fiches, chiffres, sources) est lu dans js/content/.
// Usage : node tools/gen-cours.mjs
// =============================================================

export const META = {
  title: 'Green IT — Numérique responsable',
  subtitle: 'Support de cours',
  level: 'Master 2',
  author: 'Grégoire Karydes',
  edition: 'Édition 2026-2027',
  footer: 'Green IT — Numérique responsable · G. Karydes',
};

export const PREFACE = `Le numérique est souvent présenté comme un levier de la transition écologique : télétravail, optimisation, réseaux électriques intelligents… Mais il repose sur des milliards d’équipements, de câbles et de centres de données très matériels. Son empreinte grandit, et elle est largement sous-estimée.

En tant que futurs managers et décideurs IT, votre rôle dépasse l’exécution technique : vous aurez à arbitrer entre innovation et sobriété, à choisir du matériel, des hébergeurs, des modèles d’IA, et à piloter des projets. Ce cours vous donne les clés pour le faire en connaissance de cause.

Il suit un fil en quatre modules : comprendre le problème (climat, limites planétaires), mesurer le poids du numérique (matériel, réseaux, centres de données, IA), agir (cadre légal, éco-conception), puis mesurer et piloter. L’objectif final : être capable de présenter un plan d’action Green IT complet, chiffré et argumenté.`;

export const HOWTO = [
  '**Les fiches** présentent les notions et les chiffres clés. Chaque chiffre est daté et sourcé : quand une estimation est fragile, c’est indiqué.',
  '**Les vidéos** font partie du cours. Les liens sont cliquables et les repères horaires renvoient directement au bon passage.',
  '**Les activités pratiques** se font sur des outils en ligne gratuits (ADEME, EcoIndex…). Elles prennent 5 à 15 minutes.',
  '**Vrai ou faux** et **S’entraîner** permettent de vérifier vos acquis. Les réponses commentées sont à la fin de chaque chapitre.',
  '**Les questions de réflexion** préparent le projet de fin de cours : gardez une trace de vos réponses.',
];

export const QUOTE = '« La ligne de code la plus écologique est celle que l’on n’écrit pas. La sobriété numérique n’est pas une contrainte, c’est un levier d’innovation et d’excellence technique. »';

/** Ordre et titres du cours. `r` = identifiant du contenu source. */
export const MODULES = [
  { n: 0, title: 'Introduction', chapters: [
    { r: 'village', n: 'Intro', title: 'Le paradoxe du numérique',
      learn: ['Pourquoi le numérique n’a rien d’« immatériel »', 'Les trois fléaux : suréquipement, surconsommation de données, web obèse', 'La sobriété numérique comme fil conducteur'] },
  ] },
  { n: 1, title: 'Contexte et enjeux', chapters: [
    { r: 'steppe', n: 1, title: 'Le climat : de l’Holocène à l’Anthropocène',
      learn: ['L’Holocène : 10 000 ans d’un climat exceptionnellement stable', 'Les gaz à effet de serre et leur pouvoir de réchauffement (PRG)', 'Votre empreinte carbone et l’objectif de 2 t CO₂e par personne'] },
    { r: 'bassin', n: 2, title: 'Les limites planétaires',
      learn: ['Les 9 limites planétaires et leur état en 2025', 'Le triangle de l’inaction : politique, entreprise, citoyen', 'Pourquoi l’action collective peut réussir (l’exemple de l’ozone)'] },
  ] },
  { n: 2, title: 'Mesurer l’impact du numérique', chapters: [
    { r: 'mines', n: 3, title: 'Le matériel et les ressources',
      learn: ['De quoi est fait un smartphone (des dizaines de métaux)', 'L’analyse de cycle de vie (ACV), de l’extraction à la fin de vie', 'Pourquoi la fabrication pèse plus lourd que l’usage'] },
    { r: 'marais', n: 4, title: 'Réseaux, usages et données',
      learn: ['Le poids du numérique dans les émissions et l’électricité', 'Réseaux et usages : fibre, 4G, 5G, qualité des vidéos', 'Les données sombres (dark data) et la sobriété des usages'] },
    { r: 'citadelle', n: 5, title: 'Les centres de données et l’hébergement',
      learn: ['Combien consomment les centres de données', 'Le PUE et le WUE : mesurer l’efficacité', 'Choisir un hébergeur responsable'] },
    { r: 'desert', n: 6, title: 'L’intelligence artificielle',
      learn: ['Entraînement ou inférence : où part l’énergie de l’IA', 'Le bon modèle pour la bonne tâche, et l’effet rebond', 'L’AI Act européen et ses niveaux de risque'] },
  ] },
  { n: 3, title: 'Agir : cadre légal et éco-conception', chapters: [
    { r: 'decharge', n: 7, title: 'Fin de vie et cadre légal',
      learn: ['Le volume mondial des déchets électroniques', 'Les lois : AGEC, REEN, droit à la réparation', 'Réparer, réemployer, recycler (dans cet ordre)'] },
    { r: 'forge', n: 8, title: 'L’éco-conception des services numériques',
      learn: ['L’éco-conception : la grille 3U (Utile, Utilisé, Utilisable)', 'Alléger une page : images, scripts, polices, vidéos', 'Les référentiels et bonnes pratiques (dont le RGESN)'] },
  ] },
  { n: 4, title: 'Mesurer et piloter', chapters: [
    { r: 'sanctuaire', n: 9, title: 'Mesure et indicateurs',
      learn: ['Mesurer un vrai site avec l’EcoIndex', 'Les indicateurs clés : PUE, WUE, intensité carbone', 'Construire votre plan d’action Green IT'] },
  ] },
];

/** Fiches propres au jeu, non reprises dans le cours. */
export const DROP_CODEX = ['parcours', 'bouclier_verite', 'jeu_ecoconcu', 'archives_site', 'eco_slash', 'conclusion', 'bibliotheque_verte'];

/** Titres de fiches à reformuler. */
export const CODEX_TITLES = {
  golem: 'Alléger une page web : un exemple chiffré',
  fresque: 'Des causes aux conséquences',
  patch: 'Le développeur et l’obsolescence',
  x01_indium: 'L’indium, une dépendance cachée',
};

/** Réécritures ponctuelles (avant le nettoyage automatique). Clé : identifiant de fiche ou de graphique. */
export const TEXT_FIX = {
  deux_tonnes: [['contre 9,0 t en 2021 dans l’ancien cours, et 12,1 t en 1990', 'contre 9,0 t en 2021 et 12,1 t en 1990']],
  neuf_limites: [['(l’ancien cours, d’après la vidéo, disait 6 sur 9 : l’acidification des océans a été ajoutée en 2025)', '(la vidéo, antérieure, indique 6 sur 9 : l’acidification des océans a été ajoutée en 2025)']],
  barometre: [['L’ancien cours citait le « Baromètre SAV Fnac Darty » (2022) : Apple et HP bien classés, certains modèles récents de Dell et Lenovo moins bien.', 'Le « Baromètre SAV Fnac Darty » (2022) classait Apple et HP parmi les marques les plus fiables, certains modèles récents de Dell et Lenovo moins bien.']],
  interets: [['; l’ancien cours avançait 20 à 40 % d’économies', ', souvent 20 à 40 % d’économies'], ['(l’ancien cours citait « 97 % des Français privilégient les marques durables », GfK 2024 : chiffre déclaratif à manier avec prudence)', '(« 97 % des Français privilégient les marques durables » selon GfK, 2024 : chiffre déclaratif à manier avec prudence)']],
  sites_zombies: [['L’ancien cours avançait « environ 30 % des sites hébergés » (estimation à prendre avec prudence).', 'On avance parfois « environ 30 % des sites hébergés » (estimation à prendre avec prudence).']],
  calcul_site: [['(l’ancien cours utilisait ≈ 0,5 g CO₂e par page vue)', '(on retient souvent ≈ 0,5 g CO₂e par page vue)']],
  hebergement_vert: [['Fiches citées par l’ancien cours (déclarations des entreprises) :', 'Quelques exemples (déclarations des entreprises) :']],
  snippet: [['Le script de l’ancien cours, à coller dans la console (F12),', 'Ces trois commandes, à coller dans la console du navigateur (F12),']],
  frameworks: [[', ordres de grandeur de l’ancien cours', ' (ordres de grandeur)']],
  images: [['(44 % en 2022 selon l’ancien cours, HTTP Archive)', '(44 % en 2022 selon HTTP Archive)']],
  chaleur_fatale: [['Exemple cité par l’ancien cours :', 'Exemple :']],
  modulaire: [['Exemple cité par l’ancien cours :', 'Exemple :']],
  quatre_niveaux: [['l’ancien cours parlait de 30 % de médicaments contrefaits ; ', '']],
  jeu_ecoconcu: [],
};

/** Réécritures appliquées partout (questions, explications…). */
export const GLOBAL_FIX = [
  [' Ce jeu n’utilise que des polices système !', ''],
  ['Neuf limites ; tu les découvriras dans le Bassin des 9 Sceaux.', 'Neuf limites, définies en 2009 par l’équipe de Johan Rockström.'],
  ['selon la date de ta lecture', 'selon la date de votre lecture'],
  [': retiens ', ': retenez '], [', retiens ', ', retenez '],
  ['retiens l’ordre de grandeur', 'retenez l’ordre de grandeur'],
  ['vérifie les dates en vigueur', 'vérifiez les dates en vigueur'],
  ['vérifie toujours', 'vérifiez toujours'],
  ['consulte l’édition', 'consultez l’édition'],
  ['consulte la version', 'consultez la version'],
  ['L’ancienne fresque comparait aussi', 'On compare souvent'],
  ['**Ancien chiffre du cours** :', '**Chiffre souvent cité** :'],
  ['Ancien chiffre du cours :', 'Chiffre souvent cité :'],
  ['Les photos des 80 ans de Pépé (originales)', 'Les photos originales d’un anniversaire de famille'],
  ['compte les ressources chargées', 'comptent les ressources chargées'],
];

/** Titres de graphiques (les titres du jeu font référence aux lieux). */
export const MURAL_TITLES = {
  holocene: '100 000 ans de climat', acceleration: 'La Grande Accélération', effet_serre: 'De quoi est faite notre empreinte ?',
  limites: 'L’état des 9 limites planétaires (2025)', mendeleiev: 'Les éléments d’un smartphone', acv: 'Où agir dans le cycle de vie ?',
  diagnostic: 'Le poids réel du virtuel', electricite: 'Où part l’électricité du numérique ?', datacenters: 'La croissance des centres de données',
  ia: 'Combien consomme une requête d’IA ?',
};

/** Vidéos : présentation rédigée pour le cours (le reste vient de js/content/common.js). */
export const VIDEO_TEXT = {
  rockstrom: { chapter: 'steppe', why: 'Johan Rockström, directeur de l’Institut de Potsdam pour la recherche sur le climat, retrace l’histoire du climat sur 100 000 ans et explique pourquoi la stabilité de l’Holocène a rendu possible notre civilisation. Il présente la Grande Accélération, les points de bascule et la « loi du carbone ».' },
  limites: { chapter: 'bassin', why: 'Un tour rapide des neuf limites planétaires : ce qu’elles mesurent, lesquelles sont dépassées, et l’exemple de la couche d’ozone qui montre qu’une action collective peut fonctionner.' },
  triangle: { chapter: 'bassin', why: 'Le climatologue Christophe Cassou (CNRS) décrit le « triangle de l’inaction » : chacun attend que les autres bougent. Une grille de lecture utile pour tout projet de transformation.' },
  arte: { chapter: 'mines', why: 'Qu’est-ce qu’un métal « rare » ? Pourquoi les terres rares sont-elles si polluantes à produire ? Une explication claire de la dépendance du numérique aux métaux, et de leurs enjeux géopolitiques.' },
  ademe_acv: { chapter: 'mines', why: 'L’ADEME présente l’analyse de cycle de vie : la méthode qui permet d’évaluer l’impact d’un produit de l’extraction des matières jusqu’à sa fin de vie.' },
  numerique: { chapter: 'marais', why: 'Une synthèse de l’impact du numérique : l’infrastructure invisible derrière le « cloud » et le poids de la fabrication des équipements.' },
  ia: { chapter: 'desert', why: 'Un reportage sur la course à l’IA : la consommation d’électricité et d’eau des centres de données, et la chaîne matérielle cachée derrière une simple requête.' },
  eco: { chapter: 'forge', why: 'Une introduction à l’éco-conception : intégrer l’environnement dès la conception d’un service, sur tout son cycle de vie.' },
  concept: { chapter: 'sanctuaire', why: 'Le replay d’une conférence sur l’éco-conception web. Il dure une heure : les repères ci-dessous ciblent les passages essentiels (poids des pages, performance, fonctionnalités inutiles, mobile first, compensation carbone).' },
};

/** Réécriture des points clés des vidéos qui renvoient au jeu. Clé : `${video}#${index}`. */
export const VIDEO_INTEL_FIX = {
  'ia#2': 'La vidéo cite « une requête IA = 10× une recherche » : c’est une estimation **datée** (voir la fiche sur l’énergie d’une requête) [02:44]',
};

/** Activités pratiques (réécrites pour le cours). */
export const ACTIVITIES = {
  steppe: [
    { title: 'Le comparateur carbone', link: 'https://impactco2.fr/outils/comparateur', linkLabel: 'Comparateur Impact CO₂ (ADEME)', time: '5 min',
      text: 'Avec le comparateur de l’ADEME, comparez un usage numérique (un smartphone, un ordinateur, une heure de vidéo) à des gestes du quotidien : repas, trajets, vêtements. Quelle équivalence vous surprend le plus ?' },
    { title: 'Calculer votre empreinte carbone', link: 'https://nosgestesclimat.fr/', linkLabel: 'Nos Gestes Climat (ADEME)', time: '10 min',
      text: 'Calculez votre empreinte carbone personnelle avec le simulateur officiel de l’ADEME (anonyme). Notez votre total et votre premier poste d’émissions (transport, alimentation, logement, consommation…).\n\nRepères : moyenne française ≈ **8,2 t CO₂e/an** (estimation 2024, SDES) ; objectif compatible avec l’Accord de Paris ≈ **2 t** en 2050. Quel effort de réduction, en pourcentage, cela représente-t-il pour vous ?' },
    { title: 'Les eaux montantes', link: 'https://coastal.climatecentral.org/map/6/6.2374/45.6479/?theme=sea_level_rise&map_type=coastal_dem_comparison&basemap=roadmap&contiguous=true&elevation_model=best_available&forecast_year=2050&pathway=rcp45&percentile=p50&refresh=true&return_level=return_level_1&rl_model=coast_rp&slr_model=kopp_2014', linkLabel: 'Carte Climate Central (2050)', time: '5 min',
      text: 'Ouvrez la carte de montée des eaux à l’horizon **2050** (scénario intermédiaire). Repérez une zone côtière que vous connaissez, ou des infrastructures numériques exposées : ports d’atterrissement de câbles sous-marins, villes côtières qui accueillent des centres de données. Quel risque cela représente-t-il pour le numérique ?' },
  ],
  mines: [
    { title: 'Votre empreinte numérique', link: 'https://agirpourlatransition.ademe.fr/particuliers/evaluer-son-impact/calculer-empreinte-carbone/calculez-empreinte-carbone-usages-numeriques', linkLabel: 'Calculateur ADEME (usages numériques)', time: '5 à 7 min',
      text: 'Évaluez l’empreinte de vos **équipements et usages numériques** avec le calculateur de l’ADEME. Qu’est-ce qui pèse le plus : les équipements ou les usages ?\n\nRepère : l’empreinte numérique moyenne d’un Français est de l’ordre de **250 à 400 kg CO₂e/an** selon le périmètre (ADEME-Arcep).' },
    { title: 'L’inventaire de vos équipements', time: '5 min',
      text: 'Comptez **tous** vos équipements numériques. Pensez aux angles morts : box Internet, décodeur, routeur ; montre, balance, ampoules connectées ; électroménager « intelligent » ; consoles et manettes ; appareils photo, enceintes Bluetooth ; vieux écrans et tablettes oubliés dans un tiroir.\n\nRepères : **~7** équipements par utilisateur dans le monde, **~11** en France (GreenIT.fr, études ADEME-Arcep, chiffres d’avant 2023). Lequel pourriez-vous donner, revendre ou ne pas remplacer ?' },
  ],
  marais: [
    { title: 'Le réseau électrique en direct', link: 'https://www.rte-france.com/eco2mix', linkLabel: 'éCO2mix (RTE)', time: '5 min',
      text: 'Ouvrez l’application éCO2mix de RTE et relevez l’**intensité carbone** de l’électricité française en ce moment (en g CO₂/kWh) et la part de chaque filière. Revenez à une autre heure de la journée : qu’est-ce qui change ?\n\nRepères : une électricité produite au charbon émet de l’ordre de 1 000 g CO₂e/kWh, au gaz environ 400 à 500 g. Déplacer un gros calcul vers les heures les moins carbonées s’appelle le calcul **« carbon-aware »**.' },
    { title: 'Votre temps d’écran', time: '5 min',
      text: 'Selon un sondage commercial (NordVPN, 2021), un Français passerait **27 ans et 7 mois** devant un écran au cours de sa vie (≈ 8 h 30 par jour en cumulant smartphone, ordinateur et télévision). Relevez votre propre temps d’écran dans les réglages de votre téléphone (« Temps d’écran » ou « Bien-être numérique »), puis estimez le nombre d’années passées sur votre seul smartphone depuis vos 10 ans.' },
  ],
  citadelle: [
    { title: 'Ce site est-il hébergé « vert » ?', link: 'https://www.thegreenwebfoundation.org/green-web-check/', linkLabel: 'Green Web Check (Green Web Foundation)', time: '5 min',
      text: 'Testez le site de votre école, de votre entreprise ou d’un média. **Vert** signifie que l’hébergeur a prouvé utiliser une électricité renouvelable ; **gris** signifie qu’aucune preuve n’a été fournie. Aucun des deux ne dit si la page est légère : c’est le rôle de la mesure (chapitre 9).' },
  ],
  desert: [
    { title: 'Le vrai coût de vos requêtes', link: 'https://huggingface.co/spaces/genai-impact/ecologits-calculator', linkLabel: 'EcoLogits Calculator (GenAI Impact)', time: '10 min',
      text: 'Avec le calculateur de l’association GenAI Impact, estimez l’énergie et les émissions d’une même requête avec un **grand** modèle puis avec un **petit** modèle. Combien de fois plus d’énergie pour le plus gros ? Qu’en retenez-vous pour vos usages ?' },
  ],
  sanctuaire: [
    { title: 'Mesurer un vrai site', link: 'https://www.ecoindex.fr/', linkLabel: 'EcoIndex.fr', time: '10 min',
      text: 'Testez **un vrai site web** sur EcoIndex.fr : le site de votre école, d’un média, d’une marque… Notez son score, sa note (A à G), le nombre de requêtes, le poids de la page et la taille du DOM.\n\nBarème : A > 80, B 70-80, C 55-70, D 40-55, E 25-40, F 10-25, G < 10. Quels sont les trois premiers problèmes à corriger ?' },
    { title: 'Et si vous dirigiez le monde ?', link: 'https://www.climateinteractive.org/en-roads', linkLabel: 'Simulateur En-ROADS (MIT / Climate Interactive)', time: '15 min',
      text: 'En-ROADS est le simulateur climatique du MIT et de Climate Interactive. Passez-le en français, puis actionnez les leviers (énergies, efficacité, prix du carbone, déforestation…) pour rester **sous +2 °C en 2100**. Quels sont les trois leviers qui ont le plus pesé ? Combien a-t-il fallu en combiner ?' },
  ],
};

/** Questions de réflexion (réécrites pour le cours). */
export const QUESTIONS = {
  steppe: [
    'Pourquoi la stabilité climatique de l’Holocène concerne-t-elle directement les infrastructures numériques ? Donnez au moins deux exemples concrets.',
    'D’après votre bilan carbone personnel, quel est votre premier levier de réduction ? Pourquoi celui-ci, et qu’est-ce qui vous empêche (ou vous aide) de le mettre en œuvre ?',
  ],
  bassin: ['En tant que futur manager IT, comment briseriez-vous le triangle de l’inaction dans votre organisation ? Donnez un exemple concret d’action.'],
  mines: ['Proposez une politique de renouvellement du parc informatique pour une entreprise de 500 postes (durée de vie cible, reconditionné, réparation, fin de vie…). Justifiez-la avec des chiffres du cours.'],
  marais: ['Quel usage numérique personnel allez-vous réduire, comment, et comment mesurerez-vous le résultat ?'],
  citadelle: ['Quels seraient vos trois critères pour choisir un hébergeur responsable, et pourquoi ? Que pensez-vous des hébergeurs qui « compensent » à 300 % ?'],
  desert: [
    'Décrivez un cas où l’IA générative est justifiée (le bénéfice dépasse le coût) et un cas où elle ne l’est pas. Quels critères utilisez-vous pour décider ?',
    'Donnez un exemple d’effet rebond dans le numérique (ou l’IA) et une parade possible.',
  ],
  decharge: ['Quelle obligation légale, française ou européenne, aura le plus d’impact sur votre futur métier ? Comment l’anticiperiez-vous ?'],
  forge: ['Choisissez une fonctionnalité d’une application que vous utilisez et appliquez-lui la grille 3U (Utile, Utilisée, Utilisable). La garderiez-vous ? Comment la simplifieriez-vous ?'],
  sanctuaire: [
    'À partir de l’EcoIndex du site que vous avez testé, interprétez la mesure (DOM, requêtes, poids) et proposez trois actions correctives concrètes.',
    'Rédigez votre plan d’action Green IT pour un comité de direction (5 à 10 lignes) : constats chiffrés, 3 à 5 actions prioritaires (matériel, logiciel, IA, hébergement, mesure), indicateurs de suivi.',
  ],
};

/** Séquences « à retenir » : reformulations au vouvoiement. */
export const SEQUENCE_FIX = {
  marais: { theme: 'Le voyage d’une vidéo jusqu’à votre écran', steps: ['Centre de données', 'Réseau (câbles)', 'Box ou antenne', 'Votre écran'], explain: 'Une vidéo part d’un centre de données, traverse les réseaux, passe par votre box ou une antenne, et arrive sur votre écran : chaque étape consomme.' },
};

/** Exercices d'application (repris des épreuves du jeu, consignes réécrites). */
export const EXERCISES = {
  bassin: [{ puzzle: 'obs_cadrans', intro: 'Pour chacune des neuf limites planétaires, indiquez si elle est **dépassée** ou encore dans la **zone sûre** selon le bilan 2025.' }],
  mines: [{ puzzle: 'fond_acv', intro: 'Remettez les cinq étapes du cycle de vie d’un appareil dans l’ordre, **du berceau à la tombe**.' }],
  marais: [{ puzzle: 'tri_dark_data', intro: 'Une personne veut alléger son espace de stockage en ligne. Pour chaque élément, que conseillez-vous : le **garder en ligne**, le **supprimer** ou l’**archiver hors ligne** (sur un disque débranché) ?' }],
  desert: [
    { puzzle: 'ia_train_inf', intro: 'L’empreinte d’une IA a trois sources : **fabriquer** le matériel, **entraîner** le modèle, puis l’**utiliser** (l’inférence). Classez chaque élément.' },
    { puzzle: 'ia_aiact', intro: 'Classez chaque système d’IA selon le niveau de risque prévu par le règlement européen sur l’IA (règlement (UE) 2024/1689).' },
  ],
  decharge: [{ puzzle: 'proces_preuves', intro: 'Associez chaque situation au texte qui s’applique.' }],
  forge: [{ puzzle: 'spec_3u', intro: 'Vous concevez un site de réservation de billets de train. Passez chaque fonctionnalité au filtre **3U** : est-elle **Utile** (valeur réelle), **Utilisée** (vraiment), **Utilisable** (accessible) ? Faut-il la garder ou la supprimer ?' }],
  sanctuaire: [{ puzzle: 'index_calc', intro: 'Calculez à la main l’EcoIndex d’une page qui compte **473 éléments DOM**, **63 requêtes** et pèse **479 Ko**.' }],
};

/** QCM : réécritures ou suppressions. Clé : `${série}#${index}` (index à partir de 0). */
export const QCM_FIX = {
  'cms_qcm#1': { q: 'Quel CMS français, écoconçu et open source, peut remplacer un CMS lourd pour un site simple ?' },
  'kpi_qcm#0': { q: 'Quand on teste une URL sur EcoIndex, le serveur…' },
  'host_quiz#0': { x: 'C’est un outil gratuit : testez-le sur vos propres sites.' },
};

/** Conclusion du cours (texte de l'enseignant). */
export const CONCLUSION = `Le futur de la planète est préoccupant et la part du numérique augmente. En tant que professionnels du numérique, c’est notre responsabilité d’agir. Des référentiels, des collectifs et des guides existent pour innover et éco-concevoir. Intégrer les bonnes pratiques dès les spécifications, le design et le développement réduit fortement la consommation d’énergie et de ressources, et cette optimisation, liée à la performance, doit être **mesurée en continu**.

Mais il faut aussi une **rupture** : trouver un équilibre **technique** (performance, sobriété), **social** (accessibilité, éthique, inclusion) et **économique** (viabilité, coûts). Il n’existe pas de solution unique : il nous appartient de construire, projet après projet, un numérique plus sobre.`;

/** Passer à l'action : pistes concrètes. */
export const ACTIONS = [
  { t: 'Dans votre vie numérique', items: ['Garder votre smartphone ou votre ordinateur au moins un an de plus, et le faire réparer plutôt que le remplacer', 'Acheter reconditionné pour votre prochain appareil', 'Adapter la qualité des vidéos et privilégier le Wi-Fi ou la fibre plutôt que la 4G/5G', 'Trier vos données (photos, mails, cloud) et désactiver la lecture automatique des vidéos', 'Utiliser l’IA générative seulement quand elle apporte vraiment quelque chose', 'Calculer votre empreinte carbone et agir sur votre premier poste d’émissions'] },
  { t: 'Dans vos études et votre futur métier', items: ['Appliquer la grille 3U (Utile, Utilisée, Utilisable) dans votre prochain projet', 'Mesurer un site ou une application (EcoIndex) et corriger ses trois premiers problèmes', 'Proposer un critère environnemental lors d’un choix d’hébergement, d’achat ou de modèle d’IA', 'Partager trois chiffres de ce cours avec votre équipe, votre promotion ou vos proches'] },
];

/** Pour aller plus loin. */
export const FURTHER = [
  ['Collectif Numérique Responsable — 115 bonnes pratiques d’éco-conception web', 'https://collectif.greenit.fr/'],
  ['RGESN — Référentiel général d’écoconception de services numériques', 'https://ecoresponsable.numerique.gouv.fr/publications/referentiel-general-ecoconception/'],
  ['Designers Éthiques — Guide d’écoconception', 'https://designersethiques.org/fr'],
  ['ADEME et Arcep — Études sur l’empreinte environnementale du numérique', 'https://www.arcep.fr/'],
  ['EcoIndex — Mesurer l’impact d’une page web', 'https://www.ecoindex.fr/'],
  ['Website Carbon Calculator', 'https://www.websitecarbon.com/'],
  ['HTTP Archive — État du web', 'https://httparchive.org/'],
  ['The Green Web Foundation — Green Web Check', 'https://www.thegreenwebfoundation.org/green-web-check/'],
  ['Cloud Carbon Footprint', 'https://www.cloudcarbonfootprint.org/'],
  ['Agence internationale de l’énergie — Energy and AI', 'https://www.iea.org/reports/energy-and-ai'],
  ['The Shift Project — Rapports sur le numérique', 'https://theshiftproject.org/'],
  ['Nos Gestes Climat (ADEME)', 'https://nosgestesclimat.fr/'],
];

/** Contrôle final : aucun de ces motifs ne doit rester dans le PDF. */
export const BANNED = [
  /ancien(ne)?s? (cours|site|images? du cours)/i, /Verdance/i, /\bCodex\b/, /\bPousse\b/, /Omnium/i, /\bPNJ\b/i, /Graine/i, /\btemple\b/i, /donjon/i,
  /\bdans le jeu\b/i, /\bdu jeu\b/i, /\bce jeu\b/i, /Fonderie/i, /\bvillage\b/i, /Aïdan/i, /Indexa/i, /\bstèle/i, /Mémé/i, /Promptia/i, /Calculo/i, /Bassin des/i, /ancienne fresque/i, /ancien chiffre du cours/i, /Pépé/i,
  /(?<!\p{L})(retiens|vérifie|consulte|essaie|regarde|clique|glisse)(?!\p{L})/u,
  /(?<!\p{L})(tu|toi|Tu|Toi)(?!\p{L})/u, /(?<!\p{L})(ton|tes|ta|Ton|Tes|Ta)\s+\p{Ll}/u, /(?<!\p{L})t’/iu,
  /généré (automatiquement|le)/i, /\bversion générée\b/i, /retiré(e)?s? ou corrigé/i, /(?<!\p{L})corrigé(e)?s?(?!\p{L})/iu,
];
