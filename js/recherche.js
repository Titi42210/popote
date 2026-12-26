// Recherche tolérante : mots incomplets, pluriels, lettres oubliées ou écrites comme elles s'entendent.
(function () {
  const { ING, RECETTES, sansAccent } = BASE;
  const VIDES = new Set('de du des d la le les l a au aux en et avec un une ou sur'.split(' '));
  const SYNONYMES = { pdt: 'pomme terre', patate: 'pomme terre', patates: 'pomme terre', bolo: 'bolognaise', mozza: 'mozzarella', carbo: 'carbonara', hamburger: 'burger', veggie: 'legume' };
  const decoupe = t => sansAccent(t).split(/[^a-z0-9]+/).filter(m => m && !VIDES.has(m));
  // Écriture proche du son : « flamekuche », « flammekueche » et « flamekuch » se rejoignent.
  const son = m => m.replace(/ph/g, 'f').replace(/qu|ck|k|c(?![eiyh])/g, 'k').replace(/c(?=[eiy])/g, 's').replace(/(e)?au/g, 'o').replace(/ai|ei/g, 'e').replace(/y/g, 'i').replace(/z/g, 's').replace(/(?<!c)h/g, '').replace(/(.)\1+/g, '$1').replace(/(.{2,})[sx]$/, '$1').replace(/(.{2,})[et]$/, '$1');
  // Nombre de lettres à changer, ajouter, ôter ou inverser ; on s'arrête au-delà de max.
  function ecart(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let avant = null, p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const l = [i];
      for (let j = 1; j <= b.length; j++) { l[j] = Math.min(p[j] + 1, l[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (avant && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) l[j] = Math.min(l[j], avant[j - 2] + 1); }
      avant = p; p = l;
    }
    return p[b.length];
  }
  const fiches = new WeakMap(), sons = new Map(), sonDe = m => { if (!sons.has(m)) sons.set(m, son(m)); return sons.get(m); };
  const fiche = r => { let f = fiches.get(r); if (!f) { const n = decoupe(r.nom); fiches.set(r, f = { nom: new Set([...n, ...n.slice(1).map((m, i) => n[i] + m)]), tout: new Set(decoupe(r.cherche + ' ' + r.etiquettes)) }); } return f; };
  // Mots de la base qui ressemblent à m, avec une note. Les mots approchants ne servent que si rien ne correspond vraiment.
  function proches(m, mots) {
    const sur = new Map(), flou = new Map(), s = son(m), max = s.length < 4 ? 0 : s.length < 7 ? 1 : 2;
    for (const v of mots) {
      const x = sonDe(v), note = v === m ? 10 : v.startsWith(m) ? 9 : x === s && s.length > 1 ? 8 : s.length > 2 && x.startsWith(s) ? 7 : m.length > 3 && v.includes(m) ? 6 : 0;
      if (note) { sur.set(v, note); continue; }
      if (max && x[0] === s[0]) { const e = Math.min(ecart(s, x, max), x.length > s.length ? ecart(s, x.slice(0, s.length), max) + .5 : 9); if (e <= max) flou.set(v, 5 - e); }
    }
    return sur.size ? sur : flou;
  }
  // Recettes qui répondent à la recherche, les plus proches d'abord. Si aucune ne contient tous les mots, celles qui en contiennent le plus.
  function chercher(texte, recettes) {
    const q = decoupe(texte).flatMap(m => (SYNONYMES[m] || m).split(' ')); if (!q.length) return recettes;
    const mots = new Set(); recettes.forEach(r => { const f = fiche(r); f.nom.forEach(m => mots.add(m)); f.tout.forEach(m => mots.add(m)); });
    // « cous cous », « hot dog » : deux morceaux d'un même mot, sauf si chacun veut déjà dire quelque chose (« nouilles poulet »).
    for (let i = 0; i < q.length - 1; i++) if (mots.has(q[i] + q[i + 1]) && !(mots.has(q[i]) && mots.has(q[i + 1]))) q.splice(i, 2, q[i] + q[i + 1]);
    const p = q.map(m => proches(m, mots)); let mieux = 0;
    const t = recettes.map(r => {
      const f = fiche(r); let n = 0, note = 0;
      p.forEach(x => { let a = 0; for (const [v, k] of x) { if (f.nom.has(v)) a = Math.max(a, k * 3); else if (f.tout.has(v)) a = Math.max(a, k); } if (a) { n++; note += a; } });
      mieux = Math.max(mieux, n); return { r, n, note: note - f.nom.size * .1 }; // à égalité, le nom le plus court d'abord
    });
    return mieux ? t.filter(x => x.n === mieux).sort((a, b) => b.note - a.note || (a.r.saveur ?? 1e4) - (b.r.saveur ?? 1e4) || a.r.ordre - b.r.ordre).map(x => x.r) : [];
  }
  // Corrige une faute de frappe dans un plat écrit à la main ; un mot inconnu reste tel quel.
  let connus = null;
  function corriger(m) {
    connus ??= new Set([...Object.values(ING).flatMap(i => decoupe(i.un + ' ' + i.des)), ...RECETTES.flatMap(r => decoupe(r.nom))]);
    if (m.length < 4) return m; const s = son(m); let mieux = m, note = 1.5;
    for (const v of connus) { const x = sonDe(v); if (v === m || v.startsWith(m)) return m; if (x[0] !== s[0]) continue; const e = ecart(s, x, 1) + Math.abs(v.length - m.length) * .1 + (x.length < s.length ? .2 : 0); if (e < note) { note = e; mieux = v; } }
    return mieux;
  }
  window.RECHERCHE = { chercher, corriger };
})();
