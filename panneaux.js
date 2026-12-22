// Panneaux dessinés en SVG. [code, famille, nom, explication, dessin]
const PF = {
  tri: d => `<path d="M50 9L95 88H5z" fill="#fff" stroke="#c8101f" stroke-width="9" stroke-linejoin="round"/>${d}`,
  triJ: d => `<path d="M50 9L95 88H5z" fill="#ffd21f" stroke="#c8101f" stroke-width="9" stroke-linejoin="round"/>${d}`,
  int: d => `<circle cx="50" cy="50" r="42" fill="#fff" stroke="#c8101f" stroke-width="11"/>${d}`,
  obl: d => `<circle cx="50" cy="50" r="47" fill="#1553b5" stroke="#fff" stroke-width="2"/>${d}`,
  car: d => `<rect x="4" y="4" width="92" height="92" rx="7" fill="#1553b5" stroke="#fff" stroke-width="2"/>${d}`,
  rec: d => `<rect x="4" y="26" width="92" height="48" rx="5" ${d}`
};
const K1 = '#111', PT = (x, y, s, t, f = K1) => `<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${s}" text-anchor="middle" fill="${f}" letter-spacing="0" word-spacing="0">${t}</text>`;
const G = (x, y, s, d) => `<g transform="translate(${x} ${y}) scale(${s})">${d}</g>`;
const TR = (d, c = K1, w = 7) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="butt" stroke-linejoin="round"/>`;
// pictogrammes centrés sur 0,0, environ 40 de haut
const PI = {
  homme: c => `<g fill="none" stroke="${c}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="1" cy="-17" r="3" fill="${c}" stroke-width="4"/><path d="M0-8L-2 5L-9 20M-2 5L6 11L8 20M0-7L9 1M0-7L-9 0"/></g>`,
  enfants: c => `<g transform="translate(-8 0)">${PI.homme(c)}</g><g transform="translate(12 5) scale(.75)">${PI.homme(c)}</g>`,
  velo: c => `<g fill="none" stroke="${c}" stroke-width="3.6"><circle cx="-13" cy="7" r="9"/><circle cx="13" cy="7" r="9"/><path d="M-13 7L-6-8H8L13 7M-6-8L1 7L8-8M1 7H-13M8-8L6-13H12M-9-12H-2"/></g>`,
  auto: c => `<path d="M-15 12V0L-10-11H10L15 0V12H9V7H-9V12z" fill="${c}"/><path d="M-9-1L-6.500-7H6.500L9-1z" fill="#fff"/>`,
  camion: c => `<path d="M-23-12H6V9H-23zM8-5H16L22 2V9H8z" fill="${c}"/><circle cx="-14" cy="11" r="4.500" fill="${c}" stroke="#fff" stroke-width="1.500"/><circle cx="14" cy="11" r="4.500" fill="${c}" stroke="#fff" stroke-width="1.500"/>`,
  cerf: c => `<path d="M-19 1L-15-5L4-7L9-16L17-13L14-9L10-1L14 9L10 9L5 3L-9 4L-16 17L-19 15L-14 4zM6 2L18 7L16 10L4 5zM-9 3L-22 11L-24 8L-14 1z" fill="${c}"/><path d="M11-15L8-23M9-20L4-22M13-15L18-23M16-20L21-21" stroke="${c}" stroke-width="2.200" fill="none"/>`,
  bus: c => `<rect x="-20" y="-11" width="40" height="20" rx="3" fill="${c}"/><path d="M-16-7h7v7h-7zM-6-7h7v7h-7zM4-7h7v7H4z" fill="#1553b5"/><circle cx="-11" cy="10" r="4.500" fill="${c}"/><circle cx="11" cy="10" r="4.500" fill="${c}"/>`,
  train: c => `<path d="M-20 10H20V-2H6V-14H14V-18H-4V-14H0V-2H-8V-12H-14V-2H-20z" fill="${c}"/><circle cx="-12" cy="13" r="5" fill="${c}"/><circle cx="0" cy="13" r="5" fill="${c}"/><circle cx="12" cy="13" r="5" fill="${c}"/>`
};
const FL = (r, c = '#fff', s = 1) => `<g transform="translate(50 50) rotate(${r}) scale(${s})"><path d="M-6 30V-6H-19L0-32L19-6H6V30z" fill="${c}"/></g>`;
const FC = { danger: 'Danger', priorite: 'Priorité', interdit: 'Interdiction', obligation: 'Obligation', info: 'Indication' };
const FD = { danger: 'Triangle rouge : attention, danger. Je ralentis.', priorite: 'Ces panneaux disent qui passe en premier.', interdit: 'Rond rouge : c’est interdit.', obligation: 'Rond bleu : c’est obligatoire.', info: 'Carré ou rectangle : une information utile.' };
const PANNEAUX = [
  ['A1a', 'danger', 'Virage à droite', 'La route tourne à droite. Je ralentis avant le virage.', PF.tri(TR('M42 80V62Q42 50 58 46L62 38', K1, 9) + '<path d="M54 40L70 30L70 48z"/>')],
  ['A1b', 'danger', 'Virage à gauche', 'La route tourne à gauche. Je ralentis avant le virage.', PF.tri(TR('M58 80V62Q58 50 42 46L38 38', K1, 9) + '<path d="M46 40L30 30L30 48z"/>')],
  ['A1c', 'danger', 'Plusieurs virages', 'Plusieurs virages se suivent. Le premier est à droite.', PF.tri(TR('M42 81V72Q42 66 52 62Q60 58 54 52Q44 47 50 36', K1, 8))],
  ['A2a', 'danger', 'Cassis ou dos-d’âne', 'La route a des bosses ou des creux. Je ralentis.', PF.tri('<path d="M22 78V70Q30 70 34 62Q39 54 44 62Q50 72 56 62Q61 54 66 62Q70 70 78 70V78z"/>')],
  ['A2b', 'danger', 'Ralentisseur', 'Un ralentisseur arrive. Je roule à 30 maximum.', PF.tri('<path d="M22 78V71H30Q50 46 70 71H78V78z"/>')],
  ['A3', 'danger', 'Route plus étroite', 'La route devient plus étroite. Je serre à droite.', PF.tri(TR('M34 80V66L42 54V38M66 80V66L58 54V38', K1, 7))],
  ['A4', 'danger', 'Route glissante', 'La route peut glisser. Je ralentis et je freine doucement.', PF.tri(G(50, 48, .78, PI.auto(K1)) + TR('M40 82Q52 76 42 70Q36 65 44 61M58 82Q70 76 60 70Q54 65 62 61', K1, 4))],
  ['A7', 'danger', 'Passage à niveau avec barrières', 'Une voie ferrée arrive. Il y a des barrières. Je me prépare à m’arrêter.', PF.tri(TR('M28 58H72M28 72H72M32 50V80M44 50V80M56 50V80M68 50V80', K1, 5))],
  ['A8', 'danger', 'Passage à niveau sans barrière', 'Une voie ferrée arrive, sans barrière. Je regarde et j’écoute.', PF.tri(G(50, 62, .95, PI.train(K1)))],
  ['A13a', 'danger', 'Endroit fréquenté par des enfants', 'Une école ou un parc est proche. Un enfant peut courir.', PF.tri(G(48, 60, .95, PI.enfants(K1)))],
  ['A13b', 'danger', 'Passage piéton annoncé', 'Un passage piéton arrive. Je ralentis et je regarde les trottoirs.', PF.tri(G(50, 57, .82, PI.homme(K1)) + '<path d="M26 82l5-7h6l-5 7zM38 82l4-7h6l-3 7zM51 82l0-7h6l2 7zM64 82l-3-7h6l5 7z"/>')],
  ['A14', 'danger', 'Autre danger', 'Un danger différent arrive. Un petit panneau dessous explique souvent lequel.', PF.tri('<path d="M44 34H56L53 64H47z"/><circle cx="50" cy="74" r="5.500"/>')],
  ['A15b', 'danger', 'Animaux sauvages', 'Des animaux sauvages traversent ici, surtout la nuit. Je ralentis.', PF.tri(G(51, 63, .95, PI.cerf(K1)))],
  ['A16', 'danger', 'Descente dangereuse', 'La descente est forte. J’utilise le frein moteur.', PF.tri('<path d="M24 58L76 80H24z"/>' + PT(56, 58, 17, '10%'))],
  ['A17', 'danger', 'Feux tricolores annoncés', 'Un feu arrive. Je me prépare à m’arrêter.', PF.tri('<rect x="40" y="34" width="20" height="46" rx="5"/><circle cx="50" cy="43" r="5.500" fill="#d3202a"/><circle cx="50" cy="57" r="5.500" fill="#ffb000"/><circle cx="50" cy="71" r="5.500" fill="#1fa04a"/>')],
  ['A18', 'danger', 'Circulation dans les deux sens', 'Des voitures arrivent maintenant en face. Je reste bien à droite.', PF.tri('<path d="M37 40V64H30L41 80L52 64H45V40zM55 80V56H48L59 40L70 56H63V80z" transform="translate(0 1)"/>')],
  ['A19', 'danger', 'Chutes de pierres', 'Des pierres peuvent être sur la route. Je regarde loin devant.', PF.tri('<path d="M28 80L30 50L38 44L40 56L46 60L48 80z"/><circle cx="56" cy="58" r="4"/><circle cx="62" cy="68" r="5"/><circle cx="56" cy="76" r="4"/><circle cx="70" cy="78" r="4"/>')],
  ['A21', 'danger', 'Cyclistes', 'Des cyclistes traversent ou arrivent par la droite ou la gauche.', PF.tri(G(50, 64, .95, PI.velo(K1)))],
  ['A24', 'danger', 'Vent de côté', 'Le vent peut pousser la voiture. Je tiens bien le volant.', PF.tri(TR('M32 82V44', K1, 5) + '<path d="M33 44L72 50V60L33 62z"/><path d="M44 46v15M56 48v13" stroke="#fff" stroke-width="4"/>')],
  ['AK5', 'danger', 'Travaux', 'Des travaux sont sur la route. Fond jaune : panneau temporaire. Je ralentis.', PF.triJ(G(44, 58, .85, PI.homme(K1)) + TR('M50 58L66 70', K1, 4) + '<path d="M58 81Q67 62 78 81z"/>')],

  ['AB4', 'priorite', 'Stop', 'Je m’arrête toujours. Je laisse passer à droite et à gauche.', '<path d="M31 4h38l27 27v38L69 96H31L4 69V31z" fill="#c8101f" stroke="#fff" stroke-width="2"/>' + PT(50, 60, 28, 'STOP', '#fff')],
  ['AB3a', 'priorite', 'Cédez le passage', 'Je ralentis et je laisse passer. Je m’arrête s’il le faut.', '<path d="M7 12h86L50 90z" fill="#fff" stroke="#c8101f" stroke-width="11" stroke-linejoin="round"/>'],
  ['AB1', 'priorite', 'Priorité à droite', 'À la prochaine intersection, je laisse passer à droite.', PF.tri(TR('M37 46L63 76M63 46L37 76', K1, 9))],
  ['AB2', 'priorite', 'Je suis prioritaire à la prochaine intersection', 'À la prochaine intersection seulement, je passe en premier.', PF.tri('<path d="M45 81V50H39L50 34L61 50H55V81z"/><path d="M32 62H68V67H32z"/>')],
  ['AB6', 'priorite', 'Route prioritaire', 'Je suis prioritaire à toutes les intersections de cette route.', '<path d="M50 3l47 47-47 47L3 50z" fill="#fff" stroke="#333" stroke-width="1.500"/><path d="M50 20l30 30-30 30-30-30z" fill="#ffc400"/>'],
  ['AB7', 'priorite', 'Fin de route prioritaire', 'Je ne suis plus prioritaire. Je fais attention à droite.', '<path d="M50 3l47 47-47 47L3 50z" fill="#fff" stroke="#333" stroke-width="1.500"/><path d="M50 20l30 30-30 30-30-30z" fill="#ffc400"/><path d="M78 22L22 78" stroke="#111" stroke-width="7"/>'],
  ['AB25', 'priorite', 'Giratoire annoncé', 'Un giratoire arrive. Je laisserai passer les voitures de l’anneau.', PF.tri('<g fill="none" stroke="#111" stroke-width="5.500"><path d="M39 52A15 15 0 0 1 61 52M66 63A15 15 0 0 1 55 78M45 78A15 15 0 0 1 34 63"/></g><path d="M33 57l1-13 11 7zM68 55l4 12-13-2zM54 84l-10-7 11-6z" transform="translate(0 .5)"/>')],
  ['B15', 'priorite', 'Je cède le passage en face', 'La route est étroite. La flèche rouge, c’est moi : je laisse passer en face.', PF.int('<path d="M34 28V54H27L38 70L49 54H42V28z" fill="#111"/><path d="M58 72V46H51L62 30L73 46H66V72z" fill="#c8101f"/>')],
  ['C18', 'priorite', 'Je passe avant en face', 'La route est étroite. La flèche blanche, c’est moi : je passe en premier.', PF.car('<path d="M58 80V44H49L64 20L79 44H70V80z" fill="#fff"/><path d="M28 26V54H20L33 74L46 54H38V26z" fill="#e02b2b"/>')],

  ['B1', 'interdit', 'Sens interdit', 'Je ne peux pas entrer dans cette rue. Les voitures arrivent en face.', '<circle cx="50" cy="50" r="47" fill="#c8101f" stroke="#fff" stroke-width="2"/><rect x="16" y="41" width="68" height="18" fill="#fff"/>'],
  ['B0', 'interdit', 'Circulation interdite', 'Aucun véhicule ne peut entrer, dans les deux sens.', PF.int('')],
  ['B2a', 'interdit', 'Interdit de tourner à gauche', 'Je ne tourne pas à gauche à la prochaine intersection.', PF.int(TR('M60 74V54Q60 44 50 44H40', K1, 9) + '<path d="M42 30V58L24 44z"/>' + TR('M21 21L79 79', '#c8101f', 9))],
  ['B2b', 'interdit', 'Interdit de tourner à droite', 'Je ne tourne pas à droite à la prochaine intersection.', PF.int(TR('M40 74V54Q40 44 50 44H60', K1, 9) + '<path d="M58 30V58L76 44z"/>' + TR('M79 21L21 79', '#c8101f', 9))],
  ['B2c', 'interdit', 'Demi-tour interdit', 'Je ne fais pas demi-tour.', PF.int(TR('M64 74V46Q64 32 51 32Q38 32 38 46V54', K1, 8) + '<path d="M25 52H51L38 70z"/>' + TR('M21 21L79 79', '#c8101f', 9))],
  ['B3', 'interdit', 'Interdit de dépasser', 'Je ne dépasse pas les véhicules à moteur, sauf les deux-roues sans side-car.', PF.int(G(34, 52, .8, PI.auto('#c8101f')) + G(66, 52, .8, PI.auto(K1)))],
  ['B14-50', 'interdit', 'Vitesse maximale 50', 'Je ne dépasse pas 50.', PF.int(PT(50, 65, 42, '50'))],
  ['B14-30', 'interdit', 'Vitesse maximale 30', 'Je ne dépasse pas 30.', PF.int(PT(50, 65, 42, '30'))],
  ['B6a1', 'interdit', 'Stationnement interdit', 'Je ne me gare pas ici. Je peux m’arrêter très peu de temps.', '<circle cx="50" cy="50" r="42" fill="#1553b5" stroke="#c8101f" stroke-width="11"/>' + TR('M21 21L79 79', '#c8101f', 10)],
  ['B6d', 'interdit', 'Arrêt et stationnement interdits', 'Je ne m’arrête pas du tout ici.', '<circle cx="50" cy="50" r="42" fill="#1553b5" stroke="#c8101f" stroke-width="11"/>' + TR('M21 21L79 79M79 21L21 79', '#c8101f', 10)],
  ['B8', 'interdit', 'Interdit aux camions', 'Les véhicules de marchandises ne passent pas. Ma voiture peut passer.', PF.int(G(50, 50, 1.080, PI.camion(K1)))],
  ['B9a', 'interdit', 'Interdit aux piétons', 'Les piétons ne passent pas ici.', PF.int(G(50, 50, 1.250, PI.homme(K1)))],
  ['B9b', 'interdit', 'Interdit aux vélos', 'Les vélos ne passent pas ici.', PF.int(G(50, 48, 1.200, PI.velo(K1)))],
  ['B12', 'interdit', 'Hauteur limitée', 'Un véhicule plus haut que 3 mètres 50 ne passe pas.', PF.int(PT(50, 58, 24, '3,5 m') + '<path d="M41 17H59L50 30zM41 83H59L50 70z"/>')],
  ['B31', 'interdit', 'Fin des interdictions', 'Les interdictions d’avant sont terminées. Je reprends les règles normales.', '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#111" stroke-width="2.500"/><path d="M70 16L16 70M77 21L21 77M84 30L30 84" stroke="#111" stroke-width="3.500"/>'],
  ['B33', 'interdit', 'Fin de limitation à 50', 'La limite de 50 est terminée. Je respecte la limite normale de la route.', '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#111" stroke-width="2.500"/>' + PT(50, 65, 42, '50', '#777') + '<path d="M78 20L20 78" stroke="#111" stroke-width="5"/>'],

  ['B21b', 'obligation', 'Tout droit obligatoire', 'À la prochaine intersection, je continue tout droit.', PF.obl(FL(0))],
  ['B21-1', 'obligation', 'Tourner à droite avant le panneau', 'Je tourne à droite avant le panneau.', PF.obl(FL(90))],
  ['B21-2', 'obligation', 'Tourner à gauche avant le panneau', 'Je tourne à gauche avant le panneau.', PF.obl(FL(-90))],
  ['B21a1', 'obligation', 'Passer à droite', 'Je contourne l’obstacle par la droite.', PF.obl(FL(135))],
  ['B22a', 'obligation', 'Piste pour les vélos', 'Cette piste est obligatoire pour les vélos. Je n’y roule pas en voiture.', PF.obl(G(50, 48, 1.450, PI.velo('#fff')))],
  ['B22b', 'obligation', 'Chemin pour les piétons', 'Ce chemin est obligatoire pour les piétons. Je n’y roule pas.', PF.obl(G(50, 50, 1.450, PI.homme('#fff')))],
  ['B25', 'obligation', 'Vitesse minimale 30', 'Je roule au moins à 30, si c’est possible sans danger.', PF.obl(PT(50, 66, 44, '30', '#fff'))],
  ['B26', 'obligation', 'Chaînes à neige', 'La route est enneigée. Je dois avoir des chaînes ou un équipement autorisé.', PF.obl('<circle cx="50" cy="50" r="27" fill="none" stroke="#fff" stroke-width="12"/><path d="M50 18V30M50 70V82M18 50H30M70 50H82M27 27L36 36M64 64L73 73M73 27L64 36M36 64L27 73" stroke="#1553b5" stroke-width="5"/>')],
  ['B27a', 'obligation', 'Voie de bus', 'Cette voie est réservée aux bus. Je n’y roule pas.', PF.obl(G(50, 48, 1.500, PI.bus('#fff')))],

  ['C20a', 'info', 'Passage piéton', 'Le passage piéton est ici. Je laisse passer les piétons.', PF.car('<path d="M50 14L88 82H12z" fill="#fff"/>' + G(50, 54, .85, PI.homme(K1)) + '<path d="M24 79l4-6h6l-4 6zM38 79l3-6h6l-2 6zM53 79l0-6h6l2 6zM67 79l-3-6h6l5 6z"/>')],
  ['C1a', 'info', 'Parking', 'Je peux me garer ici.', PF.car(PT(50, 78, 80, 'P', '#fff'))],
  ['C12', 'info', 'Sens unique', 'Toutes les voitures vont dans le même sens.', PF.car(FL(0, '#fff', 1.150))],
  ['C13a', 'info', 'Impasse', 'La rue n’a pas de sortie au bout.', PF.car('<path d="M43 86V36H57V86z" fill="#fff"/><rect x="24" y="18" width="52" height="19" fill="#d3202a" stroke="#fff" stroke-width="3"/>')],
  ['C27', 'info', 'Ralentisseur, ici', 'Le ralentisseur est ici. Je roule à 30 maximum.', PF.car('<path d="M50 14L88 82H12z" fill="#fff"/><path d="M26 76V70H34Q50 46 66 70H74V76z"/>')],
  ['B30', 'info', 'Zone 30', 'J’entre dans une zone à 30. Les piétons et les vélos sont nombreux.', '<rect x="8" y="3" width="84" height="94" rx="5" fill="#fff" stroke="#333" stroke-width="1.500"/><circle cx="50" cy="40" r="26" fill="#fff" stroke="#c8101f" stroke-width="8"/>' + PT(50, 50, 28, '30') + PT(50, 88, 19, 'ZONE')],
  ['B52', 'info', 'Zone de rencontre', 'Les piétons sont prioritaires partout. Je roule à 20 maximum.', PF.car(G(28, 34, .85, PI.homme('#fff')) + G(70, 38, .85, PI.velo('#fff')) + G(66, 74, .85, '<path d="M-15 12V0L-10-11H10L15 0V12H9V7H-9V12z" fill="#fff"/><path d="M-9-1L-6.5-7H6.5L9-1z" fill="#1553b5"/>') + '<circle cx="27" cy="74" r="12" fill="#fff" stroke="#c8101f" stroke-width="4"/>' + PT(27, 79, 13, '20'))],
  ['C207', 'info', 'Autoroute', 'L’autoroute commence. 130 maximum, et 110 en permis probatoire.', PF.car('<path d="M37 88L44 18H49V88zM63 88L56 18H51V88z" fill="#fff"/><path d="M16 40H84" stroke="#fff" stroke-width="7"/><path d="M22 40V52M78 40V52" stroke="#fff" stroke-width="6"/>')],
  ['C208', 'info', 'Fin d’autoroute', 'L’autoroute est terminée. Je ralentis.', PF.car('<path d="M37 88L44 18H49V88zM63 88L56 18H51V88z" fill="#fff"/><path d="M16 40H84" stroke="#fff" stroke-width="7"/><path d="M22 40V52M78 40V52" stroke="#fff" stroke-width="6"/>' + TR('M88 12L12 88', '#d3202a', 8))],
  ['C107', 'info', 'Route pour automobiles', 'Route rapide réservée aux véhicules à moteur. Pas de piéton, pas de vélo.', PF.car(G(50, 50, 2, PI.auto('#fff').replace(/fill="#fff"\/>$/, 'fill="#1553b5"/>')))],
  ['CE2a', 'info', 'Borne d’appel d’urgence', 'Ici, je peux appeler les secours.', PF.car('<rect x="16" y="16" width="68" height="68" fill="#fff"/>' + PT(50, 46, 25, 'SOS', '#c8101f') + '<path d="M28 62Q50 48 72 62V70H60V63Q50 59 40 63V70H28z"/>')],
  ['CE15', 'info', 'Station-service', 'Je peux faire le plein ici.', PF.car('<rect x="16" y="16" width="68" height="68" fill="#fff"/><path d="M32 76V28Q32 24 36 24H52Q56 24 56 28V76zM37 30V44H51V30z" fill-rule="evenodd"/>' + TR('M56 52H62V66Q62 71 66 71Q70 71 70 66V42L62 33', K1, 4))],
  ['EB10', 'info', 'Entrée de ville', 'J’entre en agglomération. 50 maximum, sauf autre panneau.', '<rect x="3" y="27" width="94" height="46" rx="5" fill="#fff" stroke="#c8101f" stroke-width="6"/>' + PT(50, 57, 21, 'VILLE')],
  ['EB20', 'info', 'Sortie de ville', 'Je sors de l’agglomération. La limite change.', '<rect x="3" y="27" width="94" height="46" rx="5" fill="#fff" stroke="#333" stroke-width="2.500"/>' + PT(50, 57, 21, 'VILLE') + TR('M94 30L6 70', '#c8101f', 6)]
].map(([c, f, n, e, d]) => ({ c, f, n, e, d }));
const pan = (p, t = '') => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${t}">${p.d}</svg>`;
