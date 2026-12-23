// Saisie libre : comprend « 200 g de farine » ou « 6 œufs », et transforme les recettes du foyer en vraies recettes.
(function () {
  const { ING, RECETTES, parId, sansAccent } = BASE;
  const PETITS = new Set(['de', 'du', 'des', 'd', 'la', 'le', 'les', 'l', 'a', 'au', 'aux', 'en', 'et', 'un', 'une', 'gros', 'grosse', 'grosses', 'petit', 'petite', 'petits', 'petites', 'beau', 'belle', 'belles', 'bon', 'bonne', 'environ']);
  const mots = t => sansAccent(t).replace(/\([^)]*\)/g, ' ').split(/[^a-z0-9]+/).filter(m => m && !PETITS.has(m)).map(m => m.length > 3 ? m.replace(/[sx]$/, '') : m);

  // Unité lue : [unité de l'appli, multiplicateur].
  const UNITES = [
    [/^(kilogrammes?|kilos?|kg)\b\.?/, 'g', 1000], [/^(grammes?|gr|g)\b\.?/, 'g', 1], [/^(millilitres?|ml)\b\.?/, 'ml', 1], [/^(centilitres?|cl)\b\.?/, 'ml', 10], [/^(decilitres?|dl)\b\.?/, 'ml', 100], [/^(litres?|l)\b\.?/, 'ml', 1000],
    [/^(cuill?eres?|cuil?|c)\.? ?(a|de)? ?(soupe|s)\b\.?|^cas\b|^cs\b/, 'cs', 1], [/^(cuill?eres?|cuil?|c)\.? ?(a|de)? ?(cafe|c)\b\.?|^cac\b|^cc\b/, 'cc', 1],
    [/^gousses?\b/, 'gousse', 1], [/^bouquets?\b/, 'bouquet', 1], [/^(boites?|conserves?)\b/, 'boîte', 1], [/^tranches?\b/, 'tranche', 1], [/^bottes?\b/, 'botte', 1], [/^(brins?|branches?)\b/, 'brin', 1], [/^pincees?\b/, 'pincée', 1], [/^sachets?\b/, 'sachet', 1], [/^(pots?|bocal|bocaux)\b/, 'pot', 1], [/^paquets?\b/, 'paquet', 1], [/^bouteilles?\b/, 'bouteille', 1]
  ];
  const FRACTIONS = { '½': .5, '¼': .25, '¾': .75, '⅓': 1 / 3, '⅔': 2 / 3 };
  const nombre = t => { t = t.trim(); let m; if (FRACTIONS[t]) return FRACTIONS[t]; if ((m = t.match(/^(\d+) ?([½¼¾⅓⅔])$/))) return +m[1] + FRACTIONS[m[2]]; if ((m = t.match(/^(?:(\d+) )?(\d+)\/(\d+)$/)) && +m[3]) return (+m[1] || 0) + m[2] / m[3]; return +t.replace(',', '.'); };
  const NB = '(?:\\d+ )?\\d+/\\d+|\\d+ ?[½¼¾⅓⅔]|[½¼¾⅓⅔]|\\d+(?:[.,]\\d+)?';
  const DEBUT = new RegExp(`^(${NB})(?:\\s*(?:à|-)\\s*(${NB}))?(?=\\s|[a-zA-Z])\\s*`);
  const majuscule = t => t.charAt(0).toUpperCase() + t.slice(1);

  // « 200 g de farine » → { q: 200, u: 'g', n: 'Farine' }. q vaut null quand rien n'est indiqué.
  function lireLigne(texte) {
    const brut = texte.replace(/^[\s•*–-]+/, '').replace(/\s+/g, ' ').trim(); let reste = brut, q = null, u = '';
    const m = reste.match(DEBUT), colle = m && !/\s$/.test(m[0]) && !UNITES.some(x => x[0].test(sansAccent(reste.slice(m[0].length))));
    if (m && !colle) { q = nombre(m[2] || m[1]); reste = reste.slice(m[0].length); } else if (/^une? /i.test(reste)) { q = 1; reste = reste.replace(/^une? /i, ''); }
    if (q !== null) { const s = sansAccent(reste); for (const [x, unite, k] of UNITES) { const v = s.match(x); if (v) { u = unite; q *= k; reste = reste.slice(v[0].length); break; } } }
    const n = reste.trim().replace(/^(de |d['’]|du |des )/i, '').trim();
    return n && (q === null || q > 0) ? { q, u, n: majuscule(n) } : { q: null, u: '', n: majuscule(brut) };
  }

  // Noms courants qui ne ressemblent pas à celui de la base.
  const ALIAS = [[/^(filet|escalope|blanc|aiguillette)s? de poulet/, 'poulet'], [/^(gruyere|emmental|fromage) rape/, 'rape'], [/^(noix de )?muscade/, 'muscade'], [/^(viande|boeuf) hache/, 'boeufhache'], [/^creme( fraiche)?( epaisse| entiere)?$/, 'creme'], [/^creme (liquide|fleurette)/, 'cremeliquide'], [/^(pates?|macaronis?)$/, 'penne'], [/^riz\b(?!.*(rond|risotto|souffle|lait))/, 'riz'], [/^jambon( blanc| cuit| de paris)?$/, 'jambon'], [/^sucre( blanc| semoule| en poudre)?$/, 'sucrepoudre'], [/^tomates? (pelee|concassee)/, 'tomateboite'], [/^sel( fin)?$/, 'sel'], [/^poivre/, 'poivre']];
  let index = null;
  function lier(nom, u) {
    const s = sansAccent(nom).trim(); if (s === 'poulet') return u ? 'poulet' : 'pouletentier'; for (const [x, k] of ALIAS) if (x.test(s) && ING[k]) return k;
    const m = mots(nom); if (!m.length) return null; const la = new Set(m);
    index ??= Object.values(ING).filter(i => !i.perso).flatMap(i => [...new Set([i.un, i.des])].map(x => [i.id, mots(x)])).filter(x => x[1].length);
    let mieux = null, score = 0;
    for (const [k, w] of index) {
      let sc = 0;
      if (w[0] === m[0] && w.every(x => la.has(x))) sc = w.length * 10 + (w.length === m.length ? 5 : 0);
      else if (m.length === 1 && w[0] === m[0]) sc = 5 - w.length * .5;
      if (sc > score) { score = sc; mieux = k; }
    }
    return mieux;
  }
  // Convertit une quantité dans l'unité de l'ingrédient. null : impossible sans inventer.
  function convertir(k, q, u) {
    const i = ING[k], v = i.unite; if (q === null) return i.rayon === 'X' || v === '' ? 1 : null; if (u === v) return q;
    const vol = { g: 1, ml: 1, cs: 15, cc: 5 }; if (vol[u] && vol[v]) return q * vol[u] / vol[v];
    if (v === '' && u === 'g' && i.g > 1) return q / i.g; if (u === '' && v === 'gousse') return q; return i.rayon === 'X' ? 1 : null;
  }

  // ---------- Recettes du foyer ----------
  const GENRES = { plat: ['Plat complet', 'assiette', 'bvj'], pates: ['Pâtes', 'pates', 'rbj'], riz: ['Riz', 'riz', 'jbv'], gratin: ['Gratin', 'gratin', 'jbd'], tarte: ['Quiche ou tarte', 'tarte', 'jpv'], pizza: ['Pizza', 'pizza', 'rwv'], burger: ['Burger ou sandwich', 'burger', 'brv'], tacos: ['Tacos ou wrap', 'tacos', 'djv'], soupe: ['Soupe', 'bol', 'ovw'], salade: ['Salade', 'salade', 'vrj'], mijote: ['Plat mijoté', 'cocotte', 'bov'], poisson: ['Poisson', 'assiette', 'pvj'], cake: ['Cake salé', 'cake', 'dpv'], dessert: ['Dessert ou goûter', 'cookies', 'dbw'] };
  const CHOIX = { k: 'enfants', s: 'street', l: 'sain', r: 'reconfort', b: 'budget', u: 'simple' };
  const VIANDES = [['R', /boeuf|veau|agneau|steak|merguez/], ['C', /porc|sauciss|jambon|lard|chorizo|andouill|boudin|rosette|pate de campagne/], ['V', /poulet|dinde|canard|volaille|lapin|pintade|chapon/], ['P', /poisson|thon|saumon|crevette|colin|cabillaud|truite|sardine|moule|gambas|surimi/]];
  const slug = t => mots(t).join('-').slice(0, 50) || 'autre';
  let rayonDe = () => 'E';
  function ingredient(n, u) {
    const id = 'z_' + slug(n) + (u ? '_' + sansAccent(u) : ''), s = sansAccent(n);
    ING[id] ??= { id, un: n, des: n, unite: u, rayon: rayonDe(n), g: u === 'g' || u === 'ml' ? 1 : 100, type: VIANDES.find(x => x[1].test(s))?.[0] || '', perso: true };
    return id;
  }
  // Une ligne par ingrédient. neuf : l'ingrédient n'existe pas dans la base.
  function lireIngredients(texte) {
    return String(texte || '').split('\n').filter(l => l.trim()).map(l => {
      const x = lireLigne(l), k = lier(x.n, x.u), q = k && convertir(k, x.q, x.u);
      return q ? { k, q, neuf: false } : { k: ingredient(x.n, x.u), q: x.q ?? 1, neuf: true };
    });
  }
  let vues = '';
  function recettes(foyer) {
    const t = JSON.stringify(foyer || {}); if (t === vues) return; vues = t;
    for (let i = RECETTES.length - 1; i >= 0; i--) if (RECETTES[i].perso) { delete parId[RECETTES[i].id]; RECETTES.splice(i, 1); }
    for (const id in foyer || {}) {
      const x = foyer[id]; if (!x?.n) continue; const g = GENRES[x.g] || GENRES.plat, ing = {}, lus = lireIngredients(x.i);
      lus.forEach(l => { ing[l.k] = (ing[l.k] || 0) + l.q * 4 / (x.p || 4); });
      const r = BASE.ajouter('m_' + id, x.n, g[1], g[2], +x.t || 30, '*', String(x.e || '').replace(/[^kslrbu]/g, '') + (x.g === 'dessert' ? 'd' : ''), ing, String(x.f || '').split('\n').map(l => l.replace(/^\s*(\d+[.)]|[•*-])\s*/, '').trim()).filter(Boolean), g[1]);
      r.perso = id; if (lus.some(l => l.neuf)) { r.envies.delete('veggie'); if (r.viande) r.envies.delete('sansviande'); }
    }
  }
  window.SAISIE = { lireLigne, lier, convertir, lireIngredients, recettes, GENRES, CHOIX, set rayonDe(f) { rayonDe = f; } };
})();
