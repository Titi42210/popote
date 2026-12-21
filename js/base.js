// Transforme les textes de données en recettes utilisables.
(function () {
  const RAYONS = { L: 'Fruits et légumes', A: 'Boulangerie', B: 'Boucherie', P: 'Poissonnerie', C: 'Crèmerie et frais', E: 'Épicerie', M: 'Cuisines du monde', G: 'Petit-déjeuner et goûter', S: 'Surgelés', V: 'Boissons', H: 'Hygiène et beauté', N: 'Entretien', K: 'Bébé', Z: 'Animaux', D: 'Maison et divers', X: 'À vérifier dans le placard' };
  const ENVIES = { street: 'Street food', veggie: 'Végétarien', sain: 'Sain et léger', legumes: 'Plein de légumes', sansviande: 'Sans viande', rapide: 'Rapide', budget: 'Petit budget', enfants: 'Pour les enfants', reconfort: 'Réconfortant', monde: 'Cuisine du monde', epice: 'Épicé', avance: 'Préparé d’avance' };
  const CODES = { s: 'street', l: 'sain', k: 'enfants', r: 'reconfort', b: 'budget', m: 'monde', i: 'epice', a: 'avance' };
  const ING = {};
  window.INGREDIENTS_TXT.trim().split('\n').forEach(l => { const [id, un, des, unite, rayon, g, type] = l.split('|'); ING[id] = { id, un, des, unite, rayon, g: +g, type }; });
  const lireIng = t => { const o = {}; t.split(',').forEach(x => { const [k, q] = x.split(' '); o[k] = +q; }); return o; };
  const R = [];
  function ajoute(id, nom, dessin, coul, temps, saison, env, ing, etapes, famille) {
    const envies = new Set([...env].map(c => CODES[c])); const prot = {}; let leg = 0;
    for (const k in ing) { const i = ING[k]; if (!i) continue; if (i.type === 'v') leg += ing[k] * i.g / 4; else if (i.type) prot[i.type] = (prot[i.type] || 0) + ing[k] * (i.g || 1); }
    const viande = 'RCV'.split('').filter(t => prot[t]);
    if (!viande.length) envies.add('sansviande'); if (!Object.keys(prot).length) envies.add('veggie');
    if (leg >= 230) envies.add('legumes'); if (temps <= 25) envies.add('rapide');
    const principal = Object.keys(prot).sort((a, b) => prot[b] - prot[a])[0] || 'G';
    R.push({ id, nom, dessin, coul, temps, saison, envies, ing, etapes, viande: viande.length > 0, principal, famille, leg: Math.round(leg) });
  }
  window.RECETTES_TXT.trim().split('\n').forEach(l => { const [id, nom, d, temps, s, env, ing, et] = l.split('|'); const [dessin, coul] = d.split(':'); ajoute(id, nom, dessin, coul, +temps, s, env, lireIng(ing), et.split(' / '), dessin); });
  let F = null;
  window.FAMILLES_TXT.trim().split('\n').forEach(l => {
    if (!l.trim()) return;
    if (l[0] === '#') { const [id, dessin, temps, env, ing, et] = l.slice(2).split('|'); F = { id, dessin, temps: +temps, env, ing: lireIng(ing), et: et.split(' / ') }; return; }
    const [id, nom, coul, s, e, ing, geste] = l.split('|'); const [env, t] = e.split('@');
    const tout = { ...F.ing, ...lireIng(ing) }; for (const k in tout) if (!tout[k]) delete tout[k];
    ajoute(F.id + '-' + id, nom, F.dessin, coul, t ? +t : F.temps, s, F.env + env, tout, F.et.map(x => { x = x.replace('{p}', geste); if (!tout.parmesan) x = x.replace(' Termine avec le parmesan.', ''); if (!tout.riz) x = x.replace(', et lance la cuisson du riz', '').replace(', puis sers avec le riz', ', puis sers aussitôt'); return x; }), F.dessin);
  });
  const PRODUITS = []; window.PRODUITS_TXT.trim().split('\n').forEach(l => { const [r, t] = l.split('|'); t.split(',').forEach(x => { const [n, f] = x.split(':'); PRODUITS.push({ n, r, f: +f }); }); });
  const sansAccent = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/’/g, "'");
  // Ordre mélangé mais stable, pour varier les plats à l'écran.
  const melange = t => { let n = 7; for (const c of t) n = Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0; return n; };
  const parId = {}; R.forEach(r => { r.ordre = melange(r.id + 'popote'); parId[r.id] = r; r.cherche = sansAccent(r.nom + ' ' + Object.keys(r.ing).map(k => ING[k].des).join(' ')); });
  // Quantité lisible : « 3 oignons », « 1,2 kg », « 2 c. à s. »
  const nb = n => String(Math.round(n * 100) / 100).replace('.', ',');
  const frac = n => { const e = Math.floor(n + .001), r = n - e; const q = Math.abs(r - .5) < .06 ? '½' : Math.abs(r - .25) < .06 ? '¼' : Math.abs(r - .75) < .06 ? '¾' : ''; return q ? (e || '') + q : nb(Math.round(n * 10) / 10); };
  function quantite(k, q, achat) {
    const i = ING[k], u = i.unite;
    if (u === 'g' || u === 'ml') { if (achat) q = Math.ceil(q / 10 - 1e-6) * 10; else q = q < 20 ? Math.round(q) : Math.round(q / 5) * 5; return q >= 1000 ? nb(q / 1000) + (u === 'g' ? ' kg' : ' l') : q + ' ' + u; }
    const n = achat ? Math.ceil(q - 1e-6) : q, t = achat ? String(n) : frac(n), p = n >= 2 ? 's' : '';
    if (u === 'cs') return t + ' c. à s.'; if (u === 'cc') return t + ' c. à c.';
    return u ? t + ' ' + u + p : t;
  }
  const nomIng = (k, q) => { const i = ING[k]; return i.unite ? i.des : q >= 2 ? i.des : i.un; };
  window.BASE = { RAYONS, ENVIES, ING, RECETTES: R, parId, PRODUITS, sansAccent, quantite, nomIng };
})();
