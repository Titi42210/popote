// Transforme les textes de données en recettes utilisables.
(function () {
  // Dans l'ordre du parcours en magasin, de l'entrée à la caisse : c'est l'ordre de la liste de courses.
  const RAYONS = { J: 'Librairie et papeterie', H: 'Beauté et hygiène', K: 'Bébé', T: 'Vêtements', N: 'Produits ménagers', D: 'Maison et divers', Z: 'Animaux', V: 'Boissons', F: 'Apéritif', E: 'Épicerie', M: 'Cuisines du monde', G: 'Petit-déjeuner et goûter', Q: 'Friandises', C: 'Fromages, laitages et frais', L: 'Fruits et légumes', B: 'Boucherie et charcuterie', P: 'Poissonnerie', A: 'Boulangerie', S: 'Surgelés', X: 'À vérifier dans le placard' };
  const ENVIES = { street: 'Street food', veggie: 'Végétarien', sain: 'Sain et léger', legumes: 'Plein de légumes', sansviande: 'Sans viande', rapide: 'Rapide', simple: 'Goûts simples', budget: 'Petit budget', enfants: 'Pour les enfants', reconfort: 'Réconfortant', epice: 'Épicé', avance: 'Préparé d’avance' };
  const CUISINES = { orient: 'Maghreb et Orient', asie: 'Asie', amerique: 'Amérique', est: 'Europe de l’Est', mediterranee: 'Italie, Grèce, Espagne', inde: 'Inde', afrique: 'Afrique et îles' };
  const INSTANT = /^Nouilles instantanées/; // rangées avec les nouilles et les repas des enfants, pas avec les viandes ou le poisson
  // Types de plats, pour chercher « une pizza » ou « du poulet ».
  const TYPES = {
    perso: ['Nos recettes', r => r.perso],
    poulet: ['Poulet', r => ['poulet', 'cuissepoulet', 'pouletentier'].some(k => r.ing[k])], pizza: ['Pizzas et tartes flambées', r => r.dessin === 'pizza'], quiche: ['Quiches, tartes et cakes', r => /^(Quiche|Tarte|Cake)/.test(r.nom)],
    feuillete: ['Feuilletés', r => r.ing.patefeuilletee && !/^Tarte/.test(r.nom)], pates: ['Pâtes', r => ['spaghetti', 'linguine', 'penne', 'fusilli', 'farfalle', 'rigatoni', 'cannelloni', 'crozet', 'tortellini', 'tagliatelle', 'coquillettes', 'lasagne', 'gnocchi', 'ravioles'].some(k => r.ing[k])],
    solo: ['Les enfants tout seuls', r => r.envies.has('solo')], instant: ['Nouilles instantanées', r => INSTANT.test(r.nom)], nouilles: ['Nouilles et riz', r => r.ing.rizexpress || ['nouilleoeuf', 'nouilleriz', 'riz', 'rizrond'].some(k => r.ing[k])],
    raclette: ['Raclettes et fromages fondus', r => r.ing.raclette || r.ing.reblochon || r.ing.montdor || r.id === 'fondue' || r.ing.tomefraiche], saumon: ['Saumon', r => r.ing.saumon || r.ing.saumonfume], poisson: ['Poisson et fruits de mer', r => r.principal === 'P'], boeuf: ['Bœuf', r => ['boeufhache', 'boeufbraiser', 'steak', 'steakhache', 'steaksurgele', 'rotiboeuf', 'filetboeuf', 'potbolo'].some(k => r.ing[k])], couscous: ['Couscous et semoule', r => r.dessin === 'couscous' || /^Couscous/.test(r.nom)], tajine: ['Tajines', r => /^Tajine/.test(r.nom)], burger: ['Burgers et tacos', r => ['burger', 'sandwich', 'tacos', 'pita'].includes(r.dessin)],
    pdt: ['Pommes de terre', r => (r.ing.pommedeterre || 0) >= 700], soupe: ['Soupes', r => /^(Soupe|Velouté|Minestrone|Gaspacho|Ramen)/.test(r.nom)], salade: ['Salades', r => r.dessin === 'salade' || /^Salade/.test(r.nom)],
    froid: ['Repas froids', r => r.envies.has('froid') || FROIDS.has(r.id)], gratin: ['Gratins et lasagnes', r => /^(Gratin|Lasagnes|Parmentier|Hachis|Tartiflette)/.test(r.nom)], oeuf: ['Œufs et omelettes', r => (r.ing.oeuf || 0) >= 6], dessert: ['Desserts et goûters', r => r.envies.has('dessert')], base: ['Pâtes et bases maison', r => r.envies.has('base')]
  };
  // Recettes de tous les jours qui se mangent froides aussi.
  const FROIDS = new Set('taboule salade-nicoise salade-russe salade-poulet-avocat salade-grecque salade-endives-bleu salade-pates-ete salade-riz-thon salade-betterave-truite salade-crevettes-mangue salade-pates-jambon salade-pates-poulet salade-pates-thon salade-pates-grecque salade-pates-saumon salade-pates-italienne gaspacho wraps-thon sandwich-thon-oeuf sandwich-poulet-curry terrine-poisson rillettes-saumon'.split(' '));
  // Un dessert ou un menu de fête ne se range pas avec les quiches ou les plats au poulet.
  for (const t in TYPES) if (!['perso', 'dessert', 'base'].includes(t)) { const f = TYPES[t][1]; TYPES[t][1] = r => !r.plats && !r.envies.has('dessert') && (['instant', 'solo'].includes(t) || !INSTANT.test(r.nom)) && f(r); }
  const CODES = { s: 'street', l: 'sain', k: 'enfants', r: 'reconfort', b: 'budget', m: 'monde', j: 'asie', u: 'simple', A: 'amerique', E: 'est', O: 'orient', G: 'mediterranee', I: 'inde', F: 'afrique', i: 'epice', a: 'avance', d: 'dessert', f: 'base', h: 'froid', e: 'solo' };
  // Recettes comptées en pièces : nombre obtenu avec les quantités de base.
  const PIECES = { gaufres: [15, 'gaufres'], cookies: [12, 'cookies'], 'muffins-chocolat': [12, 'muffins'], brownie: [12, 'parts'], 'pate-pizza': [3, 'pizzas'], 'cake-jambon-olives': [8, 'parts'], 'cake-jambon-olives-mozza': [8, 'parts'] };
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
    R.push({ id, nom, dessin, coul, temps, saison, envies, ing, etapes, viande: viande.length > 0, principal, famille, leg: Math.round(leg), horsMenu: ['dessert', 'base', 'froid', 'solo'].some(e => envies.has(e)), pieces: PIECES[id] });
  }
  window.RECETTES_TXT.trim().split('\n').forEach(l => { const [id, nom, d, temps, s, env, ing, et] = l.split('|'); const [dessin, coul] = d.split(':'); ajoute(id, nom, dessin, coul, +temps, s, env, lireIng(ing), et.split(' / '), dessin); });
  // « -X » retire une envie héritée de la famille.
  const sansRetrait = e => { const m = e.match(/-(.)/g) || []; return m.reduce((t, x) => t.replaceAll(x, '').replaceAll(x[1], ''), e); };
  let F = null;
  window.FAMILLES_TXT.trim().split('\n').forEach(l => {
    if (!l.trim()) return;
    if (l[0] === '#') { const [id, dessin, temps, env, ing, et] = l.slice(2).split('|'); F = { id, dessin, temps: +temps, env, ing: lireIng(ing), et: et.split(' / ') }; return; }
    const [id, nom, coul, s, e, ing, geste] = l.split('|'); const [env, t] = e.split('@');
    const tout = { ...F.ing, ...lireIng(ing) }; for (const k in tout) if (!tout[k]) delete tout[k];
    ajoute(F.id + '-' + id, nom, F.dessin, coul, t ? +t : F.temps, s, sansRetrait(F.env + env), tout, F.et.map(x => { x = x.replace('{p}', geste); if (!tout.parmesan) x = x.replace(' Termine avec le parmesan.', ''); if (!tout.riz) x = x.replace(', et lance la cuisson du riz', '').replace(', puis sers avec le riz', ', puis sers aussitôt'); return x; }), F.dessin);
  });
  // Fêtes : chaque plat garde ses occasions et sa place dans le repas ; il n'est jamais proposé pour un jour ordinaire.
  const FETES = { N: 'Noël', R: 'Nouvel An', E: 'Épiphanie', C: 'Chandeleur', V: 'Saint-Valentin', M: 'Mardi gras', S: 'Saint-Patrick', P: 'Pâques', F: 'Fête des mères et des pères', T: '14 juillet et été', H: 'Halloween', G: 'Thanksgiving', K: 'Hanouka', L: 'Nouvel An lunaire', D: 'Aïd et ramadan', A: 'Anniversaires' };
  const SERVICES = { menu: 'Menus complets', a: 'Apéritif', e: 'Entrées', p: 'Plats', g: 'Accompagnements', f: 'Fromages', s: 'Desserts' };
  const fetes = {}; // « 45 gougères pour 13 » : les quantités écrites sont ramenées à 4 personnes.
  const lireTete = t => { const [id, x = ''] = t.split('@'), m = x.match(/^(?:(\d+) (\D+?))?(?:\s*pour (\d+))?$/) || []; return { id, n: +m[1], mot: m[2], pour: +m[3] || 0 }; };
  window.FETES_TXT.trim().split('\n').forEach(l => {
    const [tete, nom, d, temps, quand, service, env, ing, et] = l.split('|'), { id, n, mot, pour } = lireTete(tete), [dessin, coul] = d.split(':'), o = lireIng(ing);
    if (mot) PIECES[id] = [pour ? n * 4 / pour : n, mot];
    if (pour) for (const k in o) o[k] *= 4 / pour;
    ajoute(id, nom, dessin, coul, +temps, o.asperge || o.fraise ? 'pe' : '*', env + (service === 's' ? 'd' : ''), o, et.split(' / '), dessin);
    fetes[id] = Object.assign(R[R.length - 1], { quand, service, pour, horsMenu: true });
  });
  // Quantités pour n personnes. Un gâteau « 8 parts » se fait toujours entier ; s'il y en a plusieurs au menu, on se les partage.
  const besoin = (r, n) => {
    const o = {};
    if (r.plats) r.plats.forEach(p => { const x = besoin(p, couverts(p, n, r)); for (const k in x) o[k] = (o[k] || 0) + x[k]; });
    else for (const k in r.ing) o[k] = r.ing[k] * n / 4;
    return o;
  };
  const entier = r => r.pieces?.[1] === 'parts';
  const couverts = (r, n, menu) => entier(r) ? 4 * Math.ceil(n / menu.plats.filter(entier).length / r.pieces[0]) : n;
  window.MENUS_TXT.trim().split('\n').forEach(l => {
    const [tete, nom, quand, plats, et] = l.split('|'), { id, pour } = lireTete(tete), p = plats.split(',').map(x => fetes[x]);
    ajoute('menu-' + id, nom, 'menu', 'roj', Math.max(...p.map(x => x.temps)), '*', '', besoin({ plats: p }, 4), et.split(' / '), 'menu');
    Object.assign(R[R.length - 1], { quand, service: 'menu', pour, plats: p, horsMenu: true });
  });
  const PRODUITS = []; window.PRODUITS_TXT.trim().split('\n').forEach(l => { const [r, t] = l.split('|'); t.split(',').forEach(x => { const [n, f] = x.split(':'); PRODUITS.push({ n, r, f: +f }); }); });
  const sansAccent = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/’/g, "'");
  // Ordre mélangé mais stable, pour varier les plats à l'écran.
  const melange = t => { let n = 7; for (const c of t) n = Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0; return n; };
  // Mots qui aident la recherche sans être dans le nom du plat.
  const MOTS = { dessert: 'dessert goûter sucré gâteau', solo: 'enfants seuls midi express', froid: 'froid pique-nique', asie: 'Asie asiatique chinois japonais', base: 'maison', instant: 'pot cup noodles ramen yum yum bol sachet asiatique chinoises soupe express industrielles' };
  const parId = {}; const ranger = r => { r.ordre = melange(r.id + 'popote'); parId[r.id] = r; r.etiquettes = [...r.envies].map(e => [ENVIES[e], CUISINES[e], MOTS[e]].join(' ')).join(' ') + (INSTANT.test(r.nom) ? ' ' + MOTS.instant : ''); r.cherche = sansAccent(r.nom + ' ' + [...(r.quand || '')].map(c => FETES[c]).join(' ') + ' ' + (r.plats || []).map(p => p.nom).join(' ') + ' ' + Object.keys(r.ing).map(k => ING[k].des).join(' ')); return r; }; R.forEach(ranger); R.forEach((r, i) => { r.saveur = /^instant-/.test(r.id) ? i : 1e4; });
  const ajouter = (...x) => { ajoute(...x); return ranger(R[R.length - 1]); };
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
  window.BASE = { RAYONS, ENVIES, CUISINES, TYPES, ING, RECETTES: R, parId, PRODUITS, sansAccent, quantite, nomIng, ajouter, FETES, SERVICES, besoin, couverts };
})();
