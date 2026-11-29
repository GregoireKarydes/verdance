// =============================================================
// content/temoins.js — TÉMOINS, ESPOIRS et BASCULE
// • Témoins : à la première entrée dans une région, une personne
//   raconte ce qu'elle a vécu. Personnages fictifs, situations
//   réelles, datées et sourcées.
// • Espoirs : après chaque Graine-Mère, une réussite réelle chiffrée.
// • Bascule : après la 4e Graine-Mère, l'Omnium montre la trajectoire.
// {mirror.n} / {mirror.kg} sont remplacés par les chiffres du miroir.
// =============================================================

export const WITNESSES = {
  steppe: { who: 'Amina', where: 'Province du Sind, Pakistan · août 2022', color: '#3a7ab0',
    lines: [
      'L’eau est montée en une nuit. Notre champ, notre maison, l’école de ma fille : tout est sous l’eau.',
      'Un tiers du pays est inondé. Trente-trois millions de personnes touchées, comme nous.',
      'Le Pakistan émet moins de 1 % des gaz à effet de serre du monde. Mais c’est nous qui payons la mousson.',
      'Dis-moi… chez toi, il y a combien d’appareils ? {mirror.n} ? Tout ça a été fabriqué quelque part, avec de l’énergie.',
    ],
    fact: 'Inondations de 2022 au Pakistan : environ un tiers du pays sous l’eau, 33 millions de personnes touchées, plus de 1 700 morts.',
    src: 'Autorités pakistanaises (NDMA) ; ONU, PNUD (2022)' },
  bassin: { who: 'Lani', where: 'Plongeuse · récifs du Pacifique · 2024', color: '#2a9aa0',
    lines: [
      'J’ai plongé sur ce récif pendant vingt ans. Des couleurs partout, des milliers de poissons.',
      'L’an dernier, il est devenu blanc. Un cimetière. L’eau était trop chaude.',
      'De 2023 à 2025, 84 % des récifs coralliens du monde ont subi ce stress. Jamais on n’avait vu ça.',
      'Un quart des espèces marines vivent dans les récifs. Quand une limite cède, les autres suivent.',
    ],
    fact: '4e épisode mondial de blanchissement des coraux, le plus grave jamais mesuré : environ 84 % de la surface des récifs touchée par un stress thermique entre 2023 et 2025.',
    src: 'NOAA Coral Reef Watch ; International Coral Reef Initiative (2025)' },
  mines: { who: 'Jo', where: 'Kolwezi, République démocratique du Congo', color: '#8a5a2a',
    lines: [
      'Je m’appelle Jo. Je creuse depuis que j’ai onze ans.',
      'Ici, on descend dans des trous à la main pour trouver le cobalt. Parfois, les galeries s’effondrent.',
      'Le cobalt part loin, très loin. Dans les batteries des téléphones du monde entier.',
      'Peut-être dans le tien.',
    ],
    fact: 'La RDC fournit environ 70 % du cobalt mondial. Amnesty International a documenté le travail d’enfants dans des mines artisanales qui alimentent la chaîne des batteries.',
    src: 'USGS (2024) ; Amnesty International, « This is what we die for » (2016)' },
  marais: { who: 'Siosaia', where: 'Nuku’alofa, Tonga · janvier 2022', color: '#4a7aaa',
    lines: [
      'Le volcan a explosé sous la mer. Puis, plus rien : plus de téléphone, plus d’Internet, plus de nouvelles de ma sœur en Nouvelle-Zélande.',
      'Un seul câble sous l’océan nous reliait au monde. L’éruption l’a déchiqueté.',
      'Trente-huit jours de silence, le temps qu’un navire vienne le réparer.',
      'Chez toi, on dit « le cloud ». Mais Internet, ce sont des câbles, des antennes, des machines. Du métal. Pas un nuage.',
    ],
    fact: 'Après l’éruption du Hunga Tonga du 15 janvier 2022, le seul câble sous-marin des Tonga a été arraché : le pays a été presque coupé du monde pendant plus de cinq semaines.',
    src: 'NPR, Al Jazeera (février 2022)' },
  citadelle: { who: 'Ruth', where: 'The Dalles, Oregon (États-Unis)', color: '#5a6a8a',
    lines: [
      'Notre ville compte environ 15 000 habitants. Et, au bord du fleuve, des centres de données de Google.',
      'Pendant treize mois, la mairie a refusé de dire combien d’eau ils consommaient : « secret commercial ». Un journal a dû aller en justice.',
      'Réponse : en 2021, 29 % de toute l’eau de la ville. Pendant des années de sécheresse.',
      'Tes photos, tes vidéos, tes sauvegardes… elles dorment dans des endroits comme celui-ci.',
    ],
    fact: 'En 2021, les centres de données de Google à The Dalles ont consommé environ 1,3 milliard de litres d’eau, soit 29 % de la consommation de la ville. Le chiffre n’a été publié qu’après 13 mois de procédure.',
    src: 'The Oregonian (décembre 2022) ; Data Center Dynamics' },
  desert: { who: 'Kia', where: 'Boxtown, Memphis (États-Unis) · 2025', color: '#aa7a3a',
    lines: [
      'Ils ont construit un immense superordinateur d’IA à quelques kilomètres de chez nous, en quelques mois.',
      'Pour l’alimenter vite, des dizaines de turbines à gaz. Sans autorisation, d’après les associations. L’air sent le gaz.',
      'Notre quartier subit déjà la pollution des usines depuis des décennies. Ma fille a de l’asthme.',
      'Chaque fois que quelqu’un demande une blague à une IA, je me demande : c’est notre air qui paie ?',
    ],
    fact: 'Le centre de calcul « Colossus » de xAI à Memphis a été alimenté par 35 turbines à gaz méthane sans autorisation d’émission, selon le Southern Environmental Law Center, près d’un quartier déjà exposé à la pollution industrielle.',
    src: 'Southern Environmental Law Center ; NBC News, E&E News (2025)' },
  decharge: { who: 'Kwame', where: 'Accra, Ghana', color: '#7a6a5a',
    lines: [
      'Je brûle les câbles pour récupérer le cuivre. La fumée est noire. Elle me pique les yeux, la gorge.',
      'Ces ordinateurs viennent d’Europe. Ils arrivent comme « matériel d’occasion ». Beaucoup ne marchent plus.',
      'On m’a dit que vous en jetez des millions de tonnes chaque année.',
      'Chez vous, on appelle ça « recycler ». Ici, on appelle ça respirer.',
    ],
    fact: 'En 2022, le monde a produit 62 millions de tonnes de déchets électroniques ; seuls 22 % ont été collectés et recyclés de façon documentée. Une partie est exportée vers des pays où elle est démantelée et brûlée à l’air libre.',
    src: 'ONU / UNITAR, Global E-waste Monitor 2024' },
  forge: { who: 'Monique', where: 'Bénévole dans une association · 2025', color: '#6a8a5a',
    lines: [
      'Nos douze ordinateurs marchent parfaitement. On s’en sert pour aider les gens à faire leurs démarches en ligne.',
      'Mais depuis octobre 2025, Windows 10 n’a plus de mises à jour gratuites. Et nos machines ne peuvent pas passer à Windows 11.',
      'Pas en panne. Juste abandonnées par le logiciel.',
      'Toi qui vas concevoir des logiciels : ils tourneront sur quels ordinateurs ?',
    ],
    fact: 'Selon Canalys, environ 240 millions de PC incompatibles avec Windows 11 risquaient de devenir des déchets à la fin du support gratuit de Windows 10 (14 octobre 2025), alors que beaucoup fonctionnaient encore.',
    src: 'Canalys (décembre 2023) ; Microsoft' },
};

/** Espoirs chiffrés : après chaque Graine-Mère. */
export const HOPES = {
  steppe: { text: 'En France, l’empreinte carbone moyenne est passée de **12,1 t** par personne en 1990 à environ **8,2 t** en 2024. Le chemin vers 2 t est long, mais la courbe peut baisser.', src: 'SDES (2025)' },
  bassin: { text: 'Le **protocole de Montréal** (1987) a interdit les gaz qui détruisaient la couche d’ozone. Elle se reconstitue : retour à son état de 1980 attendu entre **2040** et **2066** selon les régions. Un accord mondial peut réparer une limite.', src: 'ONU Environnement / OMM (2023)' },
  mines: { text: 'En 2024, **20 % des 15-29 ans** ont un smartphone reconditionné. Chaque reconditionné évite environ **25 kg CO₂e** et **82 kg de matières** par rapport à un neuf.', src: 'Insee (2025) ; ADEME-Arcep (2022)' },
  marais: { text: 'Mars 2020 : à la demande de la Commission européenne, Netflix réduit le débit de ses vidéos en Europe pendant 30 jours. Résultat : environ **25 % de trafic en moins** sur les réseaux européens, avec un service toujours de bonne qualité.', src: 'Commission européenne ; Netflix (mars 2020)' },
  citadelle: { text: 'Le PUE moyen des centres de données est passé de **2,5** en 2007 à **1,56** en 2024 (et environ 1,45 en Europe) : à service égal, beaucoup moins d’énergie perdue. Mais il stagne depuis cinq ans : le prochain levier, ce sont les calculs inutiles qu’on ne lance pas.', src: 'Uptime Institute, Global Data Center Survey 2024' },
  desert: { text: 'En un an, Google a divisé par **33** l’énergie d’une requête texte médiane sur Gemini (environ **0,24 Wh** en 2025). Attention à l’effet rebond : l’usage total de l’IA, lui, explose.', src: 'Google, Measuring the environmental impact of AI inference (août 2025)' },
  decharge: { text: 'Depuis le 28 décembre 2024, un **chargeur USB-C commun** est obligatoire dans l’UE pour les téléphones, tablettes, consoles portables… et pour les ordinateurs portables depuis avril 2026. Les chargeurs jetés représentaient environ **11 000 tonnes** de déchets par an.', src: 'Commission européenne (2024)' },
  forge: { text: 'Depuis 2024, le **RGESN** propose **78 critères** publics pour éco-concevoir un service numérique, et la loi REEN impose aux villes de plus de 50 000 habitants une stratégie numérique responsable.', src: 'Arcep, Arcom, ADEME (2024) ; loi REEN (2021)' },
};

/** La bascule : après la 4e Graine-Mère. */
export const BASCULE = {
  omnium: [
    'Quatre graines… Tu crois avoir gagné, petit·e Gardien·ne ?',
    'Regarde ce que tes semblables préparent. Chaque année, plus d’écrans. Plus de données. Plus d’IA. Je n’ai même pas besoin de me battre.',
    'Je grandis tout seul.',
  ],
  chart: { title: 'Empreinte carbone du numérique en France (indice 100 en 2020)',
    trend: [['2020', 100], ['2030', 145], ['2050', 287]], levers: ['2030 avec les leviers', 84],
    src: 'ADEME-Arcep, étude prospective 2030-2050 (2023) : +45 % en 2030 et +187 % en 2050 dans le scénario tendanciel ; jusqu’à −16 % en 2030 avec l’ensemble des leviers.' },
  pousse: 'Non. Cette courbe n’est pas une prophétie : c’est ce qui arrive si personne ne bouge. Choisis les deux leviers que tu veux activer en premier.',
  levers: [
    { id: 'duree', t: 'Allonger la durée de vie des équipements', d: 'Garder, réparer, acheter reconditionné : c’est le levier le plus puissant, car la fabrication domine l’empreinte.' },
    { id: 'eco', t: 'Éco-concevoir les services numériques', d: 'Des logiciels et des sites plus légers tournent sur du matériel ancien et retardent son remplacement.' },
    { id: 'usages', t: 'Rendre les usages plus sobres', d: 'Moins de vidéo en haute définition inutile, moins de données stockées pour rien, l’IA seulement quand elle sert.' },
    { id: 'achats', t: 'Réduire le nombre d’équipements', d: 'Mutualiser, ne pas multiplier les écrans et les objets connectés, mieux dimensionner les parcs informatiques.' },
  ],
  after: 'Combinés, ces leviers ne font pas que ralentir la courbe : ils la font **baisser**. Il reste quatre graines. L’Omnium vient de te montrer sa force… montre-lui la tienne.',
};
