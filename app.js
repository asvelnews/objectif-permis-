'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#contenu'), L = id => LECONS.find(x => x.id === id), SI = id => SITUATIONS.find(x => x.id === id), MO = id => MODULES.find(x => x.id === id);
const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const HP = ic('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>');
const dire = s => { $('#etat').textContent = ''; setTimeout(() => $('#etat').textContent = s, 30); };

/* ---------- sauvegarde : navigateur, puis compte si disponible ---------- */
const CLE = 'objectif-permis-v1';
const vide = () => ({ lecons: {}, situ: {}, signes: {}, q: {}, jours: {}, tests: [], series: [], dernier: null, prefs: {} });
let P = vide();
const DEF = { police: 'Lexend', taille: 18, espace: 1, fond: 'blanc', regle: false, focus: false, vitesse: 1, voix: 'auto', autolire: false };
let distant = null, attente;
function fusion(a, b) { // garde, élément par élément, le plus récent
  const o = vide(); for (const k of ['lecons', 'situ', 'signes', 'q', 'jours']) for (const s of [a[k] || {}, b[k] || {}]) for (const i in s) if (!o[k][i] || (s[i].t || 0) > (o[k][i].t || 0)) o[k][i] = s[i];
  const vt = new Set(); o.tests = [...(a.tests || []), ...(b.tests || [])].filter(x => !vt.has(x.t) && vt.add(x.t)).sort((x, y) => x.t - y.t).slice(-60); o.exam = (a.maj || 0) >= (b.maj || 0) ? a.exam : b.exam; o.maj = Math.max(a.maj || 0, b.maj || 0);
  const vus = new Set(); o.series = [...(a.series || []), ...(b.series || [])].filter(x => !vus.has(x.t) && vus.add(x.t)).sort((x, y) => x.t - y.t).slice(-40);
  o.dernier = ((a.dernier?.t || 0) >= (b.dernier?.t || 0) ? a : b).dernier || null; o.prefs = (a.prefs?.t || 0) >= (b.prefs?.t || 0) ? a.prefs || {} : b.prefs || {}; return o;
}
try { P = { ...vide(), ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch { }
const pref = k => P.prefs[k] ?? DEF[k];
function sauver() {
  P.maj = Date.now();
  try { localStorage.setItem(CLE, JSON.stringify(P)); } catch { }
  if (distant) { clearTimeout(attente); attente = setTimeout(envoyer, 900); }
}
let envoi = Promise.resolve();
function envoyer() { envoi = envoi.then(() => distant.set({ json: JSON.stringify(P), t: Date.now() })).catch(() => { }); }
addEventListener('pagehide', () => { if (distant && attente) envoyer(); });
(async () => {
  try {
    if (!window.claude?.use) return; const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return; const doc = db.collection('data/users/' + id).doc('progression'); const s = await doc.get();
    if (s.metadata?.fromCache && !s.exists) return;
    if (s.exists) { const avant = JSON.stringify(P); P = fusion(P, JSON.parse(s.data().json)); distant = doc; if (JSON.stringify(P) !== avant) { sauver(); confort(); if (['accueil', 'suivi', 'cours', 'situations', ''].includes(location.hash.slice(1))) aller(); } } else { distant = doc; sauver(); }
  } catch { }
})();

/* ---------- confort de lecture ---------- */
function confort() {
  const r = document.documentElement, s = r.style; r.dataset.fond = pref('fond');
  s.setProperty('--police', `"${pref('police')}"`); s.setProperty('--t', pref('taille') + 'px');
  const e = [[0, 0, 1.55], ['.02em', '.08em', 1.7], ['.07em', '.22em', 2]][pref('espace')]; s.setProperty('--esp', e[0]); s.setProperty('--mot', e[1]); s.setProperty('--il', e[2]);
  $('#regle').hidden = !pref('regle'); document.body.classList.toggle('focus', pref('focus') && /^(lecon|situation|serie|panneaux|duel)-/.test(location.hash.slice(1)));
}
addEventListener('pointermove', e => { if (pref('regle')) $('#regle').style.top = (e.clientY - 34) + 'px'; });
const REGL = [
  ['police', 'Police', [['Lexend', 'Lexend'], ['Atkinson Hyperlegible', 'Atkinson'], ['OpenDyslexic', 'OpenDyslexic'], ['Verdana', 'Verdana']]],
  ['taille', 'Taille du texte', [[16, 'Petite'], [18, 'Moyenne'], [21, 'Grande'], [25, 'Très grande']]],
  ['espace', 'Espace entre les lettres et les lignes', [[0, 'Normal'], [1, 'Aéré'], [2, 'Très aéré']]],
  ['fond', 'Couleur du fond', [['blanc', 'Blanc'], ['creme', 'Crème'], ['bleu', 'Bleu clair'], ['nuit', 'Sombre']]],
  ['regle', 'Règle de lecture (suit la souris ou le doigt)', [[false, 'Non'], [true, 'Oui']]],
  ['focus', 'Mode concentration : cacher le menu pendant un exercice', [[false, 'Non'], [true, 'Oui']]],
  ['autolire', 'Lire les textes automatiquement', [[false, 'Non'], [true, 'Oui']]],
  ['voix', 'Voix', [['auto', 'Automatique'], ['appareil', 'Voix de mon appareil']]]
];
function dessineConfort() {
  $('#confort').innerHTML = `<div class="dt"><h2 id="ct">Mon confort</h2><button type="button" id="fermer">Fermer</button></div><div class="dc"><p>Tout change tout de suite. Tes choix sont gardés.</p>${REGL.map(([k, n, o], i) => `<fieldset><legend>${n}</legend><div class="choix">${o.map(([v, t], j) => `<button type="button" data-r="${i}-${j}" aria-pressed="${pref(k) === v}"${k === 'police' ? ` style="font-family:'${v}',Verdana,sans-serif"` : ''}>${t}</button>`).join('')}</div></fieldset>`).join('')}</div>`;
}
$('#ouvre').onclick = () => { dessineConfort(); $('#confort').showModal(); };
$('#confort').onclick = e => {
  if (e.target.id === 'fermer' || e.target === $('#confort')) return $('#confort').close();
  const b = e.target.closest('[data-r]'); if (!b) return; const [i, j] = b.dataset.r.split('-'); P.prefs = { ...P.prefs, [REGL[i][0]]: REGL[i][2][j][0], t: Date.now() };
  sauver(); confort(); $$('[data-r^="' + i + '-"]').forEach(x => x.setAttribute('aria-pressed', x === b));
};

/* ---------- lecture audio, phrase par phrase ---------- */
let tts = null; (async () => { try { tts = await window.claude?.use?.('tts') || null; } catch { } })();
const VOIX = {
  l: [], i: 0, etat: 'stop', jeton: 0, moteur: '',
  charger(l) { this.stop(); this.l = l; this.i = 0; },
  jouer(l, i = 0) { this.stop(true); if (l) this.l = l; this.i = i; this.suite(); },
  async suite() {
    const j = ++this.jeton; this.etat = 'lit';
    while (this.i < this.l.length) {
      const x = this.l[this.i]; this.dessine(); $$('.ph.on').forEach(e => e.classList.remove('on')); if (x.el?.isConnected) { x.el.classList.add('on'); }
      let ok = false; try { ok = await this.phrase(x.t); } catch { } if (j !== this.jeton) return;
      if (!ok) { this.stop(); return dire("La voix n'est pas disponible sur cet appareil."), this.panne(); }
      if (this.uneSeule) { this.etat = 'attend'; this.dessine(); return; } this.i++; await new Promise(r => setTimeout(r, 260)); if (j !== this.jeton) return;
    } this.i = 0; this.etat = 'fini'; $$('.ph.on').forEach(e => e.classList.remove('on')); this.dessine();
  },
  async phrase(t) {
    if (tts && pref('voix') !== 'appareil') { this.moteur = 'c'; try { await tts.speak(t, { language: 'fr', rate: Math.max(.7, Math.min(1.5, pref('vitesse'))) }); return true; } catch (e) { if (['viewer_stopped', 'stopped', 'replaced', 'aborted', 'cancelled'].includes(e?.code)) return this.etat !== 'lit' || true; } }
    if (!('speechSynthesis' in window)) return false; this.moteur = 'a';
    return new Promise(r => { const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = pref('vitesse'); const v = speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang)); u.voice = v.find(v => v.lang === 'fr-FR' && v.localService) || v[0] || null; let parti = false; u.onstart = () => parti = true; u.onend = () => r(true); u.onerror = e => r(['canceled', 'interrupted'].includes(e.error)); this.u = u; speechSynthesis.speak(u); setTimeout(() => { if (!parti && !speechSynthesis.speaking && !speechSynthesis.pending) r(false); }, 4000); });
  },
  taire() { this.jeton++; try { tts?.stop(); } catch { } try { speechSynthesis.cancel(); } catch { } },
  // Pause : la voix s'arrête ; Reprendre relit la phrase en cours depuis le début.
  pause() { this.taire(); this.etat = 'pause'; this.dessine(); },
  stop(garde) { this.taire(); this.etat = 'stop'; this.i = 0; $$('.ph.on').forEach(e => e.classList.remove('on')); if (!garde) $('#lecteur').hidden = true; },
  va(d) { this.taire(); this.i = Math.max(0, Math.min(this.l.length - 1, this.i + d)); this.suite(); },
  panne() { $('#lecteur').hidden = false; $('#lecteur').innerHTML = `<b>La voix n'est pas disponible sur cet appareil.</b><button type="button" data-a="stop">Fermer</button>`; },
  dessine() {
    const b = $('#lecteur'), foc = document.activeElement?.dataset?.a; b.hidden = false;
    b.innerHTML = `<button type="button" data-a="prec" aria-label="Phrase précédente">◀ Phrase</button>${this.etat === 'lit' ? '<button type="button" class="pri" data-a="pause">Pause</button>' : `<button type="button" class="pri" data-a="lire">${this.etat === 'pause' ? 'Reprendre' : this.etat === 'attend' ? 'Continuer' : 'Réécouter'}</button>`}<button type="button" data-a="suiv" aria-label="Phrase suivante">Phrase ▶</button><button type="button" data-a="redire">Redire</button><button type="button" data-a="stop">Arrêter</button><label>Vitesse<select id="vit">${[[.7, 'Lente'], [.85, 'Assez lente'], [1, 'Normale'], [1.25, 'Rapide']].map(([v, t]) => `<option value="${v}"${v === pref('vitesse') ? ' selected' : ''}>${t}</option>`).join('')}</select></label><label><input type="checkbox" id="une" style="width:24px;height:24px"${this.uneSeule ? ' checked' : ''}>Une phrase à la fois</label>`;
    if (foc) (b.querySelector(`[data-a="${foc}"]`) || b.querySelector('.pri'))?.focus();
  }
};
$('#lecteur').addEventListener('click', e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'pause') VOIX.pause(); if (a === 'lire') { if (VOIX.etat === 'attend') VOIX.i = (VOIX.i + 1) % VOIX.l.length; VOIX.suite(); } if (a === 'prec') VOIX.va(-1); if (a === 'suiv') VOIX.va(1); if (a === 'redire') VOIX.va(0); if (a === 'stop') VOIX.stop(); });
$('#lecteur').addEventListener('change', e => { if (e.target.id === 'vit') { P.prefs = { ...P.prefs, vitesse: +e.target.value, t: Date.now() }; sauver(); if (VOIX.etat === 'lit') VOIX.va(0); } if (e.target.id === 'une') VOIX.uneSeule = e.target.checked; });
const lignes = r => $$('.ph', r).map(el => ({ t: el.textContent, el }));
const ph = (t, tag = 'p') => `<${tag}><span class="ph">${t}</span></${tag}>`;
const btnLire = (r = '') => `<button type="button" class="lire" data-zone="${r}">${HP.replace('<svg', '<svg width="26" height="26"')} Écouter</button>`;
main.addEventListener('click', e => { const b = e.target.closest('.lire'); if (b) { const z = b.dataset.zone ? $(b.dataset.zone) : main; if (z) VOIX.jouer(lignes(z)); } const d = e.target.closest('[data-dit]'); if (d) VOIX.jouer([{ t: d.dataset.dit, el: d.parentNode.querySelector('.ph') }]); });

/* ---------- médias ---------- */
let nettoyer = [];
const typeM = s => s.video ? 'Vidéo' : /^s-/.test(s.img) ? 'Scène 3D' : 'Photo';
const src = s => s.video ? `img/v-${s.video}.jpg` : `img/${s.img}.jpg`;
function visuel(z, v, pts) {
  const [g, a, b] = v.split(':');
  if (g === 'dessin') z.innerHTML = DESSINS[a](b);
  if (g === 'photo') z.innerHTML = `<div class="cadre"><img src="img/${a}.jpg" alt="${pts ? 'Photo annotée : ' + pts.map(p => p[2]).join(' ; ') : ''}">${(pts || []).map((p, i) => `<span class="pt" style="left:${p[0]}%;top:${p[1]}%" aria-hidden="true">${i + 1}</span>`).join('')}</div>${pts ? `<ol class="leg">${pts.map(p => `<li>${p[2]}</li>`).join('')}</ol>` : ''}`;
  if (g === 'anim') anim(z, ANIMS[a]);
  if (g === 'video') { const s = SITUATIONS.find(x => x.video === a); lecteurVideo(z, s, { titre: true }); }
}
function anim(z, A) {
  z.innerHTML = `<div class="sch">${A.h()}</div><p class="st" aria-live="off"></p><div class="cmd"><button type="button" class="pri" data-j>Lancer l'animation</button><button type="button" data-l>Au ralenti : non</button></div>`;
  const r = $('.sch', z), st = $('.st', z), bj = $('[data-j]', z), bl = $('[data-l]', z); $('svg', r).setAttribute('aria-label', A.alt); let t = 0, va = false, lent = 1, av = 0, vivant = true;
  const trace = () => { A.maj(r, t); st.textContent = A.caps.filter(c => c[0] <= t).at(-1)[1]; };
  const pas = n => { if (!vivant) return; if (va) { t = Math.min(1, t + Math.min(.1, (n - av) / 1000) / A.d * lent); trace(); if (t >= 1) { va = false; bj.textContent = 'Revoir'; } else requestAnimationFrame(pas); } av = n; };
  bj.onclick = () => { if (va) { va = false; bj.textContent = 'Continuer'; } else { if (t >= 1) t = 0; va = true; av = performance.now(); bj.textContent = 'Pause'; requestAnimationFrame(pas); } };
  bl.onclick = () => { lent = lent === 1 ? .5 : 1; bl.textContent = 'Au ralenti : ' + (lent === 1 ? 'non' : 'oui'); };
  trace(); nettoyer.push(() => vivant = false);
}
function lecteurVideo(z, s, o = {}) {
  z.innerHTML = `<div class="cadre"><video src="video/${s.video}.mp4" poster="img/v-${s.video}.jpg" muted playsinline preload="auto" aria-label="Vidéo : ${s.ti}"></video></div><p class="st">${s.caps[0][1]}</p><div class="cmd"><button type="button" class="pri" data-j>Lancer la vidéo</button><button type="button" data-d>Revoir depuis le début</button><button type="button" data-l>Au ralenti : non</button></div>`;
  const v = $('video', z), st = $('.st', z), bj = $('[data-j]', z), bl = $('[data-l]', z); let fin = o.stop ?? Infinity, debut = o.debut || 0, fini, vivant = true;
  const tour = () => { if (!vivant) return; const c = s.caps.filter(c => c[0] <= v.currentTime + .05).at(-1); if (c && st.textContent !== c[1]) st.textContent = c[1]; if (!v.paused && v.currentTime >= fin) { v.pause(); v.currentTime = fin; fini?.(); } requestAnimationFrame(tour); };
  v.onplay = () => bj.textContent = 'Pause'; v.onpause = () => bj.textContent = v.currentTime >= Math.min(fin, v.duration || 1e9) - .06 ? 'Revoir ce moment' : 'Continuer'; v.onended = () => fini?.(); v.onerror = () => { st.textContent = 'La vidéo ne se charge pas. Regarde l’image et réponds.'; fini?.(); };
  const joue = () => v.play().catch(() => { });
  bj.onclick = () => { if (!v.paused) return v.pause(); if (v.ended || v.currentTime >= fin - .06) v.currentTime = debut; joue(); };
  $('[data-d]', z).onclick = () => { v.currentTime = 0; joue(); };
  bl.onclick = () => { const l = v.playbackRate === 1; v.playbackRate = l ? .5 : 1; bl.textContent = 'Au ralenti : ' + (l ? 'oui' : 'non'); };
  tour(); nettoyer.push(() => { vivant = false; v.pause(); });
  return { jusqua(d, f, cb) { debut = d; fin = f; fini = cb; }, joue, v };
}

/* ---------- progression ---------- */
const bon = id => P.situ[id]?.ok, faitL = id => P.lecons[id]?.fini;
function modu(id) { const l = LECONS.filter(x => x.m === id), s = SITUATIONS.filter(x => x.m === id), f = l.filter(x => faitL(x.id)).length + s.filter(x => bon(x.id)).length, n = l.length + s.length, vu = l.some(x => P.lecons[x.id]) || s.some(x => P.situ[x.id]); return { l, s, f, n, pc: Math.round(f / n * 100), vu }; }
function global() { const f = LECONS.filter(x => faitL(x.id)).length + SITUATIONS.filter(x => bon(x.id)).length; return Math.round(f / (LECONS.length + SITUATIONS.length) * 100); }
function faibles() { // notions à revoir : erreurs de situations et de quiz, les plus fréquentes d'abord
  const c = {}; for (const s of SITUATIONS) { const r = P.situ[s.id]; if (r && !r.ok) (c[s.l] ??= { n: 0, s: [] }).n += r.er || 1, c[s.l].s.push(s); }
  for (const l of LECONS) { const r = P.lecons[l.id]; if (r?.er) (c[l.id] ??= { n: 0, s: [] }).n += r.er; }
  return Object.entries(c).sort((a, b) => b[1].n - a[1].n).map(([id, x]) => ({ l: L(id), ...x }));
}
function suivante() { const d = P.dernier; if (d?.k === 'lecon' && L(d.id) && !faitL(d.id)) return { h: 'lecon-' + d.id, t: L(d.id).ti, i: MO(L(d.id).m).img, s: `Écran ${(d.e || 0) + 1}`, r: 1 };
  for (const m of MODULES) { const l = LECONS.find(x => x.m === m.id && !faitL(x.id)); if (l) return { h: 'lecon-' + l.id, t: l.ti, i: m.img, s: `Cours de ${l.mn} minutes environ` }; const s = SITUATIONS.find(x => x.m === m.id && !bon(x.id)); if (s) return { h: 'situation-' + s.id, t: s.ti, i: src(s), s: 'Situation à analyser' }; }
  return { h: 'serie', t: 'Un test blanc', i: 'img/sortie-itineraire.jpg', s: '40 questions' }; }
P.signes ||= {}; const nbS = () => PANNEAUX.filter(p => P.signes[p.c]?.ok).length, ratesS = () => PANNEAUX.filter(p => P.signes[p.c] && !P.signes[p.c].ok);
const carteP = p => { const r = P.signes[p.c]; return `<button type="button" class="pc" data-pan="${p.c}">${pan(p)}<span>${p.n}</span>${r ? `<span class="statut ${r.ok ? 'ok' : 'non'}">${r.ok ? '✓ Connu' : '↻ À revoir'}</span>` : ''}</button>`; };
function fiche(c) { const i = PANNEAUX.findIndex(p => p.c === c), p = PANNEAUX[i], d = $('#fiche'); d.innerHTML = `<div class="dt"><h2>${FC[p.f]}</h2><button type="button" data-ferme>Fermer</button></div><div class="dc"><div class="grand">${pan(p, p.n)}</div><h2><span class="ph">${p.n}</span></h2>${ph(p.e)}<div class="cmd"><button type="button" data-lit>Écouter</button><button type="button" data-v="${PANNEAUX.at(i - 1).c}">◀ Avant</button><button type="button" class="pri" data-v="${PANNEAUX[(i + 1) % PANNEAUX.length].c}">Suivant ▶</button></div></div>`; if (!d.open) d.showModal(); if (pref('autolire')) lireFiche(); }
// la fiche est au-dessus du lecteur : elle garde ses propres boutons
function lireFiche() { VOIX.jouer(lignes($('#fiche'))); }
$('#fiche').onclick = e => { const v = e.target.closest('[data-v]'); if (v) { VOIX.stop(); fiche(v.dataset.v); } if (e.target.closest('[data-lit]')) lireFiche(); if (e.target.closest('[data-ferme]') || e.target === $('#fiche')) $('#fiche').close(); }; $('#fiche').onclose = () => VOIX.stop();
main.addEventListener('click', e => { const b = e.target.closest('[data-pan]'); if (b) fiche(b.dataset.pan); });
function pageQuizP(filtre) {
  let L0 = filtre === 'revoir' ? ratesS() : PANNEAUX.filter(p => !filtre || p.f === filtre); if (!L0.length) L0 = PANNEAUX;
  const rang = p => { const r = P.signes[p.c]; return !r ? 1 : r.ok ? 2 + (r.t || 0) / 1e14 : 0; }; const T = melange(L0).sort((a, b) => rang(a) - rang(b)).slice(0, 10), R = []; let i = 0;
  const va = () => {
    VOIX.stop(); scrollTo(0, 0); if (i === T.length) { const n = R.filter(r => r.ok).length, m = R.filter(r => !r.ok); main.innerHTML = `<h1>${n} sur ${T.length}</h1><p>${m.length ? 'Regarde encore ces panneaux. Ils reviendront bientôt.' : 'Tu connais tous ces panneaux.'}</p><div class="pgr">${m.map(r => carteP(r.p)).join('')}</div><div class="cmd" style="margin-top:1.4rem"><button type="button" class="pri" data-enc>10 autres panneaux ▶</button><a class="btn" href="#panneaux">Tous les panneaux</a></div>`; $('[data-enc]').onclick = () => pageQuizP(filtre === 'revoir' ? '' : filtre); return; }
    const p = T[i], inv = i % 3 === 2, memes = melange(PANNEAUX.filter(x => x !== p && x.f === p.f && x.n !== p.n)).slice(0, 2);
    main.innerHTML = `<div class="haut"><a class="btn" href="#panneaux">✕ Quitter</a>${barreP(Math.round(i / T.length * 100), 'Avancement')}<b>${i + 1} sur ${T.length}</b></div><div class="qp${inv ? ' inv' : ''}">${inv ? '' : `<div class="grand">${pan(p, 'Panneau à reconnaître')}</div>`}<div><div id="q"></div><div class="cmd">${btnLire('#q')}<button type="button" class="pri" data-n hidden>Suivant ▶</button></div></div></div>`;
    const q = inv ? { q: 'Quel panneau veut dire : ' + p.n + ' ?', r: [p, ...memes].map(x => [x.n, x === p ? 1 : 0, x === p ? '' : 'Celui-là veut dire : ' + x.n + '.', `<span class="pi">${pan(x, 'Panneau')}</span>`]), ex: [p.e] } : { q: 'Que veut dire ce panneau ?', r: [p, ...memes].map(x => [x.n, x === p ? 1 : 0, '']), ex: [p.n + '.', p.e] };
    question($('#q'), q, ok => { const r = P.signes[p.c] || { n: 0 }; P.signes[p.c] = { ok, n: r.n + 1, t: Date.now() }; sauver(); R.push({ p, ok }); const b = $('[data-n]'); b.hidden = false; b.onclick = () => { i++; va(); }; }); auto1($('#q'));
  }; va();
}
const statS = s => { const r = P.situ[s.id]; return !r ? '<span class="statut">À faire</span>' : r.ok ? '<span class="statut ok">✓ Réussie</span>' : '<span class="statut non">↻ À revoir</span>'; };
const statL = l => faitL(l.id) ? '<span class="statut ok">✓ Terminé</span>' : P.lecons[l.id] ? '<span class="statut">En cours</span>' : '<span class="statut">À faire</span>';
const barreP = (p, n) => `<div class="barre" role="progressbar" aria-label="${n}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><i style="width:${p}%"></i></div>`;
const ligneS = s => `<li><a class="ligne" href="#situation-${s.id}"><img src="${src(s)}" alt="" loading="lazy"><span><strong>${s.ti}</strong><span class="etq">${typeM(s)} · ${s.ou} · ${s.me}</span></span>${statS(s)}</a></li>`;
const ligneL = l => `<li><a class="ligne" href="#lecon-${l.id}"><img src="${vignette(l)}" alt="" loading="lazy"><span><strong>${l.ti}</strong><span class="etq">Cours · environ ${l.mn} minutes</span></span>${statL(l)}</a></li>`;
const vignette = l => { const e = l.ec.find(e => /^(photo|video)/.test(e.v)); if (!e) return MO(l.m).img; const [g, a] = e.v.split(':'); return g === 'photo' ? `img/${a}.jpg` : `img/v-${a}.jpg`; };

/* ---------- pages ---------- */
const NAV = [['accueil', 'Accueil', '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>'], ['cours', 'Cours', '<path d="M4 4h7a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-5a2 2 0 00-2 2"/><path d="M20 4v14h-5a2 2 0 00-2 2"/>'], ['situations', 'Situations', '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.4"/><path d="M12 14.4V21M9.7 11.4L3.4 10M14.3 11.4l6.3-1.4"/>'], ['panneaux', 'Panneaux', '<path d="M12 3l10 17H2z"/><path d="M12 10v4M12 17v.5"/>'], ['serie', 'Tests', '<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'], ['suivi', 'Mon suivi', '<path d="M4 20V11M10 20V4M16 20v-7M21 20H3"/>']];
const PAGES = {
  accueil() {
    const n = suivante(), g = global(), f = faibles(), rate = SITUATIONS.filter(s => P.situ[s.id] && !bon(s.id)).length;
    return `${carteJour()}<section class="reprise petit"><div><h1>${n.r ? 'On reprend ?' : Object.keys(P.lecons).length || Object.keys(P.situ).length ? 'La suite de ton parcours' : 'Bienvenue. On commence ?'}</h1><h2>${n.t}</h2><p>${n.s}</p><a class="btn" href="#${n.h}">${n.r ? 'Reprendre' : 'Commencer'} ▶</a></div><img src="${n.i}" alt=""></section>
    <section><h2>Ton parcours : ${g} %</h2><ol class="route">${MODULES.map((m, i) => { const x = modu(m.id); return `<li><a href="#module-${m.id}" class="${x.pc === 100 ? 'fait' : x.vu ? 'cours' : ''}"><b>${x.pc === 100 ? '✓' : x.pc + ' %'}</b><span>${m.ti}<small>${x.pc === 100 ? 'Terminé' : x.vu ? 'En cours' : 'À commencer'}</small></span></a></li>`; }).join('')}</ol></section>
    <section class="trois"><div class="chif"><b>${LECONS.filter(l => faitL(l.id)).length} sur ${LECONS.length}</b>cours terminés<br><a href="#cours">Voir les cours</a></div><div class="chif"><b>${SITUATIONS.filter(s => bon(s.id)).length} sur ${SITUATIONS.length}</b>situations réussies<br><a href="#situations">Voir les situations</a></div><div class="chif"><b>${rate}</b>${rate > 1 ? 'situations' : 'situation'} à revoir<br><a href="#suivi">Voir mon suivi</a></div></section>
    <section class="bandeP duelb"><div><h2>Tests et duel</h2><p>${BANQUE.length} questions. Un test blanc seule, ou un duel jusqu'à 4.</p><div class="cmd"><a class="btn pri" href="#serie-blanc">Test blanc ▶</a><a class="btn" href="#duel">Duel à 4 ▶</a></div></div><div class="jetons" aria-hidden="true"><i>1</i><i>2</i><i>3</i><i>4</i></div></section>
    <section class="bandeP"><div><h2>Les panneaux</h2><p>${nbS()} connus sur ${PANNEAUX.length}. 10 questions, sans chronomètre.</p><div class="cmd"><a class="btn pri" href="#panneaux-quiz">Réviser 10 panneaux ▶</a><a class="btn" href="#panneaux">Voir tous les panneaux</a></div></div><div class="min" aria-hidden="true">${['AB4', 'A13a', 'B1', 'AB6', 'B21a1', 'C207'].map(c => pan(PANNEAUX.find(p => p.c === c))).join('')}</div></section>
    ${f.length ? `<section><h2>À retravailler en premier</h2><ul class="liste">${ligneL(f[0].l)}${f[0].s.slice(0, 2).map(ligneS).join('')}</ul></section>` : ''}`;
  },
  cours: () => `<h1>Les cours</h1><p>Un cours = quelques écrans courts, puis 2 questions.</p>${MODULES.map(m => blocM(m)).join('')}`,
  situations() {
    const F = ['Toutes', 'À revoir', 'Urgences', 'Ville', 'Campagne', 'Autoroute', 'Mauvais temps', 'Vidéos'];
    const t = f => SITUATIONS.filter(s => f === 'Toutes' || (f === 'À revoir' ? P.situ[s.id] && !bon(s.id) : f === 'Vidéos' ? s.video : f === 'Urgences' ? s.m === 'urgence' : f === 'Mauvais temps' ? /Pluie|Neige|Brouillard|Vent|Nuit/.test(s.me) : f === 'Campagne' ? /Campagne|Route|Montagne/.test(s.ou) : s.ou === f));
    setTimeout(() => { const d = f => { $('.grille').innerHTML = t(f).map(s => `<a class="carte" href="#situation-${s.id}"><img src="${src(s)}" alt="" loading="lazy"><div><span class="etq">${typeM(s)} · ${s.ou} · ${s.me}${s.et.length > 1 ? ' · 2 étapes' : ''}</span><strong>${s.ti}</strong>${statS(s)}</div></a>`).join('') || '<p>Rien ici pour le moment.</p>'; $$('.filtres button').forEach(b => b.setAttribute('aria-pressed', b.textContent === f)); }; $('.filtres').onclick = e => e.target.closest('button') && d(e.target.closest('button').textContent); d('Toutes'); });
    return `<h1>Les situations</h1><p>Observe la scène. Choisis ta réaction. Prends ton temps.</p><div class="filtres" role="group" aria-label="Filtrer">${F.map(f => `<button type="button">${f}</button>`).join('')}</div><div class="grille"></div>`;
  },
  panneaux: () => `<h1>Les panneaux</h1><p>La forme et la couleur donnent déjà une information. Touche un panneau pour l'expliquer.</p><div class="cmd" style="margin-bottom:1.6rem"><a class="btn pri" href="#panneaux-quiz">10 questions mélangées ▶</a>${ratesS().length ? '<a class="btn" href="#panneaux-quiz-revoir">Seulement mes erreurs</a>' : ''}</div>${Object.entries(FC).map(([f, n]) => { const l = PANNEAUX.filter(p => p.f === f); return `<section><h2>${n} : ${l.filter(p => P.signes[p.c]?.ok).length} connus sur ${l.length}</h2><p>${FD[f]}</p><div class="pgr">${l.map(carteP).join('')}</div><div class="cmd" style="margin-top:1rem"><a class="btn" href="#panneaux-quiz-${f}">Questions : ${n} ▶</a></div></section>`; }).join('')}`,
  serie: () => { const d = P.series.at(-1); return `<h1>Les séries</h1><section class="reprise"><div><h2>10 situations mélangées</h2><p>Pas de chronomètre. La correction arrive à la fin.</p><p>La série choisit d'abord ce que tu dois revoir.</p><a class="btn" href="#serie-go">Commencer une série ▶</a></div><img src="img/v-cycliste.jpg" alt=""></section>${P.series.length ? `<h2>Tes dernières séries</h2><ul class="liste">${P.series.slice(-6).reverse().map(s => `<li class="ligne"><span><strong>${s.n} sur ${s.sur}</strong><span class="etq">${new Date(s.t).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</span></span></li>`).join('')}</ul>` : ''}`; },
  suivi() {
    const f = faibles(), re = SITUATIONS.filter(s => P.situ[s.id]).sort((a, b) => P.situ[b.id].t - P.situ[a.id].t).slice(0, 5), es = SITUATIONS.reduce((a, s) => a + (P.situ[s.id]?.n || 0), 0), dl = P.dernier?.k === 'lecon' && L(P.dernier.id);
    return `<h1>Mon suivi</h1>${pret()}<section><h2>Progression générale : ${global()} %</h2>${barreP(global(), 'Progression générale')}<h3 style="margin-top:1.4rem">Mes jours de révision</h3>${semaine()}</section>
    <section class="trois"><div class="chif"><b>${MODULES.filter(m => modu(m.id).pc === 100).length} sur ${MODULES.length}</b>modules terminés</div><div class="chif"><b>${es}</b>réponses à des situations</div><div class="chif"><b style="font-size:1.25rem">${dl ? dl.ti : 'Aucun'}</b>dernier cours ouvert${dl ? `<br><a href="#lecon-${dl.id}">Ouvrir</a>` : ''}</div></section>
    <section class="suivi"><h2>Module par module</h2>${MODULES.map(m => { const x = modu(m.id); return `<div class="sm"><a href="#module-${m.id}">${m.ti}</a>${barreP(x.pc, m.ti)}<b>${x.f} sur ${x.n}</b></div>`; }).join('')}</section>
    <section class="suivi"><h2>Le Code, thème par thème</h2>${themesF().map(x => `<div class="sm"><a href="#serie-theme-${x.t}">${x.n}</a>${barreP(Math.round(x.ok / x.tot * 100), x.n)}<b>${x.ok} sur ${x.tot}</b></div>`).join('')}${P.tests.length ? `<h3 style="margin-top:1rem">Derniers tests</h3>${listeTests(P.tests.slice(-4).reverse())}` : ''}</section>
    <section><h2>Panneaux : ${nbS()} connus sur ${PANNEAUX.length}</h2>${barreP(Math.round(nbS() / PANNEAUX.length * 100), 'Panneaux connus')}${ratesS().length ? `<h3 style="margin-top:1.2rem">Panneaux à revoir</h3><div class="pgr">${ratesS().map(carteP).join('')}</div>` : ''}<div class="cmd" style="margin-top:1rem"><a class="btn" href="#panneaux">Réviser les panneaux</a></div></section>
    <section><h2>Points à retravailler</h2>${f.length ? f.slice(0, 4).map(x => `<h3>${x.l.ti}</h3><ul class="liste" style="margin-bottom:1.2rem">${ligneL(x.l)}${x.s.map(ligneS).join('')}</ul>`).join('') : '<p>Rien à revoir pour le moment. Les erreurs apparaissent ici, avec le cours qui aide.</p>'}</section>
    ${re.length ? `<section><h2>Derniers exercices</h2><ul class="liste">${re.map(ligneS).join('')}</ul></section>` : ''}`;
  }
};
const blocM = (m, tout) => { const x = modu(m.id); return `<section class="mod"><img src="${m.img}" alt=""><div><h2>${tout ? '' : `<a href="#module-${m.id}">`}${m.ti}${tout ? '' : '</a>'}</h2><p>${m.de}</p>${barreP(x.pc, m.ti)}<ul class="liste" style="margin-top:1rem">${x.l.map(ligneL).join('')}${tout ? x.s.map(ligneS).join('') : ''}</ul></div></section>`; };
const melange = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };

// bloc question réutilisable. cb(bonneReponse) ; o.muet : pas de correction immédiate
function question(z, q, cb, o = {}) {
  const r = melange(q.r); z.innerHTML = `${o.vis || ''}${o.ctx ? ph(o.ctx) : ''}<h2><span class="ph">${q.q}</span></h2><ul class="rep">${r.map((x, i) => `<li><button type="button" class="r" data-i="${i}"><b aria-hidden="true">${'ABC'[i]}</b>${x[3] || `<span class="ph">${x[0]}</span>`}</button>${x[3] ? '' : `<button type="button" class="ecoute" data-dit="${x[0].replace(/"/g, '&quot;')}" aria-label="Écouter la réponse ${'ABC'[i]}">${HP}</button>`}</li>`).join('')}</ul><div class="cz"></div>`;
  z.querySelector('.rep').onclick = e => {
    const b = e.target.closest('.r'); if (!b || b.disabled) return; const x = r[b.dataset.i], ok = !!x[1]; VOIX.stop(); $$('.r', z).forEach((n, i) => { n.disabled = true; if (!o.muet && r[i][1]) { n.classList.add('bon'); n.insertAdjacentHTML('beforeend', '<span class="statut ok">✓ Bonne réponse</span>'); } });
    if (o.muet) return cb(ok, x[0]); if (!ok) { b.classList.add('faux'); b.insertAdjacentHTML('beforeend', '<span class="statut non">Ta réponse</span>'); }
    const ex = [].concat(q.ex), c = z.querySelector('.cz'); c.innerHTML = `<div class="cor ${ok ? '' : 'non'}" tabindex="-1"><h3>${ok ? '✓' : '↻'} <span class="ph">${ok ? 'Bien vu !' : 'Pas encore. Regarde pourquoi.'}</span></h3>${!ok && x[2] ? ph(x[2]) : ''}${ex.map(t => ph(t)).join('')}<div class="cmd">${btnLire()}</div></div>`;
    $('.lire', c).onclick = ev => { ev.stopPropagation(); VOIX.jouer(lignes(c)); }; $('.cor', c).focus({ preventScroll: true }); c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); dire(ok ? 'Bonne réponse' : 'Réponse à revoir'); if (pref('autolire')) VOIX.jouer(lignes(c)); cb(ok, x[0], c);
  };
}
addEventListener('keydown', e => { if (/^[1-3abc]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|SELECT/.test(e.target.tagName) && !$('#confort').open && !$('#fiche').open) { const i = '123'.includes(e.key) ? e.key - 1 : 'abc'.indexOf(e.key.toLowerCase()); $$('.rep .r', main)[i]?.click(); } });
const auto1 = z => { if (pref('autolire')) VOIX.jouer(lignes(z)); };

function pageLecon(id) {
  const l = L(id), tot = l.ec.length + l.quiz.length; let e = !faitL(id) && P.dernier?.id === id && P.dernier.k === 'lecon' ? Math.min(P.dernier.e || 0, l.ec.length) : 0, er = 0;
  const va = n => {
    nettoyer.forEach(f => f()); nettoyer = []; VOIX.stop(); e = n; const now = Date.now();
    if (e < tot) { P.dernier = { k: 'lecon', id, e, t: now }; P.lecons[id] = { ...(P.lecons[id] || {}), t: now }; sauver(); }
    const tete = `<div class="haut"><a class="btn" href="#module-${l.m}">◀ ${MO(l.m).ti}</a>${barreP(Math.round(Math.min(e, tot) / tot * 100), 'Avancement du cours')}<b>${Math.min(e + 1, tot)} sur ${tot}</b></div>`;
    if (e < l.ec.length) {
      const x = l.ec[e]; main.innerHTML = `${tete}<div class="scene"><div class="vis"></div><div id="tx"><span class="etq">${l.ti}</span><h1><span class="ph">${x.t}</span></h1><div class="phrases">${x.p.map(p => ph(p)).join('')}</div><div class="cmd" style="margin:1.2rem 0">${btnLire('#tx')}</div><div class="cmd">${e ? '<button type="button" data-n="-1">◀ Retour</button>' : ''}<button type="button" class="pri" data-n="1">Suivant ▶</button></div></div></div>`; visuel($('.vis'), x.v, x.pts); auto1($('#tx'));
    } else if (e < tot) {
      const q = l.quiz[e - l.ec.length]; if (e === l.ec.length) er = 0; main.innerHTML = `${tete}<div style="max-width:760px;margin:auto"><span class="etq">Question ${e - l.ec.length + 1} sur ${l.quiz.length}</span><div id="q"></div><div class="cmd">${btnLire('#q')}<button type="button" class="pri" data-n="1" hidden>Suivant ▶</button></div></div>`;
      question($('#q'), q, ok => { if (!ok) er++; $('[data-n]').hidden = false; }); auto1($('#q'));
    } else {
      P.lecons[id] = { fini: true, er, t: now }; sauver(); const s = SITUATIONS.filter(s => s.l === id), i = LECONS.indexOf(l), su = LECONS[i + 1];
      main.innerHTML = `<div style="max-width:760px;margin:auto"><h1>Cours terminé ✓</h1><p>${er ? 'Il reste un point à revoir. Il est noté dans ton suivi.' : 'Tu as tout compris.'}</p>${s.length ? `<h2>Mets-le en pratique</h2><ul class="liste">${s.map(ligneS).join('')}</ul>` : ''}<div class="cmd" style="margin-top:1.4rem"><button type="button" data-n="0">Refaire ce cours</button>${su ? `<a class="btn pri" href="#lecon-${su.id}">Cours suivant : ${su.ti} ▶</a>` : '<a class="btn pri" href="#serie">Faire un test ▶</a>'}</div></div>`;
    }
    $$('[data-n]').forEach(b => b.onclick = () => va(b.dataset.n === '0' ? 0 : e + +b.dataset.n)); scrollTo(0, 0); main.focus({ preventScroll: true });
  }; va(e);
}

// joue une situation dans z ; fin(ok) à la dernière étape
function situation(s, z, fin, o = {}) {
  z.innerHTML = `<div class="scene"><div class="vis"></div><div id="q"></div></div>`; const vis = $('.vis', z), zq = $('#q', z); let k = 0, tout = true, lv;
  const pose = () => { const et = s.et[k]; question(zq, et, (ok, rep, c) => {
      tout &&= ok; const dern = k === s.et.length - 1; o.note?.(ok, rep, et);
      if (o.muet) { if (!dern) { k++; lv ? lance() : pose(); } else fin(tout); return; }
      if (lv) { const f = dern ? Infinity : s.et[k + 1].stop; c.insertAdjacentHTML('beforeend', `<div class="cmd"><button type="button" class="pri" data-suite>${dern ? 'Voir la bonne réaction ▶' : 'Voir la suite ▶'}</button></div>`); $('[data-suite]', c).onclick = () => { VOIX.stop(); if (dern) { lv.jusqua(et.stop, f, null); lv.v.currentTime = et.stop; lv.joue(); vis.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } else { k++; lance(); } }; }
      if (dern) fin(tout); else if (!lv) { k++; c.insertAdjacentHTML('beforeend', '<button type="button" class="pri" data-suite>Étape suivante ▶</button>'); $('[data-suite]', c).onclick = pose; }
    }, { ctx: k === 0 ? s.ctx : lv ? 'Regarde ce qui se passe maintenant.' : '', muet: o.muet }); zq.insertAdjacentHTML('afterbegin', `${s.et.length > 1 ? `<span class="etq">Étape ${k + 1} sur ${s.et.length}</span>` : ''}`); $('.rep', zq).insertAdjacentHTML('beforebegin', `<div class="cmd">${btnLire('#q')}</div>`); auto1(zq); if (lv && innerWidth < 821) zq.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
  const lance = () => { const et = s.et[k], d = k ? s.et[k - 1].stop : 0; let vu = false; lv.jusqua(d, et.stop, () => { if (!vu) { vu = true; pose(); } }); zq.innerHTML = `<h1><span class="ph">${s.ti}</span></h1>${ph(k ? 'Regarde la suite de la vidéo.' : s.ctx)}<div class="cmd">${btnLire('#q')}${k ? '' : '<button type="button" class="pri" data-go>Lancer la vidéo ▶</button>'}<button type="button" data-passe>Aller à la question</button></div>`; $('[data-passe]', zq).onclick = () => { lv.v.pause(); lv.v.currentTime = et.stop; if (!vu) { vu = true; pose(); } }; if (k) lv.joue(); else $('[data-go]', zq).onclick = () => { lv.joue(); vis.scrollIntoView({ block: 'nearest' }); }; };
  if (s.video) { lv = lecteurVideo(vis, s); lance(); } else { vis.innerHTML = `<div class="cadre"><img src="${src(s)}" alt="${s.ctx}"></div>`; pose(); }
}
function note(s, ok) { const r = P.situ[s.id] || { n: 0, er: 0 }; P.situ[s.id] = { ok, n: r.n + 1, er: ok ? 0 : (r.er || 0) + 1, t: Date.now() }; sauver(); }
function pageSitu(id) {
  const s = SI(id), i = SITUATIONS.indexOf(s), su = SITUATIONS[(i + 1) % SITUATIONS.length];
  main.innerHTML = `<div class="haut"><a class="btn" href="#situations">◀ Situations</a><span class="etq">${s.ti} · ${s.ou} · ${s.me}</span></div><div id="z"></div><div id="apres" class="cmd" hidden style="margin-top:1.2rem"><button type="button" data-re>Recommencer</button><a class="btn" href="#lecon-${s.l}">Revoir le cours : ${L(s.l).ti}</a><a class="btn pri" href="#situation-${su.id}">Situation suivante ▶</a></div>`;
  const go = () => { nettoyer.forEach(f => f()); nettoyer = []; VOIX.stop(); $('#apres').hidden = true; situation(s, $('#z'), ok => { note(s, ok); $('#apres').hidden = false; }); }; $('[data-re]').onclick = () => { go(); scrollTo(0, 0); }; go();
}
function pageSerie() {
  const rev = melange(SITUATIONS.filter(s => P.situ[s.id] && !bon(s.id))).slice(0, 4), re = melange(SITUATIONS.filter(s => !rev.includes(s))), T = melange([...rev, ...re.slice(0, 10 - rev.length)]), R = []; let i = 0;
  const va = () => {
    nettoyer.forEach(f => f()); nettoyer = []; VOIX.stop(); if (i === T.length) return bilan(); const s = T[i], d = [];
    main.innerHTML = `<div class="haut"><a class="btn" href="#serie">✕ Quitter</a>${barreP(i * 10, 'Avancement de la série')}<b>${i + 1} sur ${T.length}</b></div><div id="z"></div>`; scrollTo(0, 0);
    situation(s, $('#z'), ok => { note(s, ok); R.push({ s, ok, d }); i++; setTimeout(va, 250); }, { muet: true, note: (ok, rep, et) => d.push({ ok, rep, et }) });
  };
  const bilan = () => { const n = R.filter(r => r.ok).length; P.series = [...P.series, { n, sur: R.length, t: Date.now() }].slice(-40); sauver(); main.innerHTML = `<h1>${n} sur ${R.length}</h1><p>${n >= 9 ? 'Excellent travail.' : n >= 6 ? 'C’est solide. Regarde les points à revoir.' : 'Chaque erreur t’apprend quelque chose. Regarde les corrections.'}</p><div class="cmd" style="margin-bottom:1.6rem"><a class="btn pri" href="#serie-go" data-enc>Nouvelle série ▶</a><a class="btn" href="#suivi">Mon suivi</a></div><h2>La correction</h2>${R.map((r, k) => `<div class="cor ${r.ok ? '' : 'non'}" id="c${k}"><h3>${r.ok ? '✓' : '↻'} ${r.s.ti}</h3>${r.d.map(d => `<p><span class="ph">${d.et.q}</span></p>${d.ok ? '' : `<p>Ta réponse : ${d.rep}</p>`}${ph('Bonne réponse : ' + d.et.r.find(x => x[1])[0])}${ph([].concat(d.et.ex).join(' '))}`).join('')}<div class="cmd">${btnLire('#c' + k)}<a class="btn" href="#situation-${r.s.id}">Revoir la scène</a></div></div>`).join('')}`; $('[data-enc]').onclick = e => { e.preventDefault(); pageSerie(); }; scrollTo(0, 0); }; va();
}
function aller() {
  nettoyer.forEach(f => f()); nettoyer = []; VOIX.stop(); const h = location.hash.slice(1), [a, ...b] = h.split('-'), id = b.join('-'); let p = a;
  if (h === 'contenu') return main.focus(); if (a === 'lecon' && L(id)) { p = 'cours'; pageLecon(id); } else if (a === 'situation' && SI(id)) { p = 'situations'; pageSitu(id); } else if (h === 'serie-go') pageSerie(); else if (a === 'serie' && b.length) pageTest(b[0], b[1]); else if (a === 'duel') { p = 'serie'; pageDuel(b[0]); } else if (a === 'panneaux' && b[0] === 'quiz') pageQuizP(FC[b[1]] || b[1] === 'revoir' ? b[1] : ''); else if (a === 'module' && MO(id)) { p = 'cours'; main.innerHTML = `<div class="haut"><a class="btn" href="#cours">◀ Tous les cours</a></div>${blocM(MO(id), true)}`; } else { p = PAGES[a] ? a : 'accueil'; main.innerHTML = PAGES[p](); }
  $('#nav').innerHTML = NAV.map(([k, n, d]) => `<a href="#${k}"${k === p ? ' aria-current="page"' : ''}>${ic(d)}${n}</a>`).join(''); confort(); scrollTo(0, 0);
}
addEventListener('hashchange', aller);
