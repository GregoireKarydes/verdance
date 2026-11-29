// =============================================================
// content/config.js — RÉGLAGES ENSEIGNANT (à modifier avant de déployer)
// Voir README.md, section « Configuration ».
// =============================================================
export const CONFIG = {
  /** Titre affiché dans le jeu et sur le bilan. */
  courseName: 'Green IT — Numérique responsable',
  schoolName: '',            // ex. « École d'ingénieurs X — Master 2 » (laisser vide pour ne rien afficher)

  /** Code du mode enseignant (à saisir dans Options › Mode enseignant, ou via l'URL ?prof). CHANGEZ-LE. */
  teacherCode: 'GARDIEN-2026',
  // Lien vers le guide des solutions (SOLUTIONS.md), affiché dans l’aide « Que dois-je faire ? » (touche H).
  // Mettez '' pour le masquer aux élèves. Sur GitHub, vous pouvez aussi mettre l’adresse
  // https://github.com/<compte>/<dépôt>/blob/main/SOLUTIONS.md pour un affichage mis en forme.
  solutionsLink: 'SOLUTIONS.md',

  /**
   * Documents débloqués à la fin du jeu (onglet « 📚 Ressources », écran de fin, écran-titre).
   * L'enseignant y accède directement avec le code (?prof, Options › Mode enseignant, correction.html).
   * Déposez les fichiers dans le dossier ressources/ et ajoutez-les ici.
   */
  resources: [
    { icon: '📘', title: 'Cours complet Green IT', file: 'ressources/Cours-Green-IT.pdf',
      desc: 'Le support de cours complet (72 pages), à lire indépendamment du jeu : notions et chiffres clés sourcés, vidéos avec repères horaires, activités pratiques, exercices et réponses commentées.' },
    { icon: '🎯', title: 'Projet d’évaluation — Challenge « Green Campus & Sobriété numérique »', file: 'ressources/Projet-evaluation-Green-IT-M2.pdf',
      desc: 'Le projet à réaliser en groupe pour l’évaluation finale du cours.' },
  ],

  /** Mot de passe « propriétaire » du PDF : empêche la modification du bilan dans les lecteurs PDF. CHANGEZ-LE. */
  pdfOwnerPassword: 'verdance-prof-2026',
  /**
   * Mot de passe d'OUVERTURE du PDF (optionnel). Laisser '' pour que l'élève puisse relire son bilan.
   * Attention : sur un site statique, ce mot de passe est lisible dans le code source.
   */
  pdfUserPassword: '',

  /** Secret de signature du bilan (code d'intégrité vérifié par correction.html). CHANGEZ-LE. */
  integritySecret: 'change-moi-verdance-secret',

  /** Barème (sur 20). Le bloc « questions ouvertes » est noté par l'enseignant. */
  grading: {
    qcm: 10,          // QCM + énigmes (réussite au 1er essai, pondérée)
    progression: 4,   // quêtes principales, secondaires, exploration
    engagement: 2,    // dialogues lus, vidéos, missions terrain
    open: 4,          // questions ouvertes (note enseignant)
    hintPenalty: 0.25, maxHintPenalty: 2,
    weights: { main: 3, side: 1, combat: 0.5 },
  },

  /** Nombre minimal de mots conseillé pour une réponse ouverte. */
  openMinWords: 25,
  /** Durée minimale (s) avant de pouvoir valider une vidéo obligatoire. */
  videoMinSeconds: 45,
  /** Nombre de bilans conservés dans le navigateur. */
  maxStoredReports: 12,
  /** Afficher le bouton « Exporter JSON » de secours. */
  allowJsonExport: true,
};
