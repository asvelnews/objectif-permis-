// Contenu pédagogique d'Objectif Permis. Une phrase = une idée (lecture audio phrase par phrase).
const MODULES = [
  { id: 'priorites', ti: 'Priorités', de: 'Qui passe en premier ?', img: 'img/rond-point.jpg' },
  { id: 'vitesse', ti: 'Vitesse et distances', de: "S'arrêter à temps, garder de l'espace.", img: 'img/freinage-brusque.jpg' },
  { id: 'partage', ti: 'Partager la route', de: 'Piétons, vélos, bus, secours.', img: 'img/passage-pieton.jpg' },
  { id: 'voir', ti: 'Voir et être vue', de: 'Les feux, les rétroviseurs, les angles morts.', img: 'img/conduite-nuit.jpg' },
  { id: 'autoroute', ti: 'Autoroute et météo', de: 'Entrer, sortir, rouler sous la pluie.', img: 'img/sortie-itineraire.jpg' },
  { id: 'urgence', ti: 'Urgences', de: 'Panne, feu, accident, imprévus : garder son calme et agir.', img: 'img/v-panne.jpg' },
  { id: 'vehicule', ti: 'Ma 208 automatique', de: 'Les 2 pédales, la boîte automatique, démarrer, le tableau de bord.', img: 'img/station-service.jpg' }
];

// v : visuel de l'écran. anim:… | dessin:… | photo:… (avec points numérotés) | video:…
const LECONS = [
  { id: 'pedales', m: 'vehicule', ti: 'Les 2 pédales', mn: 3, ec: [
    { v: 'dessin:pedales', t: 'Deux pédales, un seul pied', p: ['Ma voiture est automatique.', "Il n'y a pas d'embrayage.", 'À gauche, le frein : la pédale large.', "À droite, l'accélérateur.", 'Seul le pied droit travaille.'] },
    { v: 'dessin:pedales:3', t: 'Le pied gauche se repose', p: ['Le pied gauche reste posé à gauche, sur le repose-pied.', 'Il ne touche jamais les pédales.', 'Sinon, je risque de freiner très fort sans le vouloir.'] },
    { v: 'dessin:pedales:1', t: 'Le frein', p: ['Le frein ralentit la voiture.', "J'appuie de façon progressive.", "En cas d'urgence, j'appuie fort et je garde le pied dessus."] }
  ], quiz: [
    { q: 'Combien de pédales dans ma voiture automatique ?', r: [['Deux', 1], ['Trois'], ['Une']], ex: "Deux : le frein et l'accélérateur. Il n'y a pas d'embrayage." },
    { q: 'Quel pied utilise le frein ?', r: [['Le pied droit', 1], ['Le pied gauche']], ex: "Le pied droit fait tout : frein et accélérateur. Le pied gauche se repose." }
  ] },
  { id: 'boite', m: 'vehicule', ti: 'La boîte automatique', mn: 5, ec: [
    { v: 'dessin:boite', t: 'Quatre lettres à connaître', p: ['P : parking, la voiture est bloquée.', 'R : marche arrière.', 'N : point mort, le moteur ne pousse plus.', 'D : marche avant, pour rouler.', 'La voiture change les vitesses toute seule.'] },
    { v: 'dessin:boite:D', t: 'D : je roule', p: ['Je mets D avec le pied sur le frein.', 'Quand je lâche le frein, la voiture peut avancer toute seule, doucement.', "C'est normal. Je reste prête à freiner.", 'Au feu rouge, je reste en D, pied sur le frein.'] },
    { v: 'dessin:boite:R', t: 'R : je recule', p: ["J'arrête complètement la voiture.", 'Je garde le pied sur le frein.', 'Je passe en R.', 'Je regarde tout autour, puis je recule très lentement.'] },
    { v: 'dessin:boite:P', t: 'P : je me gare', p: ["J'arrête complètement la voiture.", 'Pied sur le frein, je mets P.', 'Je ne mets jamais P quand la voiture roule.'] },
    { v: 'dessin:permis', t: 'Mon permis automatique', p: ['Mon permis portera le code 78.', 'Il permet de conduire seulement des voitures automatiques.', 'Plus tard, une formation de 7 heures permet aussi la boîte manuelle.', "Il n'y a pas d'examen à repasser."] }
  ], quiz: [
    { q: 'Quelle lettre pour rouler en avant ?', r: [['D', 1], ['R'], ['P']], ex: 'D : marche avant. R : marche arrière. P : parking.' },
    { q: 'Je suis en D, à l’arrêt. Je lâche le frein. Que peut faire la voiture ?', r: [['Avancer toute seule, doucement', 1], ['Reculer toujours'], ['Couper le moteur']], ex: 'En D, la voiture peut avancer sans accélérer. Je garde le pied sur le frein pour rester arrêtée.' },
    { q: 'Je veux passer de D à R. Je fais quoi d’abord ?', r: [["J'arrête complètement la voiture", 1], ['Je ralentis un peu'], ["J'accélère"]], ex: 'Arrêt complet, pied sur le frein, puis R.' }
  ] },
  { id: 'demarrer', m: 'vehicule', ti: 'Démarrer et se garer', mn: 4, ec: [
    { v: 'dessin:depart', t: 'Démarrer, dans l’ordre', p: ['Je règle mon siège, mes rétroviseurs, et je mets ma ceinture.', "J'appuie à fond sur le frein.", "J'appuie sur le bouton Start/Stop.", 'Pied sur le frein, je mets D.', 'Je contrôle autour de moi, je mets le clignotant, puis je pars.'] },
    { v: 'dessin:frein', t: 'Le frein de stationnement', p: ['Sur beaucoup de 208 récentes, il est électrique.', "C'est une petite commande avec la lettre P.", 'Un voyant rouge montre qu’il est serré.', 'Il peut se desserrer tout seul quand j’accélère doucement.'] },
    { v: 'dessin:garer', t: 'Se garer, dans l’ordre', p: ["Je m'arrête, pied sur le frein.", 'Je mets P.', 'Je vérifie que le frein de stationnement est serré.', "J'appuie sur Start/Stop pour couper le moteur.", "Je regarde derrière moi avant d'ouvrir la portière."] }
  ], quiz: [
    { q: 'Pour démarrer, mon pied droit appuie sur…', r: [['Le frein', 1], ["L'accélérateur"], ['Rien']], ex: 'Sans le pied sur le frein, la voiture ne démarre pas.' },
    { q: 'Avant de sortir de la voiture, je mets…', r: [['P et le frein de stationnement', 1], ['N seulement'], ['D']], ex: 'P bloque la voiture. Le frein de stationnement ajoute une sécurité.' }
  ] },
  { id: 'tableau', m: 'vehicule', ti: 'Le tableau de bord', mn: 4, ec: [
    { v: 'dessin:tableau', t: 'Dans la 208', p: ['Le volant est petit.', 'Je lis le compteur au-dessus du volant.', 'Je règle mon siège et mon volant pour tout voir.', 'Je regarde très vite, puis je regarde la route.'] },
    { v: 'dessin:temoins', t: 'La couleur des voyants', p: ['Rouge : danger, je m’arrête dès que possible en sécurité.', 'Orange : attention, je dois faire vérifier.', 'Vert ou bleu : une fonction est allumée.'] },
    { v: 'photo:station-service', t: 'Faire le plein', p: ['Je mets P et je coupe le moteur.', 'Je ne fume pas.', 'Je vérifie le bon carburant : l’étiquette est sur la trappe et sur le pistolet.'], pts: [[48, 62, 'La pompe et les pistolets'], [89, 70, 'Les autres véhicules qui circulent']] }
  ], quiz: [
    { q: 'Un voyant rouge s’allume en roulant. Je fais quoi ?', r: [["Je m'arrête dès que possible, en sécurité", 1], ['Je continue jusqu’à la maison'], ['J’attends qu’il s’éteigne']], ex: 'Rouge veut dire danger. Je m’arrête dès que possible, dans un endroit sûr.' },
    { q: 'Un voyant bleu avec un phare est allumé. Il indique…', r: [['Les feux de route', 1], ['Les feux de croisement'], ['Une panne']], ex: 'Bleu : les feux de route. Ils peuvent éblouir les autres.' }
  ] },
  { id: 'feux', m: 'voir', ti: 'Choisir ses feux', mn: 5, ec: [
    { v: 'dessin:feux', t: 'Croisement ou route ?', p: ['Les feux de croisement éclairent à environ 30 mètres.', 'Les feux de route éclairent à environ 100 mètres.', 'Les feux de route éblouissent les autres conducteurs.'] },
    { v: 'photo:conduite-nuit', t: 'La nuit, en ville éclairée', p: ['La route est éclairée.', 'Une voiture roule devant moi.', "J'utilise les feux de croisement."], pts: [[49, 68, 'La voiture devant : ne pas l’éblouir'], [33, 36, 'Les lampadaires éclairent la rue']] },
    { v: 'photo:brouillard', t: 'Dans le brouillard', p: ['J’allume les feux de croisement.', 'Je peux ajouter les feux de brouillard avant et arrière.', 'Je n’utilise pas les feux de route : le brouillard renvoie la lumière.'], pts: [[56, 74, 'Je vois la voiture très tard']] }
  ], quiz: [
    { q: 'La nuit, une voiture arrive en face. Quels feux ?', r: [['Les feux de croisement', 1], ['Les feux de route'], ['Aucun feu']], ex: 'Je passe en feux de croisement pour ne pas éblouir.' },
    { q: 'Il pleut. Puis-je allumer le feu de brouillard arrière ?', r: [['Non', 1], ['Oui']], ex: 'Non. Le feu de brouillard arrière est réservé au brouillard et à la neige. Sous la pluie, il éblouit.' }
  ] },
  { id: 'angles', m: 'voir', ti: 'Rétroviseurs et angles morts', mn: 4, ec: [
    { v: 'anim:angle', t: "Ce que je ne vois pas", p: ['Les rétroviseurs ne montrent pas tout.', "La zone cachée s'appelle l'angle mort.", 'Un vélo ou une moto peut s’y trouver.'] },
    { v: 'dessin:ordre', t: 'Toujours le même ordre', p: ['Un : rétroviseur intérieur.', 'Deux : rétroviseur extérieur.', 'Trois : clignotant.', 'Quatre : je tourne la tête, vers l’angle mort.', 'Si tout est libre, je bouge.'] },
    { v: 'photo:stationnement-creneau', t: 'Avant un créneau', p: ['Je mets le clignotant.', 'Je regarde tout autour de la voiture.', 'Je laisse passer les autres.', 'Ensuite, je recule très lentement.'], pts: [[78, 50, 'La file de voitures stationnées'], [30, 70, 'La rue où d’autres peuvent arriver']] }
  ], quiz: [
    { q: "Comment vérifier l'angle mort ?", r: [['Je tourne la tête', 1], ['Je regarde le rétroviseur intérieur'], ['Je klaxonne']], ex: 'Seul un coup d’œil en tournant la tête montre l’angle mort.' },
    { q: 'Je veux changer de voie. Je commence par…', r: [['Regarder le rétroviseur intérieur', 1], ['Tourner le volant'], ['Accélérer']], ex: 'Je regarde d’abord. Je bouge en dernier.' }
  ] },
  { id: 'arret', m: 'vitesse', ti: "La distance d'arrêt", mn: 5, ec: [
    { v: 'anim:arret', t: 'Réagir, puis freiner', p: ['Je vois un danger.', 'Mon cerveau met environ 1 seconde à réagir.', 'Pendant ce temps, la voiture avance encore.', "Ensuite, je freine et la voiture s'arrête."] },
    { v: 'dessin:arret', t: 'Plus vite = beaucoup plus long', p: ["Regarde la longueur des barres, pas les calculs.", 'À 50, il faut environ 28 mètres sur route sèche.', "À 90, il faut environ 70 mètres.", 'Sur route mouillée, le freinage est encore plus long.'] },
    { v: 'photo:freinage-brusque', t: 'Lire les feux rouges', p: ['Trois feux rouges s’allument : la voiture devant freine.', 'Je lâche l’accélérateur tout de suite.', 'Je freine.'], pts: [[53, 36, 'Troisième feu stop, en haut'], [36, 59, 'Feu stop gauche'], [70, 59, 'Feu stop droit']] }
  ], quiz: [
    { q: 'Le temps de réaction dure environ…', r: [['1 seconde', 1], ['5 secondes'], ['Zéro seconde']], ex: 'Environ 1 seconde. La fatigue, l’alcool et le téléphone le rendent plus long.' },
    { q: 'Sur route mouillée, la distance d’arrêt est…', r: [['Plus longue', 1], ['Plus courte'], ['La même']], ex: 'Les pneus accrochent moins. Il faut plus de place.' }
  ] },
  { id: 'espace', m: 'vitesse', ti: 'Les 2 secondes', mn: 4, ec: [
    { v: 'anim:deux', t: 'Compter 2 secondes', p: ['Je choisis un repère au bord de la route.', 'La voiture devant passe le repère.', 'Je compte : un, deux.', 'Si je passe avant la fin, je suis trop près.'] },
    { v: 'dessin:limites', t: 'Mes limites en permis probatoire', p: ['En ville : 50 maximum.', 'Sur route à double sens : 80 maximum.', 'Sur route à deux chaussées séparées : 100 maximum.', 'Sur autoroute : 110 maximum.', 'Un panneau plus bas est toujours prioritaire.'] },
    { v: 'video:pluie:5', t: 'Sous la pluie', p: ['Je laisse encore plus de 2 secondes.', 'La vitesse maximale est un plafond, pas un but.', 'Je ralentis si je vois mal.'] },
    { v: 'photo:embouteillage', t: 'Un bouchon devant', p: ['Je ralentis tôt.', 'Je suis la dernière de la file : j’allume les feux de détresse.', 'Je garde de la distance.'], pts: [[63, 63, 'Les feux stop s’allument'], [58, 82, 'L’espace à garder']] }
  ], quiz: [
    { q: 'La distance de sécurité correspond au minimum à…', r: [['2 secondes', 1], ['La longueur d’une voiture'], ['Une demi-seconde']], ex: 'Au moins 2 secondes, et plus sous la pluie.' },
    { q: 'En permis probatoire, sur une autoroute à 130, je roule à…', r: [['110 maximum', 1], ['130 maximum'], ['90 maximum']], ex: 'Pendant la période probatoire, c’est 110 maximum.' }
  ] },
  { id: 'droite', m: 'priorites', ti: 'Priorité à droite, panneaux, feux', mn: 4, ec: [
    { v: 'anim:droite', t: 'Aucun panneau ? Je regarde à droite', p: ["J'arrive à une intersection.", "Il n'y a ni panneau, ni feu.", 'La voiture qui vient de ma droite passe en premier.', 'Ensuite, je passe.'] },
    { v: 'dessin:prio', t: 'Quatre panneaux à reconnaître', p: ['Stop : je m’arrête toujours.', 'Cédez le passage : je laisse passer.', 'Losange jaune : ma route est prioritaire.', 'Croix noire dans un triangle : priorité à droite à la prochaine intersection.'] },
    { v: 'video:droite:7', t: 'Voir tôt', p: ['Je ralentis avant l’intersection.', 'Je regarde à droite, puis à gauche, puis encore à droite.', 'Un mur ou une haie cache parfois une voiture.'] },
    { v: 'photo:feu-orange', t: 'Et le feu orange ?', p: ['Orange veut dire : je m’arrête.', 'Je passe seulement si je suis trop près pour m’arrêter en sécurité.', 'Je n’accélère jamais pour passer.'], pts: [[55, 25, 'Le feu orange']] }
  ], quiz: [
    { q: 'Pas de panneau. Une voiture vient de droite. Qui passe ?', r: [['La voiture de droite', 1], ['Moi'], ['La plus rapide']], ex: 'Sans panneau, la voiture qui vient de droite est prioritaire.' },
    { q: 'Au panneau Stop, sans aucune voiture, je…', r: [["M'arrête quand même", 1], ['Ralentis seulement'], ['Continue']], ex: 'Au Stop, je marque toujours un arrêt complet.' }
  ] },
  { id: 'giratoire', m: 'priorites', ti: 'Le carrefour giratoire', mn: 4, ec: [
    { v: 'anim:giratoire', t: "Laisser passer l'anneau", p: ['Le panneau Cédez le passage est à l’entrée.', 'Les voitures déjà sur l’anneau passent d’abord.', 'Elles arrivent par ma gauche.', "J'entre quand il y a assez d'espace."] },
    { v: 'photo:rond-point', t: 'Les indices', p: ['Je repère les panneaux de loin.', 'Je ralentis.', 'Je regarde à gauche.'], pts: [[85, 34, 'Cédez le passage'], [46, 53, 'Carrefour à sens giratoire'], [70, 70, 'Une voiture est sur l’anneau']] },
    { v: 'dessin:sortie', t: 'Sortir', p: ['Avant ma sortie, je mets le clignotant à droite.', "Je vérifie l'angle mort à droite.", 'Je fais attention aux piétons à la sortie.'] }
  ], quiz: [
    { q: "À l'entrée du giratoire, je cède le passage…", r: [["Aux voitures déjà sur l'anneau", 1], ['À personne'], ['Aux voitures derrière moi']], ex: 'Les voitures sur l’anneau arrivent par ma gauche. Elles passent en premier.' },
    { q: 'Pour sortir, je mets le clignotant…', r: [['À droite', 1], ['À gauche'], ['Je n’en mets pas']], ex: 'Clignotant à droite, juste avant ma sortie.' }
  ] },
  { id: 'pietons', m: 'partage', ti: 'Piétons, bus et secours', mn: 4, ec: [
    { v: 'photo:passage-pieton', t: 'Le passage piéton', p: ['Une personne traverse ou veut traverser : je la laisse passer.', "Je m'arrête avant les bandes blanches.", "J'attends qu'elle ait fini."], pts: [[85, 21, 'Le panneau annonce le passage'], [42, 65, 'Le piéton est engagé']] },
    { v: 'video:ballon:4', t: 'Deviner le danger', p: ['Un ballon arrive sur la route.', 'Un enfant peut suivre.', "Je ralentis avant de voir l'enfant."] },
    { v: 'photo:bus-quitte-arret', t: "Près d'un arrêt de bus", p: ['Un passager peut traverser devant le bus.', 'Je roule doucement.', 'En ville, je laisse le bus repartir.'], pts: [[77, 72, 'Des piétons tout près de la route'], [52, 70, 'Les feux du bus']] },
    { v: 'photo:vehicule-urgence', t: 'Les secours', p: ['Feux bleus et sirène : le véhicule est prioritaire.', 'Je regarde autour de moi.', 'Je me range dès que c’est possible, sans danger.'], pts: [[44, 40, 'Les feux bleus dans le rétroviseur']] }
  ], quiz: [
    { q: 'Une personne attend au bord du passage piéton. Je…', r: [["M'arrête pour la laisser passer", 1], ['Klaxonne'], ['Accélère pour passer avant']], ex: 'Dès qu’elle montre qu’elle veut traverser, je la laisse passer.' },
    { q: 'Un ballon roule sur la route. Je pense à…', r: [['Un enfant qui peut arriver', 1], ['Éviter le ballon en accélérant']], ex: 'Derrière un ballon, il y a souvent un enfant.' }
  ] },
  { id: 'velos', m: 'partage', ti: 'Les cyclistes', mn: 4, ec: [
    { v: 'anim:velo', t: "Laisser de l'espace", p: ['Hors agglomération, je laisse au moins 1 mètre 50.', 'En agglomération, je laisse au moins 1 mètre.', 'Un vélo peut faire un écart.'] },
    { v: 'photo:cycliste', t: 'Une voiture arrive en face', p: ['Je ne peux pas laisser assez de place.', 'Je reste derrière le cycliste.', 'J’attends.'], pts: [[41, 64, 'La voiture en face'], [73, 66, 'Le cycliste']] },
    { v: 'photo:ouverture-portiere', t: 'Les portières', p: ['Avant d’ouvrir, je regarde mon rétroviseur et derrière moi.', 'Un cycliste peut passer tout près.'], pts: [[56, 50, 'La portière s’ouvre'], [9, 45, 'Une voiture arrive en face']] }
  ], quiz: [
    { q: 'À la campagne, quelle distance avec un cycliste ?', r: [['1 mètre 50 minimum', 1], ['50 centimètres'], ['1 mètre']], ex: 'Hors agglomération : 1 mètre 50. En agglomération : 1 mètre.' },
    { q: 'Une voiture arrive en face. Je veux dépasser un vélo.', r: [["J'attends derrière le vélo", 1], ['Je passe entre les deux']], ex: 'J’attends d’avoir toute la place.' }
  ] },
  { id: 'entrer', m: 'autoroute', ti: 'Entrer et sortir', mn: 5, ec: [
    { v: 'anim:insertion', t: "La voie d'accélération", p: ['La voie sert à prendre de la vitesse.', "Je mets le clignotant à gauche.", "Je regarde les rétroviseurs et l'angle mort.", 'Je cède le passage aux véhicules déjà sur l’autoroute.'] },
    { v: 'video:insertion:8', t: 'Choisir sa place', p: ['Un camion est là.', "J'adapte ma vitesse.", 'Je me place derrière lui, avec de l’espace.'] },
    { v: 'photo:sortie-itineraire', t: 'Sortir, ou rater sa sortie', p: ['Je me prépare tôt, dès les premiers panneaux.', 'Je ralentis surtout sur la voie de sortie.', 'Sortie ratée ? Je continue jusqu’à la suivante.'], pts: [[62, 19, 'Le panneau de direction'], [68, 88, 'La séparation : je ne la traverse pas']] }
  ], quiz: [
    { q: 'Sur la voie d’accélération, je…', r: [['Accélère pour m’adapter aux autres', 1], ["M'arrête au début"], ['Roule à 50']], ex: 'Je prends de la vitesse, puis je m’insère sans gêner.' },
    { q: 'J’ai raté ma sortie. Je…', r: [["Continue jusqu'à la prochaine sortie", 1], ['Recule doucement'], ['Coupe la séparation au sol']], ex: 'Reculer sur autoroute est interdit et très dangereux.' }
  ] },
  { id: 'meteo', m: 'autoroute', ti: 'Pluie et brouillard', mn: 4, ec: [
    { v: 'photo:pluie', t: 'Sous la pluie', p: ['J’allume les feux de croisement.', 'Je règle les essuie-glaces.', 'Je ralentis.', "Je laisse plus d'espace devant."], pts: [[67, 73, 'La voiture devant est difficile à voir'], [32, 50, "L'essuie-glace"]] },
    { v: 'dessin:meteo', t: 'Les vitesses maximales', p: ['Autoroute sous la pluie : 110 maximum.', 'Si je vois à moins de 50 mètres : 50 maximum, partout.', 'Je peux toujours rouler moins vite.'] },
    { v: 'video:brouillard:6', t: 'Dans le brouillard', p: ['Je roule lentement.', 'Je suis la ligne blanche à droite.', 'Je ne colle pas la voiture devant.'] }
  ], quiz: [
    { q: 'Je vois à moins de 50 mètres. Ma vitesse maximale est…', r: [['50', 1], ['80'], ['110']], ex: 'Moins de 50 mètres de visibilité : 50 maximum, même sur autoroute.' },
    { q: 'Sous la pluie, j’allume…', r: [['Les feux de croisement', 1], ['Seulement les feux de position'], ['Rien']], ex: 'Les feux de croisement permettent de voir et d’être vue.' }
  ] },
  { id: 'panne', m: 'urgence', ti: "Panne sur l'autoroute", mn: 5, ec: [
    { v: 'video:panne:12', t: 'Je me mets sur le côté', p: ["J'allume les feux de détresse.", "Je vais sur la bande d'arrêt d'urgence.", 'Je me place le plus à droite possible.'] },
    { v: 'dessin:panne', t: 'Je sors et je me protège', p: ['Je mets mon gilet avant de sortir.', 'Je sors par la portière de droite.', 'Je passe derrière la glissière.', 'Je ne pose pas le triangle sur autoroute : c’est trop dangereux.'] },
    { v: 'dessin:numeros', t: "J'appelle", p: ['La borne orange est la meilleure solution : elle donne ma position.', 'Il y en a une tous les 2 kilomètres environ.', 'Sinon, je compose le 112.', "J'attends derrière la glissière, jamais dans la voiture."] }
  ], quiz: [
    { q: "En panne sur l'autoroute, où est-ce que j'attends ?", r: [['Derrière la glissière', 1], ['Dans la voiture'], ['Devant la voiture']], ex: 'Derrière la glissière, je suis protégée des autres véhicules.' },
    { q: 'Par quelle portière je sors ?', r: [['La droite, loin des voitures', 1], ['La gauche']], ex: 'À gauche, les voitures passent très vite.' },
    { q: "Sur l'autoroute, je pose le triangle ?", r: [['Non, c’est trop dangereux', 1], ['Oui, à 30 mètres']], ex: 'Sur autoroute, je ne marche pas au bord des voies pour poser le triangle.' }
  ] },
  { id: 'accident', m: 'urgence', ti: 'Accident : 3 étapes', mn: 5, ec: [
    { v: 'photo:s-accident', t: 'Un : protéger', p: ["Je m'arrête après ou avant l'accident, sans gêner.", 'Feux de détresse, puis gilet.', 'Hors autoroute, je pose le triangle à 30 mètres au moins, si c’est sans danger.'], pts: [[47, 50, 'Les voitures accidentées'], [58, 48, 'Une personne avec un gilet'], [40, 85, 'Mes feux de détresse sont allumés']] },
    { v: 'dessin:numeros', t: 'Deux : alerter', p: ["J'appelle le 112, le 15 ou le 18.", 'Je peux envoyer un SMS au 114 si je ne peux pas parler.', 'Je dis où je suis.', 'Je dis combien il y a de blessés.', 'Je ne raccroche pas en premier.'] },
    { v: 'dessin:secourir', t: 'Trois : secourir', p: ['Je parle à la personne et je la rassure.', 'Je la couvre si elle a froid.', "Je ne la déplace pas, sauf danger immédiat.", "Je n'enlève pas le casque d'un motard."] }
  ], quiz: [
    { q: 'Quel est le bon ordre ?', r: [['Protéger, alerter, secourir', 1], ['Secourir, alerter, protéger'], ['Alerter, partir']], ex: 'Je protège d’abord, pour éviter un deuxième accident.' },
    { q: 'Quel numéro marche partout en Europe ?', r: [['112', 1], ['118'], ['36']], ex: 'Le 112 est gratuit et marche dans toute l’Europe.' }
  ] },
  { id: 'feu', m: 'urgence', ti: 'Fumée et feu', mn: 4, ec: [
    { v: 'video:incendie:8', t: 'De la fumée sort du capot', p: ["J'allume les feux de détresse.", "Je m'arrête sur le côté, dès que possible.", 'Je coupe le moteur.'] },
    { v: 'dessin:feu', t: 'Je sors et je m’éloigne', p: ['Tout le monde sort tout de suite.', 'Je laisse les affaires.', "Je m'éloigne beaucoup.", "Je n'ouvre pas le capot : l'air nourrit le feu.", "J'appelle le 18 ou le 112."] },
    { v: 'photo:s-tunnel', t: 'Dans un tunnel', p: ['Je ne fais jamais demi-tour.', "Si je peux, je sors du tunnel avec la voiture.", "Sinon, je coupe le moteur et je laisse la clé.", 'Je pars à pied vers la sortie de secours : le panneau est vert.'], pts: [[58, 37, 'Sortie de secours, en vert']] }
  ], quiz: [
    { q: 'De la fumée sort du capot. Je peux l’ouvrir pour regarder ?', r: [["Non, jamais", 1], ['Oui, vite']], ex: "L'air peut faire grandir le feu d'un coup." },
    { q: 'Après être sortie, je…', r: [["M'éloigne et j'appelle le 18 ou le 112", 1], ['Récupère mon sac'], ['Reste à côté']], ex: 'Les affaires se remplacent. Je m’éloigne tout de suite.' }
  ] },
  { id: 'surprises', m: 'urgence', ti: 'Les imprévus', mn: 4, ec: [
    { v: 'video:pneu:6', t: 'Un pneu éclate', p: ['Je tiens le volant à deux mains.', 'Je garde la voiture droite.', "Je lâche doucement l'accélérateur.", 'Je ne freine pas fort.'] },
    { v: 'video:aquaplanage:5', t: 'La voiture glisse sur l’eau', p: ["Ça s'appelle l'aquaplanage.", "Je lâche doucement l'accélérateur.", 'Je garde le volant droit.', 'Je ne freine pas fort.'] },
    { v: 'video:sanglier:4', t: 'Un animal traverse', p: ['Je freine fort, en ligne droite.', 'Je ne donne pas de coup de volant.', "Un autre animal peut suivre."] }
  ], quiz: [
    { q: 'Un pneu éclate. Je…', r: [['Tiens le volant droit et je ralentis doucement', 1], ['Freine très fort'], ['Tourne le volant']], ex: 'Un freinage brutal peut faire tourner la voiture.' },
    { q: 'Un sanglier traverse. Je…', r: [['Freine en restant droit', 1], ['Donne un coup de volant']], ex: 'Un coup de volant peut envoyer la voiture contre un arbre ou une autre voiture.' }
  ] }
];

// Situations. video : la lecture s'arrête à « stop », puis montre la bonne réaction. caps : sous-titres [début, texte].
const SITUATIONS = [
  { id: 'ballon', m: 'partage', l: 'pietons', ti: 'Un ballon dans la rue', ou: 'Ville', me: 'Soleil', video: 'ballon',
    ctx: 'Tu roules à 30 dans une rue avec des voitures garées.',
    caps: [[0, 'Rue calme, voitures garées des deux côtés.'], [2.6, 'Un ballon arrive sur la route.'], [4.4, 'Je freine.'], [7, 'La voiture est arrêtée.'], [8.6, "L'enfant reste sur le trottoir. J'attends."]],
    et: [
      { stop: 3.9, q: 'Un ballon roule devant toi. Que fais-tu ?', r: [["Je freine et je me prépare à m'arrêter", 1], ['Je klaxonne et je garde ma vitesse', 0, 'Un enfant peut courir sans entendre.'], ["Je passe vite, avant l'enfant", 0, 'Accélérer rend le choc plus grave.']], ex: ['Un ballon annonce souvent un enfant.', 'Les voitures garées le cachent.', "Je freine tout de suite, avant de le voir."] },
      { stop: 8.4, q: 'La voiture est arrêtée. Un enfant est sur le trottoir et regarde le ballon.', r: [["J'attends et je le regarde", 1], ['Je repars tout de suite', 0, 'Il peut courir vers le ballon.'], ['Je contourne le ballon rapidement', 0, 'Tu ne sais pas encore ce que l’enfant va faire.']], ex: ["L'enfant peut courir d'un coup.", "Je reste arrêtée.", 'Je repars quand je suis sûre qu’il ne bouge pas.'] }] },
  { id: 'pieton', m: 'partage', l: 'pietons', ti: 'Elle veut traverser', ou: 'Ville', me: 'Soleil', video: 'pieton',
    ctx: 'Tu roules en ville. Une femme est au bord du passage piéton, à droite.',
    caps: [[0, 'Rue en ville.'], [1, 'Une femme avance vers le passage piéton.'], [3.6, 'Je freine doucement.'], [6.5, 'Je suis arrêtée avant les bandes.'], [7, 'Elle traverse.'], [11, 'Elle a fini. Je repars.']],
    et: [{ stop: 3.5, q: 'Que fais-tu ?', r: [["Je ralentis et je m'arrête avant le passage", 1], ['Je continue : elle n’a pas encore traversé', 0, 'Elle montre qu’elle veut traverser. Tu dois la laisser passer.'], ['Je fais des appels de phares', 0, 'Elle peut mal comprendre le signal.']], ex: ['Elle montre qu’elle veut traverser.', 'Je dois lui laisser le passage.', "Je m'arrête avant les bandes blanches."] }] },
  { id: 'v-droite', m: 'priorites', l: 'droite', ti: 'Une intersection sans panneau', ou: 'Ville', me: 'Soleil', video: 'droite',
    ctx: "Tu arrives à une intersection. Il n'y a ni panneau, ni feu.",
    caps: [[0, "J'approche d'une intersection sans panneau."], [2, 'Une voiture blanche arrive à droite.'], [3.6, 'Je freine.'], [6.4, 'Je la laisse passer.'], [9.4, 'La voie est libre. Je repars.']],
    et: [{ stop: 3.5, q: 'La voiture blanche vient de ta droite. Qui passe en premier ?', r: [['La voiture blanche', 1], ['Moi, je suis sur la plus grande route', 0, 'La taille de la route ne compte pas.'], ['Celle qui roule le plus vite', 0, 'La vitesse ne donne jamais la priorité.']], ex: ["Il n'y a pas de panneau.", "C'est la priorité à droite.", 'Je laisse passer la voiture blanche.'] }] },
  { id: 'v-portiere', m: 'partage', l: 'velos', ti: 'Une portière devant toi', ou: 'Ville', me: 'Nuages', video: 'portiere',
    ctx: 'Tu longes des voitures garées. La voiture bleue vient de s’arrêter.',
    caps: [[0, 'Des voitures sont garées à droite.'], [2.4, "Une portière s'ouvre."], [3.5, 'Je ralentis.'], [4.6, "Je regarde, je mets le clignotant, je m'écarte."], [9.6, 'Je reprends ma place.']],
    et: [{ stop: 3.4, q: 'La portière de la voiture bleue s’ouvre. Que fais-tu ?', r: [["Je ralentis, je contrôle, puis je m'écarte si c'est libre", 1], ['Je continue tout droit à la même vitesse', 0, 'Tu risques de toucher la portière ou la personne.'], ["Je m'écarte vite, sans regarder", 0, 'Quelqu’un peut être à côté de toi ou en face.']], ex: ['Une personne va sortir.', 'Je ralentis d’abord.', "Je m'écarte seulement si la voie est libre."] }] },
  { id: 'v-cycliste', m: 'partage', l: 'velos', ti: 'Dépasser un cycliste', ou: 'Campagne', me: 'Soleil', video: 'cycliste',
    ctx: 'Route de campagne. Un cycliste roule devant toi.',
    caps: [[0, 'Un cycliste roule devant moi.'], [2, 'Une voiture arrive en face.'], [3.2, 'Je ralentis et je reste derrière.'], [9.4, 'Rétroviseurs, clignotant, angle mort.'], [10.6, 'Je dépasse en laissant beaucoup de place.'], [15, 'Je me rabats, loin devant lui.']],
    et: [
      { stop: 3, q: 'Une voiture arrive en face. Que fais-tu ?', r: [['Je ralentis et je reste derrière le cycliste', 1], ['Je passe entre les deux', 0, "Il n'y a pas assez de place pour tous."], ['Je klaxonne pour qu’il se serre', 0, 'Il peut avoir peur et tomber.']], ex: ['Je ne peux pas laisser 1 mètre 50.', "J'attends derrière lui.", 'Je perds seulement quelques secondes.'] },
      { stop: 9.3, q: 'La route est libre. Comment dépasses-tu ?', r: [['Contrôles, clignotant, et 1 mètre 50 au moins', 1], ['Je le frôle pour rester dans ma voie', 0, 'Un petit écart du vélo suffit pour un accident.'], ['Je dépasse sans clignotant', 0, 'Les autres ne savent pas ce que tu fais.']], ex: ['Je regarde mes rétroviseurs.', 'Je mets le clignotant et je tourne la tête.', 'Hors agglomération, je laisse au moins 1 mètre 50.'] }] },
  { id: 'v-pluie', m: 'autoroute', l: 'meteo', ti: 'Forte pluie sur autoroute', ou: 'Autoroute', me: 'Pluie', video: 'pluie',
    ctx: 'Tu roules à 110. Il pleut fort. La voiture grise est à environ 30 mètres.',
    caps: [[0, 'Autoroute, forte pluie.'], [3.2, 'La voiture devant freine un peu.'], [4.5, "Je lâche l'accélérateur."], [7, "L'espace devant moi grandit."], [10, 'Je garde cette distance.']],
    et: [
      { stop: 4.4, q: 'Que fais-tu ?', r: [["Je ralentis pour laisser plus d'espace", 1], ['Je reste à 30 mètres : ça suffit', 0, 'À 110, tu fais environ 30 mètres en 1 seconde.'], ['Je dépasse vite pour mieux voir', 0, 'Sur route mouillée, c’est plus risqué.']], ex: ['À 110, 30 mètres passent en 1 seconde.', 'Il faut au moins 2 secondes.', 'Sous la pluie, il en faut encore plus.'] },
      { stop: 9.5, q: 'Cette autoroute est limitée à 130. Sous la pluie, quel est le maximum ?', r: [['110', 1], ['130', 0, 'C’est la limite par temps sec, avec un permis non probatoire.'], ['120', 0, 'Cette limite n’existe pas.']], ex: ['Sous la pluie : 110 maximum sur autoroute.', 'En permis probatoire aussi, c’est 110.', 'Si je vois mal, je roule moins vite.'] }] },
  { id: 'v-brouillard', m: 'autoroute', l: 'meteo', ti: 'Un épais brouillard', ou: 'Campagne', me: 'Brouillard', video: 'brouillard',
    ctx: 'Le brouillard est épais. Tu vois à moins de 50 mètres. Tu roules à 58.',
    caps: [[0, 'Brouillard épais. Je vois mal.'], [2.5, 'Une lumière rouge apparaît devant.'], [3.9, 'Je ralentis.'], [5, "J'allume les feux de brouillard."], [8, 'Je garde de la distance.']],
    et: [{ stop: 3.8, q: 'Que dois-tu faire ?', r: [['Descendre sous 50 et garder de la distance', 1], ['Allumer les feux de route et garder ma vitesse', 0, 'Le brouillard renvoie leur lumière. Tu verras encore moins.'], ['Coller la voiture devant pour la suivre', 0, 'Si elle freine, tu n’as pas le temps de t’arrêter.']], ex: ['Je vois à moins de 50 mètres.', 'La vitesse maximale est 50.', 'J’allume les feux de croisement et de brouillard.'] }] },
  { id: 'v-nuit', m: 'voir', l: 'feux', ti: 'Croiser une voiture la nuit', ou: 'Campagne', me: 'Nuit', video: 'nuit',
    ctx: 'Route sans lampadaires. Tes feux de route sont allumés : le voyant est bleu.',
    caps: [[0, 'Nuit noire. Feux de route allumés.'], [2, 'Une voiture arrive en face.'], [4.2, 'Je passe en feux de croisement.'], [8.9, 'Elle est passée. Je remets les feux de route.']],
    et: [{ stop: 3.6, q: 'Une voiture arrive en face. Que fais-tu ?', r: [['Je passe en feux de croisement', 1], ['Je garde les feux de route pour mieux voir', 0, 'Tu éblouis l’autre conducteur.'], ["J'éteins tous les feux", 0, 'Tu ne vois plus, et on ne te voit plus.']], ex: ['Les feux de route éblouissent.', 'Je passe en feux de croisement.', 'Je les remets quand la voiture est passée.'] }] },
  { id: 'v-tracteur', m: 'vitesse', l: 'espace', ti: 'Derrière un tracteur', ou: 'Route', me: 'Soleil', video: 'tracteur',
    ctx: 'Un tracteur roule lentement. Un virage arrive. Une haie cache la route.',
    caps: [[0, 'Un tracteur roule lentement devant.'], [2.5, 'La haie cache le virage.'], [4.1, 'Je reste derrière, à distance.'], [5.6, "Une voiture arrive en face !"], [8, "J'ai bien fait d'attendre."]],
    et: [{ stop: 4, q: 'Le tracteur roule à 25. Que fais-tu ?', r: [['Je reste derrière, à bonne distance', 1], ['Je dépasse vite avant le virage', 0, 'Une voiture peut arriver. Et la ligne est continue.'], ['Je me colle au tracteur pour regarder', 0, 'Trop près, tu vois encore moins bien.']], ex: ['Je ne vois pas après le virage.', 'La ligne est continue : je ne dépasse pas.', 'La suite montre pourquoi.'] }] },
  { id: 'v-insertion', m: 'autoroute', l: 'entrer', ti: 'Entrer sur l’autoroute', ou: 'Autoroute', me: 'Soleil', video: 'insertion',
    ctx: "Tu es sur la voie d'accélération. Un camion roule à ta gauche.",
    caps: [[0, "Je suis sur la voie d'accélération."], [2, 'Un camion roule à gauche.'], [4.6, 'Clignotant, rétroviseurs, angle mort.'], [8, "J'entre derrière le camion."], [11.2, "Je garde de l'espace."]],
    et: [{ stop: 4.2, q: 'Comment entres-tu sur l’autoroute ?', r: [["J'adapte ma vitesse et j'entre derrière le camion", 1], ["Je m'arrête sur la voie d'accélération", 0, 'Repartir de zéro est très dangereux ici.'], ["J'entre devant : il va me laisser passer", 0, 'C’est à toi de céder le passage.']], ex: ['Les véhicules sur l’autoroute sont prioritaires.', "J'accélère, je mets le clignotant, je contrôle.", "J'entre là où il y a de l'espace."] }] },

  { id: 'feu-orange', m: 'priorites', l: 'droite', ti: 'Le feu passe à l’orange', ou: 'Ville', me: 'Soleil', img: 'feu-orange',
    ctx: 'Tu arrives à un feu. Il devient orange. Tu as la place de freiner.',
    et: [{ q: 'Que fais-tu ?', r: [["Je m'arrête", 1], ["J'accélère pour passer", 0, 'L’orange n’est pas un signal pour se dépêcher.'], ['Je passe : seul le rouge oblige à s’arrêter', 0, 'L’orange oblige aussi à s’arrêter.']], ex: ["Le feu orange veut dire : arrêt.", 'Je passe seulement si je suis trop près pour m’arrêter en sécurité.', 'Ici, j’ai la place : je m’arrête.'] }] },
  { id: 'rond-point', m: 'priorites', l: 'giratoire', ti: 'Entrer dans le giratoire', ou: 'Ville', me: 'Nuages', img: 'rond-point',
    ctx: "Tu arrives au giratoire. Des voitures sont déjà sur l'anneau.",
    et: [{ q: 'Que veut dire le triangle à droite ?', r: [["Je laisse passer les voitures sur l'anneau", 1], ['Je suis prioritaire', 0, 'Le triangle pointe en bas : je cède le passage.'], ["Je dois m'arrêter même si c'est vide", 0, 'Ça, c’est le panneau Stop.']], ex: ['Triangle pointe en bas : cédez le passage.', 'Je regarde à gauche.', "J'entre quand l'espace est suffisant."] }] },
  { id: 'passage-pieton', m: 'partage', l: 'pietons', ti: 'Un piéton traverse', ou: 'Ville', me: 'Nuages', img: 'passage-pieton',
    ctx: 'Un homme traverse devant toi, sur le passage piéton.',
    et: [{ q: 'Tu t’arrêtes. Quand repars-tu ?', r: [['Quand il a fini de traverser et que tout est libre', 1], ['Dès qu’il a dépassé ma voiture', 0, 'Il peut revenir, ou une autre personne peut arriver.'], ['Tout de suite, en passant derrière lui', 0, 'Tu ne dois pas le presser ni le frôler.']], ex: ['Je le laisse finir.', 'Je regarde à gauche et à droite.', 'Une autre personne peut arriver.'] }] },
  { id: 'cycliste', m: 'partage', l: 'velos', ti: 'La bonne distance', ou: 'Campagne', me: 'Soleil', img: 'cycliste',
    ctx: 'Tu es hors agglomération. Une voiture arrive en face du cycliste.',
    et: [{ q: 'Quelle distance minimum faut-il pour dépasser ce cycliste ?', r: [['1 mètre 50', 1], ['50 centimètres', 0, 'C’est beaucoup trop près.'], ['1 mètre', 0, 'Ça, c’est en agglomération.']], ex: ['Hors agglomération : 1 mètre 50 minimum.', 'Ici, une voiture arrive en face.', "Je n'ai pas la place : j'attends derrière."] }] },
  { id: 'bus', m: 'partage', l: 'pietons', ti: 'Le bus veut repartir', ou: 'Ville', me: 'Nuages', img: 'bus-quitte-arret',
    ctx: 'Tu es en ville. Le bus met son clignotant pour quitter son arrêt.',
    et: [{ q: 'Que fais-tu ?', r: [['Je ralentis et je le laisse partir', 1], ["J'accélère pour passer avant", 0, 'Il commence à bouger : tu risques un choc.'], ['Je klaxonne pour qu’il attende', 0, 'C’est à toi de le laisser repartir.']], ex: ['En agglomération, je facilite le départ du bus.', "Je ralentis, et je m'arrête s'il le faut.", 'Je surveille aussi les piétons.'] }] },
  { id: 'urgence', m: 'partage', l: 'pietons', ti: 'Une ambulance derrière', ou: 'Ville', me: 'Nuages', img: 'vehicule-urgence',
    ctx: 'Tu vois une ambulance dans ton rétroviseur. Ses feux bleus et sa sirène sont allumés.',
    et: [{ q: 'Que fais-tu ?', r: [['Je la laisse passer, calmement et sans danger', 1], ['Je freine très fort, tout de suite', 0, 'Un arrêt brusque peut provoquer un accident.'], ['Je continue sans rien changer', 0, 'Tu dois faciliter son passage.']], ex: ['Feux bleus et sirène : elle est prioritaire.', 'Je regarde autour de moi.', 'Je me range dès que possible, sans danger.'] }] },
  { id: 'portiere', m: 'partage', l: 'velos', ti: 'Portière et voiture en face', ou: 'Ville', me: 'Soleil', img: 'ouverture-portiere',
    ctx: "Une portière s'ouvre à droite. Une voiture blanche arrive en face.",
    et: [{ q: 'Peux-tu t’écarter à gauche ?', r: [["Non, je ralentis et je m'arrête s'il le faut", 1], ['Oui, je me déporte vite', 0, 'La voiture blanche arrive en face.'], ['Oui, la voiture en face va freiner', 0, 'Tu ne peux pas en être sûre.']], ex: ["À gauche, une voiture arrive.", 'À droite, la portière est ouverte.', "La seule solution : ralentir, ou m'arrêter."] }] },
  { id: 'freinage', m: 'vitesse', l: 'arret', ti: 'La voiture devant freine fort', ou: 'Route', me: 'Soleil', img: 'freinage-brusque',
    ctx: 'Les trois feux stop de la voiture devant s’allument.',
    et: [{ q: 'Quelle est ta première action ?', r: [["Je lâche l'accélérateur et je freine", 1], ['Je klaxonne', 0, 'Klaxonner ne ralentit pas ta voiture.'], ['Je change de voie sans regarder', 0, 'Tu peux créer un autre accident.']], ex: ['Trois feux rouges : elle freine.', 'Je freine tout de suite.', 'Avec 2 secondes d’espace, j’ai le temps.'] }] },
  { id: 'embouteillage', m: 'vitesse', l: 'espace', ti: 'La circulation ralentit', ou: 'Autoroute', me: 'Nuages', img: 'embouteillage',
    ctx: 'Un bouchon se forme. Tu es la dernière voiture de la file.',
    et: [{ q: 'Que fais-tu ?', r: [['Je ralentis et j’allume les feux de détresse', 1], ["J'utilise la bande d'arrêt d'urgence", 0, 'Elle est réservée aux urgences et aux secours.'], ['Je freine au dernier moment', 0, 'Les voitures derrière n’auront pas le temps.']], ex: ['Je ralentis tôt et doucement.', 'Les feux de détresse préviennent les voitures derrière.', 'Je les éteins quand d’autres voitures sont derrière moi.'] }] },
  { id: 'stationnement', m: 'voir', l: 'angles', ti: 'Une voiture sort de sa place', ou: 'Ville', me: 'Soleil', img: 'sortie-stationnement',
    ctx: 'La voiture bleue quitte sa place. Son conducteur ne t’a peut-être pas vue.',
    et: [{ q: 'Que fais-tu ?', r: [["Je ralentis, prête à m'arrêter", 1], ['Je garde ma vitesse : je suis prioritaire', 0, 'Il doit céder, mais il ne t’a peut-être pas vue.'], ["J'accélère pour passer devant", 0, 'Si elle avance, tu ne pourras pas l’éviter.']], ex: ['La voiture bleue doit me laisser passer.', "Mais son conducteur peut ne pas m'avoir vue.", 'Je ralentis et je cherche son regard.'] }] },
  { id: 'creneau', m: 'voir', l: 'angles', ti: 'Se garer en créneau', ou: 'Ville', me: 'Soleil', img: 'stationnement-creneau',
    ctx: 'Tu veux te garer dans une place entre deux voitures, à droite.',
    et: [{ q: 'Que fais-tu avant de reculer ?', r: [['Clignotant, puis je regarde tout autour', 1], ['Je recule en regardant seulement la caméra', 0, 'La caméra ne montre pas tout.'], ['Je recule vite pour ne gêner personne', 0, 'Reculer vite est dangereux.']], ex: ['Je préviens avec le clignotant.', 'Je regarde les rétroviseurs et les angles morts.', 'Je laisse passer les autres, puis je recule très lentement.'] }] },
  { id: 'nuit', m: 'voir', l: 'feux', ti: 'La nuit en ville', ou: 'Ville', me: 'Nuit', img: 'conduite-nuit',
    ctx: 'La rue est éclairée. Une voiture roule devant toi.',
    et: [{ q: 'Quels feux utilises-tu ?', r: [['Les feux de croisement', 1], ['Les feux de route', 0, 'Tu éblouis la voiture devant, dans ses rétroviseurs.'], ['Les feux de position seuls', 0, 'Ils n’éclairent pas assez la route.']], ex: ['Les feux de croisement éclairent sans éblouir.', 'La rue est déjà éclairée.', 'Je garde de la distance avec la voiture devant.'] }] },
  { id: 'brouillard', m: 'voir', l: 'feux', ti: 'Les feux dans le brouillard', ou: 'Route', me: 'Brouillard', img: 'brouillard',
    ctx: 'Le brouillard est épais. Une voiture arrive en face.',
    et: [{ q: 'Quels feux allumes-tu ?', r: [['Croisement et feux de brouillard', 1], ['Les feux de route', 0, 'Le brouillard renvoie la lumière vers toi.'], ['Les feux de détresse en roulant', 0, 'Ils servent à signaler un danger ou un fort ralentissement.']], ex: ['J’allume les feux de croisement.', 'J’ajoute les feux de brouillard.', 'Je les éteins quand le brouillard disparaît.'] }] },
  { id: 'pluie', m: 'autoroute', l: 'meteo', ti: 'Le pare-brise sous la pluie', ou: 'Route', me: 'Pluie', img: 'pluie',
    ctx: 'Il pleut très fort. Tu vois mal la voiture devant.',
    et: [{ q: 'Quel feu ne dois-tu PAS allumer ?', r: [['Le feu de brouillard arrière', 1], ['Les feux de croisement', 0, 'Au contraire, ils sont obligatoires ici.'], ['Les feux de brouillard avant', 0, 'Ils sont autorisés sous une forte pluie.']], ex: ['Le feu de brouillard arrière éblouit sous la pluie.', 'Il est interdit dans ce cas.', 'J’allume les feux de croisement et je ralentis.'] }] },
  { id: 'sortie', m: 'autoroute', l: 'entrer', ti: 'Tu rates ta sortie', ou: 'Autoroute', me: 'Soleil', img: 'sortie-itineraire',
    ctx: 'Tu devais prendre la sortie à droite. Tu viens de la dépasser.',
    et: [{ q: 'Que fais-tu ?', r: [["Je continue jusqu'à la sortie suivante", 1], ["Je m'arrête et je recule", 0, 'C’est interdit et très dangereux.'], ['Je coupe la séparation au sol', 0, 'Un autre véhicule peut arriver sur la sortie.']], ex: ['Je reste calme.', 'Je garde ma voie et ma vitesse.', 'Je prends la prochaine sortie.'] }] },
  { id: 'station', m: 'vehicule', l: 'tableau', ti: 'Faire le plein', ou: 'Ville', me: 'Soleil', img: 'station-service',
    ctx: 'Tu es devant la pompe.',
    et: [{ q: 'Que fais-tu en premier ?', r: [['Je mets P et je coupe le moteur', 1], ['Je laisse le moteur allumé', 0, 'Il faut couper le moteur pendant le plein.'], ['Je prends le premier pistolet', 0, 'Un mauvais carburant peut casser le moteur.']], ex: ['Je mets P et je coupe le moteur.', "Je vérifie l'étiquette du carburant sur la trappe.", 'Je ne fume pas.'] }] },

  { id: 'u-panne', m: 'urgence', l: 'panne', ti: "En panne sur l'autoroute", ou: 'Autoroute', me: 'Soleil', video: 'panne',
    ctx: "Tu roules à 110. Un voyant rouge s'allume et de la fumée blanche sort du capot.",
    caps: [[0, "Autoroute, tout va bien."], [2.4, "Un voyant rouge s'allume. De la fumée sort."], [4, "Feux de détresse. Je vais à droite."], [8.2, "Je ralentis sur la bande d'arrêt d'urgence."], [11, "Je suis arrêtée. La borne orange est devant."]],
    et: [{ stop: 3.6, q: "Que fais-tu ?", r: [["J'allume les feux de détresse et je vais sur la bande d'arrêt d'urgence", 1], ["Je m'arrête tout de suite sur ma voie", 0, "Les voitures derrière arrivent très vite."], ["Je continue jusqu'à la prochaine sortie", 0, "Rouge veut dire danger : le moteur peut casser ou prendre feu."]], ex: ["Voyant rouge et fumée : je m'arrête dès que possible.", "Les feux de détresse préviennent les autres.", "Je me gare le plus à droite possible."] },
      { stop: 11.2, q: "Tu es arrêtée sur la bande d'arrêt d'urgence. Comment sors-tu ?", r: [["Je mets mon gilet et je sors à droite", 1], ["Je sors à gauche, c'est plus rapide", 0, "Les voitures passent très vite, juste à côté."], ["Je reste dans la voiture, ceinture attachée", 0, "Un véhicule peut percuter ta voiture."]], ex: ["Gilet d'abord, dans la voiture.", "Tout le monde sort par la droite.", "Je passe derrière la glissière."] },
      { stop: 12.2, q: "Tu es derrière la glissière. Que fais-tu maintenant ?", r: [["J'appelle avec la borne orange ou le 112", 1], ["Je pose le triangle derrière la voiture", 0, "Sur autoroute, marcher le long des voies est trop dangereux."], ["J'ouvre le capot pour réparer", 0, "Ne retourne pas vers la voiture."]], ex: ["La borne orange donne ma position exacte.", "Je ne pose pas le triangle sur autoroute.", "J'attends derrière la glissière."] }] },
  { id: 'u-incendie', m: 'urgence', l: 'feu', ti: "Un début d'incendie", ou: 'Campagne', me: 'Soleil', video: 'incendie',
    ctx: "De la fumée sort du capot. Elle est de plus en plus épaisse.",
    caps: [[0, "Route de campagne."], [1.6, "De la fumée sort du capot."], [3.9, "Feux de détresse. Je me range."], [6.8, "La voiture est arrêtée. Il y a des flammes !"], [9.8, "Je ne reste pas dans la voiture."]],
    et: [{ stop: 3.3, q: "Que fais-tu ?", r: [["Je m'arrête sur le côté et je coupe le moteur", 1], ["J'accélère pour rentrer vite", 0, "Le feu peut grandir en quelques instants."], ["J'ouvre la fenêtre et je continue", 0, "La fumée montre un vrai danger."]], ex: ["Feux de détresse.", "Je m'arrête loin des maisons et des arbres, si je peux.", "Je coupe le moteur."] },
      { stop: 7.6, q: "Tu vois des flammes. Que fais-tu ?", r: [["Je sors et je m'éloigne tout de suite", 1], ["Je prends d'abord mon sac et mon téléphone", 0, "Quelques secondes comptent. Les affaires se remplacent."], ["J'ouvre le capot pour éteindre", 0, "L'air fait grandir le feu d'un coup."]], ex: ["Tout le monde sort.", "Je n'ouvre jamais le capot.", "Je m'éloigne beaucoup de la voiture."] },
      { stop: 9.6, q: "Tu es loin de la voiture. Qui appelles-tu ?", r: [["Les pompiers : 18 ou 112", 1], ["Le garage", 0, "Le garage n'éteint pas le feu."], ["Personne, j'attends", 0, "Le feu peut toucher les arbres et les autres voitures."]], ex: ["18 : les pompiers.", "112 : toutes les urgences.", "Je dis où je suis, et si la voiture est électrique ou hybride."] }] },
  { id: 'u-accident', m: 'urgence', l: 'accident', ti: "Tu arrives sur un accident", ou: 'Route', me: 'Soleil', img: 's-accident',
    ctx: "Deux voitures viennent de se percuter. Tu es arrêtée, feux de détresse allumés.",
    et: [{ q: "Que fais-tu en premier ?", r: [["Je protège : gilet, puis triangle si c'est sans danger", 1], ["Je cours vers les blessés", 0, "Une autre voiture peut arriver et te percuter."], ["Je filme l'accident", 0, "Filmer n'aide personne."]], ex: ["D'abord, éviter un deuxième accident.", "Je mets mon gilet.", "Je pose le triangle à 30 mètres au moins, si c'est sans danger."] },
      { q: "Le lieu est protégé. Et maintenant ?", r: [["J'appelle le 112, le 15 ou le 18", 1], ["Je repars, d'autres vont s'arrêter", 0, "Tu dois aider. Appeler est déjà une aide."], ["J'appelle mes parents", 0, "Les secours d'abord. La famille après."]], ex: ["Je dis où je suis.", "Je dis combien il y a de blessés.", "Je réponds aux questions et je ne raccroche pas en premier."] },
      { q: "Une personne blessée est dans la voiture. Il n'y a pas de feu.", r: [["Je lui parle et je ne la déplace pas", 1], ["Je la sors de la voiture", 0, "La bouger peut aggraver une blessure au dos."], ["Je lui donne à boire", 0, "Elle peut avoir besoin d'une opération."]], ex: ["Je la rassure et je reste à côté.", "Je ne la déplace pas, sauf danger immédiat.", "J'attends les secours."] }] },
  { id: 'u-pneu', m: 'urgence', l: 'surprises', ti: "Un pneu éclate", ou: 'Autoroute', me: 'Soleil', video: 'pneu',
    ctx: "Tu entends un grand bruit. La voiture vibre et tire d'un côté.",
    caps: [[0, "Autoroute, tout va bien."], [2.6, "Un grand bruit ! La voiture vibre."], [3.4, "Je tiens le volant. Je ralentis doucement."], [6, "Je vais vers la bande d'arrêt d'urgence."], [11, "La voiture est arrêtée."]],
    et: [{ stop: 3.2, q: "Que fais-tu ?", r: [["Je tiens bien le volant et je ralentis doucement", 1], ["Je freine très fort", 0, "La voiture peut partir en tête-à-queue."], ["Je tourne vite vers la droite", 0, "Un coup de volant peut faire perdre le contrôle."]], ex: ["Deux mains sur le volant.", "Je garde la voiture droite.", "Je lâche doucement l'accélérateur."] },
      { stop: 11.2, q: "Tu es arrêtée sur la bande d'arrêt d'urgence. Changes-tu la roue ?", r: [["Non, je me mets à l'abri et j'appelle", 1], ["Oui, vite, en 5 minutes", 0, "Les voitures passent trop près. C'est très dangereux."], ["Je repars doucement sur la jante", 0, "Tu ne contrôles plus bien la voiture."]], ex: ["Je ne répare pas au bord de l'autoroute.", "Gilet, sortie à droite, derrière la glissière.", "Borne orange ou 112."] }] },
  { id: 'u-aqua', m: 'urgence', l: 'surprises', ti: "La voiture glisse sur l'eau", ou: 'Autoroute', me: 'Pluie', video: 'aquaplanage',
    ctx: "Il pleut fort. Il y a une grande flaque. Le volant devient très léger.",
    caps: [[0, "Forte pluie."], [2.2, "La voiture flotte sur l'eau."], [3.2, "Je lâche l'accélérateur. Volant droit."], [5.5, "Les pneus accrochent de nouveau."], [8, "Je roule plus lentement."]],
    et: [{ stop: 2.9, q: "Que fais-tu ?", r: [["Je lâche doucement l'accélérateur, volant droit", 1], ["Je freine fort", 0, "Les roues ne touchent plus bien la route : tu peux déraper."], ["Je tourne le volant pour sortir de l'eau", 0, "Quand les pneus accrochent de nouveau, la voiture part d'un coup."]], ex: ["Les pneus flottent sur l'eau.", "Je ne freine pas fort.", "La voiture ralentit et les pneus accrochent de nouveau."] }] },
  { id: 'u-sanglier', m: 'urgence', l: 'surprises', ti: "Un sanglier traverse", ou: 'Campagne', me: 'Soir', video: 'sanglier',
    ctx: "Le soir tombe. Tu viens de passer le panneau Animaux sauvages.",
    caps: [[0, "Je vois le panneau Animaux sauvages."], [2.2, "Un sanglier traverse !"], [3, "Je freine, volant droit."], [5.6, "Je suis arrêtée."], [6.2, "D'autres suivent."], [9.4, "Tout est libre. Je repars doucement."]],
    et: [{ stop: 2.8, q: "Un sanglier arrive à droite. Que fais-tu ?", r: [["Je freine fort, en ligne droite", 1], ["Je donne un coup de volant", 0, "Tu peux toucher un arbre ou une voiture en face."], ["Je klaxonne et je garde ma vitesse", 0, "Il ne s'arrêtera peut-être pas."]], ex: ["Je freine.", "Je garde le volant droit.", "Les arbres sont plus dangereux que l'animal."] },
      { stop: 5.7, q: "Le sanglier est passé. Tu repars ?", r: [["Non, j'attends : d'autres peuvent suivre", 1], ["Oui, tout de suite", 0, "Regarde : d'autres arrivent."], ["Oui, en accélérant fort", 0, "Tu ne vois pas encore tout le bord de la route."]], ex: ["Les sangliers se déplacent souvent en groupe.", "J'attends et je regarde à droite.", "Je repars doucement."] }] },
  { id: 'u-contresens', m: 'urgence', l: 'surprises', ti: "Une voiture à contresens", ou: 'Autoroute', me: 'Soleil', video: 'contresens',
    ctx: "Sur l'autoroute, tu vois des phares arriver en face, sur ta gauche.",
    caps: [[0, "Je roule à droite."], [2.4, "Des phares arrivent en face !"], [4, "Je ralentis. Feux de détresse. Je reste à droite."], [4.8, "La voiture à contresens passe à gauche."], [9, "Je vais prévenir les secours."]],
    et: [{ stop: 3.6, q: "Que fais-tu ?", r: [["Je ralentis et je reste sur la voie de droite", 1], ["Je me mets à gauche pour la bloquer", 0, "C'est la voie où elle roule : choc de face."], ["Je fais demi-tour", 0, "C'est interdit et tu deviens aussi un danger."]], ex: ["Je reste tout à droite.", "Je ralentis et j'allume les feux de détresse.", "Je ne dépasse personne."] },
      { stop: 9, q: "Elle est passée. Comment préviens-tu ?", r: [["À l'arrêt dans un endroit sûr, j'appelle le 112", 1], ["J'écris un message en conduisant", 0, "Le téléphone au volant est interdit et dangereux."], ["Je ne préviens pas", 0, "D'autres conducteurs sont en danger."]], ex: ["Je m'arrête sur une aire ou près d'une borne.", "J'appelle le 112.", "Je donne l'autoroute, le sens et l'endroit."] }] },
  { id: 'u-niveau', m: 'urgence', l: 'surprises', ti: "Le passage à niveau se ferme", ou: 'Campagne', me: 'Soleil', video: 'niveau',
    ctx: "Le feu rouge clignote. Les barrières ne sont pas encore baissées.",
    caps: [[0, "Un passage à niveau arrive."], [1.2, "Le feu rouge clignote."], [3, "Je freine."], [6.2, "Je suis arrêtée. J'attends."], [7.6, "Le train passe."], [10.4, "Les barrières se lèvent."], [12.2, "Le feu est éteint. Je repars."]],
    et: [{ stop: 2.9, q: "Que fais-tu ?", r: [["Je m'arrête avant le passage", 1], ["J'accélère, j'ai le temps", 0, "Le train arrive très vite et ne peut pas s'arrêter."], ["Je passe entre les barrières", 0, "C'est interdit, et mortel."]], ex: ["Feu rouge clignotant : arrêt obligatoire.", "Je m'arrête loin des rails.", "Un train met très longtemps à s'arrêter."] },
      { stop: 7.2, q: "Quand peux-tu repartir ?", r: [["Quand le feu est éteint et les barrières tout en haut", 1], ["Dès que le premier train est passé", 0, "Un deuxième train peut arriver dans l'autre sens."], ["Quand la barrière commence à monter", 0, "Attends qu'elle soit complètement levée."]], ex: ["Un train peut en cacher un autre.", "J'attends que le feu soit éteint.", "Je vérifie que la place est libre après les rails."] }] },
  { id: 'u-niveau-bloque', m: 'urgence', l: 'surprises', ti: "Bloquée entre les barrières", ou: 'Campagne', me: 'Soleil', img: 's-niveau-bloque',
    ctx: "Tu es sur les rails. La barrière s'est fermée devant toi.",
    et: [{ q: "Que fais-tu ?", r: [["J'avance et je casse la barrière", 1], ["Je reste et j'attends qu'elle s'ouvre", 0, "Un train peut arriver dans quelques secondes."], ["Je sors pour lever la barrière à la main", 0, "Tu perds un temps précieux. Elle est faite pour casser."]], ex: ["La barrière est faite pour casser.", "J'avance pour sortir des rails.", "Si la voiture ne démarre pas, tout le monde sort et s'éloigne, puis j'appelle avec le téléphone du passage."] }] },
  { id: 'u-tunnel', m: 'urgence', l: 'feu', ti: "Dans un tunnel", ou: 'Tunnel', me: 'Nuit', img: 's-tunnel',
    ctx: "Tu roules dans un tunnel. Les voitures devant s'arrêtent. Tu vois de la fumée au loin.",
    et: [{ q: "Que fais-tu ?", r: [["Je m'arrête loin, je coupe le moteur et je laisse la clé", 1], ["Je fais demi-tour", 0, "C'est interdit et cela bloque les secours."], ["Je colle la voiture devant", 0, "Il faut laisser de la place."]], ex: ["Feux de détresse.", "Je garde de la distance.", "Je coupe le moteur et je laisse la clé dans la voiture."] },
      { q: "La fumée arrive vers toi. Que fais-tu ?", r: [["Je pars à pied vers la sortie de secours", 1], ["Je reste dans la voiture, fenêtres fermées", 0, "La fumée est très dangereuse à respirer."], ["Je marche vers le feu pour aider", 0, "Laisse faire les secours."]], ex: ["Je suis les panneaux verts.", "J'emmène les passagers.", "Je ne reviens pas chercher mes affaires."] }] },
  { id: 'u-objet', m: 'urgence', l: 'surprises', ti: "Un objet sur la voie", ou: 'Autoroute', me: 'Soleil', img: 's-objet',
    ctx: "Un pneu et un carton sont sur ta voie, sur l'autoroute.",
    et: [{ q: "Que fais-tu ?", r: [["Je ralentis, je contrôle, puis je l'évite si c'est libre", 1], ["Je donne un coup de volant", 0, "Une voiture peut être à ta gauche."], ["Je m'arrête et je descends l'enlever", 0, "Marcher sur l'autoroute est mortel."]], ex: ["Je freine sans brutalité.", "Rétroviseurs et angle mort avant de changer de voie.", "Plus loin, à l'arrêt en sécurité, je préviens avec une borne ou le 112."] }] },
  { id: 'fatigue', m: 'autoroute', l: 'entrer', ti: "Tes yeux se ferment", ou: 'Autoroute', me: 'Soir', img: 's-fatigue',
    ctx: "Tu conduis depuis 2 heures. Tu bâilles. Une aire de repos est annoncée.",
    et: [{ q: "Que fais-tu ?", r: [["Je m'arrête sur l'aire et je me repose", 1], ["J'ouvre la fenêtre et je continue", 0, "Le froid ne supprime pas la fatigue."], ["Je mets la musique plus fort", 0, "La musique n'empêche pas de s'endormir."]], ex: ["La fatigue arrive d'un coup.", "Je fais une pause toutes les 2 heures.", "15 à 20 minutes de sieste aident vraiment."] }] },
  { id: 'vent', m: 'autoroute', l: 'meteo', ti: "Un vent très fort", ou: 'Autoroute', me: 'Vent', img: 's-vent',
    ctx: "Il y a beaucoup de vent. Tu vas dépasser un camion.",
    et: [{ q: "Que va-t-il se passer après le camion ?", r: [["Le vent peut pousser la voiture d'un coup", 1], ["Rien du tout", 0, "Le camion coupait le vent. Il revient d'un coup."], ["La voiture va accélérer", 0, "Le vent de côté pousse sur le côté."]], ex: ["Le camion me protège du vent.", "Après, le vent revient d'un coup.", "Je tiens le volant à deux mains et je roule moins vite."] }] },
  { id: 'neige', m: 'autoroute', l: 'meteo', ti: "La route est enneigée", ou: 'Campagne', me: 'Neige', img: 's-neige',
    ctx: "Il neige. La route est blanche et glissante.",
    et: [{ q: "Comment conduis-tu ?", r: [["Très doucement, avec beaucoup d'espace", 1], ["Je freine fort pour tester", 0, "Les roues peuvent glisser."], ["Comme d'habitude, je connais la route", 0, "Sur la neige, il faut beaucoup plus de place pour s'arrêter."]], ex: ["Tous mes gestes sont doux.", "Je laisse beaucoup plus d'espace.", "Je freine tôt et doucement."] }] },
  { id: 'soleil', m: 'voir', l: 'feux', ti: "Éblouie par le soleil", ou: 'Route', me: 'Soleil', img: 's-soleil',
    ctx: "Le soleil est bas. Tu ne vois presque plus la voiture devant.",
    et: [{ q: "Que fais-tu ?", r: [["Je ralentis et je baisse le pare-soleil", 1], ["Je ferme les yeux un instant", 0, "À 70, tu fais presque 20 mètres en 1 seconde."], ["Je garde ma vitesse", 0, "Tu peux ne pas voir un piéton ou un vélo."]], ex: ["Je vois mal : je ralentis.", "Je baisse le pare-soleil.", "J'allume les feux de croisement pour être vue."] }] },
  { id: 'colle', m: 'vitesse', l: 'espace', ti: "Une voiture te colle", ou: 'Campagne', me: 'Soleil', img: 's-colle',
    ctx: "Regarde le rétroviseur : une voiture rouge est tout près derrière toi.",
    et: [{ q: "Que fais-tu ?", r: [["Je reste calme et je la laisse dépasser", 1], ["Je freine un coup pour lui faire peur", 0, "Elle peut te percuter."], ["J'accélère au-dessus de la limite", 0, "Ce n'est pas à toi de prendre un risque."]], ex: ["Je garde une vitesse régulière.", "Je laisse plus d'espace devant moi.", "Je l'aide à dépasser quand c'est possible."] }] },
  { id: 'depasse', m: 'vitesse', l: 'espace', ti: "On te dépasse", ou: 'Campagne', me: 'Soleil', img: 's-depasse',
    ctx: "Une voiture rouge est en train de te dépasser. Une autre arrive en face, au loin.",
    et: [{ q: "Que fais-tu ?", r: [["Je serre à droite et je n'accélère pas", 1], ["J'accélère pour l'en empêcher", 0, "C'est interdit et cela provoque des chocs de face."], ["Je me décale à gauche", 0, "Tu peux toucher la voiture rouge."]], ex: ["Je l'aide à finir vite.", "Je n'accélère jamais quand on me dépasse.", "Je peux même ralentir un peu."] }] },
  { id: 'descente', m: 'vitesse', l: 'arret', ti: "Une longue descente", ou: 'Montagne', me: 'Soleil', img: 's-descente',
    ctx: "Le panneau annonce une descente dangereuse à 10 %.",
    et: [{ q: "Comment gardes-tu ta vitesse ?", r: [["Avec le frein moteur : mode M ou B, selon la 208", 1], ["En freinant sans arrêt", 0, "Les freins chauffent et freinent moins bien."], ["En passant sur N", 0, "Au point mort, le moteur ne retient plus la voiture."]], ex: ["La voiture prend de la vitesse toute seule.", "Le frein moteur la retient.", "Je freine par moments, pas sans arrêt."] }] },
  { id: 'rampe', m: 'vehicule', l: 'boite', ti: "La voiture avance toute seule", ou: 'Ville', me: 'Soleil', video: 'rampe',
    ctx: "Tu es arrêtée au feu rouge, en D. Ton pied se relâche sur le frein.",
    caps: [[0, "Feu rouge. Je suis arrêtée en D."], [1.6, "Mon pied se relâche. La voiture avance !"], [4.3, "J'appuie sur le frein."], [5, "La voiture est arrêtée. Je garde le pied appuyé."]],
    et: [{ stop: 3.7, q: "La voiture avance doucement. Pourquoi ?", r: [["Je suis en D : elle avance sans accélérer", 1], ["La voiture est en panne", 0, "C'est normal sur une boîte automatique."], ["La route descend", 0, "Même à plat, une automatique avance en D."]], ex: ["En D, la voiture peut avancer toute seule.", "J'appuie tout de suite sur le frein.", "À l'arrêt, je garde le pied bien appuyé."] }] },
  { id: 'ecole', m: 'partage', l: 'pietons', ti: "Devant l'école", ou: 'Ville', me: 'Soleil', img: 's-ecole',
    ctx: "Des enfants attendent près du passage piéton. Le panneau les annonce.",
    et: [{ q: "Que fais-tu ?", r: [["Je ralentis beaucoup et je m'arrête s'ils veulent traverser", 1], ["Je garde ma vitesse, ils sont sur le trottoir", 0, "Un enfant peut courir sans regarder."], ["Je klaxonne", 0, "Cela peut leur faire peur et les faire bouger."]], ex: ["Un enfant voit et juge mal les distances.", "Je roule très doucement.", "Je les laisse traverser."] }] },
  { id: 'car-scolaire', m: 'partage', l: 'pietons', ti: "Le car scolaire est arrêté", ou: 'Campagne', me: 'Soleil', img: 's-car-scolaire',
    ctx: "Le car a allumé ses feux de détresse. Des enfants sont juste à côté.",
    et: [{ q: "Que fais-tu ?", r: [["Je ralentis beaucoup, prête à m'arrêter", 1], ["Je dépasse vite avant qu'ils traversent", 0, "Un enfant peut surgir devant le car."], ["Je colle le car", 0, "Tu ne vois pas ce qui se passe devant."]], ex: ["Les enfants descendent ou montent.", "Ils peuvent traverser devant ou derrière le car.", "Je passe très lentement, ou j'attends."] }] },
  { id: 'canne', m: 'partage', l: 'pietons', ti: "Une canne blanche", ou: 'Ville', me: 'Soleil', img: 's-canne',
    ctx: "Une personne avec une canne blanche est au bord du passage piéton.",
    et: [{ q: "Que veut dire la canne blanche ?", r: [["La personne voit mal ou ne voit pas", 1], ["Elle a mal à la jambe", 0, "La canne blanche est réservée aux personnes aveugles ou malvoyantes."], ["Elle fait signe de passer", 0, "Non, elle cherche le bord du trottoir."]], ex: ["Elle ne peut pas voir ma voiture.", "Je m'arrête et je la laisse traverser.", "Je ne klaxonne pas."] }] },
  { id: 'trottinette', m: 'partage', l: 'velos', ti: "Une trottinette devant", ou: 'Ville', me: 'Soleil', img: 's-trottinette',
    ctx: "Une trottinette électrique roule devant toi, à droite.",
    et: [{ q: "Comment la dépasses-tu ?", r: [["Doucement, avec 1 mètre d'espace au moins", 1], ["Tout près, elle est petite", 0, "Un trou dans la route suffit pour la faire tomber."], ["En klaxonnant fort", 0, "Surprise, la personne peut tomber."]], ex: ["Je fais comme pour un vélo.", "En ville : 1 mètre au moins.", "Si je n'ai pas la place, j'attends."] }] },
  { id: 'moto', m: 'voir', l: 'angles', ti: "Une moto entre les files", ou: 'Autoroute', me: 'Soleil', img: 's-moto',
    ctx: "Ça roule très lentement. Une moto passe entre les deux files.",
    et: [{ q: "Tu veux changer de voie. Que fais-tu ?", r: [["Je regarde l'angle mort et je la laisse passer", 1], ["Je change vite de voie", 0, "Une moto cachée peut être juste à côté."], ["Je me décale pour la bloquer", 0, "C'est très dangereux pour elle."]], ex: ["Une moto est étroite et rapide.", "Elle se cache dans l'angle mort.", "Clignotant, rétroviseurs, je tourne la tête."] }] },
  { id: 'livraison', m: 'partage', l: 'velos', ti: "Un camion bloque la voie", ou: 'Ville', me: 'Soleil', img: 's-livraison',
    ctx: "Un camion de livraison est arrêté sur ta voie. Une voiture arrive en face.",
    et: [{ q: "Que fais-tu ?", r: [["J'attends derrière que la voie en face soit libre", 1], ["Je passe, la voiture en face va s'arrêter", 0, "L'obstacle est de ton côté : c'est à toi d'attendre."], ["Je monte sur le trottoir", 0, "Le trottoir est pour les piétons."]], ex: ["L'obstacle est sur ma voie.", "Je laisse passer la voiture en face.", "Ensuite : clignotant, contrôles, je passe lentement."] }] },
  { id: 'giratoire-velo', m: 'priorites', l: 'giratoire', ti: "Un vélo sur l'anneau", ou: 'Ville', me: 'Soleil', img: 's-giratoire-velo',
    ctx: "Tu arrives au giratoire. Un cycliste roule déjà dessus, à gauche.",
    et: [{ q: "Qui passe en premier ?", r: [["Le cycliste", 1], ["Moi, je suis plus rapide", 0, "La vitesse ne donne pas la priorité."], ["Moi, je viens de droite", 0, "Au giratoire, c'est l'anneau qui passe d'abord."]], ex: ["Il est sur l'anneau : il est prioritaire.", "Un vélo se voit mal. Je regarde bien.", "J'entre quand il est passé."] }] },
  { id: 'stop', m: 'priorites', l: 'droite', ti: "Le panneau Stop", ou: 'Ville', me: 'Soleil', img: 's-stop',
    ctx: "Tu arrives à un Stop. Une voiture blanche est à gauche.",
    et: [{ q: "Que fais-tu ?", r: [["Arrêt complet à la ligne, puis je laisse passer", 1], ["Je ralentis et je passe si c'est vide", 0, "Au Stop, les roues doivent s'arrêter complètement."], ["Je laisse passer seulement à droite", 0, "Au Stop, je laisse passer des deux côtés."]], ex: ["Je m'arrête à la ligne blanche.", "Je regarde à gauche, à droite, à gauche.", "Je passe quand tout est libre."] }] },
  { id: 'orange-clignotant', m: 'priorites', l: 'droite', ti: "Le feu clignote orange", ou: 'Ville', me: 'Soleil', img: 's-orange-clignotant',
    ctx: "Le feu orange clignote. Dessous, il y a un panneau Cédez le passage.",
    et: [{ q: "Que fais-tu ?", r: [["Je ralentis et je cède le passage", 1], ["Je m'arrête toujours, comme au rouge", 0, "L'orange clignotant demande de la prudence, pas un arrêt obligatoire."], ["Je passe : le feu ne marche pas", 0, "Le panneau reste valable."]], ex: ["Le feu ne règle plus le passage.", "Je regarde les panneaux.", "Ici : cédez le passage."] }] },
  { id: 'agent', m: 'priorites', l: 'droite', ti: "L'agent fait un signe", ou: 'Ville', me: 'Soleil', img: 's-agent',
    ctx: "Un agent est face à toi, les deux bras tendus. Le feu est vert.",
    et: [{ q: "Que fais-tu ?", r: [["Je m'arrête : l'agent passe avant le feu", 1], ["Je passe, le feu est vert", 0, "L'agent est plus important que le feu et les panneaux."], ["Je le contourne", 0, "Tu ne dois pas passer."]], ex: ["De face ou de dos, bras tendus : arrêt.", "L'agent passe avant les feux.", "Les feux passent avant les panneaux."] }] },
  { id: 'bouche', m: 'priorites', l: 'droite', ti: "L'intersection est bouchée", ou: 'Ville', me: 'Soleil', img: 's-bouche',
    ctx: "Ton feu est vert. Mais les voitures sont arrêtées juste après l'intersection.",
    et: [{ q: "Que fais-tu ?", r: [["J'attends avant l'intersection", 1], ["J'avance, mon feu est vert", 0, "Tu vas bloquer les autres voitures."], ["Je klaxonne", 0, "Les voitures devant ne peuvent pas avancer."]], ex: ["Je n'entre pas si je ne peux pas sortir.", "Même au vert, j'attends.", "Je laisse la place aux autres."] }] },
  { id: 'sens-interdit', m: 'priorites', l: 'droite', ti: "Une rue interdite", ou: 'Ville', me: 'Soleil', img: 's-sens-interdit',
    ctx: "Ton GPS dit de continuer tout droit. Regarde les panneaux.",
    et: [{ q: "Que fais-tu ?", r: [["Je n'entre pas et je cherche une autre rue", 1], ["J'écoute le GPS", 0, "Le GPS peut se tromper. Les panneaux ont raison."], ["J'entre en marche arrière", 0, "C'est interdit aussi."]], ex: ["Rond rouge, barre blanche : sens interdit.", "Une voiture arrive en face.", "Le GPS calculera un autre chemin."] }] },
  { id: 'etroit', m: 'priorites', l: 'droite', ti: "Un passage étroit", ou: 'Campagne', me: 'Soleil', img: 's-etroit',
    ctx: "La route devient étroite. Une voiture arrive en face.",
    et: [{ q: "Regarde le panneau rond. Qui passe en premier ?", r: [["La voiture en face", 1], ["Moi", 0, "La flèche rouge, c'est toi : tu laisses passer."], ["La plus grosse voiture", 0, "La taille ne compte pas."]], ex: ["Flèche rouge vers le haut : c'est moi.", "Je m'arrête avant le passage étroit.", "Je passe quand la voie est libre."] }] },
  { id: 'tram', m: 'priorites', l: 'droite', ti: "Le tramway arrive", ou: 'Ville', me: 'Soleil', img: 's-tram',
    ctx: "Un tramway arrive à droite. Les rails coupent ta route.",
    et: [{ q: "Que fais-tu ?", r: [["Je m'arrête avant les rails", 1], ["Je passe vite devant", 0, "Le tram ne peut pas freiner aussi vite qu'une voiture."], ["Je m'arrête sur les rails pour regarder", 0, "Jamais d'arrêt sur les rails."]], ex: ["Le tramway est prioritaire.", "Il est lourd et s'arrête lentement.", "Je ne m'arrête jamais sur les rails."] }] },
  { id: 'travaux', m: 'vitesse', l: 'espace', ti: "Des travaux", ou: 'Route', me: 'Soleil', img: 's-travaux',
    ctx: "Des cônes ferment ta voie. Un ouvrier travaille à côté.",
    et: [{ q: "Que fais-tu ?", r: [["Je ralentis à 30 et je laisse de l'espace à l'ouvrier", 1], ["Je garde ma vitesse, la route est droite", 0, "Le panneau rond limite à 30."], ["Je passe à droite des cônes", 0, "C'est la zone de travail."]], ex: ["Fond jaune : panneau temporaire.", "Je respecte le 30.", "Je vérifie que personne n'arrive en face."] }] },
  { id: 'rencontre', m: 'partage', l: 'pietons', ti: "La zone de rencontre", ou: 'Ville', me: 'Soleil', img: 's-rencontre',
    ctx: "Des piétons marchent sur la route. Regarde le panneau bleu.",
    et: [{ q: "Qui est prioritaire ici ?", r: [["Les piétons, partout", 1], ["Les voitures", 0, "Ici, c'est l'inverse."], ["Les piétons, seulement sur le passage", 0, "Dans cette zone, ils peuvent marcher sur la route."]], ex: ["C'est une zone de rencontre.", "Les piétons sont prioritaires.", "Je roule à 20 maximum."] }] }
];
