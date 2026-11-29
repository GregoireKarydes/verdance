// =============================================================
// content/miroir.js — LE MIROIR : l'empreinte réelle de l'élève
// Saisie de ses équipements au début du jeu. Les facteurs sont des
// ordres de grandeur de fabrication (kg CO₂e par appareil) : ils
// varient selon les modèles. Modifiables librement.
// =============================================================
export const MIRROR = {
  devices: [
    { id: 'phone', label: 'Smartphones', hint: 'y compris les anciens qui marchent encore', kg: 32, mat: 221, def: 1 },
    { id: 'laptop', label: 'Ordinateurs portables', kg: 156, mat: 836, def: 1 },
    { id: 'desktop', label: 'Ordinateurs fixes (tour)', kg: 169, def: 0 },
    { id: 'screen', label: 'Écrans d’ordinateur', kg: 200, mat: 2015, def: 0 },
    { id: 'tv', label: 'Téléviseurs', kg: 371, def: 1 },
    { id: 'tablet', label: 'Tablettes', kg: 60, def: 0 },
    { id: 'other', label: 'Autres appareils', hint: 'console, box, décodeur, enceinte, montre ou objet connecté…', kg: 30, def: 3 },
  ],
  /** Tous les combien l'élève change de smartphone (années). */
  renew: [{ t: 'Moins de 2 ans', y: 1.5 }, { t: '2 à 3 ans', y: 2.5 }, { t: '3 à 5 ans', y: 4 }, { t: 'Plus de 5 ans', y: 6 }],
  averageDevices: 11,          // France, GreenIT.fr / ADEME-Arcep (chiffre d'avant 2023)
  carKgPerKm: 0.2,             // voiture thermique, ordre de grandeur ADEME
  budgetKg: 2000,              // ≈ 2 t CO₂e par personne et par an en 2050 (Accord de Paris)
  sources: 'Ordres de grandeur ADEME (guide « En route vers la sobriété numérique » ; Base Empreinte : téléviseur 40-49 pouces ≈ 371 kg), GreenIT.fr / The Shift Project pour les matières (smartphone ≈ 221 kg, ordinateur portable ≈ 836 kg, écran ≈ 2 t). Tablettes et autres appareils : estimations moyennes.',
};

/** Calcule le miroir à partir des quantités saisies. */
export function computeMirror(counts, renewYears) {
  let kg = 0, mat = 0, n = 0;
  for (const d of MIRROR.devices) { const c = Math.max(0, Math.min(50, Math.round(+counts[d.id] || 0))); n += c; kg += c * d.kg; if (d.mat) mat += c * d.mat; }
  const phoneKg = MIRROR.devices.find(d => d.id === 'phone').kg;
  const perYear = renewYears ? phoneKg / renewYears : 0, perYearPlus2 = renewYears ? phoneKg / (renewYears + 2) : 0;
  return { counts, renewYears, n, kg: Math.round(kg), mat: Math.round(mat), km: Math.round(kg / MIRROR.carKgPerKm), budgetPct: Math.round(kg / MIRROR.budgetKg * 100), phonePerYear: Math.round(perYear * 10) / 10, phoneSave: Math.round((perYear - perYearPlus2) * 10) / 10, at: Date.now() };
}

const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** Rappels personnalisés à l'ouverture de certains chapitres. */
export function mirrorLine(m, region) {
  if (!m) return '';
  const c = m.counts || {};
  const phones = +c.phone || 0, laptops = +c.laptop || 0;
  switch (region) {
    case 'mines': return m.mat ? `Tes appareils (smartphones, ordinateurs portables, écrans) ont mobilisé environ **${fmt(m.mat)} kg de matières**. Ici, tu vas voir d’où elles viennent.` : '';
    case 'marais': return `Tu as déclaré **${m.n} appareils** (moyenne française ≈ ${MIRROR.averageDevices}). Chacun se connecte à des réseaux qui ne dorment jamais.`;
    case 'citadelle': return `Chaque photo sauvegardée, chaque vidéo regardée sur tes ${m.n} appareils vit quelque part dans un centre de données comme celui-ci, allumé 24 h/24.`;
    case 'desert': return `Chaque question posée à une IA depuis ${phones > 1 || laptops ? 'tes appareils' : 'ton téléphone'} réveille des milliers de puces. Combien en poses-tu par jour ?`;
    case 'decharge': return m.renewYears ? `À ton rythme (un smartphone tous les ${String(m.renewYears).replace('.', ',')} ans), tu en auras eu environ **${Math.round(48 / m.renewYears)}** entre 12 et 60 ans. Où finissent-ils ?` : '';
    case 'sanctuaire': return `Ton miroir indiquait **${fmt(m.kg)} kg CO₂e** de fabrication. Tu as maintenant de quoi le mesurer… et le réduire.`;
    default: return '';
  }
}
export { fmt as fmtInt };
