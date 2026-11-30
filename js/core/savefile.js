// =============================================================
// savefile.js — exporter / importer une sauvegarde (changement de PC,
// de navigateur, ou simple copie de secours). Fichier JSON lisible.
// =============================================================
import { esc, fmtDuration } from './util.js';
import { toast, confirmBox } from './ui.js';
import { loadState, saveState, listReports } from './state.js';
import { downloadBlob } from './report.js';

const FORMAT = 'verdance-save';
const REPORTS_KEY = 'verdance.reports.v1';

const clean = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Télécharge la sauvegarde courante (et les bilans déjà générés). */
export function exportSave(state = loadState()) {
  if (!state) { toast('Aucune partie à exporter dans ce navigateur.', 'bad'); return false; }
  const d = new Date();
  const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}_${String(d.getHours()).padStart(2, '0')}h${String(d.getMinutes()).padStart(2, '0')}`;
  const data = { format: FORMAT, v: 1, exported: d.toISOString(), save: state, reports: listReports() };
  const name = `Verdance_sauvegarde_${clean(state.identity && state.identity.prenom) || 'joueur'}_${stamp}.json`;
  downloadBlob(JSON.stringify(data), name, 'application/json');
  toast('💾 Sauvegarde exportée. Garde ce fichier (clé USB, mail, cloud) pour reprendre sur un autre PC.', 'good', 5000);
  return true;
}

/** Vérifie et renvoie { save, reports } depuis le texte d'un fichier. */
export function parseSaveFile(text) {
  let o; try { o = JSON.parse(text); } catch (e) { throw new Error('Ce fichier n’est pas une sauvegarde Verdance (format illisible).'); }
  const save = o && o.format === FORMAT ? o.save : o; // accepte aussi un état brut
  if (!save || save.version !== 1 || !save.identity || !save.quests || !save.tracker) throw new Error('Ce fichier n’est pas une sauvegarde Verdance valide.');
  return { save, reports: Array.isArray(o.reports) ? o.reports : [] };
}

function pickFile() {
  return new Promise(res => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
    i.addEventListener('change', () => res(i.files && i.files[0] || null), { once: true });
    i.click();
  });
}

const summary = s => `**${esc(s.identity.prenom || '?')} ${esc(s.identity.nom || '')}** — ${fmtDuration(s.tracker.totalTime || 0)} de jeu · ${Object.keys(s.seeds || {}).length}/8 graines`;

/** Demande un fichier, confirme, puis remplace la sauvegarde. Renvoie true si importé. */
export async function importSave() {
  const f = await pickFile(); if (!f) return false;
  let data; try { data = parseSaveFile(await f.text()); } catch (e) { toast(esc(e.message), 'bad', 5000); return false; }
  const cur = loadState();
  const msg = cur
    ? `Importer la partie de ${summary(data.save)} ?\n\nElle **remplacera** la partie actuelle de ce navigateur (${summary(cur)}).`
    : `Importer la partie de ${summary(data.save)} ?`;
  if (!(await confirmBox(msg, 'Importer', 'Annuler'))) return false;
  if (!saveState(data.save)) { toast('Import impossible : stockage du navigateur plein ou bloqué.', 'bad', 5000); return false; }
  if (data.reports.length) {
    const have = listReports(); const ids = new Set(have.map(r => r.reportId));
    const merged = have.concat(data.reports.filter(r => r && !ids.has(r.reportId)));
    try { localStorage.setItem(REPORTS_KEY, JSON.stringify(merged)); } catch (e) { /* bilans facultatifs */ }
  }
  toast('✅ Partie importée. Clique sur « Continuer » pour reprendre.', 'good', 5000);
  return true;
}
