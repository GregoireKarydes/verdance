// =============================================================
// live.js — outils réels branchés sur le jeu
// • éCO2mix (RTE, via Open Data Réseaux Énergies) : l'électricité
//   française en ce moment même, sans clé ni inscription.
// • Green Web Check (Green Web Foundation) : un site est-il hébergé
//   chez un fournisseur qui prouve son électricité renouvelable ?
// Si un service ne répond pas, le joueur reçoit un lien vers l'outil.
// =============================================================
import { modal } from './ui.js';
import { esc, md } from './util.js';
import { audio } from './audio.js';
import { logEvent } from './state.js';
import { heat } from './tension.js';

const ECO2MIX_URL = 'https://odre.opendatasoft.com/api/explore/v2.1/catalog/datasets/eco2mix-national-tr/records?order_by=date_heure%20desc&limit=1&where=taux_co2%20is%20not%20null';
const ECO2MIX_SITE = 'https://www.rte-france.com/eco2mix';
const GREEN_API = 'https://api.thegreenwebfoundation.org/api/v3/greencheck/';
const GREEN_SITE = 'https://www.thegreenwebfoundation.org/green-web-check/';

async function getJSON(url, ms = 8000) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try { const r = await fetch(url, { signal: ctl.signal, headers: { accept: 'application/json' } }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); }
  finally { clearTimeout(t); }
}
const live = S => (S.tracker.live = S.tracker.live || {});
const n0 = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// ---------------------------------------------------------------- éCO2mix
const SOURCES = [['nucleaire', 'Nucléaire', '#e0c040'], ['hydraulique', 'Hydraulique', '#3a8ad8'], ['eolien', 'Éolien', '#7ad0e0'], ['solaire', 'Solaire', '#ffb030'], ['bioenergies', 'Bioénergies', '#5aaa4a'], ['gaz', 'Gaz', '#c06a3a'], ['charbon', 'Charbon', '#555'], ['fioul', 'Fioul', '#8a3a6a']];

export async function liveEco2mix(g) {
  const S = g.state; g.busy++;
  try {
    const m = modal(`<div class="live"><p class="muted">Connexion aux données de RTE…</p></div>`, { title: 'Le réseau électrique français, maintenant', icon: '⚡', wide: true });
    const body = m.body.querySelector('.live');
    let rec = null;
    try { const j = await getJSON(ECO2MIX_URL); rec = (j.results || j.records || [])[0]; if (rec && rec.fields) rec = rec.fields; } catch (e) { rec = null; }
    if (!rec || typeof rec.taux_co2 !== 'number') {
      body.innerHTML = `<p>Les données en direct ne répondent pas (pas de connexion, ou service indisponible).</p>
        <p>Ouvre l’application officielle de RTE : tu y verras la production d’électricité par filière et son intensité carbone, rafraîchies tous les quarts d’heure.</p>
        <p><a class="btn" href="${ECO2MIX_SITE}" target="_blank" rel="noopener">⚡ Ouvrir éCO2mix (RTE) ↗</a></p>`;
      await m.done; return;
    }
    const parts = SOURCES.map(([k, l, c]) => [l, Math.max(0, +rec[k] || 0), c]).filter(p => p[1] > 0);
    const tot = parts.reduce((a, p) => a + p[1], 0) || 1;
    const when = rec.date_heure ? new Date(rec.date_heure).toLocaleString('fr-FR', { weekday: 'long', hour: '2-digit', minute: '2-digit' }) : '';
    const co2 = Math.round(rec.taux_co2);
    body.innerHTML = `
      <div class="live-big"><div><b>${co2}</b><small>g CO₂ par kWh<br>en France ${esc(when)}</small></div>${rec.consommation ? `<div><b>${n0(rec.consommation / 1000)} GW</b><small>consommés en ce moment</small></div>` : ''}</div>
      <div class="mixbar">${parts.map(([l, v, c]) => `<span style="flex:${v};background:${c}" title="${esc(l)} ${Math.round(v / tot * 100)} %"></span>`).join('')}</div>
      <div class="mixleg">${parts.map(([l, v, c]) => `<span><i style="background:${c}"></i>${esc(l)} ${Math.round(v / tot * 100)} %</span>`).join('')}</div>
      <p>Pour comparer : une électricité produite au <b>charbon</b> émet de l’ordre de <b>1 000 g CO₂e/kWh</b>, au <b>gaz</b> environ <b>400 à 500 g</b>. La France est l’un des réseaux les moins carbonés d’Europe, grâce au nucléaire et à l’hydraulique.</p>
      <div class="ha-q"><b>Ton équipe doit lancer un très gros calcul (3 heures de serveurs). Qu’est-ce qui compte le plus ?</b></div>
      <div class="ha-opts">
        <button class="btn ghost lv-o" data-o="0">Le lancer quand l’électricité est la moins carbonée… mais surtout se demander s’il est vraiment nécessaire</button>
        <button class="btn ghost lv-o" data-o="1">Le lancer tout de suite, l’électricité française est verte</button>
        <button class="btn ghost lv-o" data-o="2">Le lancer en pleine nuit, c’est toujours mieux</button></div>
      <div class="lv-fb"></div>
      <p class="muted small">Données : RTE, éCO2mix temps réel (Open Data Réseaux Énergies), mises à jour tous les quarts d’heure.</p>`;
    const fb = body.querySelector('.lv-fb');
    body.querySelectorAll('.lv-o').forEach(b => b.addEventListener('click', () => {
      const ok = b.dataset.o === '0';
      body.querySelectorAll('.lv-o').forEach(x => { x.disabled = true; x.classList.toggle('good', x.dataset.o === '0'); });
      fb.innerHTML = `<div class="learn ${ok ? 'ok' : 'ko'}"><div class="learn-x">${md(ok
        ? 'Exact. Déplacer un calcul vers les heures les moins carbonées (ou vers une région au mix plus propre), c’est le **calcul « carbon-aware »** : très efficace dans les pays au mix fossile. Mais le meilleur kWh reste celui qu’on ne consomme pas.'
        : b.dataset.o === '1' ? 'Même avec une électricité bas carbone, 3 heures de serveurs consomment de l’énergie et sollicitent du matériel. Et le même calcul, lancé dans un pays dont l’électricité vient du charbon ou du gaz, peut émettre plusieurs fois, voire plus de dix fois plus. La question d’abord : est-il nécessaire ?' : 'Pas toujours : selon les pays et les saisons, l’électricité la moins carbonée peut être en milieu de journée (solaire) ou la nuit. Il faut regarder les données… et se demander si le calcul est nécessaire.')}</div></div>`;
      audio.sfx(ok ? 'quest' : 'blip');
      const L = live(S); if (!L.eco2mix) { heat(g, -2); } L.eco2mix = { co2, at: Date.now(), ok };
      logEvent(S, 'live', { tool: 'eco2mix', co2 });
    }));
    await m.done;
  } finally { g.busy--; }
}

// ---------------------------------------------------------------- Green Web Check
const cleanDomain = s => String(s || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, 'www.').split(/[/?#]/)[0].replace(/[^a-z0-9.-]/g, '');

export async function liveGreenCheck(g) {
  const S = g.state; g.busy++;
  try {
    const m = modal(`<div class="live">
      <p>Le site de ton école, de ton entreprise, de ton média préféré… est-il hébergé chez un fournisseur qui <b>prouve</b> utiliser une électricité renouvelable ? Teste-le avec la vraie base de la <b>Green Web Foundation</b>.</p>
      <div class="row"><input type="text" class="gw-in" placeholder="ex. monecole.fr" autocomplete="off" style="flex:1"><button class="btn gw-go">Tester ➜</button></div>
      <div class="gw-out"></div>
      <p class="muted small">Seul le nom de domaine est envoyé à la Green Web Foundation (api.thegreenwebfoundation.org). <a href="${GREEN_SITE}" target="_blank" rel="noopener">Ouvrir le Green Web Check ↗</a></p></div>`, { title: 'Ce site est-il vert ?', icon: '🌐', wide: true });
    const inp = m.body.querySelector('.gw-in'), out = m.body.querySelector('.gw-out');
    const go = async () => {
      const d = cleanDomain(inp.value); if (!d || !d.includes('.')) { out.innerHTML = '<p class="bad">Indique un nom de domaine, par exemple <b>monecole.fr</b>.</p>'; return; }
      out.innerHTML = '<p class="muted">Vérification…</p>';
      let r = null; try { r = await getJSON(GREEN_API + encodeURIComponent(d)); } catch (e) { r = null; }
      if (!r || typeof r.green !== 'boolean') { out.innerHTML = `<p>Le service ne répond pas. Fais le test directement sur le site : <a class="btn small" href="${GREEN_SITE}" target="_blank" rel="noopener">Green Web Check ↗</a></p>`; return; }
      const host = r.hosted_by || '';
      out.innerHTML = `<div class="gw-res ${r.green ? 'green' : 'grey'}"><b>${esc(d)}</b> : ${r.green ? '🌿 hébergé chez un fournisseur « vert » reconnu' : '⚪ aucune preuve d’électricité renouvelable trouvée'}${host ? `<br><small>Hébergeur : ${esc(host)}</small>` : ''}</div>
        <p class="small">${md(r.green
          ? '**Vert** signifie que l’hébergeur a fourni des preuves d’achat ou de production d’électricité renouvelable. Ce n’est pas « zéro impact » : les serveurs sont fabriqués, et une page lourde reste lourde. Ensuite, mesure-la (EcoIndex).'
          : '**Gris** ne veut pas dire « sale » : l’hébergeur n’a simplement pas fourni de preuve à la Green Web Foundation. C’est une bonne question à poser à ton service informatique, ou un critère pour ton prochain choix d’hébergement.')}</p>`;
      audio.sfx(r.green ? 'quest' : 'blip');
      const L = live(S); if (!L.greencheck) { L.greencheck = []; heat(g, -2); }
      if (L.greencheck.length < 8) L.greencheck.push({ domain: d, green: r.green, host, at: Date.now() });
      logEvent(S, 'live', { tool: 'greencheck', domain: d, green: r.green });
    };
    m.body.querySelector('.gw-go').addEventListener('click', go);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    setTimeout(() => inp.focus(), 50);
    await m.done;
  } finally { g.busy--; }
}
