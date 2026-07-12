/* ==========================================================================
   data.js — métadonnées des catégories + banque d'exercices
   ========================================================================== */

// ---------------------------------------------------------------------------
// Les 11 catégories du parcours de lecture
// ---------------------------------------------------------------------------
const CATEGORIES = [
  { id:'vocabulaire',    numero:1,  titre:'Comprendre le vocabulaire',      icone:'📚', couleur:'--bleu' },
  { id:'personnages',    numero:2,  titre:'Identifier les personnages',    icone:'🧑‍🤝‍🧑', couleur:'--violet' },
  { id:'infos',          numero:3,  titre:'Retrouver les informations',    icone:'🔎', couleur:'--orange' },
  { id:'details',        numero:4,  titre:'Comprendre les détails',        icone:'🧩', couleur:'--vert' },
  { id:'inferences',     numero:5,  titre:'Faire des inférences',          icone:'💡', couleur:'--jaune' },
  { id:'justifier',      numero:6,  titre:'Justifier sa réponse',          icone:'✅', couleur:'--bleu' },
  { id:'evenements',     numero:7,  titre:'Organiser les événements',      icone:'🗓️', couleur:'--violet' },
  { id:'resume',         numero:8,  titre:'Résumer le texte',              icone:'✂️', couleur:'--orange' },
  { id:'fluence',        numero:9,  titre:'Fluence de lecture',            icone:'⏱️', couleur:'--rouge' },
  { id:'pronoms',        numero:10, titre:'Pronoms et connecteurs',        icone:'🔗', couleur:'--vert' },
  { id:'strategies',     numero:11, titre:'Stratégies de lecture',         icone:'🧠', couleur:'--jaune' }
];

const NOMS_DIFFICULTE = { facile:'Facile', moyen:'Moyen', difficile:'Difficile' };

// ---------------------------------------------------------------------------
// Banque d'exercices : BANQUE[idCategorie][difficulte] = [exercices...]
// Chaque appel d'activité choisit aléatoirement 3 exercices dans la liste
// disponible (avec mélange des options) afin que l'élève ne retombe pas
// systématiquement sur les mêmes questions.
// ---------------------------------------------------------------------------
const BANQUE = {

  /* ============================== 1. VOCABULAIRE ============================== */
  vocabulaire: {
    facile: [
      { type:'qcm', passage:"Le chat de Sara est tout petit et très joueur. Il aime courir après une balle rouge dans le jardin.",
        question:"Quel mot veut dire la même chose que « petit » ?",
        options:["Minuscule","Énorme","Rapide","Joyeux"], correcte:0,
        indice:"Cherche le mot qui parle de la taille.", explication:"« Minuscule » signifie très petit, comme le chat de Sara." },
      { type:'trous', consigne:"Complète les phrases avec le bon mot.",
        phrases:[
          { texte:"Mon père est le ___ de ma mère.", options:["mari","fils","frère"], correcte:0 },
          { texte:"Ma sœur est plus jeune que moi, elle est ma ___.", options:["cadette","aînée","cousine"], correcte:0 }
        ],
        indice:"Pense aux liens de famille.", explication:"Le mari est l'époux, et la cadette est la plus jeune sœur." },
      { type:'association', consigne:"Relie chaque mot à son image (associe le mot à sa description).",
        paires:[ {gauche:"Le soleil", droite:"Brille dans le ciel le jour"}, {gauche:"La lune", droite:"Apparaît dans le ciel la nuit"}, {gauche:"La pluie", droite:"Tombe du ciel en gouttes"} ],
        indice:"Pense au ciel et à la météo.", explication:"Chaque mot correspond à un élément que l'on observe dans le ciel." }
    ],
    moyen: [
      { type:'qcm', passage:"Le vieux chêne du village est immense et solide depuis cent ans. Il donne de l'ombre à tous les enfants qui jouent près de lui.",
        question:"Quel est le contraire du mot « immense » ?",
        options:["Minuscule","Gigantesque","Ancien","Robuste"], correcte:0,
        indice:"Cherche le mot qui veut dire tout petit.", explication:"« Immense » veut dire très grand ; son contraire est « minuscule »." },
      { type:'qcm', question:"Trouve l'intrus dans cette liste de mots.",
        options:["Pomme","Poire","Banane","Table"], correcte:3,
        indice:"Trois de ces mots appartiennent à la même famille.", explication:"La pomme, la poire et la banane sont des fruits ; la table n'en est pas un." },
      { type:'trous', consigne:"Choisis le mot qui convient le mieux au sens de la phrase.",
        phrases:[
          { texte:"Après la course, l'athlète était complètement ___.", options:["épuisé","ravi","calme"], correcte:0 },
          { texte:"La soupe brûlante lui a fait pousser un cri de ___.", options:["douleur","joie","surprise agréable"], correcte:0 }
        ],
        indice:"Imagine la situation décrite.", explication:"Le contexte (course, brûlure) permet de deviner le sens du mot manquant." }
    ],
    difficile: [
      { type:'qcm', passage:"La marchande vendait des fleurs parfumées au marché du matin.",
        question:"Quel mot appartient à la même famille que « parfumées » ?",
        options:["Parfumeur","Parfait","Partager","Parole"], correcte:0,
        indice:"Cherche la racine du mot « parfum ».", explication:"« Parfumeur » contient la même racine « parfum » que « parfumées »." },
      { type:'trous', consigne:"Complète avec le mot qui garde le sens exact de la phrase.",
        phrases:[ { texte:"Le ciel était si ___ qu'on ne voyait plus les étoiles.", options:["nuageux","ensoleillé","étoilé"], correcte:0 } ],
        indice:"Si on ne voit plus les étoiles, c'est que...", explication:"Un ciel nuageux cache les étoiles." },
      { type:'qcm', passage:"L'explorateur avança avec prudence dans la grotte sombre et humide, redoutant à chaque pas une mauvaise surprise.",
        question:"Le mot « redoutant » signifie que l'explorateur…",
        options:["avait peur de quelque chose","était content","marchait vite","chantait une chanson"], correcte:0,
        indice:"Le contexte parle d'une grotte sombre et d'une mauvaise surprise.", explication:"« Redouter » signifie craindre, avoir peur de quelque chose." }
    ]
  },

  /* ============================== 2. PERSONNAGES ============================== */
  personnages: {
    facile: [
      { type:'qcm', passage:"Amira et son petit frère Yassine se promenaient dans la forêt quand ils rencontrèrent un vieux sage assis sous un olivier. Le sage leur raconta une belle histoire. Amira écoutait attentivement, tandis que Yassine posait sans cesse des questions.",
        question:"Qui sont les deux personnages principaux de cette histoire ?",
        options:["Amira et Yassine","Le sage et l'olivier","Amira et le sage","Yassine et la forêt"], correcte:0,
        indice:"Ce sont les enfants qui se promènent.", explication:"Amira et Yassine sont frère et sœur : ce sont les personnages principaux." },
      { type:'vrai_faux', passage:"Amira et son petit frère Yassine se promenaient dans la forêt quand ils rencontrèrent un vieux sage assis sous un olivier.",
        question:"Yassine est le petit frère d'Amira.",
        correcte:true, indice:"Relis la première phrase.", explication:"Le texte dit bien « son petit frère Yassine »." }
    ],
    moyen: [
      { type:'qcm', passage:"Amira et son petit frère Yassine se promenaient dans la forêt quand ils rencontrèrent un vieux sage assis sous un olivier. Le sage leur raconta une belle histoire. Amira écoutait attentivement, tandis que Yassine posait sans cesse des questions.",
        question:"Qui pose beaucoup de questions dans l'histoire ?",
        options:["Yassine","Amira","Le sage","L'olivier"], correcte:0,
        indice:"Relis la dernière phrase du texte.", explication:"Le texte précise que Yassine « posait sans cesse des questions »." },
      { type:'association', consigne:"Relie chaque personnage à ce qu'il fait dans l'histoire.",
        paires:[ {gauche:"Amira", droite:"Écoute attentivement"}, {gauche:"Yassine", droite:"Pose sans cesse des questions"}, {gauche:"Le sage", droite:"Raconte une histoire"} ],
        indice:"Relis bien chaque phrase du texte.", explication:"Chaque personnage a une action précise dans le texte." }
    ],
    difficile: [
      { type:'qcm', passage:"Dans le petit village, le boulanger Karim ouvrait sa boutique avant le lever du soleil. Sa fille Nour l'aidait parfois, mais elle rêvait surtout de devenir institutrice comme sa maîtresse, Madame Leila.",
        question:"Quel est le personnage secondaire de ce texte ?",
        options:["Madame Leila","Karim","Nour","Le village"], correcte:0,
        indice:"Le personnage secondaire est seulement mentionné, pas décrit en détail.", explication:"Madame Leila n'apparaît que brièvement : c'est un personnage secondaire." },
      { type:'vrai_faux', passage:"Dans le petit village, le boulanger Karim ouvrait sa boutique avant le lever du soleil. Sa fille Nour l'aidait parfois, mais elle rêvait surtout de devenir institutrice comme sa maîtresse, Madame Leila.",
        question:"Nour veut devenir boulangère comme son père.",
        correcte:false, indice:"Relis la fin du texte : que rêve-t-elle de devenir ?", explication:"Nour rêve de devenir institutrice, pas boulangère." }
    ]
  },

  /* ============================== 3. INFORMATIONS IMPORTANTES ============================== */
  infos: {
    facile: [
      { type:'qcm', passage:"Samedi matin, Leila est allée au marché avec sa grand-mère pour acheter des dattes fraîches.",
        question:"Quand Leila est-elle allée au marché ?",
        options:["Samedi matin","Dimanche soir","Vendredi midi","Lundi matin"], correcte:0,
        indice:"Regarde le tout début de la phrase.", explication:"Le texte commence par « Samedi matin »." },
      { type:'trous', consigne:"Complète le petit tableau d'informations sur le texte : « Samedi matin, Leila est allée au marché avec sa grand-mère pour acheter des dattes fraîches. »",
        phrases:[
          { texte:"Qui va au marché ? ___", options:["Leila","Le marchand","La maîtresse"], correcte:0 },
          { texte:"Que veut-elle acheter ? ___", options:["Des dattes","Des livres","Des vêtements"], correcte:0 }
        ],
        indice:"Retrouve les mots exacts du texte.", explication:"Leila veut acheter des dattes fraîches au marché." }
    ],
    moyen: [
      { type:'qcm', passage:"Chaque hiver, les cigognes quittent l'Europe pour rejoindre l'Afrique où il fait plus chaud. Elles volent en groupe pendant plusieurs jours avant d'arriver à destination.",
        question:"Pourquoi les cigognes quittent-elles l'Europe en hiver ?",
        options:["Parce qu'il fait plus chaud en Afrique","Parce qu'elles n'aiment pas l'Europe","Parce qu'il n'y a plus d'eau","Parce qu'un chasseur les poursuit"], correcte:0,
        indice:"Cherche le mot « où » dans le texte.", explication:"Le texte dit qu'elles rejoignent l'Afrique « où il fait plus chaud »." },
      { type:'qcm', passage:"Chaque hiver, les cigognes quittent l'Europe pour rejoindre l'Afrique où il fait plus chaud. Elles volent en groupe pendant plusieurs jours avant d'arriver à destination.",
        question:"Comment les cigognes voyagent-elles ?",
        options:["En groupe, en volant","Seules, en nageant","En train","En marchant"], correcte:0,
        indice:"Relis la dernière phrase.", explication:"Le texte précise qu'elles « volent en groupe »." }
    ],
    difficile: [
      { type:'qcm', passage:"Le musée de la ville organise une exposition sur les inventions anciennes du 12 au 28 mars. Les élèves de l'école Ibn Khaldoun s'y rendront le 15 mars, accompagnés de trois enseignants, afin de préparer un exposé sur l'histoire des instruments de mesure.",
        question:"Pourquoi les élèves se rendent-ils au musée ?",
        options:["Pour préparer un exposé sur les instruments de mesure","Pour visiter la ville","Pour rencontrer les enseignants","Pour acheter des livres"], correcte:0,
        indice:"Cherche le mot « afin de » dans le texte.", explication:"Le texte indique que le but est « de préparer un exposé sur l'histoire des instruments de mesure »." },
      { type:'trous', consigne:"Complète avec les informations exactes du texte : « Le musée de la ville organise une exposition sur les inventions anciennes du 12 au 28 mars. Les élèves de l'école Ibn Khaldoun s'y rendront le 15 mars, accompagnés de trois enseignants. »",
        phrases:[
          { texte:"Combien d'enseignants accompagnent les élèves ? ___", options:["Trois","Deux","Cinq"], correcte:0 },
          { texte:"Quelle école participe à la sortie ? ___", options:["Ibn Khaldoun","Ibn Sina","Ibn Rochd"], correcte:0 }
        ],
        indice:"Relis attentivement chaque détail du texte.", explication:"Le texte mentionne précisément « trois enseignants » et « l'école Ibn Khaldoun »." }
    ]
  },

  /* ============================== 4. DÉTAILS ============================== */
  details: {
    facile: [
      { type:'vrai_faux', passage:"Le petit poisson rouge de Nadia vit dans un bocal rond posé sur son bureau. Elle le nourrit tous les matins avant l'école.",
        question:"Le poisson de Nadia vit dans un bocal carré.",
        correcte:false, indice:"Relis bien la forme du bocal.", explication:"Le texte dit que le bocal est « rond », pas carré." },
      { type:'qcm', passage:"Le petit poisson rouge de Nadia vit dans un bocal rond posé sur son bureau. Elle le nourrit tous les matins avant l'école.",
        question:"Quand Nadia nourrit-elle son poisson ?",
        options:["Tous les matins avant l'école","Le soir avant de dormir","Une fois par semaine","Pendant les vacances"], correcte:0,
        indice:"Relis la deuxième phrase.", explication:"Le texte précise « tous les matins avant l'école »." }
    ],
    moyen: [
      { type:'qcm', passage:"Dans le jardin, trois tulipes rouges et deux tulipes jaunes ont fleuri ce printemps. Le jardinier arrose les fleurs chaque soir avec un petit arrosoir vert.",
        question:"Combien de tulipes ont fleuri au total ?",
        options:["Cinq","Trois","Deux","Six"], correcte:0,
        indice:"Additionne les tulipes rouges et jaunes.", explication:"3 tulipes rouges + 2 tulipes jaunes = 5 tulipes." },
      { type:'vrai_faux', passage:"Dans le jardin, trois tulipes rouges et deux tulipes jaunes ont fleuri ce printemps. Le jardinier arrose les fleurs chaque soir avec un petit arrosoir vert.",
        question:"L'arrosoir du jardinier est de couleur bleue.",
        correcte:false, indice:"Relis la couleur de l'arrosoir dans le texte.", explication:"Le texte précise que l'arrosoir est « vert »." }
    ],
    difficile: [
      { type:'qcm', passage:"L'équipe de robotique de l'école a construit un petit robot capable de suivre une ligne noire tracée au sol. Il a fallu six semaines de travail et deux essais ratés avant que le robot fonctionne parfaitement lors de la démonstration finale.",
        question:"Combien d'essais ont échoué avant la réussite du robot ?",
        options:["Deux","Six","Trois","Aucun"], correcte:0,
        indice:"Ne confonds pas le nombre de semaines et le nombre d'essais.", explication:"Le texte parle de « deux essais ratés », les six semaines correspondent à la durée du travail." },
      { type:'trous', consigne:"Complète avec les détails exacts du texte : « L'équipe de robotique de l'école a construit un petit robot capable de suivre une ligne noire tracée au sol. Il a fallu six semaines de travail. »",
        phrases:[ { texte:"Le robot suit une ligne de couleur ___.", options:["noire","rouge","bleue"], correcte:0 },
                   { texte:"La construction a duré ___ semaines.", options:["six","deux","dix"], correcte:0 } ],
        indice:"Cherche chaque chiffre et chaque couleur dans le texte.", explication:"La ligne est noire, et le travail a duré six semaines." }
    ]
  },

  /* ============================== 5. INFÉRENCES ============================== */
  inferences: {
    facile: [
      { type:'qcm', passage:"Le ciel est devenu tout gris et le vent s'est mis à souffler fort. Les feuilles volaient dans tous les sens.",
        question:"Que va-t-il probablement se passer ensuite ?",
        options:["Il va pleuvoir","Il va faire très chaud","Le soleil va briller fort","Il va neiger en été"], correcte:0,
        indice:"Un ciel gris et du vent annoncent souvent quelque chose.", explication:"Un ciel gris et du vent fort annoncent en général la pluie qui arrive." },
      { type:'qcm', passage:"Amine rentra de l'école en courant, le sourire jusqu'aux oreilles, brandissant une feuille de papier.",
        question:"Que ressent probablement Amine ?",
        options:["De la joie","De la tristesse","De la peur","De la fatigue"], correcte:0,
        indice:"Observe son sourire et sa façon de courir.", explication:"Le sourire et l'enthousiasme montrent qu'Amine est content, probablement d'une bonne nouvelle." }
    ],
    moyen: [
      { type:'qcm', passage:"Le chat s'est caché sous le canapé dès que la sonnette a retenti. Il n'en est ressorti que bien plus tard, quand tout était redevenu calme.",
        question:"Pourquoi le chat se cache-t-il probablement ?",
        options:["Il a peur du bruit de la sonnette","Il veut jouer","Il a faim","Il est fatigué"], correcte:0,
        indice:"Réfléchis à ce qui a déclenché sa réaction.", explication:"Le chat se cache juste après la sonnette : il en a probablement peur." },
      { type:'qcm', passage:"Sami regarda son bulletin de notes, puis baissa les yeux et rangea son sac sans dire un mot. Il ne toucha pas à son goûter ce soir-là.",
        question:"Que peut-on deviner sur les résultats de Sami ?",
        options:["Ils ne sont probablement pas bons","Ils sont excellents","Il n'a pas encore ses résultats","Il est très content"], correcte:0,
        indice:"Son comportement (silence, tristesse) donne un indice.", explication:"Son silence et sa tristesse laissent penser que ses notes ne sont pas satisfaisantes." }
    ],
    difficile: [
      { type:'qcm', passage:"Le vieux pêcheur regarda longuement l'horizon assombri, rangea ses filets sans les jeter à l'eau et rentra chez lui plus tôt que d'habitude.",
        question:"Quelle est la conséquence probable de ce que voit le pêcheur à l'horizon ?",
        options:["Une tempête approche, il préfère ne pas prendre de risque","Il a fini sa journée de pêche avec succès","Il a oublié ses filets","Il rentre pour déjeuner"], correcte:0,
        indice:"Pourquoi un pêcheur renoncerait-il à pêcher et rentrerait plus tôt ?", explication:"Un ciel sombre à l'horizon et un pêcheur prudent qui rentre plus tôt suggèrent l'arrivée d'une tempête." },
      { type:'qcm', passage:"Depuis que la nouvelle bibliothèque a ouvert dans le quartier, on voit de moins en moins d'enfants jouer dehors après l'école, mais de plus en plus de livres empruntés chaque semaine.",
        question:"Quelle relation de cause à effet peut-on établir ?",
        options:["La bibliothèque attire les enfants, qui lisent davantage au lieu de jouer dehors","Les enfants n'aiment plus jouer dehors du tout","La bibliothèque va bientôt fermer","Les enfants n'empruntent jamais de livres"], correcte:0,
        indice:"Compare les deux informations : moins de jeux dehors, plus de livres empruntés.", explication:"L'ouverture de la bibliothèque explique logiquement pourquoi les enfants lisent plus et jouent moins dehors." }
    ]
  },

  /* ============================== 6. JUSTIFIER SA RÉPONSE ============================== */
  justifier: {
    facile: [
      { type:'qcm', passage:"Le petit hérisson avançait très lentement dans l'herbe haute, car ses petites pattes étaient fatiguées après une longue nuit de marche.",
        question:"Quelle phrase du texte prouve que le hérisson est fatigué ?",
        options:["« ses petites pattes étaient fatiguées après une longue nuit de marche »","« il avançait dans l'herbe haute »","« le petit hérisson »","« une longue nuit »"], correcte:0,
        indice:"Cherche la phrase qui parle directement de fatigue.", explication:"Cette phrase mentionne clairement que ses pattes étaient fatiguées." }
    ],
    moyen: [
      { type:'qcm', passage:"Malgré la pluie battante, Yasmine sortit sans parapluie, pressée d'arriver à temps pour l'anniversaire de sa meilleure amie.",
        question:"Quelle phrase prouve que Yasmine est impatiente d'arriver ?",
        options:["« pressée d'arriver à temps »","« malgré la pluie battante »","« sans parapluie »","« l'anniversaire de sa meilleure amie »"], correcte:0,
        indice:"Cherche le mot qui exprime la hâte.", explication:"Le mot « pressée » montre son impatience d'arriver à temps." },
      { type:'qcm', passage:"Le vieux chien du fermier ne quittait jamais l'entrée de la ferme, surveillant chaque visiteur avec attention avant d'aboyer ou de remuer la queue.",
        question:"Quelle phrase montre que le chien est un bon gardien ?",
        options:["« surveillant chaque visiteur avec attention »","« le vieux chien du fermier »","« remuer la queue »","« la ferme »"], correcte:0,
        indice:"Cherche ce qui montre qu'il fait attention à tout.", explication:"Cette phrase prouve directement son rôle de surveillance." }
    ],
    difficile: [
      { type:'qcm', passage:"Malgré son jeune âge, Rayan avait déjà réparé à lui seul le vélo cassé de son voisin, en utilisant seulement un tournevis et beaucoup de patience.",
        question:"Quelle phrase justifie le fait que Rayan est débrouillard ?",
        options:["« avait déjà réparé à lui seul le vélo cassé... en utilisant seulement un tournevis »","« malgré son jeune âge »","« le vélo cassé de son voisin »","« beaucoup de patience »"], correcte:0,
        indice:"Cherche la preuve la plus complète de son habileté.", explication:"Réussir seul avec peu d'outils prouve qu'il est débrouillard." },
      { type:'qcm', passage:"La maîtresse félicita Youssef devant toute la classe : il avait aidé un camarade en difficulté pendant la récréation, sans que personne ne le lui demande.",
        question:"Quelle phrase prouve que Youssef est généreux ?",
        options:["« il avait aidé un camarade en difficulté... sans que personne ne le lui demande »","« la maîtresse félicita Youssef »","« devant toute la classe »","« pendant la récréation »"], correcte:0,
        indice:"Cherche ce qui montre qu'il a agi de lui-même.", explication:"Aider sans qu'on le lui demande est la preuve de sa générosité." }
    ]
  },

  /* ============================== 7. ORGANISER LES ÉVÉNEMENTS ============================== */
  evenements: {
    facile: [
      { type:'ordre', consigne:"Remets les étapes de la matinée de Yassine dans le bon ordre.",
        elements:["Yassine se réveille et s'étire.","Il prend son petit-déjeuner.","Il se brosse les dents.","Il part à l'école avec son sac."],
        indice:"Pense à l'ordre logique d'une matinée.", explication:"On se réveille, on mange, on se lave les dents, puis on part." }
    ],
    moyen: [
      { type:'ordre', consigne:"Remets dans l'ordre les étapes de la recette du gâteau.",
        elements:["On mélange la farine, les œufs et le sucre.","On verse la pâte dans un moule.","On met le moule au four pendant 30 minutes.","On laisse refroidir le gâteau avant de le déguster."],
        indice:"Que fait-on avant de mettre au four ?", explication:"Il faut d'abord préparer la pâte, puis cuire, puis laisser refroidir." }
    ],
    difficile: [
      { type:'ordre', consigne:"Remets dans l'ordre chronologique les étapes de la vie d'un papillon.",
        elements:["La chenille éclot d'un petit œuf déposé sur une feuille.","La chenille mange énormément et grandit.","La chenille se transforme en chrysalide.","Le papillon adulte sort de la chrysalide et s'envole."],
        indice:"Pense au cycle de vie que tu connais peut-être déjà en sciences.", explication:"Œuf, chenille, chrysalide puis papillon : c'est la métamorphose complète." }
    ]
  },

  /* ============================== 8. RÉSUMER LE TEXTE ============================== */
  resume: {
    facile: [
      { type:'qcm', passage:"Il était une fois un petit lapin qui avait peur du noir. Chaque soir, sa maman lui racontait une histoire et allumait une petite lampe. Peu à peu, le lapin devint plus courageux et n'eut plus peur.",
        question:"Quelle phrase résume le mieux cette histoire ?",
        options:["Un lapin qui avait peur du noir devient courageux grâce à sa maman.","Un lapin apprend à cuisiner avec sa maman.","Un lapin part en voyage tout seul.","Un lapin perd sa lampe dans la forêt."], correcte:0,
        indice:"Cherche l'idée qui reprend le début et la fin de l'histoire.", explication:"L'histoire parle bien d'un lapin peureux qui devient courageux grâce à l'aide de sa maman." }
    ],
    moyen: [
      { type:'trous', consigne:"Complète le résumé du texte suivant : « Le petit ours brun ne savait pas nager. Ses amis se moquaient un peu de lui. Un jour, sa grande sœur lui apprit patiemment, et il finit par nager plus vite que tous les autres. »",
        phrases:[
          { texte:"Au début, le petit ours ne savait pas ___.", options:["nager","voler","courir"], correcte:0 },
          { texte:"À la fin, il nage ___ que tous les autres.", options:["plus vite","moins vite","aussi lentement"], correcte:0 }
        ],
        indice:"Compare le début et la fin de l'histoire.", explication:"Le résumé doit montrer l'évolution : de « ne pas savoir nager » à « nager plus vite »." }
    ],
    difficile: [
      { type:'qcm', passage:"Dans un village au bord de la mer, les pêcheurs se plaignaient de trouver de moins en moins de poissons. Un jeune garçon proposa de nettoyer la plage remplie de déchets plastiques. Avec l'aide des habitants, la plage redevint propre, et quelques mois plus tard, les poissons revinrent en nombre.",
        question:"Parmi ces phrases, laquelle est un détail et non une idée principale du texte ?",
        options:["Les pêcheurs se plaignaient de trouver de moins en moins de poissons","Un jeune garçon proposa de nettoyer la plage","La plage redevint propre grâce aux habitants","Les poissons revinrent en nombre quelques mois plus tard"], correcte:0,
        indice:"L'idée principale résume toute l'histoire (le problème et sa solution) ; un détail n'est qu'une petite partie.", explication:"Toutes les phrases racontent l'histoire, mais celle-ci n'est qu'un détail introductif, pas le résumé complet du problème et de sa solution." }
    ]
  },

  /* ============================== 9. FLUENCE ============================== */
  fluence: {
    facile: [
      { type:'fluence', titre:"Le petit chat", duree:45,
        texte:"Le petit chat gris joue dans le jardin. Il court après un papillon jaune. Puis il s'arrête et regarde les fleurs. Il est content de sa journée.",
        consigne:"Lis ce texte à voix haute, le plus clairement possible, avant la fin du chronomètre." }
    ],
    moyen: [
      { type:'fluence', titre:"La journée à l'école", duree:60,
        texte:"Ce matin, Mehdi arrive à l'école avec son cartable neuf. Il retrouve ses amis dans la cour et ils discutent de leur week-end. La cloche sonne et tout le monde rentre en classe pour commencer la journée.",
        consigne:"Lis ce texte en respectant les points et les virgules." }
    ],
    difficile: [
      { type:'fluence', titre:"Le marché du samedi", duree:75,
        texte:"Chaque samedi matin, le marché du village s'anime dès l'aube. Les marchands installent leurs étals colorés remplis de fruits, de légumes et d'épices parfumées. Les habitants se pressent entre les allées, discutant avec animation, tandis que les enfants s'émerveillent devant les étoffes brodées et les jouets en bois.",
        consigne:"Lis ce texte avec une bonne intonation, en marquant les groupes de mots séparés par les virgules." }
    ]
  },

  /* ============================== 10. PRONOMS ET CONNECTEURS ============================== */
  pronoms: {
    facile: [
      { type:'trous', consigne:"Choisis le bon pronom pour remplacer le mot souligné.",
        phrases:[
          { texte:"Sara a un chien. ___ s'appelle Rex.", options:["Il","Elle","Ils"], correcte:0 },
          { texte:"Mes cousines arrivent demain. ___ resteront une semaine.", options:["Elles","Il","Nous"], correcte:0 }
        ],
        indice:"Regarde si le mot remplacé est masculin, féminin, singulier ou pluriel.", explication:"« Il » remplace « le chien » (masculin singulier) et « Elles » remplace « mes cousines » (féminin pluriel)." }
    ],
    moyen: [
      { type:'trous', consigne:"Choisis le bon connecteur logique.",
        phrases:[
          { texte:"Il a beaucoup révisé, ___ il a réussi son examen.", options:["donc","mais","avant"], correcte:0 },
          { texte:"Elle aime les fraises ___ elle n'aime pas les cerises.", options:["mais","donc","parce que"], correcte:0 }
        ],
        indice:"Le premier connecteur exprime une conséquence, le second une opposition.", explication:"« Donc » relie une cause à sa conséquence, et « mais » exprime une opposition." },
      { type:'qcm', passage:"Nour adore les livres d'aventure. Elle en emprunte souvent à la bibliothèque de l'école.",
        question:"Dans ce texte, à qui renvoie le pronom « elle » ?",
        options:["Nour","La bibliothèque","Un livre","La maîtresse"], correcte:0,
        indice:"Cherche le nom propre mentionné juste avant.", explication:"« Elle » remplace « Nour », citée dans la phrase précédente." }
    ],
    difficile: [
      { type:'trous', consigne:"Choisis le connecteur qui exprime bien la relation logique de la phrase.",
        phrases:[
          { texte:"___ il pleuvait très fort, les enfants sont quand même sortis jouer.", options:["Bien que","Parce que","Ensuite"], correcte:0 },
          { texte:"Le magasin a fermé plus tôt ___ une panne d'électricité.", options:["à cause d'","malgré","après"], correcte:0 }
        ],
        indice:"Le premier connecteur exprime une opposition, le second une cause.", explication:"« Bien que » introduit une opposition (malgré la pluie) ; « à cause d' » introduit une cause (la panne)." },
      { type:'qcm', passage:"Les élèves ont préparé un exposé sur les volcans. Ils ont ensuite présenté celui-ci devant toute la classe, ce qui a beaucoup impressionné la maîtresse.",
        question:"À quoi renvoie le mot « celui-ci » dans le texte ?",
        options:["L'exposé sur les volcans","La classe","La maîtresse","Un volcan réel"], correcte:0,
        indice:"« Celui-ci » remplace un nom masculin singulier déjà cité.", explication:"« Celui-ci » reprend « un exposé », mentionné juste avant." }
    ]
  },

  /* ============================== 11. STRATÉGIES DE LECTURE ============================== */
  strategies: {
    facile: [
      { type:'qcm', question:"Avant de lire un texte, que peux-tu observer en premier pour deviner de quoi il parle ?",
        options:["Le titre et les images","La dernière phrase seulement","La couleur du papier","Le nombre de pages"], correcte:0,
        indice:"Pense à ce que tu regardes en premier dans un livre.", explication:"Le titre et les images donnent souvent de bons indices sur le sujet du texte." },
      { type:'vrai_faux', question:"Faire des hypothèses avant de lire un texte peut aider à mieux le comprendre.",
        correcte:true, indice:"Penses-y : deviner permet de mieux se préparer à la lecture.", explication:"Faire des hypothèses prépare le cerveau à mieux comprendre ce qu'on va lire." }
    ],
    moyen: [
      { type:'qcm', question:"Tu ne comprends pas un mot difficile dans un texte. Que peux-tu faire en premier ?",
        options:["Essayer de comprendre son sens grâce aux mots autour de lui","Arrêter complètement la lecture","Sauter tout le paragraphe","Fermer le livre"], correcte:0,
        indice:"Le contexte autour du mot donne souvent des indices.", explication:"Utiliser le contexte est une stratégie efficace pour comprendre un mot inconnu." },
      { type:'qcm', question:"Quelle est une bonne stratégie pour se souvenir des idées principales d'un texte long ?",
        options:["Résumer chaque paragraphe avec ses propres mots","Apprendre le texte par cœur mot à mot","Lire seulement le titre","Ne rien noter du tout"], correcte:0,
        indice:"Pense à une méthode qui aide à organiser ce qu'on a compris.", explication:"Résumer chaque paragraphe aide à retenir l'essentiel du texte." }
    ],
    difficile: [
      { type:'qcm', question:"Après avoir fait une hypothèse sur la suite d'une histoire, que doit-on faire en continuant la lecture ?",
        options:["Vérifier si l'hypothèse était juste en cherchant des indices dans le texte","Oublier complètement son hypothèse","Arrêter de lire","Changer d'histoire"], correcte:0,
        indice:"Une bonne stratégie de lecture, c'est aussi vérifier ce qu'on a deviné.", explication:"Vérifier ses hypothèses avec le texte permet de corriger sa compréhension si besoin." },
      { type:'qcm', question:"Tu dois lire un texte informatif rempli de chiffres et de mots nouveaux. Quelle stratégie est la plus utile ?",
        options:["Repérer les mots-clés et les relire pour bien comprendre les informations","Lire le texte une seule fois très vite","Ignorer les chiffres présents dans le texte","Lire seulement la première phrase"], correcte:0,
        indice:"Pense à une stratégie qui aide à traiter des informations précises.", explication:"Repérer les mots-clés et relire attentivement aide à comprendre les textes informatifs complexes." }
    ]
  }
};
