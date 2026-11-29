// =============================================================
// content/surchauffe.js — LA SURCHAUFFE : jauge de tension
// Principe pédagogique (appel à la peur + efficacité) : chaque alerte
// présente un fait réel (le choc), puis un choix d'action (le levier),
// puis la preuve que ce levier fonctionne. La peur sans levier fait
// décrocher ; la peur avec un levier concret fait agir.
// =============================================================
export const HEAT = {
  start: 32,                 // niveau de départ (le monde est déjà en surchauffe)
  mirrorBonusMax: 14,        // + jusqu'à 14 points selon l'empreinte du miroir (1 point / 150 kg)
  perMinute: 0.8,            // montée avec le temps de jeu actif (le monde n'attend pas)
  thresholds: [50, 70, 85, 100],
  rearm: 12,                 // un seuil se réarme quand la jauge redescend de 12 points
  gains: {                   // négatif = fait baisser la Surchauffe
    parryOk: -0.7, parryKo: 1.5, eliteOk: -1.5, eliteKo: 1.5,
    puzzleMain: -2.5, puzzleSide: -1.5, puzzleAbandon: 1,
    quest: -2, seed: -10, mission: -4, video: -1.5,
    recallOk: -0.5, recallKo: 1,
    leverOk: -12, leverKo: -3,
  },
};

/** Explication de la jauge, donnée une fois au début. */
export const HEAT_INTRO = 'Regarde en haut de l’écran : c’est la **Surchauffe**. Elle monte toute seule avec le temps, et à chaque idée reçue que tu laisses passer. Les bonnes réponses, les énigmes résolues, les missions et les Graines-Mères la font baisser.\n\nÀ 50 %, 70 %, 85 % et 100 %, le monde réagit. Et ce qui arrive à Verdance est déjà arrivé dans le vrai monde.';

/**
 * Alertes. Choisies dans l'ordre, en privilégiant celles de la région où se trouve le joueur.
 * choc : fait réel daté et sourcé · q / options : le levier · proof : la preuve que ça marche.
 */
export const HEAT_EVENTS = [
  { id: 'canicule_dc', region: 'citadelle', title: 'Les serveurs suffoquent',
    choc: 'Juillet 2022, canicule au Royaume-Uni : **40 °C** à Londres. Des centres de données de **Google Cloud** et d’**Oracle** tombent en panne : la climatisation ne suit plus. Des services en ligne sont coupés pour des milliers d’entreprises.',
    src: 'Google Cloud et Oracle, rapports d’incident (19 juillet 2022)',
    q: 'Ici aussi, la Citadelle chauffe. Que fais-tu en premier ?',
    options: [
      { t: 'Éteindre les serveurs qui tournent pour rien, puis remonter un peu la température de consigne', ok: true, fb: 'Exact. Un serveur éteint ne consomme plus, et n’a plus besoin d’être refroidi. Remonter la consigne jusqu’à 27 °C (recommandations ASHRAE) réduit fortement la climatisation.' },
      { t: 'Ajouter des climatiseurs', ok: false, fb: 'Plus de climatisation, c’est plus d’électricité… et plus de chaleur rejetée dehors. On traite le symptôme, pas la cause.' },
      { t: 'Acheter des serveurs plus puissants', ok: false, fb: 'Des machines neuves, c’est d’abord de la fabrication : métaux, eau, énergie. Et la puissance en plus sera vite remplie.' },
    ],
    proof: 'Les meilleurs centres de données atteignent un **PUE de 1,1 à 1,2**, contre environ 1,5 en moyenne mondiale : à service égal, presque un tiers d’énergie en moins.' },
  { id: 'secheresse_puces', region: 'mines', title: 'Plus d’eau pour les puces',
    choc: '2021 : la pire sécheresse depuis plus de 50 ans à **Taïwan**. TSMC, qui fabrique une grande partie des puces électroniques du monde, fait venir de l’**eau par camions-citernes** pour ne pas arrêter ses usines. Une puce demande d’énormes quantités d’eau ultra-pure.',
    src: 'Reuters, Bloomberg (avril 2021)',
    q: 'Quel est le geste le plus efficace pour que moins de puces soient fabriquées ?',
    options: [
      { t: 'Garder ses appareils plus longtemps, les réparer, acheter reconditionné', ok: true, fb: 'Oui. Pour un smartphone, l’essentiel de l’impact est émis à la fabrication : chaque année de vie en plus, c’est de la fabrication évitée.' },
      { t: 'Recharger son téléphone moins souvent', ok: false, fb: 'La recharge pèse très peu (quelques kWh par an). Le poids, c’est la fabrication.' },
      { t: 'Choisir un modèle plus fin', ok: false, fb: 'Plus fin ne veut pas dire moins d’impact : les composants restent, et la réparation devient souvent plus difficile.' },
    ],
    proof: 'Garder un smartphone **4 ans au lieu de 2** divise par deux la part de sa fabrication imputée à chaque année d’usage.' },
  { id: 'irlande', region: 'marais', title: 'Un pays branché sur ses serveurs',
    choc: 'En 2023, les centres de données ont consommé **21 % de toute l’électricité de l’Irlande**, plus que l’ensemble des foyers urbains du pays. Le gestionnaire du réseau a dû limiter les nouveaux raccordements autour de Dublin.',
    src: 'Central Statistics Office d’Irlande (2024)',
    q: 'Quel usage pèse le plus lourd dans le trafic Internet mondial ?',
    options: [
      { t: 'La vidéo', ok: true, fb: 'Environ deux tiers du trafic. Couper la lecture automatique et adapter la qualité à l’écran divise les données par 2 à 7.' },
      { t: 'Les e-mails', ok: false, fb: 'Ils pèsent peu en volume, comparés à la vidéo.' },
      { t: 'Les recherches web', ok: false, fb: 'Très nombreuses, mais très légères comparées à la vidéo.' },
    ],
    proof: 'Une heure de vidéo en 4K mobilise environ **7 Go**, contre **1 Go** en définition standard : sur un téléphone, la différence ne se voit presque pas.' },
  { id: 'cobalt', region: 'mines', title: 'Le prix caché du cobalt',
    choc: 'Environ **70 % du cobalt mondial**, indispensable aux batteries, vient de République démocratique du Congo. Une partie est extraite dans des mines artisanales où travaillent aussi des **enfants**, dans des conditions dangereuses.',
    src: 'USGS (2024) ; Amnesty International, « This is what we die for » (2016)',
    q: 'Que peux-tu faire, toi, à ton niveau ?',
    options: [
      { t: 'Faire durer mes appareils et choisir des marques qui publient leur chaîne d’approvisionnement', ok: true, fb: 'Oui : moins d’appareils fabriqués, c’est moins de minerai extrait. Et la transparence des fabricants est un critère d’achat.' },
      { t: 'Rien : c’est trop loin de moi', ok: false, fb: 'C’est le piège du triangle de l’inaction : chacun attend que les autres bougent. Ton prochain achat est un levier direct.' },
      { t: 'Changer de téléphone pour un modèle plus récent', ok: false, fb: 'Un appareil neuf, c’est une nouvelle batterie, donc du cobalt et du lithium en plus.' },
    ],
    proof: 'Choisir un smartphone reconditionné plutôt que neuf réduit son impact environnemental annuel de **55 % à 91 %** selon les indicateurs, et évite environ **25 kg CO₂e** et **82 kg de matières** (ADEME-Arcep, 2022).' },
  { id: 'ewaste', region: 'decharge', title: 'La montagne grandit',
    choc: 'En 2022, le monde a produit **62 millions de tonnes** de déchets électroniques : de quoi remplir plus d’un million et demi de camions. Seuls **22 %** ont été collectés et recyclés de façon documentée. Le reste ? Brûlé, enfoui, exporté.',
    src: 'ONU / UNITAR, Global E-waste Monitor 2024',
    q: 'Dans quel ordre faut-il agir ?',
    options: [
      { t: 'Garder, réparer, réemployer… et recycler en dernier', ok: true, fb: 'Exact : le meilleur déchet est celui qu’on ne produit pas. Le recyclage ne récupère qu’une partie des métaux.' },
      { t: 'Recycler d’abord, c’est le plus écologique', ok: false, fb: 'Le recyclage arrive en dernier : il consomme de l’énergie et ne récupère qu’une fraction des matières (à peine 1 % des terres rares).' },
      { t: 'Stocker ses vieux appareils au fond d’un tiroir', ok: false, fb: 'Des millions d’appareils dorment dans les tiroirs : une « mine urbaine » perdue. Donne-les, revends-les ou dépose-les en collecte.' },
    ],
    proof: 'Depuis 2021, l’**indice de réparabilité** est affiché en magasin en France (remplacé par l’indice de durabilité pour certains produits depuis 2025) : il oriente déjà les achats vers des produits plus faciles à réparer.' },
  { id: 'ia_eau', region: 'desert', title: 'L’Oracle a soif',
    choc: 'Google a déclaré environ **31 milliards de litres d’eau** consommés par ses centres de données en 2024, en grande partie pour les refroidir. La demande d’électricité des centres de données pourrait plus que doubler d’ici 2030, portée par l’IA.',
    src: 'Google, rapport environnemental 2025 ; AIE, Energy and AI (2025)',
    q: 'Tu veux connaître les horaires d’un train. Que fais-tu ?',
    options: [
      { t: 'Je vais directement sur le site ou l’appli de la compagnie', ok: true, fb: 'Oui : une information factuelle se trouve sans IA générative. Garde l’IA pour ce qu’elle fait vraiment mieux.' },
      { t: 'Je demande à un grand modèle d’IA générative', ok: false, fb: 'Ça marche, mais c’est utiliser un camion pour aller chercher le pain. Et l’IA peut se tromper sur des horaires.' },
      { t: 'Je génère une image du train pour vérifier', ok: false, fb: 'La génération d’images est parmi les usages les plus gourmands de l’IA.' },
    ],
    proof: 'Selon les estimations publiées, une requête texte simple consomme de l’ordre de **0,3 Wh**, mais une image ou une vidéo générée coûte bien plus : choisir le bon outil change tout.' },
  { id: 'trajectoire', region: null, title: 'Si rien ne change…',
    choc: 'Si les usages continuent au rythme actuel, l’empreinte carbone du numérique en France augmenterait d’environ **45 % d’ici 2030** et **presque triplerait d’ici 2050**. Et ces projections ne comptaient pas encore l’essor de l’IA générative.',
    src: 'ADEME-Arcep, étude prospective 2030-2050 (2023)',
    q: 'Est-ce une fatalité ?',
    options: [
      { t: 'Non : en combinant les leviers (durée de vie, écoconception, sobriété), on peut faire baisser l’empreinte', ok: true, fb: 'Exact. La même étude chiffre ce que les leviers permettent : la trajectoire n’est pas écrite.' },
      { t: 'Oui, la technologie progresse toujours', ok: false, fb: 'Les gains d’efficacité existent, mais ils sont souvent effacés par la hausse des usages : c’est l’effet rebond.' },
      { t: 'Oui, sauf si on arrête complètement le numérique', ok: false, fb: 'Pas besoin de tout arrêter : il s’agit d’un numérique plus sobre et plus durable, pas d’un monde sans numérique.' },
    ],
    proof: 'Avec l’ensemble des leviers, l’empreinte carbone du numérique en France pourrait baisser **jusqu’à 16 % d’ici 2030** par rapport à 2020, au lieu d’augmenter de 45 %.' },
  { id: 'climat', region: 'steppe', title: 'L’année la plus chaude',
    choc: '**2024** a été l’année la plus chaude jamais mesurée : environ **+1,6 °C** au-dessus de l’ère préindustrielle. C’est la première année civile au-delà du seuil de 1,5 °C de l’Accord de Paris.',
    src: 'Copernicus, Global Climate Highlights 2024 (janvier 2025)',
    q: 'Pour rester dans les clous, de combien faut-il réduire les émissions chaque décennie ?',
    options: [
      { t: 'Les diviser par deux tous les dix ans', ok: true, fb: 'C’est la « loi du carbone » de Johan Rockström : −50 % par décennie.' },
      { t: 'Les réduire de 5 % par décennie', ok: false, fb: 'Beaucoup trop lent : il faut diviser les émissions par deux tous les dix ans.' },
      { t: 'Les stabiliser au niveau actuel', ok: false, fb: 'Stabiliser ne suffit pas : le CO₂ s’accumule. Il faut faire baisser les émissions, vite.' },
    ],
    proof: 'Une empreinte moyenne de **8,2 t** en France, à ramener vers **2 t** d’ici 2050 : chaque levier compte, y compris le numérique (environ 4 % de cette empreinte).' },
];

/** Alerte du point de bascule (100 %). */
export const HEAT_TIPPING = {
  title: 'Point de bascule',
  text: 'La Surchauffe atteint **100 %**. Dans le vrai monde aussi, certains systèmes ont des **points de bascule** : une fois franchis, ils s’emballent seuls (fonte des calottes, forêt amazonienne, pergélisol). On ne revient pas en arrière.\n\nIci, tu peux encore agir. Mais chaque alerte ignorée rend la suite plus difficile.',
};
