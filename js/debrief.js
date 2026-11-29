// =============================================================
// debrief.js — slides du débrief de fin de journée (debrief.html)
// Contenu : content/debrief.js. Accès : code enseignant.
// Clavier : ← → Espace (navigation), N (notes), T (minuteur), F (plein écran)
// La « vue animateur » s'ouvre dans une 2e fenêtre, synchronisée.
// =============================================================
import { CONFIG } from './content/config.js';
import { DEBRIEF } from './content/debrief.js';
import { esc, md } from './core/util.js';

const $ = s => document.querySelector(s);
const S = DEBRIEF.slides;
const OK_KEY = 'verdance.debrief.ok';
const presenter = new URLSearchParams(location.search).has('presenter');
const chan = 'BroadcastChannel' in window ? new BroadcastChannel('verdance-debrief') : null;
let i = 0, notes = presenter, timer = null, timerEnd = 0, timerLeft = 0;

const nl = s => md(s).replace(/\n/g, '<br>');

// ---------------------------------------------------------------- Accès
function unlocked() { try { return sessionStorage.getItem(OK_KEY) === '1'; } catch (e) { return false; } }
function open() {
  try { sessionStorage.setItem(OK_KEY, '1'); } catch (e) { /* */ }
  $('#lock').remove(); $('#deck').classList.remove('hidden');
  if (presenter) { document.body.classList.add('presenter'); document.title = 'Verdance — Vue animateur'; }
  const h = parseInt(location.hash.slice(1), 10); if (h > 0 && h <= S.length) i = h - 1;
  render();
}
function tryCode() { if ($('#code').value === CONFIG.teacherCode) open(); else $('#err').textContent = 'Code incorrect.'; }
$('#go').addEventListener('click', tryCode);
$('#code').addEventListener('keydown', e => { if (e.key === 'Enter') tryCode(); });
if (unlocked()) open();

// ---------------------------------------------------------------- Affichage
function notesHtml(s, k) {
  const nx = S[k + 1];
  return `${k === 0 ? `<h3>Votre posture</h3><ul>${DEBRIEF.posture.map(p => `<li>${md(p)}</li>`).join('')}</ul>` : ''}
    <div class="meta">Slide ${k + 1} / ${S.length}${s.time ? ` · ⏱ ${esc(s.time)}` : ''}${k === 0 ? ` · Durée totale : ${esc(DEBRIEF.duration)}` : ''}</div>
    ${s.say ? `<h3>Ce que vous dites</h3><div class="say">${md(s.say)}</div>` : ''}
    ${s.tips && s.tips.length ? `<h3>Pour animer</h3><ul>${s.tips.map(t => `<li>${md(t)}</li>`).join('')}</ul>` : ''}
    ${s.silence ? `<h3>Si personne ne parle</h3><ul><li>${md(s.silence)}</li></ul>` : ''}
    ${nx ? `<div class="next">Ensuite : <b>${esc(nx.kicker)}</b> — ${esc(nx.q.replace(/\n/g, ' '))}</div>` : ''}`;
}
function render() {
  const s = S[i];
  $('#slide').innerHTML = `${s.icon ? `<div class="s-icon">${s.icon}</div>` : ''}
    ${s.kicker ? `<div class="s-kicker">${esc(s.kicker)}</div>` : ''}
    <div class="s-q">${nl(s.q)}</div>
    ${s.sub ? `<div class="s-sub">${nl(s.sub)}</div>` : ''}
    ${s.showProject ? `<div class="row center s-proj">${(CONFIG.resources || []).map(r => `<a class="btn" href="${esc(r.file)}" target="_blank" rel="noopener">${r.icon || '📄'} ${esc(r.title)}</a>`).join('')}</div>` : ''}
    <div class="timer hidden" id="timer"></div>`;
  $('#notes').innerHTML = notesHtml(s, i);
  $('#notes').classList.toggle('hidden', !notes);
  $('#deck').classList.toggle('with-notes', notes);
  $('#count').textContent = `${i + 1} / ${S.length}`;
  $('#dots').innerHTML = S.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'past' : ''}"></i>`).join('');
  $('#prev').disabled = i === 0; $('#next').disabled = i === S.length - 1;
  history.replaceState(null, '', location.pathname + location.search + '#' + (i + 1));
  stopTimer(true);
}
function go(k, broadcast = true) {
  k = Math.max(0, Math.min(S.length - 1, k)); if (k === i) return;
  i = k; render();
  if (broadcast && chan) chan.postMessage({ t: 'go', i });
}
if (chan) chan.onmessage = e => { const m = e.data || {}; if (m.t === 'go') go(m.i, false); if (m.t === 'timer') m.on ? startTimer(m.secs, false) : stopTimer(false, false); };

// ---------------------------------------------------------------- Minuteur
function startTimer(secs, broadcast = true) {
  stopTimer(true); timerLeft = secs; timerEnd = Date.now() + secs * 1000;
  const el = $('#timer'); el.classList.remove('hidden', 'done');
  const tick = () => {
    const left = Math.max(0, Math.round((timerEnd - Date.now()) / 1000));
    el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    if (!left) { el.classList.add('done'); clearInterval(timer); timer = null; }
  };
  tick(); timer = setInterval(tick, 250);
  if (broadcast && chan) chan.postMessage({ t: 'timer', on: true, secs });
}
function stopTimer(silent = false, broadcast = true) {
  if (timer) clearInterval(timer); timer = null;
  const el = $('#timer'); if (el) el.classList.add('hidden');
  if (!silent && broadcast && chan) chan.postMessage({ t: 'timer', on: false });
}
function toggleTimer() {
  const el = $('#timer');
  if (el && !el.classList.contains('hidden')) { stopTimer(); return; }
  startTimer(S[i].timer || 180);
}

// ---------------------------------------------------------------- Documents, fiche, plein écran
function docs() {
  const w = document.createElement('div'); w.className = 'modal-wrap';
  w.innerHTML = `<div class="modal wide" role="dialog" aria-modal="true"><div class="mhead"><div class="mtitle">📚 Documents du cours</div><button class="mclose" aria-label="Fermer">✕</button></div>
    <div class="mbody">${(CONFIG.resources || []).map(r => `<div class="row">${r.icon || '📄'} <b>${esc(r.title)}</b> <a class="btn small" href="${esc(r.file)}" target="_blank" rel="noopener">Ouvrir ↗</a></div>`).join('')}</div></div>`;
  const close = () => w.remove();
  w.addEventListener('click', e => { if (e.target === w || e.target.closest('.mclose')) close(); });
  $('#modal-layer').appendChild(w);
}
function printSheet() {
  $('#sheet').innerHTML = `<h1>${esc(DEBRIEF.title)} — fiche animateur</h1>
    <p class="m">Durée : ${esc(DEBRIEF.duration)} · ${S.length} slides · ouvrir <b>debrief.html</b> et saisir le code enseignant. Flèches pour avancer, N pour les notes, T pour le minuteur.</p>
    <h2>Votre posture</h2><ul>${DEBRIEF.posture.map(p => `<li>${md(p)}</li>`).join('')}</ul>
    ${S.map((s, k) => `<div class="card"><h2>${k + 1}. ${esc(s.kicker)}${s.time ? ` <span class="m">(${esc(s.time)})</span>` : ''}</h2>
      <div class="q">${esc(s.q)}</div>${s.sub ? `<div class="m">${esc(s.sub)}</div>` : ''}
      ${s.say ? `<div class="say">🗣 ${md(s.say)}</div>` : ''}
      ${s.tips && s.tips.length ? `<ul>${s.tips.map(t => `<li>${md(t)}</li>`).join('')}</ul>` : ''}
      ${s.silence ? `<div><b>Si personne ne parle :</b> ${md(s.silence)}</div>` : ''}</div>`).join('')}`;
  window.print();
}
function full() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); }
function toggleNotes() { notes = !notes; render(); }

$('#prev').addEventListener('click', () => go(i - 1));
$('#next').addEventListener('click', () => go(i + 1));
$('#b-notes').addEventListener('click', toggleNotes);
$('#b-timer').addEventListener('click', toggleTimer);
$('#b-docs').addEventListener('click', docs);
$('#b-print').addEventListener('click', printSheet);
$('#b-full').addEventListener('click', full);
$('#b-pres').addEventListener('click', () => window.open(`debrief.html?presenter#${i + 1}`, 'verdance-presenter', 'width=1100,height=720'));
if (presenter) $('#b-pres').classList.add('hidden');
$('#slide').addEventListener('click', () => go(i + 1));

addEventListener('keydown', e => {
  if ($('#deck').classList.contains('hidden') || e.target.tagName === 'INPUT') return;
  const k = e.key;
  if (k === 'ArrowRight' || k === ' ' || k === 'PageDown') { e.preventDefault(); go(i + 1); }
  else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); go(i - 1); }
  else if (k === 'Home') go(0); else if (k === 'End') go(S.length - 1);
  else if (k === 'n' || k === 'N') toggleNotes();
  else if (k === 't' || k === 'T') toggleTimer();
  else if (k === 'f' || k === 'F') full();
  else if (k === 'Escape') { const m = document.querySelector('#modal-layer .modal-wrap'); if (m) m.remove(); }
});
