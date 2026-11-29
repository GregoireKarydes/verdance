// =============================================================
// content/debrief.js — DÉBRIEF DE FIN DE JOURNÉE (debrief.html)
// Uniquement de l'échange : aucune notion de cours à présenter.
// Chaque slide : ce que voit la salle (q, sub) + les notes de l'animateur.
// L'animateur n'a besoin d'aucune connaissance en Green IT.
// =============================================================
export const DEBRIEF = {
  title: 'Verdance — on en parle',
  duration: '45 à 60 min',
  // Règles d'or rappelées en tête de la fiche animateur
  posture: [
    'Vous êtes **facilitateur**, pas expert : votre rôle est de faire parler, pas d’expliquer.',
    'Il n’y a **pas de bonne réponse**. Accueillez tout avec un « merci » ou « intéressant, qui voit ça autrement ? ».',
    'Une question technique ? Renvoyez-la à la salle (« Quelqu’un a une idée ? »), puis au **cours complet** débloqué en fin de jeu. Vous n’avez pas à savoir.',
    'Laissez durer les silences 5 à 10 secondes : c’est le temps de réfléchir.',
    'Faites circuler la parole : « On n’a pas encore entendu ce côté de la salle. »',
  ],
  slides: [
    {
      kicker: 'Fin de partie', q: 'Verdance est reverdie.\nMaintenant, on en parle.', sub: 'Pas de cours, pas de note : juste un échange.',
      time: '2 min', icon: '🌳',
      say: 'Bravo, vous avez fini. Cette dernière partie, c’est vous qui parlez. Il n’y a pas de bonnes ou de mauvaises réponses, et je ne suis pas là pour corriger.',
      tips: ['Si des élèves n’ont pas fini : « Pas grave, vous pourrez terminer chez vous. Vos avis comptent autant. »'],
    },
    {
      kicker: 'Météo', q: 'En un mot :\ncomment vous sortez de Verdance ?', sub: 'Un mot chacun, sans justifier.',
      time: '5 min', icon: '☁️',
      say: 'On fait un tour rapide : un seul mot chacun, sans explication. Je commence : « curieux ».',
      tips: ['Allez vite, c’est un échauffement : tout le monde parle une fois.', 'Notez au tableau les mots qui reviennent, vous pourrez les citer à la fin.'],
      silence: 'Proposez des exemples : « fatigué, surpris, inquiet, motivé… »',
    },
    {
      kicker: 'Surprise', q: 'Qu’est-ce qui vous a le plus surpris aujourd’hui ?', sub: 'Un chiffre, un personnage, une énigme, une idée…',
      time: '7 min', icon: '😮',
      say: 'Pensez à un moment du jeu où vous vous êtes dit « ah bon ? ». Qui veut commencer ?',
      tips: ['Après chaque réponse : « Qui a été surpris par la même chose ? » (mains levées).', 'Puis : « Quelqu’un a été surpris par l’inverse ? »'],
      silence: 'Faites réfléchir 1 minute en silence, puis demandez à deux voisins d’échanger avant de partager.',
    },
    {
      kicker: 'Avant / après', q: 'Ce matin, vous pensiez quoi du numérique ?\nEt ce soir ?', sub: 'Qu’est-ce qui a bougé… ou pas du tout ?',
      time: '7 min', icon: '🔄',
      say: 'Ce n’est pas grave si rien n’a changé pour vous : dites-le aussi, c’est intéressant.',
      tips: ['Accueillez le désaccord : « Tu n’es pas convaincu ? Explique-nous pourquoi. »', 'Ne tranchez pas : « D’autres avis sur ce point ? »'],
      silence: '« Levez la main si votre vision a changé un peu… beaucoup… pas du tout. » Puis interrogez une personne de chaque groupe.',
    },
    {
      kicker: 'Discussion à deux', q: 'Autour de vous, où est le numérique\nqu’on ne voit pas ?', sub: '3 minutes avec votre voisin·e, puis on partage.',
      time: '8 min', icon: '👀',
      say: 'Par deux, pendant 3 minutes : listez tout le numérique « invisible » de votre quotidien, chez vous, au travail, à l’école. Ensuite, chaque binôme partage son exemple le plus étonnant.',
      tips: ['Lancez un minuteur de 3 min (touche T).', 'Au partage : un seul exemple par binôme, pour que tout le monde passe.'],
      silence: 'Donnez une piste : « Qu’est-ce qui s’allume, se connecte ou envoie des données quand vous vous levez le matin ? »',
      timer: 180,
    },
    {
      kicker: 'Convaincre', q: 'Un seul argument pour convaincre\nun proche sceptique : lequel ?', sub: 'Celui qui marcherait vraiment avec lui ou elle.',
      time: '6 min', icon: '💬',
      say: 'Imaginez quelqu’un de votre entourage qui pense que tout ça, c’est exagéré. Vous avez une phrase. Laquelle ?',
      tips: ['Demandez : « Et si cette personne répond… “de toute façon ça ne sert à rien” ? » La salle répond.', 'Valorisez les arguments concrets et personnels.'],
      silence: 'Changez la cible : « Et pour convaincre votre manager ? votre grand-mère ? un ami gamer ? »',
    },
    {
      kicker: 'Vos engagements', q: 'Vous avez choisi un engagement\nà la fin du jeu.', sub: 'Qui veut le partager ? Qu’est-ce qui pourrait vous empêcher de le tenir ?',
      time: '8 min', icon: '🤝',
      say: 'À la fin du jeu, chacun a choisi une action. Elle est sur votre écran de fin et dans votre bilan. Qui veut lire la sienne ?',
      tips: ['Pour chaque engagement : « Qu’est-ce qui pourrait t’empêcher de le tenir ? » puis « Qu’est-ce qui t’aiderait ? »', 'Proposez aux volontaires de se trouver un « binôme de rappel » dans la salle.'],
      silence: 'Lisez au hasard 2 ou 3 engagements à voix haute si les élèves sont d’accord, sans dire de qui ils sont.',
    },
    {
      kicker: 'Ici et maintenant', q: 'Dans cette école, qu’est-ce qu’on pourrait\nchanger dès demain ?', sub: 'Petites idées bienvenues.',
      time: '6 min', icon: '🏫',
      say: 'Pas besoin d’une grande révolution : quelles petites choses on pourrait changer ici, dans les salles, les usages, le matériel ?',
      tips: ['Notez toutes les idées au tableau : elles serviront de point de départ au projet.', 'Demandez : « Laquelle aurait le plus d’effet ? Laquelle est la plus facile ? »'],
      silence: 'Promenez-vous mentalement : « Entrez dans la salle informatique… qu’est-ce que vous voyez ? »',
    },
    {
      kicker: 'Votre projet', q: 'Le Challenge\n« Green Campus & Sobriété numérique »', sub: 'Les idées du tableau sont votre point de départ.',
      time: '6 min', icon: '🎯',
      say: 'Ces idées, vous allez pouvoir les tester pour de vrai. La consigne complète est dans le document « Projet d’évaluation », débloqué en fin de jeu. Formez vos groupes de 2 à 4 dès maintenant.',
      tips: ['Montrez le document du projet avec le bouton 📚 en haut à droite.', 'Rappelez d’envoyer le bilan PDF du jeu (bouton « Générer mon bilan »).', 'Ne détaillez pas la consigne : renvoyez au document.'],
      showProject: true,
    },
    {
      kicker: 'Pour finir', q: 'Qu’est-ce que vous emportez avec vous ?', sub: 'Une idée, une question, une envie.',
      time: '4 min', icon: '🎒',
      say: 'Dernier tour : une chose que vous emportez en sortant. Ça peut être une question sans réponse, c’est très bien aussi.',
      tips: ['Remerciez, et citez 2 ou 3 mots de la météo du début : « Ce matin on avait… ce soir on a… »'],
    },
    {
      kicker: 'Merci', q: 'Merci et bonne route !', sub: 'Le cours complet et le projet restent disponibles dans le jeu (onglet 📚 Ressources).',
      time: '', icon: '🌱',
      say: 'Merci à tous. Le cours complet et le projet restent disponibles dans le jeu.',
      tips: [],
    },
  ],
};
