'use strict';
/* ---------- tests et duel ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
P.q ||= {}; P.tests ||= []; P.jours ||= {};
const MODES = {
  blanc: { n: 'Test blanc', sec: 0, nb: 40, d: '40 questions, sans chronomètre. Tu peux arrêter et reprendre plus tard.' },
  adapte: { n: 'Examen avec temps aménagé', sec: 90, nb: 40, d: '40 questions, 1 minute 30 par question, avec lecture audio.' },
  reel: { n: 'Examen réel', sec: 20, nb: 40, d: '40 questions, 20 secondes par question. Pas de pause, pas de retour.' },
  jour: { n: '5 minutes par jour', sec: 0, nb: 8, d: '' },
  theme: { n: 'Entraînement', sec: 0, nb: 10, d: '' }
};
const visQ = q => !q.v ? '' : q.v[0] === '#' ? `<div class="grand">${pan(PANNEAUX.find(p => '#' + p.c === q.v), 'Panneau')}</div>` : q.v.startsWith('dessin') ? DESSINS[q.v.split(':')[1]]() : `<div class="cadre"><img src="${q.v}" alt="Scène de la question"></div>`;
const poids = q => { const r = P.q[q.id]; return !r ? 1 + Math.random() : r.ok ? 3 + r.t / 1e14 + Math.random() : Math.random() * 1.6; }; // erreurs et nouveautés d'abord
const trie = l => l.map(q => [poids(q), q]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
function tirage40() { const o = []; for (const [t, [, n]] of Object.entries(THEMES)) { let p = 0; const l = trie(BANQUE.filter(q => q.t === t)).filter(q => !q.pan || ++p <= 2); o.push(...l.slice(0, n)); } return melange(o); }
function noteQ(q, ok) { const r = P.q[q.id] || { n: 0 }; P.q[q.id] = { ok, n: r.n + 1, t: Date.now(), s: ok ? Math.min(5, (r.s ?? 0) + 1) : 0 }; if (q.pan) { const c = q.id.slice(1), x = P.signes[c] || { n: 0 }; P.signes[c] = { ok, n: x.n + 1, t: Date.now() }; } }
// Révision espacée : une question ratée revient tout de suite, une question réussie revient après 1, 3, 7, 14 puis 30 jours.
const DELAI = [0, 1, 3, 7, 14, 30], JOUR = 864e5, cleJ = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const duesQ = () => BANQUE.filter(q => { const r = P.q[q.id]; return r ? !r.ok || Date.now() > r.t + (DELAI[r.s ?? 1] - .4) * JOUR : q.pan && P.signes[q.id.slice(1)]?.ok === false; });
function tirageJour() {
  const du = melange(duesQ()).sort((a, b) => (P.q[a.id]?.ok ? 1 : 0) - (P.q[b.id]?.ok ? 1 : 0)).slice(0, 5), o = [...du], th = {}; let pn = o.filter(q => q.pan).length;
  for (const q of melange(BANQUE.filter(q => !P.q[q.id] && !o.includes(q)))) { if (o.length >= 8) break; if (q.pan && ++pn > 2 || (th[q.t] || 0) >= 1) continue; th[q.t] = 1; o.push(q); }
  for (const q of trie(BANQUE.filter(q => !o.includes(q)))) { if (o.length >= 8) break; o.push(q); } return melange(o);
}
const faitJ = () => P.jours[cleJ()];
function semaine() { const n = new Date(), l = (n.getDay() + 6) % 7; let nb = 0; const h = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((j, i) => { const d = new Date(n.getFullYear(), n.getMonth(), n.getDate() - l + i), f = P.jours[cleJ(d)]; if (f) nb++; return `<li class="${f ? 'ok' : ''}${i === l ? ' auj' : ''}"><i aria-hidden="true">${f ? '✓' : ''}</i>${j}<span class="sr">${f ? ' : fait' : ''}</span></li>`; }).join(''); return `<ul class="sem">${h}</ul><p>${nb ? `${nb} jour${nb > 1 ? 's' : ''} cette semaine.` : 'Un jour sans révision, ce n’est pas grave.'}</p>`; }
function carteJour() { const f = faitJ(), d = duesQ().length; return `<section class="jour${f ? ' fini' : ''}"><div><h1>${f ? 'C’est fait pour aujourd’hui ✓' : '5 minutes par jour'}</h1><p>${f ? `${f.ok} bonnes réponses sur ${f.n}. Tu peux t’arrêter là, ou continuer.` : `8 questions, sans chronomètre. ${d ? 'Tes erreurs reviennent en premier.' : 'Un peu de chaque thème.'}`}</p><a class="btn" href="#serie-jour">${f ? 'Encore 8 questions' : 'Commencer'} ▶</a></div><div>${semaine()}</div></section>`; }
function pret() { const l = P.tests.filter(t => t.sur === 40).slice(-3), b = l.filter(t => t.n >= 35).length; return `<section class="bandeP"><div><h2>Prête pour l’examen du Code ?</h2><p>${b === 3 ? 'Tes 3 derniers tests sont réussis. Parles-en à ton auto-école.' : `Objectif : réussir 3 tests de 40 questions de suite, avec 35 ou plus. ${l.length ? 'Tes derniers résultats : ' + l.map(t => t.n).join(', ') + '.' : 'Tu n’as pas encore fait de test.'}`}</p><a class="btn" href="#serie">Faire un test ▶</a></div><div class="feux" role="img" aria-label="${b} tests réussis sur 3">${[0, 1, 2].map(i => `<i class="${l[i] ? l[i].n >= 35 ? 'ok' : 'non' : ''}">${l[i] ? l[i].n : ''}</i>`).join('')}</div></section>`; }
const themesF = () => Object.keys(THEMES).map(t => { const l = BANQUE.filter(q => q.t === t), v = l.filter(q => P.q[q.id]); return { t, n: THEMES[t][0], tot: l.length, vu: v.length, ok: v.filter(q => P.q[q.id].ok).length }; });

PAGES.serie = () => {
  const e = P.exam, der = P.tests.slice(-6).reverse();
  return `<h1>Les tests</h1><p>${BANQUE.length} questions sur les 10 thèmes du Code. Il faut 35 bonnes réponses sur 40 pour réussir l'examen.</p>
  ${e ? `<section class="bandeP"><div><h2>Ton test n'est pas fini</h2><p>${MODES[e.mode].n} : question ${e.i + 1} sur ${e.ids.length}.</p></div><a class="btn pri" href="#serie-reprendre">Reprendre ▶</a></section>` : ''}
  ${carteJour().replace(/h1>/g, 'h2>')}
  <section class="modes">${[['blanc', 'Pour apprendre'], ['adapte', 'Pour s’habituer au temps'], ['reel', 'Comme le jour J']].map(([k, s]) => `<div class="mode ${k}"><span class="etq">${s}</span><h2>${MODES[k].n}</h2><p>${MODES[k].d}</p><a class="btn${k === 'blanc' ? ' pri' : ''}" href="#serie-${k}">Commencer ▶</a></div>`).join('')}</section>
  <section class="bandeP duelb"><div><h2>Le duel</h2><p>De 2 à 4 personnes, chacune sur son téléphone, ou toutes sur le même écran.</p><a class="btn pri" href="#duel">Jouer ▶</a></div><div class="jetons" aria-hidden="true"><i>1</i><i>2</i><i>3</i><i>4</i></div></section>
  <section><h2>Par thème</h2><p>10 questions, avec la correction tout de suite.</p><ul class="liste th">${themesF().map(x => `<li><a class="ligne" href="#serie-theme-${x.t}"><span><strong>${x.n}</strong><span class="etq">${x.ok} réussies sur ${x.tot}</span></span>${barreP(Math.round(x.ok / x.tot * 100), x.n)}</a></li>`).join('')}</ul></section>
  <section><h2>Série de situations</h2><p>10 scènes à analyser, en photo et en vidéo.</p><a class="btn" href="#serie-go">Commencer ▶</a></section>
  ${der.length ? `<section><h2>Tes derniers tests</h2>${listeTests(der)}</section>` : ''}`;
};
const listeTests = l => `<ul class="liste">${l.map(s => `<li class="ligne"><span><strong>${s.n} sur ${s.sur} · ${MODES[s.mode].n}${s.th ? ' : ' + THEMES[s.th][0] : ''}</strong><span class="etq">${new Date(s.t).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</span></span>${s.sur === 40 ? `<span class="statut ${s.n >= 35 ? 'ok' : 'non'}">${s.n >= 35 ? '✓ Favorable' : '↻ Pas encore'}</span>` : ''}</li>`).join('')}</ul>`;

function pageTest(a, th) {
  if (a === 'reprendre' && P.exam) return epreuve(P.exam);
  const mode = MODES[a] ? a : 'blanc'; if (mode === 'theme' && !THEMES[th]) return location.hash = 'serie';
  const go = () => epreuve({ mode, th, ids: (mode === 'theme' ? trie(BANQUE.filter(q => q.t === th)).slice(0, 10) : tirage40()).map(q => q.id), i: 0, R: [] });
  if (mode === 'jour') return epreuve({ mode, ids: tirageJour().map(q => q.id), i: 0, R: [] }); if (mode === 'theme') return go();
  main.innerHTML = `<div class="haut"><a class="btn" href="#serie">◀ Tests</a></div><div style="max-width:720px;margin:auto"><h1>${MODES[mode].n}</h1><div class="phrases" id="tx">${[MODES[mode].d, 'Choisis une réponse, puis appuie sur Valider.', 'Parfois, il y a plusieurs bonnes réponses. C’est écrit au-dessus.', 'Pour réussir : 35 bonnes réponses sur 40.', mode === 'reel' ? 'Si le temps est fini, la question suivante arrive.' : 'Tu peux écouter chaque question.'].map(t => ph(t)).join('')}</div><div class="cmd">${btnLire('#tx')}<button type="button" class="pri" data-go>Je suis prête ▶</button></div></div>`;
  $('[data-go]').onclick = go;
}
function epreuve(E) {
  const M = MODES[E.mode], direct = E.mode === 'theme' || E.mode === 'jour', jour = E.mode === 'jour', deja = new Set(), garde = E.mode === 'blanc'; let minut; nettoyer.push(() => clearInterval(minut));
  const va = () => {
    clearInterval(minut); VOIX.stop(); scrollTo(0, 0); if (E.i >= E.ids.length) return bilan();
    if (garde) { P.exam = { mode: E.mode, ids: E.ids, i: E.i, R: E.R }; sauver(); }
    const q = QI[E.ids[E.i]]; if (!q) { E.i++; return va(); } const r = melange(q.r), v = visQ(q), nb = q.r.filter(x => x[1]).length, ch = new Set(); let fini = false;
    main.innerHTML = `<div class="haut">${E.mode === 'reel' ? '<button type="button" data-quit>✕ Abandonner</button>' : `<a class="btn" href="#serie">✕ ${garde ? 'Arrêter et garder' : 'Quitter'}</a>`}${barreP(Math.round(E.i / E.ids.length * 100), 'Avancement')}<b>${E.i + 1} sur ${E.ids.length}</b></div>
    ${M.sec ? `<div class="chrono"><div class="barre"><i></i></div><b id="sec">${M.sec} s</b></div>` : ''}
    <div class="${v ? 'scene' : 'seul'}">${v ? `<div class="vis">${v}</div>` : ''}<div id="q"><span class="etq">${deja.has(q.id) ? 'On la revoit ensemble · ' : ''}${THEMES[q.t][0]} · ${nb > 1 ? `<b class="multi">${nb} réponses attendues</b>` : '1 réponse attendue'}</span>${q.c ? ph(q.c) : ''}<h2><span class="ph">${q.q}</span></h2><ul class="rep">${r.map((x, i) => `<li><button type="button" class="r" data-i="${i}" aria-pressed="false"><b aria-hidden="true">${'ABCD'[i]}</b><span class="ph">${x[0]}</span></button></li>`).join('')}</ul><div class="cz"></div><div class="cmd">${btnLire('#q')}<button type="button" class="pri" data-val disabled>Valider</button></div></div></div>`;
    const val = $('[data-val]'), valide = () => {
      if (fini) return; fini = true; clearInterval(minut); VOIX.stop(); const ok = ch.size === nb && r.every((x, i) => !!x[1] === ch.has(i)); if (!deja.has(q.id)) { noteQ(q, ok); E.R.push({ id: q.id, ok, c: [...ch].map(i => r[i][0]) }); if (jour && !ok) E.ids.push(q.id); } deja.add(q.id); E.i++; if (!direct) return va(); sauver();
      $$('.rep .r').forEach((b, i) => { b.disabled = true; if (r[i][1]) { b.classList.add('bon'); b.insertAdjacentHTML('beforeend', '<span class="statut ok">✓ Bonne réponse</span>'); } else if (ch.has(i)) { b.classList.add('faux'); b.insertAdjacentHTML('beforeend', '<span class="statut non">Ta réponse</span>'); } });
      const c = $('.cz'); c.innerHTML = `<div class="cor ${ok ? '' : 'non'}"><h3>${ok ? '✓' : '↻'} <span class="ph">${ok ? 'Bien vu !' : 'Pas encore. Regarde pourquoi.'}</span></h3>${ph(q.ex)}</div>`; dire(ok ? 'Bonne réponse' : 'Réponse à revoir'); val.textContent = 'Suivant ▶'; val.onclick = va; c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (pref('autolire')) VOIX.jouer(lignes(c));
    };
    $('.rep').onclick = e => { const b = e.target.closest('.r'); if (!b || fini) return; const i = +b.dataset.i; if (nb > 1) { ch.has(i) ? ch.delete(i) : ch.add(i); } else { ch.clear(); ch.add(i); } $$('.rep .r').forEach((x, k) => x.setAttribute('aria-pressed', ch.has(k))); val.disabled = !ch.size; };
    val.onclick = valide; const qt = $('[data-quit]'); if (qt) qt.onclick = () => { clearInterval(minut); main.innerHTML = '<h1>Tu arrêtes l’examen ?</h1><p>Le résultat ne sera pas gardé.</p><div class="cmd"><button type="button" class="pri" data-non>Continuer l’examen</button><a class="btn" href="#serie">Oui, arrêter</a></div>'; $('[data-non]').onclick = va; };
    if (M.sec) { const fin = Date.now() + M.sec * 1000, i = $('.chrono i'), s = $('#sec'); const pas = () => { const l = Math.max(0, fin - Date.now()); i.style.width = l / M.sec / 10 + '%'; s.textContent = Math.ceil(l / 1000) + ' s'; if (!l) valide(); }; pas(); minut = setInterval(pas, 200); }
    auto1($('#q'));
  };
  const bilan = () => {
    if (jour) { const n = E.R.filter(r => r.ok).length, k = cleJ(), x = P.jours[k] || { n: 0, ok: 0 }; P.jours[k] = { n: x.n + E.R.length, ok: x.ok + n, t: Date.now() }; sauver(); const f = E.R.filter(r => !r.ok); main.innerHTML = `<section class="resu"><b>${n} sur ${E.R.length}</b><div><h1>C’est fait pour aujourd’hui ✓</h1><p>${f.length ? 'Les questions ratées reviendront demain.' : 'Tout est juste. Ces questions reviendront plus tard.'}</p></div></section>${semaine()}<div class="cmd" style="margin:1.4rem 0"><a class="btn pri" href="#accueil">Terminer</a><button type="button" data-enc>Encore 8 questions ▶</button></div>${f.length ? `<h2>À retenir</h2>${f.map((r, i) => { const q = QI[r.id]; return `<div class="cor corv" id="c${i}">${q.v ? `<div class="mini">${visQ(q)}</div>` : ''}<div><h3><span class="ph">${q.q}</span></h3>${ph(q.r.filter(x => x[1]).map(x => x[0]).join(' ; ') + '.')}${ph(q.ex)}<div class="cmd">${btnLire('#c' + i)}</div></div></div>`; }).join('')}` : ''}`; $('[data-enc]').onclick = () => pageTest('jour'); return; }
    const n = E.R.filter(r => r.ok).length, sur = E.R.length, ex = sur === 40, T = {}; for (const r of E.R) { const t = QI[r.id].t; (T[t] ??= [0, 0])[1]++; if (r.ok) T[t][0]++; } if (garde) P.exam = null;
    P.tests = [...P.tests, { t: Date.now(), mode: E.mode, n, sur, ...(E.th ? { th: E.th } : {}) }].slice(-60); sauver(); const f = E.R.filter(r => !r.ok);
    main.innerHTML = `<section class="resu ${ex && n < 35 ? 'non' : ''}"><b>${n} sur ${sur}</b><div><h1>${ex ? n >= 35 ? 'Favorable : c’est réussi' : 'Pas encore : il faut 35' : n >= 8 ? 'Très bien' : 'Continue, ça vient'}</h1><p>${ex && n < 35 ? `Il te manque ${35 - n} bonne${35 - n > 1 ? 's' : ''} réponse${35 - n > 1 ? 's' : ''}. Les erreurs reviendront en premier.` : 'Les questions ratées reviendront en premier.'}</p></div></section>
    ${ex ? `<section class="suivi"><h2>Par thème</h2>${Object.entries(T).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([t, [a, b]]) => `<div class="sm"><a href="#serie-theme-${t}">${THEMES[t][0]}</a>${barreP(Math.round(a / b * 100), THEMES[t][0])}<b>${a} sur ${b}</b></div>`).join('')}</section>` : ''}
    <div class="cmd" style="margin-bottom:1.8rem"><a class="btn pri" href="#serie">Retour aux tests</a>${E.th ? '<button type="button" data-enc>10 autres questions ▶</button>' : ''}</div>
    ${f.length ? `<h2>À revoir : ${f.length}</h2>${f.map((r, k) => { const q = QI[r.id]; return `<div class="cor non corv" id="c${k}">${q.v ? `<div class="mini">${visQ(q)}</div>` : ''}<div>${q.c ? ph(q.c) : ''}<h3><span class="ph">${q.q}</span></h3><p>Ta réponse : ${r.c.length ? r.c.join(' ; ') : 'aucune'}</p>${ph('Bonne réponse : ' + q.r.filter(x => x[1]).map(x => x[0]).join(' ; ') + '.')}${ph(q.ex)}<div class="cmd">${btnLire('#c' + k)}</div></div></div>`; }).join('')}` : ''}`;
    const e = $('[data-enc]'); if (e) e.onclick = () => pageTest('theme', E.th); scrollTo(0, 0);
  }; va();
}

/* ---------- duel ---------- */
const COUL = ['#1746c7', '#c93420', '#0b6b3a', '#7a3d9c'], BQ = BANQUE.filter(q => !q.m);
let salle = null; const nomJ = () => (P.prefs.nom || '').slice(0, 14);
const lireNom = () => { const n = ($('#nom')?.value || '').trim().slice(0, 14) || 'Joueur'; P.prefs = { ...P.prefs, nom: n, t: Date.now() }; sauver(); return n; };
const optDuel = () => `<fieldset><legend>Nombre de questions</legend><div class="choix" data-o="k">${[5, 10, 20].map(n => `<button type="button" data-v="${n}" aria-pressed="${n === 10}">${n}</button>`).join('')}</div></fieldset><fieldset><legend>Temps par question</legend><div class="choix" data-o="s">${[[20, '20 secondes'], [45, '45 secondes'], [0, 'Sans chrono']].map(([n, t]) => `<button type="button" data-v="${n}" aria-pressed="${n === 45}">${t}</button>`).join('')}</div></fieldset><fieldset><legend>Questions</legend><select id="theme" aria-label="Thème"><option value="">Tous les thèmes</option>${Object.entries(THEMES).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}<option value="pan">Les panneaux</option></select></fieldset>`;
const branche = z => { z.querySelectorAll('.choix').forEach(c => c.onclick = e => { const b = e.target.closest('button'); if (b) c.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); }); };
const opt = k => +$(`[data-o="${k}"] [aria-pressed=true]`).dataset.v;
const lot = (g, k, th) => TIRE(g, BQ.filter(q => !th || (th === 'pan' ? q.pan : q.t === th))).slice(0, k), ordre = (g, i, q) => TIRE(g + i * 77 + 1, q.r);
const scores = l => `<ul class="sco">${l.map(j => `<li style="--c:${j.c}"><i aria-hidden="true"></i><span>${esc(j.n)}${j.moi ? ' (toi)' : ''}</span>${j.e ? `<em>${j.e}</em>` : ''}<b>${j.s}</b></li>`).join('')}</ul>`;
const podium = l => { const o = [...l].sort((a, b) => b.s - a.s); return `<ol class="podium">${o.map(j => { const r = 1 + o.filter(x => x.s > j.s).length; return `<li style="--c:${j.c}"><b>${r === 1 ? '1er' : r + 'e'}</b><span>${esc(j.n)}${j.moi ? ' (toi)' : ''}</span><em>${j.s} point${j.s > 1 ? 's' : ''}</em></li>`; }).join('')}</ol>`; };

function pageDuel(sub) {
  if (sub === 'ecran') return duelEcran();
  main.innerHTML = `<div class="haut"><a class="btn" href="#serie">◀ Tests</a></div><h1>Le duel</h1><p>De 2 à 4 personnes. Tout le monde a les mêmes questions. Une bonne réponse = 1 point.</p>
  <label class="champ" for="nom">Ton prénom<input id="nom" maxlength="14" autocomplete="off" value="${esc(nomJ())}"></label>
  <div class="modes deuxm"><div class="mode blanc"><h2>Créer une partie</h2><p>Chacun joue sur son téléphone. Tu donnes le code aux autres.</p><div id="op">${optDuel()}</div><button type="button" class="pri" data-cree>Créer la partie ▶</button></div>
  <div class="mode"><h2>Rejoindre une partie</h2><label class="champ" for="code">Le code à 4 chiffres<input id="code" inputmode="numeric" maxlength="4" autocomplete="off"></label><button type="button" class="pri" data-rej>Rejoindre ▶</button><h2 style="margin-top:2rem">Sur le même écran</h2><p>Vous passez le téléphone, chacun son tour. Pas besoin de code.</p><a class="btn" href="#duel-ecran">Jouer sur cet écran ▶</a></div></div><p id="msg" role="status"></p>`;
  branche($('#op')); const m = t => $('#msg').textContent = t;
  $('[data-cree]').onclick = () => { const o = { k: opt('k'), s: opt('s'), th: $('#theme').value }; connecter(String(1000 + Math.floor(Math.random() * 9000)), lireNom(), o, m); };
  $('[data-rej]').onclick = () => { const c = $('#code').value.trim(); if (!/^\d{4}$/.test(c)) return m('Écris les 4 chiffres du code.'); connecter(c, lireNom(), null, m); };
}
async function connecter(code, nom, hote, m) {
  m('Connexion…'); let R; const ici = location.hash;
  try { const room = await Promise.race([Promise.resolve(window.claude?.use?.('room')), new Promise(r => setTimeout(() => r(null), 12000))]); if (!room) return m("Le jeu à distance n'est pas disponible ici. Il faut ouvrir le site dans Claude, connecté à son compte, avec un accès donné par le propriétaire. Vous pouvez jouer sur le même écran."); R = await room.join('duel-' + code); }
  catch { return m('La connexion a échoué. Réessaie, ou jouez sur le même écran.'); }
  if (location.hash !== ici) return R.leave(); partie(R, code, nom, hote);
}
function partie(R, code, nom, hote) {
  const G = { st: hote ? { ph: 'l' } : null, rep: { run: 0, a: [] }, cle: '', opts: hote, t0: 0 }; let vivant = true, minut, sansHote = 0;
  const envoie = p => R.presence(p).catch(() => { }), fin = () => { vivant = false; clearInterval(minut); envoie({ n: null }); R.leave().catch(() => { }); }; nettoyer.push(fin);
  envoie({ n: nom, j: hote ? 0 : Date.now(), h: hote ? 1 : 0, a: [], run: 0, ...(hote ? { st: G.st } : {}) });
  const joueurs = () => R.peers().filter(p => p.kind === 'viewer' && typeof p.presence.n === 'string').sort((a, b) => (+a.presence.j || 0) - (+b.presence.j || 0) || (a.peer < b.peer ? -1 : 1)).slice(0, 4);
  const Q = () => (G.lotC === G.st.run ? G.lotV : (G.lotC = G.st.run, G.lotV = lot(G.st.g, G.st.k, G.st.th)));
  const point = p => { const s = G.st; if (!s?.g || p.presence.run !== s.run) return 0; const a = Array.isArray(p.presence.a) ? p.presence.a : []; return Q().slice(0, s.i + (s.ph === 'q' ? 0 : 1)).filter((q, i) => ordre(s.g, i, q)[a[i]]?.[1]).length; };
  const vues = () => joueurs().map((p, i) => ({ n: String(p.presence.n).slice(0, 14), c: COUL[i], s: point(p), moi: p.sameTab, e: G.st?.ph === 'q' ? (p.presence.run === G.st.run && p.presence.a?.[G.st.i] != null ? '✓' : '…') : '' }));
  const regle = st => { G.st = st; envoie({ st }); maj(); };
  const lancer = () => regle({ ph: 'q', i: 0, g: 1 + Math.floor(Math.random() * 1e9), run: Date.now(), ...G.opts });
  function maj() {
    if (!vivant) return; const J = joueurs(), h = R.peers().find(p => p.presence.h === 1 && !p.sameTab); if (!hote) { if (h) { sansHote = 0; const s = h.presence.st; if (s && typeof s === 'object' && /^[lqrf]$/.test(s.ph)) G.st = { ph: s.ph, i: s.i | 0, g: s.g | 0, run: +s.run || 0, k: Math.min(20, s.k | 0), s: s.s | 0, th: THEMES[s.th] || s.th === 'pan' ? s.th : '' }; } else if (!sansHote) sansHote = Date.now(); }
    const dedans = J.some(p => p.sameTab), s = G.st, cle = !s ? 'attente' : s.ph + s.i + '-' + s.run + dedans;
    if (cle !== G.cle) { G.cle = cle; ecran(dedans); } const z = $('#sco'); if (z) z.innerHTML = scores(vues()); const nb = $('#nbj'); if (nb) nb.textContent = `${J.length} sur 4`; const go = $('[data-start]'); if (go) go.disabled = J.length < 2;
    if (hote && s.ph === 'q' && J.length && J.every(p => p.presence.run === s.run && p.presence.a?.[s.i] != null)) { const i = s.i; setTimeout(() => { if (vivant && G.st.ph === 'q' && G.st.i === i) regle({ ...G.st, ph: 'r' }); }, 700); }
  }
  function ecran(dedans) {
    clearInterval(minut); VOIX.stop(); scrollTo(0, 0); const s = G.st, tete = `<div class="haut"><a class="btn" href="#duel">✕ Quitter</a><span class="etq">Code de la partie : <b class="codeP">${code}</b></span></div>`;
    if (!s) { main.innerHTML = `${tete}<h1>Je cherche la partie…</h1><p>Vérifie le code avec la personne qui a créé la partie.</p>`; return; }
    if (!dedans && R.connected()) { main.innerHTML = `${tete}<h1>La partie est complète</h1><p>Il y a déjà 4 joueurs. Tu peux regarder les scores.</p><div id="sco"></div>`; return; }
    if (s.ph === 'l') { main.innerHTML = `${tete}<section class="salle"><div><h1>${hote ? 'Donne ce code aux autres' : 'Tu es dans la partie'}</h1><p class="gros4">${code}</p><p>${hote ? 'Ils ouvrent le site, puis Tests, Le duel, Rejoindre.' : 'La partie commence bientôt. Attends les autres.'}</p>${hote ? '<button type="button" class="pri" data-start disabled>Commencer ▶</button><p>Il faut au moins 2 joueurs.</p>' : ''}</div><div><h2>Joueurs : <span id="nbj"></span></h2><div id="sco"></div></div></section>`; const b = $('[data-start]'); if (b) b.onclick = lancer; return; }
    if (s.ph === 'f') { const v = vues(); main.innerHTML = `${tete}<h1>${v.length > 1 && [...v].sort((a, b) => b.s - a.s)[0].s === [...v].sort((a, b) => b.s - a.s)[1].s ? 'Égalité en tête !' : 'Partie terminée'}</h1>${podium(v)}<div class="cmd">${hote ? '<button type="button" class="pri" data-start>Revanche ▶</button>' : '<p>La personne qui a créé la partie peut lancer une revanche.</p>'}<a class="btn" href="#duel">Quitter</a></div>`; const b = $('[data-start]'); if (b) b.onclick = lancer; return; }
    const q = Q()[s.i]; if (!q) return; const r = ordre(s.g, s.i, q), v = visQ(q), rev = s.ph === 'r'; if (G.rep.run !== s.run) { G.rep = { run: s.run, a: [] }; envoie({ run: s.run, a: [] }); } const mien = G.rep.a[s.i];
    main.innerHTML = `${tete}<div class="haut">${barreP(Math.round(s.i / s.k * 100), 'Avancement')}<b>${s.i + 1} sur ${Math.min(s.k, Q().length)}</b></div>${s.s && !rev ? `<div class="chrono"><div class="barre"><i></i></div><b id="sec"></b></div>` : ''}<div id="sco" class="enligne"></div><div class="${v ? 'scene' : 'seul'}">${v ? `<div class="vis">${v}</div>` : ''}<div id="q">${q.c ? ph(q.c) : ''}<h2><span class="ph">${q.q}</span></h2><ul class="rep">${r.map((x, i) => `<li><button type="button" class="r${rev && x[1] ? ' bon' : rev && i === mien ? ' faux' : ''}" data-i="${i}" ${rev || mien != null ? 'disabled' : ''} aria-pressed="${i === mien}"><b aria-hidden="true">${'ABCD'[i]}</b><span class="ph">${x[0]}</span>${rev && x[1] ? '<span class="statut ok">✓ Bonne réponse</span>' : rev && i === mien ? '<span class="statut non">Ta réponse</span>' : ''}</button></li>`).join('')}</ul>${rev ? `<div class="cor ${r[mien]?.[1] ? '' : 'non'}"><h3>${r[mien]?.[1] ? '✓ Un point pour toi' : '↻ Pas de point'}</h3>${ph(q.ex)}</div>` : `<p id="att">${mien != null ? 'C’est noté. On attend les autres.' : ''}</p>`}<div class="cmd">${btnLire('#q')}${rev ? hote ? `<button type="button" class="pri" data-suiv>${s.i + 1 >= Math.min(s.k, Q().length) ? 'Voir le résultat ▶' : 'Question suivante ▶'}</button>` : '<span>La suite arrive…</span>' : ''}</div></div></div>`;
    if (rev && !G['n' + s.run + s.i]) { G['n' + s.run + s.i] = 1; noteQ(q, !!r[mien]?.[1]); sauver(); }
    $('.rep').onclick = e => { const b = e.target.closest('.r'); if (!b || b.disabled || G.rep.a[s.i] != null) return; const a = G.rep.a.slice(); while (a.length < s.i) a.push(-1); a[s.i] = +b.dataset.i; G.rep.a = a; envoie({ run: s.run, a }); $$('.rep .r').forEach(x => { x.disabled = true; x.setAttribute('aria-pressed', x === b); }); $('#att').textContent = 'C’est noté. On attend les autres.'; };
    const su = $('[data-suiv]'); if (su) su.onclick = () => regle(s.i + 1 >= Math.min(s.k, Q().length) ? { ...s, ph: 'f' } : { ...s, ph: 'q', i: s.i + 1 });
    if (s.s && !rev) { const f = Date.now() + s.s * 1000; const pas = () => { const l = Math.max(0, f - Date.now()), i = $('.chrono i'); if (!i) return clearInterval(minut); i.style.width = l / s.s / 10 + '%'; $('#sec').textContent = Math.ceil(l / 1000) + ' s'; if (!l) { clearInterval(minut); $$('.rep .r').forEach(x => x.disabled = true); if (hote) setTimeout(() => { if (vivant && G.st.ph === 'q' && G.st.i === s.i) regle({ ...G.st, ph: 'r' }); }, 900); } }; pas(); minut = setInterval(pas, 200); }
  }
  R.onPeers(maj, () => { if (vivant) main.innerHTML = '<h1>La connexion est perdue</h1><p>Vous pouvez recommencer une partie.</p><a class="btn pri" href="#duel">Retour au duel</a>'; });
  const veille = setInterval(() => { if (!vivant) return clearInterval(veille); if (sansHote && Date.now() - sansHote > 9000 && G.st) { fin(); clearInterval(veille); main.innerHTML = '<h1>La partie est finie</h1><p>La personne qui a créé la partie est partie.</p><a class="btn pri" href="#duel">Retour au duel</a>'; } else maj(); }, 1500); maj();
}
function duelEcran() {
  main.innerHTML = `<div class="haut"><a class="btn" href="#duel">◀ Duel</a></div><h1>Sur le même écran</h1><p>Chacun répond à son tour, à ses propres questions.</p><div id="op"><fieldset><legend>Les joueurs</legend><div class="joueurs">${[0, 1, 2, 3].map(i => `<label class="champ" for="j${i}" style="--c:${COUL[i]}">Joueur ${i + 1}${i > 1 ? ' (si besoin)' : ''}<input id="j${i}" maxlength="14" autocomplete="off" value="${i ? '' : esc(nomJ())}"></label>`).join('')}</div></fieldset>${optDuel()}</div><p>Le nombre de questions est par joueur.</p><button type="button" class="pri" data-go>Commencer ▶</button>`;
  branche($('#op')); $('[data-o="s"]').closest('fieldset').remove();
  $('[data-go]').onclick = () => {
    const J = [0, 1, 2, 3].map(i => ({ n: $('#j' + i).value.trim(), c: COUL[i], s: 0 })).filter((j, i) => j.n || i < 2).map((j, i) => ({ ...j, n: j.n || 'Joueur ' + (i + 1) })), k = opt('k'), T = lot(1 + Math.floor(Math.random() * 1e9), k * J.length, $('#theme').value); let i = 0;
    const max = Math.floor(T.length / J.length) * J.length;
    const va = () => { VOIX.stop(); scrollTo(0, 0); if (i >= max) { main.innerHTML = `<h1>Partie terminée</h1>${podium(J)}<div class="cmd"><a class="btn pri" href="#duel-ecran" data-enc>Revanche ▶</a><a class="btn" href="#serie">Retour aux tests</a></div>`; $('[data-enc]').onclick = e => { e.preventDefault(); duelEcran(); }; return; }
      const j = J[i % J.length], q = T[i], v = visQ(q); main.innerHTML = `<div class="haut"><a class="btn" href="#duel">✕ Quitter</a>${barreP(Math.round(i / max * 100), 'Avancement')}<b>Tour ${Math.floor(i / J.length) + 1} sur ${max / J.length}</b></div><div id="sco" class="enligne">${scores(J)}</div><p class="tour" style="--c:${j.c}">À toi, ${esc(j.n)}</p><div class="${v ? 'scene' : 'seul'}">${v ? `<div class="vis">${v}</div>` : ''}<div><div id="q"></div><div class="cmd">${btnLire('#q')}<button type="button" class="pri" data-n hidden>Joueur suivant ▶</button></div></div></div>`;
      question($('#q'), { q: q.q, r: q.r, ex: q.ex }, ok => { if (ok) j.s++; $('#sco').innerHTML = scores(J); const b = $('[data-n]'); b.hidden = false; b.onclick = () => { i++; va(); }; }, { ctx: q.c }); }; va();
  };
}

aller();
