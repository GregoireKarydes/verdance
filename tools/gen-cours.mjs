// =============================================================
// gen-cours.mjs — génère le support de cours PDF (indépendant du jeu)
// Usage : node tools/gen-cours.mjs [sortie.html]
//   → écrit le HTML du cours (par défaut tools/out/cours-green-it.html)
//   → si Playwright est installé (npm i playwright), produit aussi
//     ressources/Cours-Green-IT.pdf ; sinon, ouvrez le HTML
//     dans Chrome › Imprimer › Enregistrer au format PDF.
// Contenu factuel : js/content/ · édition du cours : tools/cours-edition.mjs
// =============================================================
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT } from '../js/content/index.js';
import * as E from './cours-edition.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_HTML = resolve(process.argv[2] || resolve(ROOT, 'tools/out/cours-green-it.html'));
const OUT_PDF = resolve(ROOT, 'ressources/Cours-Green-IT.pdf');
const C = CONTENT;

// ---------------------------------------------------------------- Nettoyage
const ANC = 'ancien(?:ne)?s? (?:cours|site(?: du cours)?|images? du cours)';
const removed = [];
function clean(s, key = '') {
  if (s == null) return s;
  let t = String(s);
  for (const [a, b] of E.GLOBAL_FIX) t = t.split(a).join(b);
  for (const [a, b] of (E.TEXT_FIX[key] || [])) t = t.split(a).join(b);
  t = t.replace(new RegExp(`\\s*;\\s*l[’']${ANC}[^);\\n]*`, 'gi'), m => { removed.push([key, m]); return ''; });
  t = t.replace(new RegExp(`\\s*\\((?:[^()]|\\([^()]*\\))*${ANC}(?:[^()]|\\([^()]*\\))*\\)`, 'gi'), m => { removed.push([key, m]); return ''; });
  t = t.replace(new RegExp(`(?<!\\*)\\*(?!\\*)[^*\\n]*${ANC}[^*\\n]*(?<!\\*)\\*(?!\\*)`, 'gi'), m => { removed.push([key, m]); return ''; });
  t = t.split('\n').map(line => line.split(/(?<=[.!?»])\s+(?=[«A-ZÀ-ÖØ-Ý*•①-⑨0-9])/).filter(se => {
    if (new RegExp(ANC, 'i').test(se)) { removed.push([key, se]); return false; } return true;
  }).join(' ')).join('\n');
  t = t.replace(/(^|\s)\*\*(?=\s|$)/g, '$1');
  return t.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/ {2,}/g, ' ').replace(/ ([,.])/g, '$1').trim();
}
function cleanSource(s, key) {
  if (!s || s === '—') return '';
  const parts = String(s).split(/\s*;\s*/).filter(p => p && !new RegExp(ANC, 'i').test(p) && !/^ce jeu/i.test(p));
  return clean(parts.join(' ; '), key);
}

// ---------------------------------------------------------------- Mise en forme
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const inline = s => { const links = []; const t0 = String(s ?? '').replace(/\[\s*([^\]]+?)\s*\]\(\s*([^)\s]+)\s*\)/g, (m, txt, url) => { links.push(`<a href="${esc(url)}">${esc(txt)}</a>`); return `\u0000${links.length - 1}\u0000`; }); return inline0(t0).replace(/\u0000(\d+)\u0000/g, (m, i) => links[+i]); };
const inline0 = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/(^|[\s(«])\*(?!\s)(.+?)\*(?=[\s).,;:!?»]|$)/g, '$1<i>$2</i>')
  .replace(/\b((?:https?:\/\/)?(?:www\.)?[a-z0-9-]+\.(?:fr|org|com|gouv\.fr|io|net)(?:\/[^\s<)]*)?)/gi, (m) => /^https?:/.test(m) || /\.(fr|org|com|io|net)/.test(m) ? `<a href="${m.startsWith('http') ? m : 'https://' + m}">${m}</a>` : m);
function blocks(s) {
  const out = []; let list = null, ol = null;
  const flush = () => { if (list) { out.push(`<ul>${list.join('')}</ul>`); list = null; } if (ol) { out.push(`<ol>${ol.join('')}</ol>`); ol = null; } };
  for (const raw of String(s || '').split('\n')) {
    const l = raw.trim();
    if (!l) { flush(); continue; }
    let m;
    if ((m = l.match(/^[•\-–]\s+(.*)/))) { if (ol) flush(); (list = list || []).push(`<li>${inline(m[1])}</li>`); continue; }
    if ((m = l.match(/^(\d+)[.)]\s+(.*)/))) { if (list) flush(); (ol = ol || []).push(`<li>${inline(m[2])}</li>`); continue; }
    flush(); out.push(`<p>${inline(l)}</p>`);
  }
  flush(); return out.join('');
}
const ytLink = (id, t) => `https://www.youtube.com/watch?v=${id}${t ? `&t=${t}s` : ''}`;
const toSec = ts => ts.split(':').map(Number).reduce((a, b) => a * 60 + b, 0);

// ---------------------------------------------------------------- Graphiques (SVG)
function chartSvg(ch) {
  const W = 640, F = 'font-family="Fira Sans, sans-serif"';
  const pal = ['#2f8a3e', '#e0a030', '#2f6ab0', '#c0392b', '#7a5cc0', '#4ab0a0'];
  if (ch.type === 'line') {
    const H = 260, L = 50, R = 20, T = 20, B = 50, xs = ch.points.map(p => p[0]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = ch.ymin ?? Math.min(...ch.points.map(p => p[1])), y1 = ch.ymax ?? Math.max(...ch.points.map(p => p[1]));
    const X = x => L + (x - x0) / (x1 - x0) * (W - L - R), Y = y => T + (1 - (y - y0) / (y1 - y0)) * (H - T - B);
    let g = '';
    if (ch.band) g += `<rect x="${X(ch.band[0])}" y="${T}" width="${X(ch.band[1]) - X(ch.band[0])}" height="${H - T - B}" fill="#2f8a3e" opacity=".12"/><text x="${(X(ch.band[0]) + X(ch.band[1])) / 2}" y="${T + 14}" text-anchor="middle" font-size="11" fill="#2f8a3e" ${F}>${esc(ch.bandLabel || '')}</text>`;
    g += `<line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="#999"/><line x1="${L}" y1="${T}" x2="${L}" y2="${H - B}" stroke="#999"/>`;
    for (const t of ch.xticks || []) g += `<text x="${X(t)}" y="${H - B + 16}" text-anchor="middle" font-size="10" fill="#555" ${F}>${t}</text>`;
    for (const t of ch.yticks || []) g += `<text x="${L - 6}" y="${Y(t) + 3}" text-anchor="end" font-size="10" fill="#555" ${F}>${t}</text>`;
    g += `<polyline fill="none" stroke="#2f6ab0" stroke-width="2" points="${ch.points.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}"/>`;
    for (const mk of ch.markers || []) g += `<line x1="${X(mk.x)}" y1="${T}" x2="${X(mk.x)}" y2="${H - B}" stroke="#c0392b" stroke-dasharray="3 3"/><text x="${X(mk.x) + (X(mk.x) > W * 0.7 ? -4 : 4)}" y="${T + 28 + (mk.dy || 0)}" text-anchor="${X(mk.x) > W * 0.7 ? 'end' : 'start'}" font-size="10" fill="#c0392b" ${F}>${esc(mk.label)}</text>`;
    if (ch.xlabel) g += `<text x="${(L + W - R) / 2}" y="${H - 12}" text-anchor="middle" font-size="10.5" fill="#333" ${F}>${esc(ch.xlabel)}</text>`;
    return `<svg viewBox="0 0 ${W} ${H}" class="chart">${g}</svg>`;
  }
  if (ch.type === 'donut') {
    const H = 230, cx = 130, cy = 115, r = 90, ir = 55, tot = ch.values.reduce((a, b) => a + b, 0); let a = -Math.PI / 2, g = '';
    ch.values.forEach((v, i) => {
      const a2 = a + v / tot * Math.PI * 2, lg = a2 - a > Math.PI ? 1 : 0, p = (ang, rr) => `${cx + rr * Math.cos(ang)},${cy + rr * Math.sin(ang)}`;
      g += `<path d="M${p(a, r)} A${r},${r} 0 ${lg} 1 ${p(a2, r)} L${p(a2, ir)} A${ir},${ir} 0 ${lg} 0 ${p(a, ir)} Z" fill="${pal[i % pal.length]}"/>`; a = a2;
      g += `<rect x="260" y="${40 + i * 30}" width="14" height="14" fill="${pal[i % pal.length]}"/><text x="282" y="${52 + i * 30}" font-size="12" ${F}>${esc(ch.labels[i])} — <tspan font-weight="600">${String(v).replace('.', ',')}${esc(ch.unit || '')}</tspan></text>`;
    });
    if (ch.center) g += `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="13" font-weight="600" ${F}>${esc(ch.center)}</text>`;
    return `<svg viewBox="0 0 ${W} ${H}" class="chart">${g}</svg>`;
  }
  if (ch.type === 'bars' || ch.type === 'hbars') {
    const n = ch.values.length, max = ch.max || Math.max(...ch.values) * 1.1;
    if (ch.type === 'hbars') {
      const H = 30 + n * 34, L = 230; let g = '';
      ch.values.forEach((v, i) => { const w = v / max * (W - L - 70); g += `<text x="${L - 8}" y="${30 + i * 34}" text-anchor="end" font-size="11.5" ${F}>${esc(ch.labels[i])}</text><rect x="${L}" y="${17 + i * 34}" width="${w}" height="20" fill="${i === ch.highlight ? '#c0392b' : '#2f8a3e'}"/><text x="${L + w + 6}" y="${31 + i * 34}" font-size="11.5" font-weight="600" ${F}>${String(v).replace('.', ',')}${esc(ch.unit || '')}</text>`; });
      return `<svg viewBox="0 0 ${W} ${H}" class="chart">${g}</svg>`;
    }
    const H = 230, B = 40, T = 20, bw = Math.min(110, (W - 80) / n - 30); let g = `<line x1="40" y1="${H - B}" x2="${W - 20}" y2="${H - B}" stroke="#999"/>`;
    ch.values.forEach((v, i) => { const h = v / max * (H - B - T), x = 60 + i * ((W - 80) / n); g += `<rect x="${x}" y="${H - B - h}" width="${bw}" height="${h}" fill="${(ch.colors && ch.colors[i]) || '#2f8a3e'}"/><text x="${x + bw / 2}" y="${H - B - h - 6}" text-anchor="middle" font-size="12" font-weight="600" ${F}>${String(v).replace('.', ',')}${esc(ch.unit || '')}</text><text x="${x + bw / 2}" y="${H - B + 16}" text-anchor="middle" font-size="11" ${F}>${esc(ch.labels[i])}</text>`; });
    return `<svg viewBox="0 0 ${W} ${H}" class="chart">${g}</svg>`;
  }
  if (ch.type === 'grid') {
    const cols = ch.cols, rows = Math.max(...ch.cells.map(c => c.r)) + 1, cw = (W - 20) / cols, chh = cols > 5 ? 34 : 46, H = rows * chh + 10 + (ch.legend ? 30 : 0); let g = '';
    for (const c of ch.cells) g += `<rect x="${10 + c.c * cw + 2}" y="${5 + c.r * chh + 2}" width="${cw - 4}" height="${chh - 4}" rx="4" fill="${c.col}"/><text x="${10 + c.c * cw + cw / 2}" y="${5 + c.r * chh + chh / 2 + 4}" text-anchor="middle" font-size="${cols > 5 ? 12 : 11}" ${F}>${esc(c.s)}</text>`;
    (ch.legend || []).forEach((l, i) => { g += `<rect x="${10 + i * 150}" y="${rows * chh + 16}" width="12" height="12" fill="${l.col}"/><text x="${28 + i * 150}" y="${rows * chh + 26}" font-size="11" ${F}>${esc(l.t)}</text>`; });
    return `<svg viewBox="0 0 ${W} ${H}" class="chart">${g}</svg>`;
  }
  return '';
}

// ---------------------------------------------------------------- Rattachements au chapitre
const regionOf = id => (C.CODEX[id] || {}).region;
const muralsBy = {}; for (const [id, m] of Object.entries(C.MURALS)) { const r = regionOf((m.codex || [])[0]); if (r) (muralsBy[r] = muralsBy[r] || []).push([id, m]); }
const videosBy = {}; for (const [id, v] of Object.entries(C.VIDEOS)) { const r = (E.VIDEO_TEXT[id] || {}).chapter || regionOf((v.codex || [])[0]); if (r) (videosBy[r] = videosBy[r] || []).push([id, v]); }
const qcmBy = {};
for (const [pid, p] of Object.entries(C.PUZZLES)) if (p.type === 'qcm') p.questions.forEach((q, i) => (qcmBy[p.region] = qcmBy[p.region] || []).push({ key: `${pid}#${i}`, q: q.q, options: q.options, a: q.a, x: q.explain }));
for (const q of C.COMBAT_QCM) (qcmBy[q.r] = qcmBy[q.r] || []).push({ key: `combat:${q.id}`, q: q.q, options: q.options, a: q.a, x: q.explain });
const stmtsBy = {}; for (const s of C.STATEMENTS) (stmtsBy[s.home] = stmtsBy[s.home] || []).push(s);

// ---------------------------------------------------------------- Construction
const toc = []; let anchor = 0; const A = () => 'a' + (++anchor);
const html = [];
const h = s => html.push(s);

// Couverture
h(`<section class="cover"><div class="c-top">${esc(E.META.level)}</div><h1>${esc(E.META.title)}</h1><div class="c-sub">${esc(E.META.subtitle)}</div>
  <div class="c-author">${esc(E.META.author)}</div><div class="c-ed">${esc(E.META.edition)}</div></section>`);
// Sommaire (rempli au 2e passage)
h(`<section class="toc"><h2>Sommaire</h2><div id="toc">@@TOC@@</div></section>`);
// Avant-propos
const pre = A(); toc.push({ id: pre, t: 'Avant-propos', lvl: 1, find: 'Avant-propos' });
h(`<section class="chap"><h2 id="${pre}">Avant-propos</h2>${blocks(E.PREFACE)}<blockquote>${esc(E.QUOTE)}</blockquote><h3>Comment utiliser ce support</h3><ul>${E.HOWTO.map(x => `<li>${inline(x)}</li>`).join('')}</ul></section>`);

for (const mod of E.MODULES) {
  if (mod.n > 0) { const id = A(); toc.push({ id, t: `Module ${mod.n} — ${mod.title}`, lvl: 0, find: `MODULE ${mod.n}` }); h(`<section class="module"><div class="m-n">Module ${mod.n}</div><h1 id="${id}">${esc(mod.title)}</h1><ul class="m-list">${mod.chapters.map(c => `<li>Chapitre ${c.n} — ${esc(c.title)}</li>`).join('')}</ul></section>`); }
  for (const ch of mod.chapters) {
    const r = ch.r, id = A(), label = ch.n === 'Intro' ? 'Introduction' : `Chapitre ${ch.n}`;
    toc.push({ id, t: `${label} — ${ch.title}`, lvl: 1, find: label.toUpperCase() });
    const answers = [];
    h(`<section class="chap"><div class="ch-k">${label}</div><h2 id="${id}">${esc(ch.title)}</h2>`);
    h(`<div class="obj"><b>Objectifs du chapitre</b><ul>${ch.learn.map(l => `<li>${inline(l)}</li>`).join('')}</ul></div>`);

    // Vidéos
    const vids = videosBy[r] || [];
    if (vids.length) {
      h(`<h3>${vids.length > 1 ? 'Les vidéos du chapitre' : 'La vidéo du chapitre'}</h3>`);
      for (const [vid, v] of vids) {
        const vt = E.VIDEO_TEXT[vid] || {};
        const intel = (v.intel || []).map((x, i) => E.VIDEO_INTEL_FIX[`${vid}#${i}`] || clean(x, 'video:' + vid));
        h(`<div class="video"><div class="v-head"><span class="v-play">▶</span><div><a class="v-title" href="${ytLink(v.yt, v.start)}">${esc(v.title)}</a><div class="v-meta">${esc(v.source)} · ${esc(v.duration)} · <a href="${ytLink(v.yt, v.start)}">youtu.be/${esc(v.yt)}</a></div></div></div>
          ${vt.why ? `<p>${inline(vt.why)}</p>` : ''}
          <div class="v-k">Pendant le visionnage, repérez :</div><ul>${intel.map(x => { const m = x.match(/\[(\d{1,2}:\d{2}(?::\d{2})?)\]/); const body = x.replace(/\s*\[\d{1,2}:\d{2}(?::\d{2})?\]\s*/, ' ').trim(); return `<li>${m ? `<a class="ts" href="${ytLink(v.yt, toSec(m[1]))}">${m[1]}</a> ` : ''}${inline(body)}</li>`; }).join('')}</ul></div>`);
      }
    }

    // Fiches de cours
    h(`<h3>L’essentiel du cours</h3>`);
    for (const [cid, c] of Object.entries(C.CODEX)) {
      if (c.region !== r || E.DROP_CODEX.includes(cid)) continue;
      const src = cleanSource(c.source, cid);
      h(`<div class="fiche"><h4>${esc(E.CODEX_TITLES[cid] || c.title)}</h4>${blocks(clean(c.text, cid))}${src ? `<div class="src">Source : ${inline(src)}</div>` : ''}</div>`);
    }
    // Graphiques
    for (const [mid, m] of muralsBy[r] || []) {
      const src = cleanSource(m.source, 'mural:' + mid);
      h(`<figure class="fig"><figcaption>${esc(E.MURAL_TITLES[mid] || m.title)}</figcaption><div class="f-t">${esc(m.chart.title || '')}</div>${chartSvg(m.chart)}${m.chart.note ? `<div class="f-n">${esc(m.chart.note)}</div>` : ''}${m.text ? blocks(clean(m.text, 'mural:' + mid)) : ''}${src ? `<div class="src">Source : ${inline(src)}</div>` : ''}</figure>`);
    }
    // Séquence
    const seq = (E.SEQUENCE_FIX[r]) || (C.STORY.SEQUENCES || {})[r];
    if (seq) h(`<div class="seq"><b>À retenir — ${esc(seq.theme)}</b><div class="steps">${seq.steps.map(s => `<span>${esc(s)}</span>`).join('<i>→</i>')}</div><p>${inline(seq.explain)}</p></div>`);

    // Idées reçues
    const st = stmtsBy[r] || [];
    if (st.length) h(`<h3>Idées reçues : vrai ou faux ?</h3><table class="vf"><thead><tr><th>Affirmation</th><th>Réponse</th><th>Pourquoi</th></tr></thead><tbody>${st.map(s => `<tr><td>${inline(clean(s.t, s.id))}</td><td class="${s.v ? 'v' : 'f'}">${s.v ? 'VRAI' : 'FAUX'}</td><td>${inline(clean(s.x, s.id))}</td></tr>`).join('')}</tbody></table>`);

    // Activités pratiques
    const acts = E.ACTIVITIES[r] || [];
    if (acts.length) { h(`<h3>Activités pratiques</h3>`); for (const a of acts) h(`<div class="act"><div class="a-h"><b>${esc(a.title)}</b>${a.time ? `<span>⏱ ${esc(a.time)}</span>` : ''}</div>${blocks(a.text)}${a.link ? `<p class="a-l">→ <a href="${esc(a.link)}">${esc(a.linkLabel || a.link)}</a></p>` : ''}</div>`); }

    // Exercices d'application
    const exs = E.EXERCISES[r] || []; let exn = 0;
    if (exs.length) {
      h(`<h3>Exercices d’application</h3>`);
      for (const ex of exs) {
        const p = C.PUZZLES[ex.puzzle]; exn++; const tag = `Exercice ${exn}`;
        let body = '', ans = '';
        if (p.type === 'match') {
          body = `<p class="cats">Catégories : ${p.cats.map((c, i) => `<b>${String.fromCharCode(65 + i)}</b> = ${inline(c)}`).join(' · ')}</p><table class="ex"><tbody>${p.items.map((it, i) => `<tr><td>${i + 1}. ${inline(clean(it.t))}</td><td class="blank">……</td></tr>`).join('')}</tbody></table>`;
          ans = p.items.map((it, i) => `${i + 1} → ${String.fromCharCode(65 + it.cat)}`).join(' · ');
        } else if (p.type === 'order') {
          const items = p.items.map((t, i) => [t.replace(/^[^\wÀ-ÿ«]+/u, ''), i]); const shuf = [...items].sort((a, b) => ((a[1] * 7 + 3) % items.length) - ((b[1] * 7 + 3) % items.length));
          body = `<ul class="ord">${shuf.map(([t]) => `<li>${inline(t)}</li>`).join('')}</ul>`; ans = items.map(([t], i) => `${i + 1}. ${inline(t)}`).join(' · ');
        } else if (p.type === 'lock') {
          body = `<table class="ex"><tbody>${p.dials.map(d => `<tr><td>${inline(d.label)}</td><td class="blank">Dépassée / Zone sûre</td></tr>`).join('')}</tbody></table>`;
          ans = p.dials.map(d => `${inline(d.label)} : ${d.a === 1 ? 'dépassée' : 'zone sûre'}`).join(' · ');
        } else if (p.type === 'input') {
          const extra = String(p.intro || '').split('\n\n').slice(1).join('\n\n');
          body = `${extra ? blocks(clean(extra)) : ''}<table class="ex"><tbody>${p.fields.map(f => `<tr><td>${inline(f.q)}</td><td class="blank">……</td></tr>`).join('')}</tbody></table>`;
          ans = p.fields.map(f => `${inline(f.q)} : <b>${f.num !== undefined ? String(f.num).replace('.', ',') : esc(f.accept[0])}</b>`).join(' · ');
        }
        h(`<div class="exo"><div class="e-h">${tag}</div><p>${inline(ex.intro)}</p>${body}</div>`);
        answers.push(`<p><b>${tag}.</b> ${ans}${p.explain ? ` — ${inline(clean(p.explain, ex.puzzle))}` : ''}</p>`);
      }
    }

    // S'entraîner (QCM)
    const qs = (qcmBy[r] || []).map(q => ({ ...q, ...(E.QCM_FIX[q.key] || {}) })).filter(q => !q.drop);
    if (qs.length) {
      h(`<h3>S’entraîner</h3><ol class="qcm">${qs.map(q => `<li><p>${inline(clean(q.q, q.key))}</p><ol type="a">${q.options.map(o => `<li>${inline(clean(o, q.key))}</li>`).join('')}</ol></li>`).join('')}</ol>`);
      answers.push(`<p class="ra-h">S’entraîner</p><ol class="ra">${qs.map(q => `<li><b>${String.fromCharCode(97 + q.a)})</b> ${inline(clean(q.options[q.a], q.key))}${q.x ? ` — ${inline(clean(q.x, q.key))}` : ''}</li>`).join('')}</ol>`);
    }

    // Questions de réflexion
    const qr = E.QUESTIONS[r] || [];
    if (qr.length) h(`<h3>Questions de réflexion</h3><ol class="refl">${qr.map(q => `<li>${inline(q)}</li>`).join('')}</ol>`);

    // À retenir
    const recap = ((C.STORY.CHAPTERS || {})[r] || {}).recap;
    if (recap) h(`<div class="recap"><b>Ce qu’il faut retenir</b><ol>${recap.map(x => `<li>${inline(clean(x))}</li>`).join('')}</ol></div>`);

    if (answers.length) h(`<div class="answers"><h3>Réponses commentées — ${label}</h3>${answers.join('')}</div>`);
    h(`</section>`);
  }
}

// Conclusion, action, chiffres, ressources
const idc = A(); toc.push({ id: idc, t: 'Conclusion — Passer à l’action', lvl: 0, find: 'Conclusion — Passer à l’action' });
h(`<section class="chap"><h2 id="${idc}">Conclusion — Passer à l’action</h2>${blocks(E.CONCLUSION)}${E.ACTIONS.map(g => `<h3>${esc(g.t)}</h3><ul class="check">${g.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`).join('')}</section>`);
const idk = A(); toc.push({ id: idk, t: 'Les chiffres clés en une page', lvl: 1, find: 'Les chiffres clés en une page' });
const keyfacts = E.MODULES.flatMap(m => m.chapters).filter(c => c.r !== 'village').map(c => `<div class="kf"><b>${esc(c.title)}</b><ul>${(((C.STORY.CHAPTERS || {})[c.r] || {}).recap || []).map(x => `<li>${inline(clean(x))}</li>`).join('')}</ul></div>`).join('');
h(`<section class="chap keyfacts"><h2 id="${idk}">Les chiffres clés en une page</h2><div class="kfs">${keyfacts}</div></section>`);
const idf = A(); toc.push({ id: idf, t: 'Pour aller plus loin', lvl: 1, find: 'Pour aller plus loin' });
h(`<section class="chap"><h2 id="${idf}">Pour aller plus loin</h2><ul class="further">${E.FURTHER.map(([t, u]) => `<li>${esc(t)} — <a href="${esc(u)}">${esc(u.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</a></li>`).join('')}</ul></section>`);

// ---------------------------------------------------------------- Feuille de style
const CSS = `
@page { size: A4; margin: 20mm 18mm 20mm 18mm; }
* { box-sizing: border-box; }
html { font: 10.5pt/1.5 "Bitstream Charter", "Charter", Georgia, serif; color: #1d1d1b; }
body { margin: 0; }
h1, h2, h3, h4, .ch-k, .m-n, .v-title, .obj b, .recap b, .seq b, .e-h, figcaption, th, .a-h, .c-top, .c-sub, .c-author, .c-ed { font-family: "Fira Sans", sans-serif; }
a { color: #1f6a35; text-decoration: none; } a:hover { text-decoration: underline; }
p { margin: .45em 0; } ul, ol { margin: .4em 0 .6em; padding-left: 1.4em; } li { margin: .18em 0; }
code { font: 9pt "DejaVu Sans Mono", monospace; background: #f1f3f0; padding: 0 .25em; border-radius: 3px; word-break: break-all; }
.cover { height: 257mm; display: flex; flex-direction: column; justify-content: center; padding: 0 10mm; background: linear-gradient(160deg, #eef6ef 0%, #fff 60%); border-left: 6mm solid #2f8a3e; page-break-after: always; }
.cover h1 { font-size: 34pt; line-height: 1.1; margin: .3em 0; color: #16301c; }
.c-top { font-size: 12pt; letter-spacing: .2em; text-transform: uppercase; color: #2f8a3e; font-weight: 600; }
.c-sub { font-size: 16pt; color: #444; } .c-author { margin-top: 30mm; font-size: 14pt; font-weight: 600; } .c-ed { color: #666; }
.toc { page-break-after: always; } .toc h2 { margin-top: 0; }
.toc-l { display: flex; gap: .4em; margin: .25em 0; } .toc-l a { color: #1d1d1b; } .toc-l .dots { flex: 1; border-bottom: 1px dotted #aaa; transform: translateY(-.3em); } .toc-l.l0 { font-family: "Fira Sans", sans-serif; font-weight: 600; margin-top: .9em; color: #2f8a3e; } .toc-l.l0 a { color: #2f8a3e; } .toc-l.l1 { padding-left: 1.2em; }
.module { page-break-before: always; page-break-after: always; height: 240mm; display: flex; flex-direction: column; justify-content: center; }
.module h1 { font-size: 28pt; color: #16301c; margin: .2em 0 .6em; } .m-n { font-size: 13pt; letter-spacing: .2em; text-transform: uppercase; color: #2f8a3e; font-weight: 600; } .m-list { font-family: "Fira Sans", sans-serif; font-size: 12pt; list-style: none; padding: 0; } .m-list li { padding: .3em 0; border-bottom: 1px solid #e3e8e3; }
.chap { page-break-before: always; }
.ch-k { color: #2f8a3e; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; font-size: 10pt; }
h2 { font-size: 20pt; color: #16301c; margin: .1em 0 .6em; line-height: 1.2; }
h3 { font-size: 13pt; color: #2f8a3e; margin: 1.4em 0 .5em; padding-bottom: .15em; border-bottom: 1.5px solid #cfe3d2; page-break-after: avoid; }
h4 { font-size: 11pt; color: #16301c; margin: 0 0 .3em; page-break-after: avoid; }
blockquote { margin: 1em 0; padding: .6em 1em; border-left: 3px solid #2f8a3e; background: #f4f8f4; font-style: italic; }
.obj { background: #f4f8f4; border: 1px solid #cfe3d2; border-radius: 6px; padding: .6em .9em; margin: .6em 0 1em; } .obj b { color: #2f8a3e; }
.fiche { margin: .9em 0 1.1em; page-break-inside: avoid; }
.src { font-size: 8.5pt; color: #666; margin-top: .25em; font-style: italic; }
.video { border: 1.5px solid #2f6ab0; border-radius: 8px; padding: .6em .9em; margin: .8em 0; page-break-inside: avoid; background: #f5f8fc; }
.v-head { display: flex; gap: .7em; align-items: center; } .v-play { width: 2em; height: 2em; border-radius: 50%; background: #c0392b; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 11pt; flex: none; }
.v-title { font-weight: 600; font-size: 11.5pt; color: #1b3f73; } .v-meta { font-size: 9pt; color: #555; } .v-k { font-family: "Fira Sans", sans-serif; font-size: 9.5pt; font-weight: 600; margin-top: .4em; color: #1b3f73; }
.ts { font: 600 8.5pt "Fira Sans", sans-serif; background: #2f6ab0; color: #fff; padding: 0 .35em; border-radius: 3px; }
.fig { margin: 1em 0; page-break-inside: avoid; border: 1px solid #e3e8e3; border-radius: 6px; padding: .6em .8em; } figcaption { font-weight: 600; color: #16301c; } .f-t { font-size: 9pt; color: #555; } .f-n { font-size: 8.5pt; color: #777; font-style: italic; }
.chart { width: 100%; height: auto; margin: .3em 0; }
.seq { background: #fff8e8; border: 1px solid #f0d9a0; border-radius: 6px; padding: .6em .9em; margin: 1em 0; page-break-inside: avoid; } .seq b { color: #8a5a00; }
.steps { display: flex; flex-wrap: wrap; align-items: center; gap: .3em; margin: .4em 0; } .steps span { background: #fff; border: 1px solid #e0c070; border-radius: 4px; padding: .15em .5em; font-family: "Fira Sans", sans-serif; font-size: 9.5pt; } .steps i { color: #b08020; font-style: normal; }
table { width: 100%; border-collapse: collapse; font-size: 9.5pt; margin: .5em 0; } th { text-align: left; background: #eef6ef; padding: .3em .4em; font-size: 9pt; } td { padding: .3em .4em; border-bottom: 1px solid #e6e6e6; vertical-align: top; } tr { page-break-inside: avoid; }
.vf td:nth-child(1) { width: 38%; } .vf td:nth-child(2) { width: 9%; font: 600 9pt "Fira Sans", sans-serif; } .vf .v { color: #2f8a3e; } .vf .f { color: #c0392b; }
.act { border-left: 3px solid #e0a030; padding: .3em .9em; margin: .8em 0; page-break-inside: avoid; } .a-h { display: flex; justify-content: space-between; } .a-h span { font-size: 9pt; color: #8a5a00; } .a-l { font-family: "Fira Sans", sans-serif; font-size: 9.5pt; }
.exo { margin: .9em 0; page-break-inside: avoid; } .e-h { font-weight: 600; color: #2f6ab0; } .cats { font-size: 9.5pt; } .ex td.blank { width: 22%; color: #aaa; text-align: center; } .ord li { list-style: "☐  "; }
.qcm > li { margin: .6em 0; page-break-inside: avoid; } .qcm > li > p { margin: 0 0 .2em; font-weight: 600; } .qcm ol { margin: 0; }
.refl li { margin: .5em 0; }
.recap { background: #16301c; color: #fff; border-radius: 6px; padding: .7em 1em; margin: 1.2em 0; page-break-inside: avoid; } .recap b { color: #9aff7a; } .recap li { margin: .3em 0; }
.answers { margin-top: 1.4em; padding-top: .4em; border-top: 2px dashed #ccc; font-size: 9pt; } .answers h3 { border: 0; color: #666; font-size: 11pt; } .ra-h { font-weight: 600; font-family: "Fira Sans", sans-serif; margin-top: .8em; } .ra li { margin: .25em 0; }
.check li { list-style: "☐  "; }
.kfs { columns: 2; column-gap: 8mm; font-size: 9pt; } .kf { break-inside: avoid; margin-bottom: .8em; } .kf b { font-family: "Fira Sans", sans-serif; color: #2f8a3e; }
.further li { margin: .35em 0; }
`;

function page(tocHtml) {
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${esc(E.META.title)} — ${esc(E.META.subtitle)}</title><meta name="author" content="${esc(E.META.author)}"><style>${CSS}</style></head><body>${html.join('\n').replace('@@TOC@@', tocHtml)}</body></html>`;
}
const tocHtml = pages => toc.map(e => `<div class="toc-l l${e.lvl}"><a href="#${e.id}">${esc(e.t)}</a><span class="dots"></span><span>${pages && pages[e.id] ? pages[e.id] : ''}</span></div>`).join('');

// ---------------------------------------------------------------- Contrôle
const plain = page(tocHtml()).replace(/<style>[\s\S]*?<\/style>/, '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
const hits = [];
for (const re of E.BANNED) { const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'); let m; while ((m = g.exec(plain))) hits.push(`${re} → « …${plain.slice(Math.max(0, m.index - 60), m.index + 60).replace(/\s+/g, ' ')}… »`); }
mkdirSync(dirname(OUT_HTML), { recursive: true });
writeFileSync(resolve(dirname(OUT_HTML), 'nettoyage.log'), removed.map(([k, s]) => `[${k}] ${s}`).join('\n') + '\n\n== Contrôle ==\n' + hits.join('\n'));
if (hits.length) { console.error(`⚠ ${hits.length} formulation(s) à revoir (voir ${resolve(dirname(OUT_HTML), 'nettoyage.log')}) :\n` + hits.slice(0, 40).join('\n')); if (!process.env.FORCE) process.exit(1); }
writeFileSync(OUT_HTML, page(tocHtml()));
console.log('HTML :', OUT_HTML);

// ---------------------------------------------------------------- PDF (optionnel, Playwright)
let pw = null; try { pw = await import('playwright'); } catch (e) { /* facultatif */ }
if (!pw) { console.log('Playwright absent : ouvrez le HTML dans Chrome › Imprimer › Enregistrer au format PDF.'); process.exit(0); }
const browser = await pw.chromium.launch(); const pg = await browser.newPage();
const footer = `<div style="width:100%;font:8px 'Fira Sans',sans-serif;color:#888;padding:0 18mm;display:flex;justify-content:space-between"><span>${esc(E.META.footer)}</span><span class="pageNumber"></span></div>`;
const opts = { format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: footer, margin: { top: '20mm', bottom: '20mm', left: '18mm', right: '18mm' } };
// 1er passage, puis lecture du PDF (pdftotext) pour numéroter le sommaire
await pg.setContent(page(tocHtml()), { waitUntil: 'load' });
const pdfOpts = { ...opts, outline: true, tagged: true };
await pg.pdf({ path: OUT_PDF, ...pdfOpts });
let pages = null;
try {
  const { execFileSync } = await import('node:child_process');
  const txt = execFileSync('pdftotext', ['-layout', OUT_PDF, '-'], { encoding: 'utf8', maxBuffer: 64 << 20 }).split('\f');
  pages = {}; let from = 2; // après la couverture et le sommaire
  for (const e of toc) { const norm = x => x.replace(/\s+/g, ' '); for (let i = from; i < txt.length; i++) if (norm(txt[i]).includes(e.find)) { pages[e.id] = i + 1; from = i; break; } }
} catch (e) { console.log('pdftotext absent : sommaire sans numéros de page.'); }
if (pages) { await pg.setContent(page(tocHtml(pages)), { waitUntil: 'load' }); await pg.pdf({ path: OUT_PDF, ...pdfOpts }); writeFileSync(OUT_HTML, page(tocHtml(pages))); }
await browser.close();
console.log('PDF :', OUT_PDF);
