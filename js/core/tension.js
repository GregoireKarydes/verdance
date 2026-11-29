// =============================================================
// tension.js — le Miroir (empreinte réelle de l'élève) et la
// Surchauffe (jauge de tension : choc → levier → preuve).
// Contenu : content/miroir.js et content/surchauffe.js
// =============================================================
import { HEAT, HEAT_INTRO, HEAT_EVENTS, HEAT_TIPPING } from '../content/surchauffe.js';
import { MIRROR, computeMirror, mirrorLine, fmtInt } from '../content/miroir.js';
import { modal, toast } from './ui.js';
import { esc, md, clamp } from './util.js';
import { audio } from './audio.js';
import { text } from './gfx.js';
import { logEvent } from './state.js';

// ---------------------------------------------------------------- Le Miroir
/** Formulaire de saisie des équipements (au début d'une nouvelle partie). */
export async function mirrorForm(pousse = '') {
  const m = modal(`<div class="mirror">
    <div class="chap-head">${pousse}<div><div class="chap-k">Avant de partir</div><div class="chap-t">Le miroir</div></div></div>
    <p>L’Omnium n’est pas qu’un conte. Il se nourrit de chaque appareil fabriqué, chaque donnée stockée, chaque vidéo regardée. <b>Y compris les tiens.</b></p>
    <p>Combien d’appareils possèdes-tu ? Compte aussi ceux qui dorment dans un tiroir mais fonctionnent encore. Rien n’est envoyé sur Internet.</p>
    <div class="mir-grid">${MIRROR.devices.map(d => `<label class="mir-it"><span><b>${esc(d.label)}</b>${d.hint ? `<small>${esc(d.hint)}</small>` : ''}</span>
      <span class="mir-num"><button type="button" class="btn small ghost mm" data-d="${d.id}">−</button><input type="number" min="0" max="50" value="${d.def}" data-id="${d.id}"><button type="button" class="btn small ghost mp" data-d="${d.id}">+</button></span></label>`).join('')}</div>
    <label class="ifield"><span>Tous les combien changes-tu de smartphone ?</span><select class="mir-renew">${MIRROR.renew.map((r, i) => `<option value="${r.y}" ${i === 1 ? 'selected' : ''}>${esc(r.t)}</option>`).join('')}</select></label>
    <div class="row end"><button class="btn ghost mir-skip">Je ne sais pas (moyenne française)</button><button class="btn big mir-ok">Voir mon reflet ➜</button></div></div>`, { title: 'Le miroir', icon: '🪞', wide: true, closable: false });
  const inp = id => m.body.querySelector(`input[data-id="${id}"]`);
  m.body.querySelectorAll('.mm,.mp').forEach(b => b.addEventListener('click', () => { const i = inp(b.dataset.d); i.value = clamp((+i.value || 0) + (b.classList.contains('mp') ? 1 : -1), 0, 50); audio.sfx('blip'); }));
  m.body.querySelector('.mir-skip').addEventListener('click', () => m.close({ skip: true }));
  m.body.querySelector('.mir-ok').addEventListener('click', () => {
    const counts = {}; MIRROR.devices.forEach(d => { counts[d.id] = clamp(Math.round(+inp(d.id).value || 0), 0, 50); });
    m.close({ counts, renew: +m.body.querySelector('.mir-renew').value });
  });
  const r = await m.done;
  if (r.skip) { // moyenne française ≈ 11 appareils
    const counts = { phone: 2, laptop: 1, desktop: 1, screen: 1, tv: 1, tablet: 1, other: 4 };
    return { ...computeMirror(counts, 2.5), skipped: true };
  }
  return computeMirror(r.counts, r.renew);
}

/** Révélation : le choc chiffré, puis le levier. */
export async function mirrorReveal(mir, pousse = '') {
  const pct = mir.budgetPct;
  const m = modal(`<div class="mirror reveal">
    <div class="chap-head">${pousse}<div><div class="chap-k">${mir.skipped ? 'Le reflet d’un Français moyen' : 'Ton reflet'}</div><div class="chap-t">Ce que l’Omnium sait de toi</div></div></div>
    <div class="mir-big"><div><b>${mir.n}</b><small>appareils<br>(moyenne française ≈ ${MIRROR.averageDevices})</small></div>
      <div class="hot"><b>${fmtInt(mir.kg)} kg</b><small>CO₂e émis pour<br>les fabriquer</small></div>
      ${mir.mat ? `<div><b>${(mir.mat / 1000).toFixed(1).replace('.', ',')} t</b><small>de matières extraites<br>(smartphones, portables, écrans)</small></div>` : ''}</div>
    <p>Fabriquer tes appareils a émis autant que <b>${fmtInt(mir.km)} km en voiture</b>. C’est <b>${pct} %</b> de ce qu’une personne pourra émettre <i>en une année entière</i> pour respecter l’Accord de Paris (≈ 2 t CO₂e en 2050), pour tout : se nourrir, se loger, se déplacer…</p>
    ${mir.renewYears ? `<p>Rien que ton rythme de renouvellement du smartphone représente <b>${String(mir.phonePerYear).replace('.', ',')} kg CO₂e par an</b> de fabrication.</p>
    <div class="mir-lever">🌱 <b>Le levier le plus puissant :</b> garder ton téléphone <b>2 ans de plus</b> économiserait environ <b>${String(mir.phoneSave).replace('.', ',')} kg CO₂e par an</b>. Pas de sacrifice : juste du temps.</div>` : ''}
    <p class="muted small">Ordres de grandeur, qui varient selon les modèles. ${esc(MIRROR.sources)}</p>
    <div class="row end"><button class="btn big mr-ok">Je comprends ➜</button></div></div>`, { title: 'Ton reflet', icon: '🪞', wide: true, closable: false });
  m.body.querySelector('.mr-ok').addEventListener('click', () => m.close(true));
  audio.sfx('wrong');
  await m.done;
}

/** Ligne personnalisée pour l'ouverture d'un chapitre (HTML ou ''). */
export function mirrorBox(S, region) {
  const t = mirrorLine(S.mirror, region);
  return t ? `<div class="chap-mirror">🪞 ${md(t)}</div>` : '';
}

// ---------------------------------------------------------------- La Surchauffe
export function heatState(S) {
  if (!S.heat) S.heat = { v: HEAT.start, start: HEAT.start, max: HEAT.start, armed: {}, seen: [], events: [], introduced: false };
  return S.heat;
}
/** Niveau de départ selon le miroir (votre empreinte nourrit l'Omnium). */
export function heatFromMirror(S) {
  const H = heatState(S); const kg = S.mirror ? S.mirror.kg : 0;
  H.v = H.start = H.max = Math.round(HEAT.start + clamp(kg / 150, 0, HEAT.mirrorBonusMax));
}
/** Fait varier la jauge. g : jeu ; key : clé de HEAT.gains, ou nombre. */
export function heat(g, key, opts = {}) {
  const S = g.state; if (!S) return;
  const H = heatState(S); const d = typeof key === 'number' ? key : (HEAT.gains[key] || 0); if (!d) return;
  const before = H.v; H.v = clamp(H.v + d, 0, 100); H.max = Math.max(H.max, H.v);
  for (const t of HEAT.thresholds) if (H.armed[t] === false && H.v <= t - HEAT.rearm) H.armed[t] = true;
  for (const t of HEAT.thresholds) if (before < t && H.v >= t && H.armed[t] !== false) { H.armed[t] = false; g.heatPending = Math.max(g.heatPending || 0, t); }
  if (!opts.silent && Math.abs(d) >= 1 && g.player) g.float(`Surchauffe ${d > 0 ? '+' : '−'}${Math.round(Math.abs(d))}`, g.player.x, g.player.y - 28, d > 0 ? '#ff7a4a' : '#7fe0ff');
}
/** Montée avec le temps de jeu actif (appelée depuis update, hors pause). */
export function heatTick(g, dt) {
  if (!g.state || g.teacher && g.teacher.freezeHeat) return;
  if (performance.now() - g.lastInput > 120000) return; // inactif : on n'accuse pas l'élève
  if (g.map && g.map.temple) return;                    // pas de pression pendant une énigme de temple
  heat(g, HEAT.perMinute * dt / 60, { silent: true });
}

/** Barre de Surchauffe dans le HUD (sous la Verdance). */
export function drawHeatHUD(g, ctx, VW) {
  const H = heatState(g.state); const v = H.v, k = v / 100;
  const x = VW / 2 - 48, y = 17, w = 96;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(x - 2, y - 2, w + 4, 9);
  ctx.fillStyle = '#2a1010'; ctx.fillRect(x, y, w, 5);
  const pulse = v >= 70 ? 0.6 + 0.4 * Math.sin(g.time * 6) : 1;
  ctx.globalAlpha = pulse; ctx.fillStyle = v >= 85 ? '#ff2a1a' : v >= 70 ? '#ff5a1a' : v >= 50 ? '#ff8a2a' : '#ffb04a'; ctx.fillRect(x, y, w * k, 5); ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; for (const t of HEAT.thresholds) if (t < 100) ctx.fillRect(x + w * t / 100, y - 1, 1, 7);
  if (!(g.map && g.map.temple)) text(ctx, `Surchauffe ${Math.round(v)} %`, VW / 2, y + 7, v >= 70 ? '#ffb0a0' : '#ffd8b0', 6, 'center');
}
/** Voile rouge et coupures quand la Surchauffe est forte. */
export function drawHeatOverlay(g, ctx, VW, VH) {
  const v = heatState(g.state).v; if (v < 45) return;
  const k = clamp((v - 45) / 55, 0, 1);
  ctx.fillStyle = `rgba(255,40,0,${0.18 * k})`; ctx.fillRect(0, 0, VW, VH);
  if (g.settings.reduceMotion) return;
  // ondes de chaleur
  ctx.fillStyle = `rgba(255,120,40,${0.05 * k})`;
  for (let i = 0; i < 6; i++) { const yy = (g.time * 18 + i * VH / 6) % VH; ctx.fillRect(0, yy, VW, 2); }
  // coupures de courant (à partir de 85 %)
  if (v >= 85 && (g.time % 15) < 0.4) { ctx.fillStyle = 'rgba(0,0,0,0.82)'; ctx.fillRect(0, 0, VW, VH); text(ctx, 'COUPURE DU RÉSEAU', VW / 2, VH / 2 - 4, '#ff6a4a', 8, 'center'); }
}

/** Explication de la jauge, une fois. */
export async function heatIntro(g) {
  const H = heatState(g.state); if (H.introduced) return; H.introduced = true;
  const m = modal(`<div class="chap"><div class="chap-head">${g.pousseImg(56)}<div><div class="chap-k">Attention</div><div class="chap-t">La Surchauffe : ${Math.round(H.v)} %</div></div></div>
    <div class="prose">${md(HEAT_INTRO)}</div>${g.state.mirror && !g.state.mirror.skipped ? `<div class="chap-mirror">🪞 Ton empreinte nourrit l’Omnium : elle a fait démarrer la jauge à <b>${Math.round(H.v)} %</b> au lieu de ${HEAT.start} %.</div>` : ''}
    <div class="row end"><button class="btn big h-ok">Compris ➜</button></div></div>`, { title: 'Pousse s’inquiète', icon: '🌡', wide: true, closable: false });
  m.body.querySelector('.h-ok').addEventListener('click', () => m.close(true));
  await m.done;
}

/** Choisit la prochaine alerte : d'abord la région en cours, puis l'ordre de la liste. */
function nextEvent(g) {
  const H = heatState(g.state);
  const fresh = HEAT_EVENTS.filter(e => !H.seen.includes(e.id));
  if (!fresh.length) { H.seen = []; return HEAT_EVENTS[Math.floor(Math.random() * HEAT_EVENTS.length)]; }
  return fresh.find(e => e.region === g.region) || fresh.find(e => !e.region) || fresh[0];
}

/** Alerte : le choc, le levier, la preuve. */
export async function heatEvent(g, level) {
  const S = g.state, H = heatState(S); const ev = nextEvent(g);
  g.busy++;
  try {
    audio.sfx('wrong'); g.shake(level >= 85 ? 4 : 2); g.flash(level >= 85 ? 'rgba(255,0,0,0.35)' : 'rgba(255,120,0,0.25)');
    if (level >= 100) {
      const t = modal(`<div class="heat-alert tipping"><div class="ha-level">100 %</div><div class="prose">${md(HEAT_TIPPING.text)}</div><div class="row end"><button class="btn big t-ok">Agir maintenant ➜</button></div></div>`, { title: HEAT_TIPPING.title, icon: '🔥', wide: true, closable: false });
      t.body.querySelector('.t-ok').addEventListener('click', () => t.close(true)); await t.done;
    }
    const opts = ev.options.map((o, i) => [o, i]).sort(() => Math.random() - 0.5);
    const m = modal(`<div class="heat-alert">
      <div class="ha-head"><div class="ha-level">${Math.round(H.v)} %</div><div><div class="chap-k">Alerte Surchauffe</div><div class="chap-t">${esc(ev.title)}</div></div></div>
      <div class="ha-real"><span class="ha-tag">Dans le vrai monde</span>${md(ev.choc)}<div class="src">Source : ${esc(ev.src)}</div></div>
      <div class="ha-q"><b>${esc(ev.q)}</b></div>
      <div class="ha-opts">${opts.map(([o, i]) => `<button class="btn ghost ha-o" data-i="${i}">${esc(o.t)}</button>`).join('')}</div></div>`,
      { title: 'La Surchauffe monte', icon: '🌡', wide: true, closable: false });
    m.body.querySelectorAll('.ha-o').forEach(b => b.addEventListener('click', () => m.close(+b.dataset.i)));
    const pick = await m.done; const o = ev.options[pick]; const ok = !!o.ok;
    const before = Math.round(H.v);
    heat(g, ok ? 'leverOk' : 'leverKo', { silent: true });
    audio.sfx(ok ? 'quest' : 'blip');
    const good = ev.options.find(x => x.ok);
    const r = modal(`<div class="heat-alert">
      <div class="learn ${ok ? 'ok' : 'ko'}"><div class="learn-v">${ok ? '✔ Le bon levier' : '✗ Pas le meilleur levier'}</div>
      <div class="learn-x">${md(o.fb)}</div>${ok ? '' : `<div class="learn-x"><b>Le levier efficace :</b> ${md(good.t)}. ${md(good.fb)}</div>`}</div>
      <div class="ha-proof"><span class="ha-tag ok">Ça marche</span>${md(ev.proof)}</div>
      <div class="ha-delta">Surchauffe : ${before} % → <b>${Math.round(H.v)} %</b></div>
      <div class="row end"><button class="btn big r-ok">Continuer ➜</button></div></div>`, { title: ok ? 'La Surchauffe recule' : 'Il reste du chemin', icon: ok ? '❄' : '🌡', wide: true, closable: false });
    r.body.querySelector('.r-ok').addEventListener('click', () => r.close(true)); await r.done;
    H.seen.push(ev.id); H.events.push({ id: ev.id, level, ok, at: Date.now() });
    logEvent(S, 'heat_event', { id: ev.id, level, ok });
    g.save();
  } finally { g.busy--; }
}

/** Résumé pour le bilan. */
export function heatReport(S) {
  if (!S.heat) return null;
  const H = S.heat;
  return { start: Math.round(H.start), max: Math.round(H.max), final: Math.round(H.v), events: H.events.length, leversOk: H.events.filter(e => e.ok).length };
}
