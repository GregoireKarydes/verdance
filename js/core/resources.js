// =============================================================
// resources.js — documents débloqués à la fin du jeu (cours complet,
// projet d'évaluation). Liste dans content/config.js › resources.
// =============================================================
import { esc } from './util.js';
import { modal } from './ui.js';
import { CONFIG } from '../content/config.js';

/** Les ressources sont ouvertes si la partie est terminée ou en mode enseignant. */
export const resourcesUnlocked = (state, teacher) => !!(teacher || (state && state.ended));

/** Liste HTML des documents, avec boutons Ouvrir / Télécharger. */
export function resourcesHtml() {
  const list = CONFIG.resources || [];
  if (!list.length) return '<p class="muted">Aucun document configuré.</p>';
  return `<div class="res-list">${list.map(r => {
    const name = r.file.split('/').pop();
    return `<div class="res-item"><div class="res-ico">${r.icon || '📄'}</div><div class="res-txt">
      <b>${esc(r.title)}</b>${r.desc ? `<div class="muted small">${esc(r.desc)}</div>` : ''}
      <div class="row"><a class="btn small" href="${esc(r.file)}" download="${esc(name)}">⬇ Télécharger</a><a class="btn small ghost" href="${esc(r.file)}" target="_blank" rel="noopener">Ouvrir ↗</a></div>
    </div></div>`;
  }).join('')}</div>`;
}

/** Bouton vers les slides du débrief de fin de journée (enseignant). */
export function debriefLink() {
  return `<div class="res-item"><div class="res-ico">🎤</div><div class="res-txt"><b>Débrief de fin de journée</b><div class="muted small">Slides d’échange avec les élèves, avec vos notes d’animation (aucune connaissance requise).</div><div class="row"><a class="btn small" href="debrief.html" target="_blank" rel="noopener">Ouvrir le débrief ↗</a></div></div></div>`;
}

/** Fenêtre « Ressources ». */
export function openResources(teacher = false) {
  return modal(`${teacher ? `<p class="muted">🧑‍🏫 Accès enseignant.</p>${debriefLink()}` : ''}${resourcesHtml()}`, { title: 'Ressources du cours', icon: '📚', wide: true });
}
