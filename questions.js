// Questions originales, écrites pour ce site (les questions officielles ne sont pas publiques).
// thème | visuel | question | +bonne | -mauvaise | … | explication     Plusieurs « + » = plusieurs réponses attendues.
// visuel : @photo ou scène (img/…), #panneau, ou vide
const THEMES = { L: ['La circulation', 5], C: ['Le conducteur', 10], R: ['La route', 4], U: ['Les autres usagers', 5], D: ['Règles et papiers', 3], A: ['Premiers secours', 1], P: ['Monter et descendre', 3], M: ['La mécanique', 3], S: ['Sécurité et passagers', 3], E: ['Environnement', 3] };
const TXT = `
L||En ville, sans autre panneau, je roule au maximum à|+50|-70|-30|En agglomération : 50 maximum, sauf autre panneau.
L|@rond-point|Pour entrer dans ce giratoire, je regarde surtout|+à gauche|-à droite|-derrière moi|Les voitures de l'anneau arrivent par ma gauche.
L||Une ligne blanche continue me sépare de la voie d'en face. Je peux|+rester dans ma voie|-la franchir pour dépasser une voiture|-la franchir pour faire demi-tour|La ligne continue ne se franchit pas. Exception : la chevaucher pour dépasser un cycliste, si la visibilité est bonne.
L|@cycliste|Je veux dépasser ce cycliste. Le dépassement est|+dangereux maintenant|-possible maintenant|-obligatoire|Une voiture arrive en face. J'attends.
L||Je dépasse un véhicule. En général, je passe|+à gauche|-à droite|-du côté le plus libre|On dépasse par la gauche. Par la droite seulement si le véhicule tourne à gauche et qu'il y a la place.
L||Avant de dépasser, je vérifie|+devant et derrière moi|+mon angle mort|-seulement devant moi|-seulement mon compteur|Je regarde partout : devant, dans les rétroviseurs et dans l'angle mort.
L||Je suis dépassée. Je dois|+garder ma droite et ne pas accélérer|-accélérer|-freiner très fort|J'aide l'autre conducteur à finir son dépassement.
L|@s-stop|À ce panneau, je dois|+m'arrêter complètement|-ralentir seulement|-klaxonner|Au Stop, l'arrêt est toujours obligatoire.
L|#AB6|Avec ce panneau, à la prochaine intersection|+je suis prioritaire|-je laisse passer à droite|-je m'arrête|Losange jaune : je suis sur une route prioritaire.
L|#AB1|Avec ce panneau, à la prochaine intersection|+je laisse passer les véhicules de droite|-je suis prioritaire|-je tourne à droite|La croix annonce une priorité à droite.
L||Je tourne à gauche. Une voiture arrive en face et va tout droit.|+Je la laisse passer|-Je passe avant elle|-Elle doit me laisser passer|En tournant à gauche, je coupe sa route. Elle passe d'abord.
L||Je veux changer de file. Je commence par|+regarder mes rétroviseurs|-tourner le volant|-accélérer|Rétroviseurs, clignotant, angle mort, puis je bouge.
L||Le feu est vert, mais un piéton finit de traverser.|+Je le laisse finir|-Je démarre, mon feu est vert|-Je klaxonne|Je laisse toujours un piéton engagé finir de traverser.
L||Le feu passe au vert, mais la rue après est bouchée.|+J'attends avant l'intersection|-J'avance au milieu|-Je passe sur le trottoir|Je ne bloque pas l'intersection.
L|@s-orange-clignotant|Le feu orange clignote. Je dois|+ralentir et regarder les panneaux|-m'arrêter toujours|-accélérer|L'orange clignotant demande de la prudence. Les panneaux donnent la priorité.
L||Un feu rouge avec une flèche jaune clignotante à droite. Je tourne à droite.|+Je peux passer en cédant le passage|-Je dois attendre le vert|-Je suis prioritaire|La flèche m'autorise à tourner. Je laisse passer les piétons et les autres véhicules.
L|@s-agent|L'agent est face à moi, bras tendus. Le feu est vert.|+Je m'arrête|-Je passe|-Je tourne à droite|L'agent passe avant les feux et les panneaux.
L||Quel est le bon ordre, du plus fort au moins fort ?|+Agent, feu, panneau|-Panneau, feu, agent|-Feu, agent, panneau|L'agent passe avant tout. Puis le feu. Puis le panneau.
L||Sur une route à double sens, hors agglomération, en permis probatoire, je roule au maximum à|+80|-90|-110|En période probatoire : 80 maximum sur ces routes.
L||En permis probatoire, sur une autoroute limitée à 130, je roule au maximum à|+110|-130|-100|En période probatoire : 110 maximum.
L||En permis probatoire, sur une route à deux chaussées séparées, limitée à 110, je roule au maximum à|+100|-110|-80|En période probatoire : 100 maximum.
L||La distance de sécurité correspond au moins à|+2 secondes|-1 mètre|-une demi-seconde|Je choisis un repère et je compte 2 secondes.
L||Sur une autoroute fluide, sur la voie de gauche, la vitesse minimale est|+80|-50|-110|Trop lente sur la voie de gauche, je suis un danger.
L||Je me suis trompée de direction sur l'autoroute. Je peux|+sortir à la prochaine sortie|-faire demi-tour|-reculer sur la bande d'arrêt d'urgence|Demi-tour et marche arrière sont interdits sur autoroute.
L||La bande d'arrêt d'urgence sert|+en cas de panne ou de malaise|-pour téléphoner|-pour doubler un bouchon|Elle est réservée aux urgences.
L||Je me gare. Je dois éviter|+les 5 mètres avant un passage piéton|+les trottoirs|-les places marquées au sol|-les parkings|Garée trop près du passage, je cache les piétons.
L||Une ligne jaune continue au bord du trottoir veut dire|+arrêt et stationnement interdits|-stationnement gratuit|-place pour les bus seulement|Ligne jaune continue : je ne m'arrête pas du tout.
L||Une ligne jaune en pointillés au bord du trottoir veut dire|+stationnement interdit, arrêt court possible|-arrêt interdit|-place réservée aux livraisons|En pointillés, je peux seulement m'arrêter un instant.
L||En zone bleue, je mets sur le tableau de bord|+un disque avec l'heure d'arrivée|-un ticket de caisse|-mon permis|Le disque montre mon heure d'arrivée.
L|@bus-quitte-arret|En ville, ce bus met son clignotant pour repartir.|+Je le laisse partir|-Je passe avant lui|-Je le dépasse par la droite|En agglomération, je facilite le départ du bus.
L|@s-etroit|Avec ce panneau rond, je|+laisse passer la voiture en face|-passe en premier|-fais demi-tour|La flèche rouge, c'est mon sens : je cède le passage.
L||Dans un tunnel, j'allume|+les feux de croisement|-les feux de route|-aucun feu|Les feux de croisement permettent de voir et d'être vue.
L||Je sors d'un parking privé vers la rue.|+Je laisse passer tout le monde|-Je suis prioritaire à droite|-Je passe si je klaxonne|En sortant d'un parking ou d'une propriété, je cède le passage à tous.
C||En permis probatoire, je peux conduire après|+zéro verre d'alcool|-un verre|-deux verres|La limite est 0,2 g par litre de sang. Un seul verre peut suffire à la dépasser.
C||Un café ou une douche fait-il partir l'alcool plus vite ?|+Non, seul le temps compte|-Oui, le café|-Oui, la douche froide|Le corps élimine l'alcool lentement. Rien n'accélère.
C||L'alcool au volant provoque|+un temps de réaction plus long|+une vision moins bonne|-de meilleurs réflexes|-une meilleure attention|L'alcool ralentit tout, même quand on se sent bien.
C||Je sors avec des amis et nous avons bu. Pour rentrer|+j'appelle un proche ou un taxi|-je conduis lentement|-je prends les petites routes|Conduire lentement ne supprime pas le danger.
C||Conduire après avoir pris de la drogue est|+interdit, même en petite quantité|-autorisé après une heure|-autorisé si je me sens bien|C'est toujours interdit. Un test salivaire peut le détecter.
C||Tenir son téléphone en conduisant, c'est|+interdit|-autorisé au feu rouge|-autorisé pour un message court|Même arrêtée au feu rouge, je suis en train de conduire.
C||Conduire avec des écouteurs dans les oreilles est|+interdit|-autorisé avec un seul|-autorisé pour le GPS|Aucun écouteur, casque ou oreillette dans l'oreille.
C||Le téléphone en mains libres intégré à la voiture|+me distrait quand même|-n'a aucun effet|-améliore ma conduite|Mon attention part dans la conversation.
C||Je règle mon GPS|+avant de partir, à l'arrêt|-en roulant doucement|-au milieu d'un virage|Je règle tout avant de démarrer.
C|@s-fatigue|Quels sont les signes de fatigue ?|+Je bâille et mes yeux piquent|+Je me tortille sur mon siège|-Je vois mieux la nuit|-Je réagis plus vite|Au premier signe, je m'arrête.
C||Je suis très fatiguée sur l'autoroute. La bonne solution est|+m'arrêter et dormir un peu|-ouvrir la fenêtre|-monter le son de la musique|Seul le repos agit vraiment.
C||Sur un long trajet, je fais une pause|+au moins toutes les 2 heures|-toutes les 5 heures|-seulement si j'ai faim|2 heures maximum, puis je me repose.
C||Mon médicament porte un triangle rouge avec une voiture.|+Je ne conduis pas|-Je conduis doucement|-Je conduis de jour seulement|Niveau 3, rouge : danger, ne pas conduire.
C||Mon médicament porte un triangle orange avec une voiture.|+Je demande au médecin ou au pharmacien|-Je conduis sans rien vérifier|-Il n'y a aucun risque|Niveau 2, orange : je demande un avis avant de conduire.
C||Plus je roule vite, plus mon champ de vision|+se rétrécit|-s'élargit|-reste pareil|À grande vitesse, je vois surtout loin devant, et moins sur les côtés.
C||Le temps de réaction moyen est d'environ|+1 seconde|-0 seconde|-10 secondes|Pendant cette seconde, la voiture avance encore.
C||À 50, en 1 seconde, je parcours environ|+14 mètres|-2 mètres|-50 mètres|C'est environ la longueur de 3 voitures.
C||Un autre conducteur m'insulte. Je|+reste calme et je m'éloigne|-réponds par des gestes|-le poursuis|La colère fait prendre des risques.
C||Je suis très stressée avant de partir.|+Je respire et j'attends d'être calme|-Je roule vite pour finir|-Je pars en téléphonant|Le stress prend une partie de mon attention.
C||Pour bien voir, je porte mes lunettes|+si elles sont indiquées sur mon permis ou nécessaires|-seulement la nuit|-seulement pour lire le GPS|Conduire sans une correction obligatoire est interdit.
C|@conduite-nuit|La nuit, je vois|+moins bien les distances et les piétons|-mieux qu'en plein jour|-exactement pareil|La nuit, les accidents sont plus graves. Je ralentis.
C||Je suis éblouie la nuit par une voiture. Je|+ralentis et je regarde le bord droit|-fixe ses phares|-allume mes feux de route|Regarder le bord droit m'aide à garder ma trajectoire.
C||Dans un virage, je regarde|+loin, vers la sortie du virage|-juste devant le capot|-le compteur|La voiture va là où je regarde.
C||Je ralentis pour le virage|+avant d'y entrer|-au milieu|-à la sortie|Freiner dans le virage peut faire glisser la voiture.
C||Je mets le clignotant|+à chaque changement de direction|+même si je ne vois personne|-seulement en ville|-seulement s'il y a une voiture|Quelqu'un que je n'ai pas vu peut en avoir besoin.
C||Mes amis me demandent de rouler plus vite.|+Je refuse : c'est moi qui conduis|-J'accélère un peu|-J'accélère si la route est vide|Je suis responsable de mes passagers.
C||Au volant de ma voiture automatique, mon pied gauche|+reste posé sur le repose-pied|-freine|-aide le pied droit|Un freinage du pied gauche peut être brutal.
C||Pour tenir le volant, le mieux est|+les deux mains, à 9 h et 3 h|-une main en haut|-les mains croisées|Avec les deux mains, je peux réagir vite.
C||Je mange un sandwich en conduisant.|+C'est dangereux et je peux être verbalisée|-C'est sans risque|-C'est conseillé pour rester éveillée|Je dois toujours pouvoir manœuvrer sans gêne.
C||En accélérant de 50 à 100, ma distance de freinage devient environ|+4 fois plus longue|-2 fois plus longue|-identique|Vitesse doublée : freinage 4 fois plus long.
C||Pour réussir une insertion, je choisis|+un espace assez grand entre deux véhicules|-le premier espace, même petit|-de m'arrêter au bout|J'adapte ma vitesse à celle des autres.
C||Une voiture me colle. Je|+garde mon calme et je la laisse passer|-freine d'un coup|-roule à gauche|J'augmente aussi mon espace devant.
C||Quand je conduis souvent sur la même route|+je reste attentive|-je peux regarder ailleurs|-je peux rouler plus vite|L'habitude fait baisser l'attention.
R|@pluie|Sous une forte pluie, je|+ralentis et j'allume les feux de croisement|-allume le feu de brouillard arrière|-colle la voiture devant|Le feu arrière de brouillard est interdit sous la pluie.
R|@brouillard|Je vois à moins de 50 mètres. Ma vitesse maximale est|+50|-80|-90|Cette limite vaut partout, même sur autoroute.
R||Au début de la pluie, la route est|+très glissante|-plus propre|-pareille|L'eau se mélange à la poussière et à la graisse.
R||Le verglas se forme souvent|+sur les ponts et à l'ombre|-en plein soleil|-seulement en montagne|Le pont gèle plus vite que la route.
R|@s-neige|Sur la neige, je|+fais des gestes doux et je laisse de l'espace|-freine fort|-accélère pour ne pas glisser|Le moindre geste brusque fait glisser la voiture.
R||Ma voiture glisse sur l'eau : c'est l'aquaplanage. Je|+lâche doucement l'accélérateur|-freine très fort|-braque le volant|Volant droit, sans freiner fort, jusqu'à ce que les pneus accrochent.
R|@s-vent|Il y a beaucoup de vent. Le moment le plus surprenant est|+à la fin du dépassement d'un camion|-à l'arrêt|-dans un tunnel|Le vent revient d'un coup.
R|@s-travaux|Un panneau à fond jaune indique|+une situation temporaire|-une route de montagne|-une piste cyclable|Fond jaune : travaux ou danger temporaire.
R|@s-descente|Dans une longue descente, j'utilise surtout|+le frein moteur|-le point mort|-le frein de stationnement|Les freins utilisés sans arrêt chauffent trop.
R||Avant un sommet de côte sans visibilité, je|+ne dépasse pas|-dépasse vite|-roule à gauche|Une voiture peut arriver en face.
R|@s-soleil|Le soleil m'éblouit. Je|+ralentis et je baisse le pare-soleil|-ferme les yeux|-garde la même vitesse|Si je vois mal, je ralentis.
R||Une chaussée déformée est annoncée. Je|+ralentis|-freine sur chaque trou|-roule au milieu|Je garde le contrôle en roulant moins vite.
R||La nuit, sur une route sans éclairage et sans personne en face, j'utilise|+les feux de route|-les feux de position|-les feux de détresse|Ils éclairent à environ 100 mètres.
R|@s-tunnel|Dans un tunnel, il est interdit de|+faire demi-tour|+s'arrêter sans raison|-allumer ses feux|-garder ses distances|Un demi-tour bloque aussi les secours.
R||Une flaque peut cacher|+un trou profond|-une ligne blanche plus propre|-une route plus solide|Je ralentis avant l'eau.
R||Des feuilles mortes sur la route sont|+glissantes, surtout mouillées|-sans danger|-utiles pour freiner|Elles glissent presque comme de la glace.
U|@passage-pieton|Un piéton est engagé sur le passage.|+Je m'arrête et je le laisse finir|-Je le contourne|-Je klaxonne|Ne pas le laisser passer peut me coûter 6 points.
U||Une personne attend au bord d'un passage piéton et me regarde.|+Je m'arrête|-Je continue, elle attend|-J'accélère|Elle montre qu'elle veut traverser : je la laisse passer.
U||En agglomération, je laisse au cycliste au moins|+1 mètre|-50 centimètres|-20 centimètres|En ville : 1 mètre. À la campagne : 1 mètre 50.
U||Hors agglomération, je laisse au cycliste au moins|+1 mètre 50|-1 mètre|-50 centimètres|Il peut faire un écart à cause du vent ou d'un trou.
U||Au feu, un espace avec un vélo peint est devant ma ligne.|+Je m'arrête avant cet espace|-Je m'avance dedans|-Je me gare dedans|C'est le sas vélo. Il est réservé aux cyclistes.
U||Un camion tourne à droite. Je suis sur sa droite.|+Il peut ne pas me voir|-Il me voit toujours|-Je passe vite|Un camion a de grands angles morts sur les côtés.
U||Je ne vois pas les rétroviseurs du camion devant moi. Son conducteur|+ne me voit pas|-me voit bien|-me voit dans sa caméra|Je recule un peu pour être visible.
U|@s-car-scolaire|Un car scolaire est arrêté, feux de détresse allumés.|+Je ralentis beaucoup, prête à m'arrêter|-Je dépasse vite|-Je klaxonne|Un enfant peut surgir.
U|@s-tram|À une intersection, un tramway arrive.|+Je le laisse passer|-Je passe s'il est loin|-C'est la priorité à droite|Le tramway est prioritaire et freine lentement.
U|@vehicule-urgence|Une ambulance arrive derrière, sirène et feux bleus. Je|+facilite son passage sans danger|-grille le feu rouge|-freine très fort|Je me range calmement.
U||Une moto est plus difficile à voir parce qu'elle est|+étroite|-bruyante|-toujours lente|Elle peut être cachée par un montant de la voiture.
U||Un piéton âgé traverse lentement. Le feu passe au vert.|+J'attends qu'il finisse|-J'avance doucement vers lui|-Je klaxonne|Je lui laisse le temps.
U|@s-canne|Une canne blanche indique une personne|+aveugle ou malvoyante|-blessée au pied|-qui fait signe de passer|Elle ne voit pas ma voiture.
U||Une trottinette électrique peut rouler|+sur la piste cyclable|-sur l'autoroute|-sur le trottoir, à toute vitesse|En ville, elle roule sur la piste ou sur la route.
U|@s-rencontre|Dans une zone de rencontre, la vitesse maximale est|+20|-30|-50|Les piétons sont prioritaires partout.
U||Je tourne à droite. Un cycliste roule à ma droite, tout droit.|+Je le laisse passer|-Je tourne devant lui|-Je klaxonne pour qu'il s'arrête|Il va tout droit : je ne lui coupe pas la route.
U||Un tracteur roule lentement. Je ne vois pas loin.|+Je reste derrière|-Je dépasse vite|-Je le colle|J'attends une longue ligne droite avec une bonne vue.
U||Un cavalier est sur la route.|+Je ralentis et je passe loin|-Je klaxonne|-J'accélère pour finir vite|Un cheval peut avoir peur et bouger d'un coup.
D||Au début du permis probatoire, j'ai|+6 points|-12 points|-3 points|Les points augmentent ensuite chaque année sans infraction.
D||Après une formation classique, le permis probatoire dure|+3 ans|-1 an|-5 ans|C'est 2 ans après la conduite accompagnée.
D||Pendant le permis probatoire, je colle à l'arrière de la voiture|+un A rouge|-un P bleu|-un S noir|Le disque A prévient les autres conducteurs.
D||En France, on peut conduire seul avec un permis B à partir de|+17 ans|-16 ans|-21 ans|Depuis 2024, l'âge minimal est 17 ans.
D||L'assurance obligatoire couvre au minimum|+les dégâts causés aux autres|-seulement ma voiture|-seulement le vol|C'est la responsabilité civile.
D||Après un accident sans blessé, je remplis|+un constat amiable|-une ordonnance|-un permis provisoire|Chacun garde un exemplaire signé.
D||J'envoie le constat à mon assurance dans les|+5 jours ouvrés|-3 mois|-2 heures|Le délai est court : je le fais tout de suite.
D||Je ne suis pas d'accord avec l'autre conducteur sur le constat.|+Je l'écris dans mes observations|-Je signe quand même tout|-Je pars|Après la signature, on ne peut plus changer le recto.
D||Lors d'un contrôle, je présente|+mon permis de conduire|+le certificat d'immatriculation|-ma carte de fidélité|-la facture de la voiture|Le certificat d'immatriculation, c'est la carte grise.
D||Je m'arrête si un policier me le demande.|+Toujours|-Seulement en ville|-Seulement si j'ai le temps|Refuser de s'arrêter est un délit.
D||J'ai un petit accident avec une voiture garée et vide.|+Je laisse mes coordonnées|-Je pars, il n'y a personne|-Je déplace l'autre voiture|Partir est un délit de fuite.
D||Le code de la route obtenu reste valable|+5 ans|-1 an|-toute la vie|Le code est valable 5 ans, pour 5 présentations à la conduite.
D||Un permis obtenu sur boîte automatique porte|+le code 78|-le code 01|-la lettre A|Je conduis alors seulement des voitures automatiques.
D||En permis probatoire, si je perds 3 points ou plus en une fois, je dois|+suivre un stage|-changer de voiture|-attendre 10 ans|Je reçois une lettre qui m'oblige à faire le stage.
D|#EB10|Ce panneau indique|+l'entrée d'une ville : 50 maximum|-un parking|-la fin de la route|Le panneau d'entrée de ville suffit à imposer 50.
A||Devant un accident, le bon ordre est|+protéger, alerter, secourir|-secourir, partir, alerter|-alerter, filmer, secourir|Je protège d'abord pour éviter un autre accident.
A||Le numéro d'urgence valable partout en Europe est le|+112|-36|-118|Il est gratuit.
A||La personne ne répond pas, mais elle respire.|+Je la tourne sur le côté|-Je la fais asseoir|-Je lui donne à boire|C'est la position latérale de sécurité. Elle évite l'étouffement.
A||La personne ne répond pas et ne respire pas.|+J'alerte et je masse le cœur|-J'attends les secours sans rien faire|-Je la mets debout|Massage : 100 à 120 appuis par minute. Un défibrillateur aide.
A||Une personne saigne beaucoup du bras.|+J'appuie fort sur la plaie|-Je lave la plaie longtemps|-Je fais marcher la personne|J'appuie sans arrêt avec un tissu propre, et j'alerte.
A||Un motard est au sol, inconscient, et respire.|+Je ne retire pas son casque|-Je retire vite son casque|-Je le relève|Bouger la tête peut aggraver une blessure du cou.
A||Au téléphone, les secours ont besoin de|+l'endroit exact|+le nombre de blessés|-la marque de mes pneus|-ma météo préférée|Je raccroche seulement quand on me le dit.
A||Une personne brûlée légèrement à la main : je|+passe de l'eau fraîche dessus|-mets du beurre|-perce les cloques|L'eau refroidit la peau et calme la douleur.
A||Une personne ne peut pas parler au téléphone. Elle peut écrire par SMS au|+114|-15|-17|Le 114 répond par SMS.
A||Une voiture accidentée ne brûle pas. Les blessés sont dedans.|+Je ne les déplace pas|-Je les sors vite|-Je les fais marcher|Je les déplace seulement en cas de danger immédiat.
P||Avant d'ouvrir ma portière, je|+regarde le rétroviseur et derrière moi|-ouvre vite|-klaxonne|Un cycliste peut arriver.
P||Pour ouvrir ma portière gauche, j'utilise ma main droite. Pourquoi ?|+Cela m'oblige à tourner la tête|-C'est plus rapide|-C'est plus joli|En tournant le corps, je vois derrière moi.
P||Avant de démarrer, je règle|+mon siège et mes rétroviseurs|-la musique en premier|-rien|Je règle tout à l'arrêt.
P||L'appui-tête est bien réglé quand son haut est|+au niveau du haut de ma tête|-au niveau de mon cou|-enlevé|Il protège le cou lors d'un choc arrière.
P||Dans ma voiture automatique, avant de sortir, je mets|+P|-D|-N|P bloque la voiture. J'ajoute le frein de stationnement.
P||Je quitte ma voiture. Je dois|+couper le moteur|+serrer le frein de stationnement|-laisser la clé dessus|-laisser les feux de route|La voiture ne doit pas pouvoir bouger ou être volée.
P||Je sors d'une place en marche arrière.|+Je recule très lentement en regardant partout|-Je recule vite|-Je regarde seulement la caméra|La caméra ne montre pas tout.
P||Les enfants descendent de la voiture|+côté trottoir|-côté route|-n'importe où|Le trottoir les protège de la circulation.
P||Je me gare dans une descente. En plus de P, je|+serre le frein et je tourne les roues vers le trottoir|-laisse sur N|-laisse le moteur allumé|Si la voiture bouge, le trottoir l'arrête.
P||Ma main sur le haut du volant, bras tendu, mon dos doit|+toucher le siège|-être penché en avant|-être de côté|Mon poignet arrive sur le haut du volant.
P||Je suis petite et très près du volant. Je dois|+reculer un peu : l'airbag a besoin de place|-me coller au volant|-enlever l'airbag|Je garde environ 25 centimètres au moins.
P||Avant de partir, je fais le tour de la voiture pour voir|+un enfant, un objet ou un pneu à plat|-la couleur|-rien d'utile|Un petit enfant derrière la voiture est invisible du siège.
P||Je pose mon téléphone|+rangé et silencieux avant de partir|-dans ma main|-sur mes genoux|Ainsi, je ne suis pas tentée.
M|@tableau|Un voyant rouge s'allume. Je|+m'arrête dès que possible en sécurité|-continue jusqu'au garage loin|-l'ignore|Rouge : danger.
M||Un voyant orange s'allume. Je|+fais vérifier rapidement|-m'arrête au milieu de la route|-ne fais rien pendant un an|Orange : attention, un contrôle est nécessaire.
M||Le voyant rouge de pression d'huile s'allume. Je|+coupe le moteur vite, en sécurité|-roule plus vite|-attends le soir|Sans huile, le moteur peut casser en peu de temps.
M||La profondeur minimale des rainures d'un pneu est|+1,6 millimètre|-1 centimètre|-5 centimètres|En dessous, le pneu évacue mal l'eau et il est interdit.
M||Je vérifie la pression des pneus|+à froid|+environ chaque mois|-après 200 kilomètres|-une seule fois dans la vie|Un pneu chaud donne une mesure trop haute.
M||Un pneu sous-gonflé|+peut éclater et use plus de carburant|-freine mieux|-dure plus longtemps|Il chauffe et s'abîme.
M||La pression des pneus est écrite|+dans la portière ou la notice|-sur le permis|-sur le pare-brise|Je cherche l'étiquette de la voiture.
M||Le moteur a trop chauffé. J'ouvre le bouchon du liquide de refroidissement|+jamais à chaud|-tout de suite|-moteur allumé|Le liquide brûlant peut jaillir.
M||L'ABS sert à|+garder la direction pendant un freinage fort|-rouler plus vite|-supprimer la distance de freinage|Avec l'ABS, j'appuie fort et je garde le pied sur le frein.
M||L'ESP aide à|+garder la trajectoire si la voiture dérape|-dépasser la limite|-se garer|Il ne supprime pas les lois de la physique : je reste prudente.
M||Le régulateur de vitesse est à éviter|+sous la pluie et en circulation dense|-sur autoroute vide|-par beau temps|Je dois pouvoir réagir tout de suite.
M||Mes essuie-glaces laissent des traces.|+Je change les balais|-Je roule sans|-Je conduis plus vite|Bien voir est essentiel.
M||Un feu de croisement est grillé.|+Je le fais changer rapidement|-J'allume les feux de route|-Ce n'est pas grave|On peut me confondre avec une moto.
M||Le premier contrôle technique d'une voiture neuve a lieu avant ses|+4 ans|-10 ans|-6 mois|Ensuite, c'est tous les 2 ans.
M||Une odeur de brûlé ou de la fumée vient du moteur. Je|+m'arrête, je coupe et je sors|-ouvre le capot|-continue|L'air peut faire grandir un feu : capot fermé.
S||La ceinture est obligatoire|+à l'avant et à l'arrière|-à l'avant seulement|-sur autoroute seulement|Tout le monde s'attache, même pour un petit trajet.
S||Mon passager de 15 ans n'est pas attaché. Qui est responsable ?|+Moi, la conductrice|-Lui|-Personne|Je suis responsable des passagers mineurs.
S||Un enfant de moins de 10 ans voyage en principe|+à l'arrière, dans un siège adapté|-à l'avant, sans siège|-sur les genoux|Le siège dépend de sa taille et de son poids.
S||Un bébé voyage dos à la route à l'avant. Je dois|+désactiver l'airbag passager|-l'attacher avec ma ceinture seule|-ouvrir la fenêtre|L'airbag peut le blesser gravement.
S||Le gilet de haute visibilité se range|+dans l'habitacle, à portée de main|-dans le coffre, sous les valises|-à la maison|Je l'enfile avant de sortir.
S||Je place le triangle, hors autoroute, à au moins|+30 mètres|-2 mètres|-500 mètres|Il doit se voir de loin, à environ 100 mètres.
S||Sur autoroute, je pose le triangle ?|+Non, c'est trop dangereux|-Oui, toujours|-Oui, au milieu de la voie|Je me mets derrière la glissière.
S||Un sac lourd posé sur la plage arrière|+peut devenir un projectile|-aide à freiner|-est obligatoire|En cas de choc, il part vers l'avant.
S||Je charge ma voiture. Les objets lourds vont|+en bas, contre le dossier|-sur le toit|-sur la plage arrière|La voiture reste plus stable.
S||Une femme enceinte place la ceinture|+sous le ventre et entre les seins|-sur le ventre|-derrière son dos|La ceinture reste obligatoire et protège les deux.
S||Avec une voiture très chargée|+le freinage est plus long|-la voiture freine mieux|-rien ne change|J'augmente aussi la pression des pneus selon la notice.
S||Un chien dans la voiture doit être|+attaché ou dans une caisse|-libre à l'avant|-sur mes genoux|Il peut me gêner ou être projeté.
S||Une charge dépasse à l'arrière de plus de 1 mètre. Je dois|+la signaler|-la peindre|-rouler de nuit|Au-delà de 3 mètres, c'est interdit. À l'avant, rien ne dépasse.
S||Je laisse un enfant seul dans la voiture au soleil.|+Jamais, même 5 minutes|-Oui, fenêtre entrouverte|-Oui, s'il dort|La chaleur monte très vite et peut tuer.
S||Dans la voiture, je dois avoir|+un gilet et un triangle|-une hache|-un vélo|Ces deux équipements sont obligatoires.
E||Pour consommer moins, je|+conduis en douceur et j'anticipe|-accélère fort puis je freine|-roule fenêtres ouvertes à 130|Une conduite souple use aussi moins les freins.
E||Des pneus mal gonflés font|+consommer plus|-consommer moins|-aucune différence|Je vérifie la pression chaque mois.
E||Un coffre de toit vide|+augmente la consommation|-la diminue|-n'a aucun effet|Je l'enlève quand je ne l'utilise pas.
E||Je suis arrêtée longtemps devant une école. Je|+coupe le moteur|-le laisse tourner|-accélère sur place|Moins de bruit, moins de pollution.
E||La climatisation|+augmente la consommation|-ne consomme rien|-nettoie l'air dehors|Je l'utilise avec modération.
E||Pour un trajet de 1 kilomètre, le plus écologique est|+la marche ou le vélo|-la voiture seule|-la voiture à deux|Un moteur froid consomme et pollue plus.
E||Partager sa voiture avec d'autres pour un trajet, c'est|+le covoiturage|-le stationnement|-le remorquage|Moins de voitures, moins de pollution.
E||Je jette une bouteille par la fenêtre.|+C'est interdit et dangereux|-C'est autorisé à la campagne|-C'est autorisé la nuit|Les déchets polluent et peuvent provoquer un accident ou un feu.
E||L'huile de vidange usagée va|+en déchèterie ou au garage|-dans l'évier|-dans la nature|Un litre pollue une très grande quantité d'eau.
E||La vignette Crit'Air indique|+le niveau de pollution du véhicule|-l'assurance|-la vitesse maximale|Elle peut être demandée dans certaines villes ou lors d'un pic de pollution.
E||Rouler à 110 au lieu de 130 sur autoroute|+fait baisser la consommation|-l'augmente|-ne change rien|L'air résiste beaucoup plus à grande vitesse.
E||Avec une voiture électrique ou hybride, ralentir en levant le pied|+recharge un peu la batterie|-vide la batterie|-abîme le moteur|C'est le freinage régénératif.
E||En ville, une voiture électrique à faible vitesse est|+très silencieuse, donc j'attire moins l'attention|-toujours entendue|-interdite|Je fais très attention aux piétons.
E||Un pic de pollution est annoncé. Je|+roule moins vite ou je prends les transports|-roule plus vite pour finir|-laisse le moteur allumé|Les limites de vitesse peuvent être abaissées.
E||Klaxonner en ville est|+réservé au danger immédiat|-autorisé pour saluer|-obligatoire aux feux|Le bruit est aussi une pollution.
`;
const HASH = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const TIRE = (g, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { g = (g * 1103515245 + 12345) & 0x7fffffff; const j = g % (i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const cap = s => s[0].toUpperCase() + s.slice(1);
// Banque unique : { id, t (thème), v (visuel), c (contexte), q, r: [[texte, 0|1]], ex, m (plusieurs réponses) }
const BANQUE = (() => {
  const B = [];
  TXT.trim().split('\n').forEach((l, i) => { const p = l.split('|'), [t, v, q] = p, ex = p.at(-1), r = p.slice(3, -1).map(x => [cap(x.slice(1)), x[0] === '+' ? 1 : 0]); B.push({ id: 't' + HASH(t + v + q).toString(36), t, v: v === '@tableau' ? 'dessin:temoins' : v[0] === '@' ? 'img/' + v.slice(1) + '.jpg' : v[0] === '#' ? '#' + v.slice(1) : '', c: '', q, r, ex, m: r.filter(x => x[1]).length > 1 }); });
  const TH = { partage: 'U', priorites: 'L', vitesse: 'C', voir: 'C', autoroute: 'R', vehicule: 'P', urgence: 'A' }, TL = { 'u-pneu': 'C', 'u-aqua': 'R', 'u-sanglier': 'R', 'u-contresens': 'C', 'u-niveau': 'L', 'u-niveau-bloque': 'L', 'u-objet': 'C', 'u-panne': 'S', 'u-incendie': 'S', 'u-tunnel': 'R', embouteillage: 'L', sortie: 'L', fatigue: 'C', 'v-insertion': 'L', depasse: 'L', nuit: 'R', 'v-nuit': 'R', brouillard: 'R', creneau: 'P', stationnement: 'U', rampe: 'M' };
  for (const s of SITUATIONS) s.et.forEach((e, k) => { if (s.video && k) return; B.push({ id: 's' + k + s.id, t: TL[s.id] || TH[s.m], v: s.video ? `img/v-${s.video}.jpg` : `img/${s.img}.jpg`, c: k ? '' : s.ctx, q: e.q, r: e.r.map(x => [x[0], x[1] ? 1 : 0]), ex: [].concat(e.ex).join(' ') }); });
  PANNEAUX.forEach(p => { const a = TIRE(HASH(p.c), PANNEAUX.filter(x => x.f === p.f && x.n !== p.n)).slice(0, 2); B.push({ id: 'p' + p.c, t: 'L', pan: 1, v: '#' + p.c, c: '', q: 'Que veut dire ce panneau ?', r: [[p.n, 1], [a[0].n, 0], [a[1].n, 0]], ex: p.e }); });
  return B;
})();
const QI = Object.fromEntries(BANQUE.map(q => [q.id, q]));
