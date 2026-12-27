(function () {
  const { RAYONS, ENVIES, CUISINES, TYPES, ING, RECETTES, parId, PRODUITS, sansAccent, quantite, nomIng, FETES, SERVICES, besoin: besoinDe, couverts } = BASE;
  const $ = s => document.querySelector(s);
  const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // À changer en même temps que CACHE dans sw.js.
  const VERSION = 26;
  const E = () => MEMOIRE.etat, maj = c => MEMOIRE.modifier(c);
  const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const FREQ = { 1: 'Chaque semaine', 2: 'Toutes les 2 semaines', 4: 'Tous les mois', 8: 'Tous les 2 mois', 12: 'Tous les 3 mois', 0: 'Seulement quand je le demande' };
  const COULEURS = ['#2446B8', '#0F7B5F', '#D8412F', '#7A3B66', '#D9820F', '#2C2B33'];
  const icone = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${{
    semaine: 'M4 6h16v14H4zM4 10.5h16M8 3.5v4M16 3.5v4', recettes: 'M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4zM5 16a4 4 0 0 1 4-4h10', courses: 'M3 4h2.5l2.3 11h9.7l2-8H6.4M9 19.5h.01M16.5 19.5h.01', mots: 'M4 5h16v11h-8.5L7 20v-4H4zM8 10.500h8', foyer: 'M4 11l8-7 8 7v9h-5.5v-6h-5v6H4z',
    plus: 'M12 5v14M5 12h14', moins: 'M5 12h14', croix: 'M6 6l12 12M18 6L6 18', gauche: 'M14.5 5l-7 7 7 7', droite: 'M9.5 5l7 7-7 7', de: 'M4 7h3c5 0 5 10 10 10h3M4 17h3c1.700 0 2.800-1.200 3.700-2.700M13.300 9.700C14.200 8.200 15.300 7 17 7h3M17.500 4.500L20 7l-2.500 2.500M17.500 14.500L20 17l-2.500 2.500',
    coeur: 'M12 20s-7.500-4.700-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.300 12 20 12 20z', crayon: 'M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19zM13.500 7l3.500 3.500', carte: 'M3 6h18v12H3zM7 9.500v5M10 9.500v5M12.500 9.500v5M16 9.500v5', partage: 'M12 15V4M8 7.500L12 3.500l4 4M5 12v8h14v-8', coche: 'M5 12.500l4.500 4.500L19 7.500', boucle: 'M5 12a7 7 0 0 1 12-5l2 2M19 12a7 7 0 0 1-12 5l-2-2M19 5v4h-4M5 19v-4h4', loupe: 'M10.500 4a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13zM15.500 15.500L20 20'
  }[n]}"/></svg>`;

  // ---------- Dates et semaine ----------
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const date = s => { const [a, m, j] = s.split('-').map(Number); return new Date(a, m - 1, j, 12); };
  const decale = (s, n) => { const d = date(s); d.setDate(d.getDate() + n); return iso(d); };
  const ecart = (a, b) => Math.round((date(a) - date(b)) / 864e5);
  const aujourdhui = () => iso(new Date());
  const reg = () => ({ debut: 6, fin: 5, p: 4, repas: 'soirs', viande: 9, ...(E().reg || {}) });
  const debutDe = s => decale(s, -((date(s).getDay() - reg().debut + 7) % 7));
  const longueur = () => (reg().fin - reg().debut + 7) % 7 + 1;
  const jours = p => Array.from({ length: longueur() }, (_, i) => decale(p, i));
  const court = s => date(s).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  const saisonDe = s => { const m = date(s).getMonth(); return m >= 2 && m <= 4 ? 'p' : m >= 5 && m <= 7 ? 'e' : m >= 8 && m <= 10 ? 'a' : 'h'; };
  const deSaison = (r, s) => r.saison === '*' || r.saison.includes(s);

  // ---------- État de l'écran ----------
  let vue = 'semaine', periode = null, choix = null, nbVues = 24, rechercheProduit = '';
  // Onglet « Fêtes » des recettes : occasion choisie et rubriques dépliées.
  let fetes = false, occasion = ''; const deplie = new Set();
  let filtre = { q: '', type: '', cuisine: '', envies: new Set(), saison: false, fav: false };
  const P = () => periode || debutDe(aujourdhui());
  const repas = (j, m) => E().plan?.[j]?.[m];
  // Clés d'une journée : les deux repas, puis ce qui s'y ajoute en mode détaillé (deuxième plat, dessert) et le goûter.
  const nomMoment = { m: 'Midi', s: 'Soir', m2: 'Midi, deuxième plat', s2: 'Soir, deuxième plat', md: 'Midi, dessert', sd: 'Soir, dessert', g: 'Goûter' }, MOMENTS = Object.keys(nomMoment);
  const FROID = 'Repas froid Popo';
  const quand = (j, m) => `${JOURS[date(j).getDay()]} ${nomMoment[m].toLowerCase()}`, sucre = m => m === 'g' || m[1] === 'd';
  const detaille = () => MEMOIRE.lire('popote-detail', false); let gouters = false;

  // ---------- Aliments à éviter ----------
  const GROUPES = { porc: ['Porc', k => ING[k].type === 'C' || k === 'potbolo'], rouge: ['Viande rouge', k => ING[k].type === 'R'], mer: ['Poisson et fruits de mer', k => ING[k].type === 'P'], alcool: ['Alcool', k => ['vinblanc', 'vinrouge', 'cidre', 'potcontadino'].includes(k)], noix: ['Noix et cacahuètes', k => ['noix', 'cajou', 'amande', 'cacahuete', 'beurrecacahuete', 'pesto', 'pestorosso', 'pestonoix'].includes(k)], oeuf: ['Œufs', k => ['oeuf', 'mayonnaise', 'nouilleoeuf', 'tortellini', 'quenelle'].includes(k)], fromage: ['Lait et fromage', k => ING[k].rayon === 'C' && !ING[k].type && !['oeuf', 'tofu'].includes(k) || ['pesto', 'pestorosso', 'pestonoix', 'potricotta'].includes(k)] };
  const autorisee = r => { const ev = E().evite; if (!ev) return true; return !Object.keys(r.ing).some(k => ev[k] || Object.keys(GROUPES).some(g => ev['g_' + g] && GROUPES[g][1](k))); };

  // ---------- Liste de courses ----------
  const rayonsVus = Object.keys(RAYONS).filter(r => r !== 'X');
  const estDu = (x, p) => { if (x.skip === p) return false; if (x.force === p || x.last === p) return true; if (!x.f) return false; return !x.last || ecart(p, x.last) >= x.f * 7 - 3; };
  function liste(p) {
    const besoin = {}, pour = {}, coches = E().coches?.[p] || {}, items = [], placard = [];
    jours(p).forEach(j => MOMENTS.forEach(m => { const x = repas(j, m), r = x && parId[x.r]; if (!r && !x?.i) return; const b = r ? besoinDe(r, x.n || 4) : x.i; for (const k in b) { besoin[k] = (besoin[k] || 0) + b[k]; (pour[k] ??= new Set()).add(r ? r.nom : x.t); } }));
    for (const k in besoin) {
      const cle = 'i_' + k, eu = coches[cle], b = besoin[k], fait = eu !== undefined && b <= eu + 1e-6, i = ING[k];
      if (!i) continue; const reste = !fait && eu ? b - eu : b;
      (i.rayon === 'X' ? placard : items).push({ cle, type: 'i', nom: nomIng(k, Math.ceil(reste)), q: i.rayon === 'X' ? '' : quantite(k, reste, true), note: !fait && eu ? 'en plus de ce que tu as déjà pris' : [...pour[k]].join(', '), r: i.rayon, fait, val: b });
    }
    for (const id in E().rec || {}) { const x = E().rec[id]; if (x?.n && estDu(x, p)) items.push({ cle: id, type: 'r', nom: x.n, q: x.q || '', note: 'Récurrent', r: rayonActuel(x), fait: x.last === p }); }
    for (const id in E().plus || {}) { const x = E().plus[id]; if (x?.n && (!x.ok || x.ok === p)) items.push({ cle: id, type: 'p', nom: x.n, q: x.q || '', note: '', r: rayonActuel(x), fait: x.ok === p }); }
    const tri = (a, b) => a.fait - b.fait || a.nom.localeCompare(b.nom, 'fr'); items.sort(tri); placard.sort(tri);
    return { items, placard, faits: items.filter(x => x.fait).length };
  }
  function cocher(type, cle) {
    const p = P();
    if (type === 'r') { const x = E().rec[cle]; maj(x.last === p ? { [`rec/${cle}/last`]: x.prec || null } : { [`rec/${cle}/prec`]: x.last || null, [`rec/${cle}/last`]: p }); }
    else if (type === 'p') maj({ [`plus/${cle}/ok`]: E().plus[cle].ok ? null : p });
    else { const l = liste(p), x = [...l.items, ...l.placard].find(i => i.cle === cle); maj({ [`coches/${p}/${cle}`]: x.fait ? null : Math.max(x.val, 1e-3) }); }
  }
  const DEVINE = [[/surgel|\bglaces?\b/, 'S'], [/couche|bebe|petits? pots?\b|biberon/, 'K'], [/croquette|litiere|\bchats?\b|\bchiens?\b|patee/, 'Z'], [/papier (toil|wc|hyg)|\bpq\b|mouchoir|lessive|eponge|sopalin|essuie|poubelle|nettoy|javel|vaisselle|lingette|desodor|adoucissant|demineral|distillee/, 'N'], [/shampo|savon|dentif|brosse a dent|creme (hydr|sol)|\bdeo|rasoir|coton|maquill|mascara|gel douche|parfum|serviettes? hyg|tampon|\beau (micell|therm|oxyg|de (toil|colog))/, 'H'],
    [/\blivre|magazine|journal|cahier|stylo|feutre|crayon|enveloppe|timbre|carte d.anniv/, 'J'], [/chaussette|\bcollants?\b|culotte|calecon|\bslips?\b|t.?shirt|pyjama|pantalon|\bpulls?\b|vetement/, 'T'], [/chips|aperit|\bapero|cacahuete|pistache|cracker|bretzel|gressin/, 'F'], [/bonbon|friandise|chewing|sucette|guimauve|nougat/, 'Q'],
    [/\beaux?\b|\bjus\b|soda|coca|biere|\bvins?\b|sirop|limonade/, 'V'], [/\bgateau/, 'G'], [/yaourt|\blait(?!ue)|fromage|beurre|creme|oeuf/, 'C'], [/\bpains?\b|brioche|croissant|baguette/, 'A'], [/jambon|saucisse|saucisson|charcut|viande|poulet|steak|\broti/, 'B'], [/poisson|saumon|crevette|cabillaud/, 'P'], [/laitue|salade/, 'L'], [/\bcafe|\bthes?\b|cereale|biscuit|confiture|gouter|chocolat (en )?(poudre|chaud)/, 'G'], [/chocolat/, 'Q'], [/pile|ampoule|bougie|cadeau/, 'D']];
  // Produits déjà enregistrés dans leur ancien rayon : ils suivent le nouveau rangement, sauf si le rayon a été choisi à la main.
  const ANCIEN = { 'papier toilette': 'H', mouchoirs: 'H', chocolat: 'G', sucre: 'G', farine: 'G', jambon: 'C', chips: 'E', timbres: 'D' };
  const rayonActuel = x => !x.c && (ANCIEN[sansAccent(x.n)] === x.r || x.r === 'V' && /demineral|distillee/.test(sansAccent(x.n))) ? devineRayon(x.n) : RAYONS[x.r] ? x.r : 'D';
  function devineRayon(n) { const s = sansAccent(n), choisi = Object.values(E().rec || {}).find(x => x?.c && RAYONS[x.r] && sansAccent(x.n) === s); if (choisi) return choisi.r; const pr = PRODUITS.find(x => sansAccent(x.n) === s); if (pr) return pr.r; const ig = Object.values(ING).find(i => [i.un, i.des].some(x => sansAccent(x) === s) || s.length > 3 && sansAccent(i.des).startsWith(s.replace(/s$/, ''))); if (ig && ig.rayon !== 'X') return ig.rayon; const d = DEVINE.find(([x]) => x.test(s)); return d ? d[1] : ig ? 'E' : 'D'; }
  const neuf = () => 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // ---------- Proposition de semaine ----------
  function proposer(cases, o) {
    const pris = new Set(), proches = {}, plan = {}, p = P();
    for (let i = -14; i < longueur(); i++) ['m', 's'].forEach(m => { const j = decale(p, i), x = repas(j, m); if (x?.r && !cases.some(c => c.j === j && c.m === m)) { pris.add(x.r); if (i >= 0) proches[j + m] = parId[x.r]; } });
    let viande = Object.values(proches).filter(r => r?.viande).length; const compte = {}, envies = o.envies;
    cases.forEach(({ j, m }) => {
      const we = [0, 6].includes(date(j).getDay()), s = saisonDe(j);
      const voisins = [-1, 0, 1].flatMap(d => ['m', 's'].map(x => proches[decale(j, d) + x])).filter(Boolean);
      const juge = r => { let n = Math.random() * 3; voisins.forEach(v => { if (v.dessin === r.dessin) n -= 3; if (v.principal === r.principal && r.principal !== 'G') n -= 2; if (v.famille === r.famille) n -= 1; }); n -= Object.values(proches).filter(v => v?.principal === r.principal).length * .5; if (r.principal === 'P' && !Object.values(proches).some(v => v?.principal === 'P')) n += 1.5; if (r.saison !== '*') n += .8; if (E().fav?.[r.id]) n += 1.5; envies.forEach(e => { if (r.envies.has(e)) n += 1 / (1 + (compte[e] || 0)); }); return n; };
      const regles = [r => autorisee(r) && !r.horsMenu, r => !pris.has(r.id), r => deSaison(r, s), r => !(r.viande && viande >= o.viande), r => !envies.length || envies.some(e => r.envies.has(e)), r => we || r.temps <= 50];
      // On respecte toujours les aliments à éviter et la limite de viande ; le reste s'assouplit si besoin.
      let poss = []; for (const lache of [[], [5], [5, 2], [5, 2, 1], [5, 2, 1, 4]]) { poss = RECETTES.filter(r => regles.every((f, i) => lache.includes(i) || f(r))); if (poss.length) break; }
      if (!poss.length) return; const r = poss.map(x => [juge(x), x]).sort((a, b) => b[0] - a[0])[0][1];
      pris.add(r.id); proches[j + m] = r; if (r.viande) viande++; envies.forEach(e => { if (r.envies.has(e)) compte[e] = (compte[e] || 0) + 1; }); plan[`plan/${j}/${m}`] = { r: r.id, n: repas(j, m)?.n || reg().p };
    });
    return plan;
  }

  // ---------- Morceaux d'interface ----------
  const duree = t => t < 60 ? t + ' min' : Math.floor(t / 60) + ' h' + (t % 60 ? ' ' + String(t % 60).padStart(2, '0') : '');
  const TOUTES = { ...ENVIES, ...CUISINES };
  const puces = (choisis, act, noms = ENVIES) => Object.keys(noms).map(e => `<button class="puce" data-act="${act}" data-v="${e}" aria-pressed="${choisis.has(e)}">${noms[e]}</button>`).join('');
  const nappe = r => 'image nappe' + r.ordre % 4;
  // Un plat représentatif pour illustrer chaque catégorie.
  const VITRINE = { poulet: 'poulet-roti', pizza: 'pizza-reine', quiche: 'quiche-tomate-mozza', feuillete: 'feuillete-jambon-fromage', pates: 'bolognaise', raclette: 'raclette-gratin', pdt: 'saucisson-sarasson', nouilles: 'nouilles-crevette', solo: 'gnocchis-knackis', instant: 'instant-poulet', saumon: 'saumon-laque', poisson: 'lieu-lentilles', boeuf: 'boeuf-bourguignon', couscous: 'couscous-legumes', tajine: 'tajine-poulet-abricots', burger: 'burger-maison', soupe: 'soupe-potimarron', salade: 'salade-grecque', froid: 'froid-popo', gratin: 'lasagnes', oeuf: 'shakshuka', dessert: 'gaufres', base: 'pate-pizza' };
  const tuiles = () => `<div class="tuiles">${Object.keys(TYPES).filter(t => t !== 'perso' || filtre.type === t || RECETTES.some(TYPES.perso[1])).map(t => `<button data-act="type" data-v="${t}" aria-pressed="${filtre.type === t}"><span>${dessinPlat(parId[VITRINE[t]] || RECETTES.find(TYPES[t][1]) || RECETTES[0])}</span>${TYPES[t][0]}</button>`).join('')}</div>`;
  const pas = (v, act, plus = '') => `<div class="pas" ${plus}><button data-act="${act}" data-d="-1" aria-label="Moins">${icone('moins')}</button><b>${v}</b><button data-act="${act}" data-d="1" aria-label="Plus">${icone('plus')}</button></div>`;
  const etatSynchro = () => ({ seul: ['', 'Sur ce téléphone seulement'], ok: ['ok', MEMOIRE.attente ? 'Envoi en cours…' : 'À jour avec le foyer'], attente: ['', 'Connexion au foyer…'], horsligne: ['non', 'Hors ligne, tout sera envoyé au retour du réseau'], refus: ['non', 'Accès au foyer refusé, vérifie les règles Firebase'] }[MEMOIRE.statut]);
  const entetePeriode = () => { const p = P(), f = decale(p, longueur() - 1), n = ecart(p, debutDe(aujourdhui())) / 7; const t = n === 0 ? 'Cette semaine' : n === 1 ? 'Semaine prochaine' : n === -1 ? 'Semaine dernière' : `Semaine du ${court(p)}`; return `<div class="periode"><button class="rond" data-act="periode" data-d="-7" aria-label="Semaine précédente">${icone('gauche')}</button><div><h1>${t}</h1><p>${JOURS[date(p).getDay()]} ${court(p)} au ${JOURS[date(f).getDay()]} ${court(f)}</p></div><button class="rond" data-act="periode" data-d="7" aria-label="Semaine suivante">${icone('droite')}</button></div>`; };

  SAISIE.rayonDe = devineRayon; const majRecettes = () => SAISIE.recettes(E().recettes);

  // ---------- Repas écrit à la main ----------
  // ecrit : le texte, le nombre de personnes, la lecture choisie (« i » ingrédients, « t » juste le nom, ou une recette) et les ingrédients retirés.
  let ecrit = null;
  const RAPIDES = m => m === 'g' ? ['Fruit', 'Tartines', 'Yaourt', 'Biscuits', 'Pain et chocolat'] : sucre(m) ? ['Fruit', 'Yaourt', 'Fromage', 'Compote', 'Glace'] : ['Restes', 'Restaurant', 'Invités ailleurs', 'Cantine', FROID];
  const resume = ing => Object.keys(ing).filter(k => ING[k]).map(k => nomIng(k, Math.ceil(ing[k]))).join(', ');
  function lireRepas() {
    const c = PLATS.comprendre(ecrit.t, ecrit.n, sucre(choix.m)), tout = Object.keys(c.ing), ing = Object.fromEntries(Object.entries(c.ing).filter(([k]) => !ecrit.sans.has(k)));
    const choisi = ecrit.v === 't' || ecrit.v === 'i' && tout.length || c.recettes.some(r => r.id === ecrit.v) ? ecrit.v : c.mieux ? c.recettes[0].id : tout.length ? 'i' : 't';
    return { ...c, tout, ing, choisi };
  }
  function ecrire(j, m) {
    const x = repas(j, m), t = x?.t && !RAPIDES(m).includes(x.t) ? x.t : '';
    ecrit = { t, n: x?.n || (m[1] === '2' ? 1 : reg().p), v: '', sans: new Set() };
    if (t && x.i) ecrit.sans = new Set(Object.keys(PLATS.comprendre(t, 4, sucre(m)).ing).filter(k => !x.i[k]));
  }
  function lecture() {
    if (!ecrit?.t.trim()) return '';
    const l = lireRepas(), option = (v, t) => `<button type="button" class="puce" data-act="lire" data-v="${v}" aria-pressed="${l.choisi === v}">${t}</button>`;
    const options = [...(l.tout.length ? [option('i', 'Ingrédients simples')] : []), ...l.recettes.map(r => option(r.id, 'Recette : ' + h(r.nom)))];
    return `${options.length ? `<div>${options.join('')}${option('t', 'Juste le nom')}</div>` : ''}${l.choisi === 't' ? '<p class="note">Rien ne sera ajouté à la liste de courses.</p>' : `<div class="champ-ligne"><h3>À acheter</h3>${pas(ecrit.n + ' pers.', 'lire-n')}</div>${l.choisi === 'i' ? `<ul class="compris">${l.tout.map(k => { const non = ecrit.sans.has(k); return `<li${non ? ' class="non"' : ''}><b>${h(nomIng(k, Math.ceil(l.ing[k] || 2)))}</b><span>${non || ING[k].rayon === 'X' ? '' : quantite(k, l.ing[k], true)}</span><button type="button" data-act="lire-sans" data-k="${k}" aria-label="${non ? 'Remettre' : 'Retirer'} : ${h(ING[k].des)}">${non ? 'Remettre' : 'Retirer'}</button></li>`; }).join('')}</ul>` : '<p class="note">Tous les ingrédients de cette recette.</p>'}`}`;
  }
  const relire = () => { const z = $('#lecture'); if (z) z.innerHTML = lecture(); };

  // ---------- Vues ----------
  function caseRepas(j, m) {
    const x = repas(j, m), r = x && parId[x.r];
    if (r) return `<button class="plat" data-act="ouvrir" data-id="${r.id}" data-j="${j}" data-m="${m}"><span class="vignette">${dessinPlat(r)}</span><span class="txt"><small>${nomMoment[m]}</small><b>${h(r.nom)}</b><i>${duree(r.temps)} · ${x.n || 4} pers.</i></span></button>`;
    if (x?.t) return `<button class="plat libre" data-act="choisir" data-j="${j}" data-m="${m}"><span class="txt"><small>${nomMoment[m]}</small><b>${h(x.t)}</b>${x.i ? `<i>${h(resume(x.i))}</i>` : ''}</span></button>`;
    return `<button class="vide" data-act="choisir" data-j="${j}" data-m="${m}">${icone('plus')}<span>${nomMoment[m]}</span></button>`;
  }
  // Deuxième plat ou dessert, en plus petit sous le repas.
  function casePlus(j, m) {
    const x = repas(j, m), r = x && parId[x.r]; if (!r && !x?.t) return '';
    return `<button class="plat plus${r ? '' : ' libre'}" data-act="${r ? 'ouvrir' : 'choisir'}"${r ? ` data-id="${r.id}"` : ''} data-j="${j}" data-m="${m}">${r ? `<span class="vignette">${dessinPlat(r)}</span>` : ''}<span class="txt"><small>${sucre(m) ? 'Dessert' : x.p ? 'Pour ' + h(x.p) : 'Deuxième plat'}</small><b>${h(r ? r.nom : x.t)}</b></span></button>`;
  }
  function moment(j, m) {
    const plus = [[m + '2', 'Autre plat'], [m + 'd', 'Dessert']], cree = detaille() && repas(j, m) ? plus.filter(([k]) => !repas(j, k)) : [];
    return `<div class="case">${caseRepas(j, m)}${plus.map(([k]) => casePlus(j, k)).join('')}${cree.length ? `<div class="ajouts">${cree.map(([k, t]) => `<button data-act="choisir" data-j="${j}" data-m="${k}" aria-label="Ajouter : ${quand(j, k)}">${icone('plus')}${t}</button>`).join('')}</div>` : ''}</div>`;
  }
  // Le prochain repas, en grand : le midi jusqu'à 14 h, puis le soir.
  function aLaUne() {
    const j = aujourdhui(); if (!jours(P()).includes(j)) return '';
    const m = new Date().getHours() < 14 && parId[repas(j, 'm')?.r] ? 'm' : 's', x = repas(j, m), r = x && parId[x.r], quand = m === 'm' ? 'Ce midi' : 'Ce soir';
    if (r) return `<button class="une ${nappe(r)}" data-act="ouvrir" data-id="${r.id}" data-j="${j}" data-m="${m}"><span><small>${quand}</small><b>${h(r.nom)}</b><i>${duree(r.temps)} · ${x.n || 4} personnes</i></span>${dessinPlat(r)}</button>`;
    if (x) return '';
    const idee = trouverIdee(j); return `<div class="une vide-une image nappe0"><span><small>Ce soir, pourquoi pas</small><b>${h(idee.nom)}</b><i>${duree(idee.temps)}</i><span class="deux"><button class="bouton" data-act="adopter" data-id="${idee.id}" data-j="${j}">D’accord</button><button class="bouton second" data-act="autre-idee">Une autre</button></span></span>${dessinPlat(idee)}</div>`;
  }
  let tirage = 0;
  const trouverIdee = j => { const t = RECETTES.filter(r => autorisee(r) && !r.horsMenu && deSaison(r, saisonDe(j)) && r.temps <= 35); return (t.length ? t : RECETTES)[(date(j).getDate() * 37 + date(j).getMonth() * 11 + tirage * 53) % (t.length || RECETTES.length)]; };
  function vueSemaine() {
    const js = jours(P()), a = aujourdhui(), n = js.reduce((s, j) => s + ['m', 's'].filter(m => repas(j, m)).length, 0);
    const l = liste(P());
    const tout = js.some(j => MOMENTS.some(m => repas(j, m))), gouter = gouters && detaille();
    const choixMode = `<div class="modes"><div class="segments">${[['', 'Simple'], ['1', 'Détaillé']].map(([v, t]) => `<button data-act="mode" data-v="${v}" aria-pressed="${detaille() === !!v}">${t}</button>`).join('')}</div>${detaille() ? `<div class="segments onglets">${[['', 'Repas'], ['1', 'Goûters']].map(([v, t]) => `<button data-act="gouters" data-v="${v}" aria-pressed="${gouters === !!v}">${t}</button>`).join('')}</div>` : ''}</div>`;
    return `${entetePeriode()}${gouter ? '' : aLaUne()}
    <div class="actions"><button class="bouton" data-act="composer">${icone('de')} ${n ? 'Compléter ma semaine' : 'Composer ma semaine'}</button><button class="bouton second pour-mobile" data-act="aller" data-v="courses">${icone('courses')} ${l.items.length - l.faits} article${l.items.length - l.faits > 1 ? 's' : ''}</button>${tout ? `<button class="bouton second" data-act="affiche">${icone('partage')} Partager en PDF</button>` : ''}</div>
    ${choixMode}
    <div class="duo"><div class="jours">${js.map(j => `<section class="jour${j === a ? ' actuel' : ''}${j < a ? ' passe' : ''}"><h2><span>${JOURS[date(j).getDay()].slice(0, 3)}.</span><b>${date(j).getDate()}</b></h2><div class="repas${gouter ? ' un' : !MOMENTS.some(m => m !== 'g' && repas(j, m)) ? ' libres' : ''}">${gouter ? caseRepas(j, 'g') : moment(j, 'm') + moment(j, 's')}</div></section>`).join('')}</div>
    <aside class="pour-grand"><h2 class="titre2">Liste de courses</h2>${corpsListe(l)}</aside></div>`;
  }
  const ligne = x => `<li class="${x.fait ? 'fait' : ''}"><button data-act="cocher" data-t="${x.type}" data-k="${h(x.cle)}" aria-pressed="${x.fait}"><span class="boite">${icone('coche')}</span><span class="txt"><b>${h(x.nom)}</b>${x.note && !x.fait ? `<small>${h(x.note)}</small>` : ''}</span><em>${h(x.q)}</em></button>${x.type === 'p' && !x.fait ? `<button class="petit" data-act="produit" data-k="${h(x.cle)}" aria-label="Modifier ${h(x.nom)}">${icone('crayon')}</button>` : ''}${x.type === 'p' ? `<button class="petit" data-act="oter-plus" data-k="${h(x.cle)}" aria-label="Retirer ${h(x.nom)}">${icone('croix')}</button>` : ''}</li>`;
  function corpsListe(l) {
    if (!l.items.length && !l.placard.length) return `<div class="rien"><p>La liste se remplit toute seule dès que tu ajoutes un repas à la semaine.</p></div>`;
    return `<div class="avance" role="img" aria-label="${l.faits} sur ${l.items.length}"><i style="width:${l.items.length ? l.faits / l.items.length * 100 : 0}%"></i></div><p class="compte"><span>${l.faits}</span> sur ${l.items.length} dans le chariot</p>
    ${rayonsVus.filter(r => l.items.some(x => x.r === r)).map(r => { const xs = l.items.filter(x => x.r === r); return `<section class="rayon${xs.every(x => x.fait) ? ' fini' : ''}" data-r="${r}"><h3>${RAYONS[r]}<span>${xs.filter(x => !x.fait).length || 'fini'}</span></h3><ul>${xs.map(ligne).join('')}</ul></section>`; }).join('')}
    ${l.placard.length ? `<details class="rayon" id="placard" data-r="X"><summary>${RAYONS.X}<span>${l.placard.filter(x => !x.fait).length}</span></summary><ul>${l.placard.map(ligne).join('')}</ul></details>` : ''}`;
  }
  const cartesLocales = () => MEMOIRE.lire('popote-cartes', {}), toutesCartes = () => ({ ...(E().cartes || {}), ...cartesLocales() });
  function vueCourses() {
    const l = liste(P()), c = toutesCartes();
    return `${entetePeriode()}
    <div class="fidelite">${Object.keys(c).map(id => `<button class="mini" style="background:${h(COULEURS[c[id].coul] || COULEURS[0])}" data-act="carte" data-id="${h(id)}">${icone('carte')}<b>${h(c[id].nom)}</b></button>`).join('')}<button class="mini ajout" data-act="nouvelle-carte">${icone('plus')}<b>${Object.keys(c).length ? 'Carte' : 'Ajouter ma carte de fidélité'}</b></button></div>
    <form class="ajouter" data-form="plus"><label class="cache" for="ajout">Ajouter un produit</label><input id="ajout" name="n" placeholder="Ajouter un produit : 6 yaourts…" autocomplete="off" maxlength="60" enterkeyhint="done"><button class="bouton" aria-label="Ajouter">${icone('plus')}</button></form>
    <div class="actions"><button class="bouton second" data-act="produit">${icone('plus')} Quantité et rayon</button><button class="bouton second" data-act="recurrents">${icone('boucle')} Produits récurrents</button><button class="bouton second" data-act="partager">${icone('partage')} Envoyer</button></div>
    ${corpsListe(l)}`;
  }
  // ---------- Petits mots entre les téléphones du foyer ----------
  // mots/<id> : t (texte), d (envoi), de (téléphone), vu (lecture). Un mot reçu s'ouvre par-dessus l'écran jusqu'à « Vu ».
  const MOI = MEMOIRE.lire('popote-moi', null) || neuf(); MEMOIRE.ecrire('popote-moi', MOI);
  const M = $('#mot'), sonnes = new Set(), JOUR = 864e5;
  const mots = () => Object.entries(E().mots || {}).filter(([, x]) => x?.t && x.d > Date.now() - 7 * JOUR).sort(([, a], [, b]) => a.d - b.d);
  const heure = d => new Date(d).toLocaleTimeString('fr-FR', { hour: 'numeric', minute: '2-digit' }).replace(':', ' h ');
  const instantMot = d => new Date(d).toDateString() === new Date().toDateString() ? 'à ' + heure(d) : new Date(d).toLocaleDateString('fr-FR', { weekday: 'long' }) + ' à ' + heure(d);
  const DEBUT = /^(?:[\s,;:.!…]+|(?:attention|oups|mince|merde|zut|ah|au fait|stp|et|aussi|surtout|tu peux|peux-tu|n['’]?oublies? pas|oublies? pas|penses? (?:à|aux?)|prends?|prendre|achète|acheter|ramène|ramener|rajoute|ajoute|il (?:me |nous )?(?:manque|faut)|j['’]ai oublié(?: de noter)?|(?:on n['’]a|on a|il n['’]y a|il y a|y a) plus|de la|du|des|de|le|la|les|une?)(?![\wà-ÿ'’-])|[ld]['’])/i;
  // Ce que le mot demande d'acheter : « Attention, oublie pas le lait et des œufs » donne Lait et Œufs.
  function aAcheter(t) {
    const xs = t.split(/,| et |\n|\+/i).map(x => { let a; x = x.trim(); do { a = x; x = x.replace(DEBUT, '').trim(); } while (x !== a); return x.replace(/\s*(?:stp|s['’]il te pla[iî]t|merci)?[\s.!…]*$/i, ''); }).filter(Boolean);
    const clair = x => x.length <= 30 && x.split(/\s+/).length <= 5 && !/\?|^(?:ça|cela|ok|oui|non|merci|bisous?|je|j['’]|tu|t['’]|on|il|elle|c['’]|ne|n['’]|appelle|rentre|reviens|fais|quand|où)(?![\wà-ÿ])|^[jtcn]['’]/i.test(x);
    return xs.length && xs.length <= 6 && xs.every(clair) ? xs.map(x => x[0].toUpperCase() + x.slice(1)) : [];
  }
  function vueMots() {
    const l = mots().reverse();
    if (!MEMOIRE.foyer) return '<h1>Petits mots</h1><div class="rien"><p>Pour vous écrire, reliez d’abord vos deux téléphones.</p><button class="bouton" data-act="aller" data-v="foyer">Ouvrir Foyer</button></div>';
    return `<h1>Petits mots</h1><p class="aide-mots">Ton mot s’affiche sur l’autre téléphone dès que Popote y est ouvert.</p>
    <form data-form="mot"><label class="cache" for="texte-mot">Ton mot</label><textarea id="texte-mot" name="t" rows="2" maxlength="300" placeholder="Attention, oublie pas le lait" required></textarea><button class="bouton">Envoyer</button></form>
    ${l.length ? `<ul class="mots">${l.map(([, x]) => `<li class="${x.de === MOI ? 'moi' : ''}"><p>${h(x.t)}</p><small>${x.de === MOI ? `Envoyé ${instantMot(x.d)} · ${x.vu ? `<b>Vu ${instantMot(x.vu)}</b>` : MEMOIRE.attente ? 'Partira au retour du réseau' : 'Pas encore vu'}` : `Reçu ${instantMot(x.d)}`}</small></li>`).join('')}</ul><div class="actions"><button class="bouton second" data-act="vider-mots">Vider les mots</button></div>` : '<div class="rien"><p>Aucun mot pour le moment.</p></div>'}`;
  }
  function montrerMots() {
    const l = MEMOIRE.foyer ? mots().filter(([, x]) => x.de !== MOI && !x.vu) : [];
    if (!l.length) { if (M.open) M.close(); return; }
    // Jamais par-dessus la carte de fidélité : elle est peut-être devant le lecteur de la caisse.
    if (document.hidden || panneau === panCarte) return;
    if (document.getElementById('ouverture')) return void setTimeout(montrerMots, 400);
    M.innerHTML = `<h2 id="mot-titre">${icone('mots')} ${l.length > 1 ? l.length + ' petits mots' : 'Un petit mot'}</h2>${l.map(([k, x]) => { const a = aAcheter(x.t); return `<div class="recu"><p>${h(x.t)}</p><small>${instantMot(x.d)[0].toUpperCase() + instantMot(x.d).slice(1)}</small>${a.length ? `<button class="bouton second" data-act="mot-ajouter" data-k="${h(k)}">${icone('plus')} Ajouter à la liste : ${h(a.join(', '))}</button>` : ''}</div>`; }).join('')}<button class="bouton" data-act="mot-vu">Vu</button>`;
    if (!M.open) M.showModal();
    if (l.some(([k]) => !sonnes.has(k))) { l.forEach(([k]) => sonnes.add(k)); try { navigator.vibrate?.([200, 100, 200]); } catch { } }
  }
  // Avec une recherche, on montre aussi ce qui répond en dehors des filtres choisis : un filtre oublié ne cache plus un plat.
  function trouver() {
    const q = filtre.q.trim(), s = saisonDe(choix?.j || P());
    const garde = r => (!filtre.cuisine || r.envies.has(filtre.cuisine)) && (!filtre.type || TYPES[filtre.type][1](r)) && (!filtre.fav || E().fav?.[r.id]) && [...filtre.envies].every(e => r.envies.has(e));
    // Les plats du moment d'abord, ceux d'une autre saison à la fin. Les nouilles instantanées gardent l'ordre des saveurs.
    const rang = r => filtre.type === 'instant' ? r.saveur : r.saison === '*' ? 1 : deSaison(r, s) ? 0 : 2;
    if (q) { const t = RECHERCHE.chercher(q, RECETTES.filter(autorisee)); return { dans: t.filter(garde), autres: t.filter(r => !garde(r)) }; }
    return { dans: RECETTES.filter(r => autorisee(r) && !r.plats && garde(r) && (!filtre.saison || deSaison(r, s))).sort((a, b) => rang(a) - rang(b) || a.ordre - b.ordre), autres: [] };
  }
  const carteRecette = r => `<article class="recette"><button class="ouvre" data-act="ouvrir" data-id="${r.id}"><span class="${nappe(r)}">${dessinPlat(r)}</span><b>${h(r.nom)}</b><i>${duree(r.temps)}${r.envies.has('veggie') ? ' · végétarien' : ''}</i></button><button class="fav" data-act="fav" data-id="${r.id}" aria-pressed="${!!E().fav?.[r.id]}" aria-label="Favori : ${h(r.nom)}">${icone('coeur')}</button></article>`;
  const carteMenu = r => `<button class="menu-fete" data-act="ouvrir" data-id="${r.id}"><span class="${nappe(r)}">${r.plats.filter(p => p.service !== 'g').slice(-3).map(dessinPlat).join('')}</span><b>${h(r.nom)}</b><i>${r.plats.map(p => h(p.nom)).join(', ')}</i></button>`;
  const APERCU = 6;
  function resultatsFetes() {
    const q = filtre.q.trim(), tous = RECHERCHE.chercher(q, RECETTES.filter(r => autorisee(r) && (q || r.quand))), t = tous.filter(r => r.quand && (!occasion || r.quand.includes(occasion))), autres = q ? tous.filter(r => !t.includes(r)).slice(0, nbVues) : [];
    const suite = autres.length ? `<h2 class="ailleurs">Dans toutes les recettes</h2><div class="grille">${autres.map(carteRecette).join('')}</div>` : '';
    if (!t.length) return suite ? '<p class="compte">Rien dans les fêtes</p>' + suite : '<div class="rien"><p>Rien ne correspond pour cette fête.</p><button class="bouton second" data-act="tout-fetes">Voir toutes les fêtes</button></div>';
    return Object.keys(SERVICES).map(s => {
      const x = t.filter(r => r.service === s); if (!x.length) return '';
      const tout = deplie.has(s) || x.length <= APERCU + 2;
      return `<section class="service"><h2>${SERVICES[s]} <span>${x.length}</span></h2><div class="${s === 'menu' ? 'menus' : 'grille'}">${(tout ? x : x.slice(0, APERCU)).map(s === 'menu' ? carteMenu : carteRecette).join('')}</div>${tout ? '' : `<button class="bouton second" data-act="deplier" data-v="${s}">Voir les ${x.length}</button>`}</section>`;
    }).join('') + suite;
  }
  const combien = n => `${n} recette${n > 1 ? 's' : ''}`;
  function resultats() {
    if (fetes) return resultatsFetes();
    const { dans, autres } = trouver(), grille = t => t.length ? `<div class="grille">${t.map(carteRecette).join('')}</div>` : '', vus = dans.slice(0, nbVues), plus = autres.slice(0, nbVues - vus.length);
    if (!dans.length && !autres.length) return `<p class="compte">0 recette</p><div class="rien"><p>${filtre.q.trim() ? 'Aucune recette ne ressemble à ça. Essaie avec un seul mot.' : 'Aucune recette ne réunit tous ces critères.'}</p><button class="bouton second" data-act="tout-voir">Tout effacer</button></div>`;
    return `<p class="compte">${dans.length ? combien(dans.length) : 'Rien avec les filtres choisis'}</p>${grille(vus)}${plus.length ? `<h2 class="ailleurs">Dans toutes les recettes <span>${autres.length}</span></h2>${grille(plus)}` : ''}${dans.length + autres.length > nbVues ? '<div id="suite"></div>' : ''}`;
  }
  function vueRecettes() {
    return `${choix ? `<div class="choisir"><p>Pour <b>${quand(choix.j, choix.m)}</b></p>${repas(choix.j, choix.m) ? `<button class="bouton supprimer" data-act="libre" data-v="">${icone('croix')} Supprimer ${{ d: 'ce dessert', g: 'ce goûter', 2: 'ce plat' }[choix.m.at(-1)] || 'ce repas'}</button>` : ''}${choix.m[1] === '2' ? `<label class="pour-qui">Pour qui ? (facultatif)<input id="pour-qui" maxlength="30" autocomplete="off" value="${h(choix.p)}" list="qui"></label><datalist id="qui">${[...new Set(Object.values(E().plan || {}).flatMap(j => [j?.m2?.p, j?.s2?.p]).filter(Boolean))].map(p => `<option value="${h(p)}">`).join('')}</datalist>` : ''}<div>${RAPIDES(choix.m).map(t => `<button class="puce" data-act="libre" data-v="${t}">${t}</button>`).join('')}<button class="puce" data-act="annuler">Annuler</button></div><form class="ajouter" data-form="libre"><label class="cache" for="autre-repas">Autre repas</label><input id="autre-repas" name="n" placeholder="${sucre(choix.m) ? 'Ou écris-le ici…' : 'Ex. : steak haché frites'}" autocomplete="off" maxlength="60" value="${h(ecrit?.t || '')}"><button class="bouton">OK</button></form><div id="lecture" aria-live="polite">${lecture()}</div></div>` : `<header class="tete avec"><h1>Recettes</h1><button class="bouton" data-act="recette">${icone('plus')} Créer une recette</button></header>`}
    <div class="segments onglets">${[['', 'Tous les jours'], ['1', 'Fêtes']].map(([v, t]) => `<button data-act="onglet" data-v="${v}" aria-pressed="${fetes === !!v}">${t}</button>`).join('')}</div>
    <div class="recherche">${icone('loupe')}<label class="cache" for="q">Chercher</label><input id="q" type="search" placeholder="Un plat, un ingrédient…" value="${h(filtre.q)}" autocomplete="off"></div>
    ${fetes ? `<div class="puces"><button class="puce" data-act="occasion" data-v="" aria-pressed="${!occasion}">Toutes les fêtes</button>${puces(new Set([occasion]), 'occasion', FETES)}</div>` : `${tuiles()}
    <div class="puces">${puces(filtre.envies, 'envie')}</div>
    <div class="puces fines"><label class="cache" for="cuisine">Cuisine</label><select id="cuisine" class="puce" ${filtre.cuisine ? 'data-actif' : ''}><option value="">Toutes les cuisines</option>${options(CUISINES, filtre.cuisine)}</select><button class="puce" data-act="saison" aria-pressed="${filtre.saison}">De saison</button><button class="puce" data-act="favoris" aria-pressed="${filtre.fav}">Mes favoris</button></div>`}
    <div id="resultats">${resultats()}</div>`;
  }
  const options = (o, v) => Object.entries(o).map(([k, t]) => `<option value="${k}" ${String(v) === k ? 'selected' : ''}>${h(t)}</option>`).join('');
  const optJours = v => [1, 2, 3, 4, 5, 6, 0].map(d => `<option value="${d}" ${v === d ? 'selected' : ''}>${JOURS[d]}</option>`).join('');
  // Boîte à idées : partagée dans le foyer, les idées faites passent en bas.
  const idees = () => Object.entries(E().idees || {}).filter(([, x]) => x?.t).sort(([, a], [, b]) => !!a.f - !!b.f || (b.d || 0) - (a.d || 0));
  function boiteIdees() {
    const l = idees(), reste = l.filter(([, x]) => !x.f).length;
    return `<section class="bloc"><h2>Boîte à idées</h2><p>Une envie pour Popote ? Note-la ici, elle apparaît sur vos deux téléphones.</p>
      <form class="ajouter" data-form="idee"><label class="cache" for="idee">Nouvelle idée</label><input id="idee" name="n" placeholder="Ce serait bien si…" autocomplete="off" maxlength="300" enterkeyhint="done"><button class="bouton" aria-label="Ajouter l’idée">${icone('plus')}</button></form>
      ${l.length ? `<ul class="idees">${l.map(([k, x]) => `<li class="${x.f ? 'fait' : ''}"><button data-act="idee-faite" data-k="${h(k)}" aria-pressed="${!!x.f}"><span class="boite">${icone('coche')}</span><span class="txt"><b>${h(x.t)}</b><small>${x.f ? 'C’est fait' : x.d ? 'Notée le ' + new Date(x.d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) : ''}</small></span></button><button class="petit" data-act="oter-idee" data-k="${h(k)}" aria-label="Supprimer cette idée">${icone('croix')}</button></li>`).join('')}</ul>` : ''}
      ${reste ? `<div class="actions"><button class="bouton second" data-act="envoyer-idees">${icone('partage')} Envoyer ${reste > 1 ? `les ${reste} idées` : 'l’idée'}</button></div>` : ''}</section>`;
  }
  const TOUR = '2026-12-21', CORVEE = 'vider la vaisselle, mettre la table';
  function vueFoyer() {
    const g = reg(), s = etatSynchro(), f = MEMOIRE.foyer, ev = E().evite || {};
    return `<header class="tete"><h1>Foyer</h1></header>
    <section class="bloc"><h2>Partage à deux</h2><p class="synchro ${s[0]}"><i></i>${s[1]}</p>
      ${f ? `<p>Ouvre l’invitation sur l’autre téléphone. Garde-la entre vous : elle donne accès à vos menus, vos listes et vos cartes.</p><div class="actions"><button class="bouton" data-act="inviter">${icone('partage')} Inviter</button><button class="bouton second" data-act="quitter">Quitter le foyer</button></div>`
        : `<p>Vos menus et votre liste se mettent à jour sur vos deux téléphones, même pendant les courses.</p><div class="actions"><button class="bouton" data-act="rejoindre">J’ai une invitation</button><button class="bouton second" data-act="creer">Créer notre foyer</button></div>`}</section>
    <section class="bloc"><h2>Notre semaine</h2><div class="champs"><label>Elle commence le<select data-reg="debut">${optJours(g.debut)}</select></label><label>Elle finit le<select data-reg="fin">${optJours(g.fin)}</select></label></div>
      <p class="aide">${longueur() === 7 ? 'Semaine complète de 7 jours.' : `Seuls ces ${longueur()} jour${longueur() > 1 ? 's' : ''} apparaissent dans le planning et comptent pour les courses.`}</p>
      <div class="champ-ligne"><span>Personnes à table</span>${pas(g.p, 'personnes')}</div></section>
    <section class="bloc"><h2>Jours de corvée</h2><p>Chacun son tour, un jour sur deux. Le prénom du jour s’affiche sur le PDF des menus.</p><div class="champs"><label>Prénom 1<input id="tour-a" data-tour="a" maxlength="14" autocomplete="off" value="${h(g.tour?.a || '')}"></label><label>Prénom 2<input id="tour-b" data-tour="b" maxlength="14" autocomplete="off" value="${h(g.tour?.b || '')}"></label></div><label class="seul">Le prénom 1 commence le<input type="date" id="tour-d" data-tour="d" value="${h(g.tour?.d || TOUR)}"></label><label class="seul">À faire<input id="tour-t" data-tour="t" maxlength="60" autocomplete="off" value="${h(g.tour?.t || CORVEE)}"></label></section>
    <section class="bloc"><h2>À éviter</h2><p>Les recettes qui en contiennent disparaissent des listes et des propositions.</p><div class="puces libre">${Object.keys(GROUPES).map(k => `<button class="puce" data-act="evite" data-v="g_${k}" aria-pressed="${!!ev['g_' + k]}">${GROUPES[k][0]}</button>`).join('')}${Object.keys(ev).filter(k => ING[k]).map(k => `<button class="puce" data-act="evite" data-v="${k}" aria-pressed="true">${h(ING[k].des)}</button>`).join('')}</div>
      <label class="seul">Un ingrédient en particulier<select id="eviter"><option value="">Choisir…</option>${Object.values(ING).filter(i => !ev[i.id]).sort((a, b) => a.des.localeCompare(b.des, 'fr')).map(i => `<option value="${i.id}">${h(i.des)}</option>`).join('')}</select></label>
      <p class="aide">En cas d’allergie, vérifie toujours les étiquettes : l’appli ne connaît pas la composition exacte des produits.</p></section>
    ${boiteIdees()}
    <section class="bloc"><h2>Affichage</h2><p>Ce choix ne concerne que ce téléphone. La carte de fidélité s’affiche toujours sur fond blanc.</p><div class="segments">${[['', 'Automatique'], ['clair', 'Clair'], ['sombre', 'Sombre']].map(([v, t]) => `<button data-act="theme" data-v="${v}" aria-pressed="${(document.documentElement.dataset.theme || '') === v}">${t}</button>`).join('')}</div></section>
    <section class="bloc"><h2>Mise à jour</h2><p>Version ${VERSION}, ${RECETTES.length} recettes dans la base. L’appli se met à jour toute seule quand tu l’ouvres.</p><div class="actions"><button class="bouton second" data-act="actualiser">${icone('boucle')} Mettre à jour maintenant</button></div></section>`;
  }
  const VUES = { semaine: vueSemaine, recettes: vueRecettes, courses: vueCourses, mots: vueMots, foyer: vueFoyer };
  let semaine0, periode0; // écran et semaine du dernier dessin
  function afficher(haut) {
    majRecettes();
    const glisse = ['.tuiles', '.puces', '.fidelite'].map(c => [c, $('#vue ' + c)?.scrollLeft || 0]);
    const a = document.activeElement, id = a?.id, sel = id && /^(INPUT|TEXTAREA)$/.test(a.tagName) ? [a.value, a.selectionStart] : null, placard = $('#placard')?.open;
    // Un texte en cours d'écriture survit à une mise à jour venue de l'autre téléphone, même sous une fenêtre.
    const textes = haut ? [] : [...document.querySelectorAll('#vue form input[id], #vue form textarea[id]')].map(x => [x.id, x.value]);
    const semaine = vue + P(), traces = haut ? null : MOUVEMENT.mesurer($('#vue'), semaine0), pose = ECRANS.avant($('#vue'), document.body.dataset.vue, periode0);
    $('#vue').innerHTML = VUES[vue](); document.body.dataset.vue = vue; semaine0 = semaine; periode0 = P();
    if (!haut) glisse.forEach(([c, x]) => { const n = $('#vue ' + c); if (n) n.scrollLeft = x; });
    if (placard && $('#placard')) $('#placard').open = true;
    MOUVEMENT.rejouer($('#vue'), traces, semaine);
    textes.forEach(([i, v]) => { const n = document.getElementById(i); if (n && v && !n.value) n.value = v; });
    if (sel && !haut) { const n = document.getElementById(id); if (n && $('#vue').contains(n)) { n.value = sel[0]; n.focus(); try { n.setSelectionRange(sel[1], sel[1]); } catch { } } }
    document.querySelectorAll('nav button').forEach(b => b.toggleAttribute('aria-current', b.dataset.v === vue)); observer(); point(); if (haut) scrollTo(0, 0); ECRANS.apres($('#vue'), pose, vue, periode0); suivre();
  }
  const point = () => { const s = etatSynchro(); $('#etat').className = s[0]; $('#etat').textContent = MEMOIRE.foyer ? s[1] : ''; };
  let oeil; function observer() { oeil?.disconnect(); const s = $('#suite'); if (!s) return; oeil = new IntersectionObserver(e => { if (e[0].isIntersecting) { nbVues += 24; $('#resultats').innerHTML = resultats(); observer(); } }, { rootMargin: '600px' }); oeil.observe(s); }

  // ---------- Panneau ----------
  const D = $('#panneau'); let panneau = null;
  function ouvrirPanneau(fn, large) { panneau = fn; D.className = large ? 'large' : ''; remplir(); if (!D.open) { D.showModal(); tracer(); ECRANS.ouvrir(D); } D.scrollTop = 0; suivre(); }
  const remplir = () => { D.classList.toggle('clair', panneau === panCarte || panneau === panInviter); D.innerHTML = `<button class="rond fermer" data-act="fermer" aria-label="Fermer">${icone('croix')}</button>${panneau()}`; if (D.open) tracer(); };
  const fermer = () => { ECRANS.fermer(D); D.close(); }; D.addEventListener('close', () => { arretScan(); panneau = null; D.innerHTML = ''; }); D.addEventListener('click', e => { if (e.target === D) fermer(); });
  let bulle; function dire(t) { const b = $('#bulle'); b.textContent = t; if (b.showPopover) { try { b.hidePopover(); b.showPopover(); } catch { } } ECRANS.bulle(b); b.classList.add('vu'); clearTimeout(bulle); bulle = setTimeout(() => { b.classList.remove('vu'); try { b.hidePopover(); } catch { } }, 2800); }

  let fiche = null;
  function panFiche() {
    const r = parId[fiche.id], n = fiche.n;
    const total = besoinDe(r, n), infos = r.plats ? [r.plats.length + ' recettes', ...[...r.quand].map(c => FETES[c])] : [duree(r.temps), ...[...r.quand || ''].map(c => FETES[c]), ...[...r.envies].map(e => TOUTES[e]).filter(Boolean)];
    return `<div class="fiche"><div class="${nappe(r)}">${dessinPlat(r)}</div><div class="corps">${fiche.retour ? `<button class="retour" data-act="retour-menu">${icone('gauche')} Retour au menu</button>` : ''}<h2>${h(r.nom)}</h2><p class="infos">${infos.join(' · ')}</p>${r.plats ? `<ul class="plats">${r.plats.map(p => `<li><button data-act="ouvrir" data-id="${p.id}"><span class="${nappe(p)}">${dessinPlat(p)}</span><span><i>${SERVICES[p.service].replace(/s$/, '')}</i><b>${h(p.nom)}</b></span>${icone('droite')}</button></li>`).join('')}</ul>` : ''}
      <div class="champ-ligne"><h3>Ingrédients</h3>${pas(r.pieces ? Math.round(r.pieces[0] * n / 4) + ' ' + r.pieces[1] : n + ' pers.', 'fiche-n')}</div><ul class="ingredients">${Object.keys(total).map(k => { const q = total[k]; return `<li><span>${h(nomIng(k, q))}</span><b>${quantite(k, q)}</b></li>`; }).join('')}</ul>${r.ing.patepizza ? `<button class="bouton second" data-act="ouvrir" data-id="pate-pizza">Faire la pâte à pizza maison</button>` : ''}
      ${r.etapes.length ? `<h3>${r.plats ? 'Pour s’organiser' : 'Préparation'}</h3>` : ''}<ol class="etapes">${r.etapes.map(e => `<li>${h(e)}</li>`).join('')}</ol>${r.perso ? `<button class="bouton second" data-act="recette" data-id="${r.perso}">${icone('crayon')} Modifier cette recette</button>` : ''}</div>
      <div class="bas">${fiche.j ? `<button class="bouton second" data-act="retirer">Retirer</button><button class="bouton second" data-act="choisir" data-j="${fiche.j}" data-m="${fiche.m}">Changer</button>${fiche.m[1] || fiche.m === 'g' ? '' : `<button class="bouton" data-act="autre">${icone('de')} Autre idée</button>`}` : choix ? `<button class="bouton" data-act="prendre">Choisir pour ${quand(choix.j, choix.m)}</button>` : `<button class="bouton" data-act="placer">${icone('plus')} Ajouter à la semaine</button>`}</div></div>`;
  }
  const panPlacer = () => `<h2>Quel repas ?</h2><p>${h(parId[fiche.id].nom)}</p><div class="placer">${jours(P()).map(j => `<span>${JOURS[date(j).getDay()]} ${date(j).getDate()}</span>${(!detaille() ? ['m', 's'] : parId[fiche.id].envies.has('dessert') ? ['md', 'g', 'sd'] : ['m', 's'].flatMap(m => repas(j, m) && !repas(j, m + '2') ? [m, m + '2'] : [m])).map(m => { const x = repas(j, m); return `<button class="puce" data-act="ici" data-j="${j}" data-m="${m}">${nomMoment[m]}${x ? ' (remplacer)' : ''}</button>`; }).join('')}`).join('')}</div>`;

  let compo = null;
  const casesCompo = () => jours(P()).flatMap(j => ['m', 's'].filter(m => compo.repas === 'tous' || m === 's' || compo.repas === 'weekend' && [0, 6].includes(date(j).getDay())).map(m => ({ j, m }))).filter(c => (j => j >= aujourdhui())(c.j) && (compo.refaire || !repas(c.j, c.m)));
  const panCompo = () => { const n = casesCompo().length; return `<h2>Composer ma semaine</h2><p>Choisis vos envies, je remplis les repas avec des recettes de saison, sans répétition.</p>
    <h3>De quoi avez-vous envie ?</h3><div class="puces libre">${puces(new Set(compo.envies), 'c-envie')}</div>
    <h3>Des cuisines en particulier ?</h3><div class="puces libre">${puces(new Set(compo.envies), 'c-envie', CUISINES)}</div>
    <h3>Repas avec viande, au maximum</h3><div class="segments">${[[0, 'Aucun'], [2, '2'], [4, '4'], [99, 'Sans limite']].map(([v, t]) => `<button data-act="c-viande" data-v="${v}" aria-pressed="${compo.viande === v}">${t}</button>`).join('')}</div>
    <h3>Repas à prévoir</h3><div class="segments">${[['soirs', 'Les soirs'], ['weekend', '+ midis du week-end'], ['tous', 'Tous']].map(([v, t]) => `<button data-act="c-repas" data-v="${v}" aria-pressed="${compo.repas === v}">${t}</button>`).join('')}</div>
    <label class="bascule"><input type="checkbox" id="refaire" ${compo.refaire ? 'checked' : ''}> Remplacer aussi les repas déjà choisis</label>
    <div class="bas"><button class="bouton" data-act="c-go" ${n ? '' : 'disabled'}>${icone('de')} ${n ? `Proposer ${n} repas` : 'Rien à compléter'}</button></div>`; };

  function panRecurrents() {
    const rec = E().rec || {}, ids = Object.keys(rec).filter(i => rec[i]?.n).sort((a, b) => rec[a].n.localeCompare(rec[b].n, 'fr')), p = P(), noms = new Set(ids.map(i => sansAccent(rec[i].n))), q = sansAccent(rechercheProduit);
    return `<h2>Produits récurrents</h2><p>Ils reviennent tout seuls dans la liste, au rythme que tu choisis. Le compteur repart quand tu les coches.</p>
    <form class="ajouter" data-form="rec"><label class="cache" for="nrec">Nouveau produit</label><input id="nrec" name="n" placeholder="Shampoing, café, lessive…" autocomplete="off" maxlength="60"><button class="bouton" aria-label="Ajouter">${icone('plus')}</button></form>
    ${ids.length ? `<ul class="recurrents">${ids.map(i => { const x = rec[i], ici = estDu(x, p); return `<li><div><b>${h(x.n)}</b><button class="petit" data-act="oter-rec" data-k="${h(i)}" aria-label="Supprimer ${h(x.n)}">${icone('croix')}</button></div><div><select data-rec="${h(i)}" aria-label="Rythme de ${h(x.n)}">${options(FREQ, x.f)}</select><button class="puce" data-act="rec-ici" data-k="${h(i)}" aria-pressed="${ici}">${ici ? 'Dans la liste' : 'Ajouter à la liste'}</button></div><label>Rayon<select data-rec-rayon="${h(i)}" aria-label="Rayon de ${h(x.n)}">${options(Object.fromEntries(rayonsVus.map(r => [r, RAYONS[r]])), rayonActuel(x))}</select></label></li>`; }).join('')}</ul>` : ''}
    <h3>Idées à ajouter d’un geste</h3>${rayonsVus.map(r => { const xs = PRODUITS.filter(x => x.r === r && !noms.has(sansAccent(x.n)) && sansAccent(x.n).includes(q)); return xs.length ? `<h4>${RAYONS[r]}</h4><div class="puces libre">${xs.map(x => `<button class="puce" data-act="idee" data-n="${h(x.n)}">${h(x.n)}</button>`).join('')}</div>` : ''; }).join('')}`;
  }

  // ---------- Produit saisi à la main ----------
  let produit = null;
  // « 6 yaourts » → le nom et la quantité à afficher.
  const lireProduit = t => { const x = SAISIE.lireLigne(t); const q = x.q === null ? '' : x.u === 'g' || x.u === 'ml' ? (x.q >= 1000 ? nbFr(x.q / 1000) + (x.u === 'g' ? ' kg' : ' l') : nbFr(x.q) + ' ' + x.u) : nbFr(x.q) + (x.u ? ' ' + ({ cs: 'c. à s.', cc: 'c. à c.' }[x.u] || x.u + (x.q >= 2 ? 's' : '')) : ''); return { n: x.n.slice(0, 60), q }; };
  const nbFr = n => String(Math.round(n * 100) / 100).replace('.', ',');
  const panProduit = () => `<h2>${produit.id ? 'Modifier le produit' : 'Ajouter un produit'}</h2><p>Pour tout ce qui n’est pas dans l’appli. Il apparaît aussitôt dans la liste, au bon rayon.</p>
    <form data-form="produit" class="forme"><label>Produit<input name="n" id="pnom" required maxlength="60" value="${h(produit.n)}" placeholder="Yaourts à boire" autocomplete="off"></label>
    <div class="champs"><label>Quantité<input name="q" id="pqte" maxlength="20" value="${h(produit.q)}" placeholder="2 paquets" autocomplete="off"></label><label>Rayon<select name="r" id="prayon"><option value="">Choix automatique</option>${options(Object.fromEntries(rayonsVus.map(r => [r, RAYONS[r]])), produit.r)}</select></label></div>
    ${produit.id ? '' : '<label class="bascule"><input type="checkbox" name="rec"> Le remettre tout seul dans la liste, chaque mois</label>'}
    <div class="bas"><button class="bouton">${produit.id ? 'Enregistrer' : 'Ajouter à la liste'}</button></div></form>`;

  // ---------- Recettes du foyer ----------
  let maRecette = null;
  const compris = t => { const l = SAISIE.lireIngredients(t); return l.length ? `<b>Ce que l’appli a compris</b><ul>${l.map(x => `<li>${h(nomIng(x.k, x.q))}<span>${ING[x.k].rayon === 'X' ? 'placard' : quantite(x.k, x.q)}${x.neuf ? ' · nouveau' : ''}</span></li>`).join('')}</ul>` : ''; };
  const panRecette = () => { const r = maRecette; return `<h2>${r.id ? 'Modifier la recette' : 'Créer une recette'}</h2><p>${MEMOIRE.foyer ? 'Elle s’ajoute à votre base et apparaît sur vos deux téléphones.' : 'Elle s’ajoute à la base de ce téléphone.'}</p>
    <form data-form="recette" class="forme"><label>Nom du plat<input name="n" id="rnom" required maxlength="80" value="${h(r.n)}" placeholder="Poulet au riz" autocomplete="off"></label>
    <label>Type de plat<select name="g">${options(Object.fromEntries(Object.entries(SAISIE.GENRES).map(([k, v]) => [k, v[0]])), r.g)}</select></label>
    <div class="champs"><label>Temps, en minutes<input name="t" type="number" inputmode="numeric" min="1" max="1440" required value="${h(r.t)}"></label><label>Pour combien de personnes<input name="p" type="number" inputmode="numeric" min="1" max="30" required value="${h(r.p)}"></label></div>
    <label>Ingrédients, un par ligne<textarea name="i" id="ring" rows="6" required maxlength="3000" placeholder="600 g de poulet&#10;300 g de riz&#10;2 oignons">${h(r.i)}</textarea></label><div class="compris" id="compris" aria-live="polite">${compris(r.i)}</div>
    <label>Préparation, une étape par ligne<textarea name="f" rows="5" maxlength="6000" placeholder="Cuis le riz.&#10;Fais dorer le poulet 10 minutes.">${h(r.f)}</textarea></label>
    <fieldset><legend>Envies</legend><div class="puces libre">${Object.entries(SAISIE.CHOIX).map(([c, e]) => `<label class="puce choix"><input type="checkbox" name="e" value="${c}" class="cache" ${String(r.e || '').includes(c) ? 'checked' : ''}>${ENVIES[e]}</label>`).join('')}</div></fieldset>
    ${r.id ? '<button type="button" class="bouton second" data-act="oter-recette">Supprimer cette recette</button>' : ''}
    <div class="bas"><button class="bouton">Enregistrer la recette</button></div></form>`; };

  // ---------- Cartes de fidélité ----------
  const cleEan = s => { let t = 0; [...s.slice(0, -1)].reverse().forEach((c, i) => t += c * (i % 2 ? 1 : 3)); return (10 - t % 10) % 10 === +s.slice(-1); };
  const formatDe = n => /^\d{13}$/.test(n) && cleEan(n) ? 'EAN13' : /^\d{8}$/.test(n) && cleEan(n) ? 'EAN8' : /^\d{12}$/.test(n) && cleEan(n) ? 'UPC' : 'CODE128';
  const FORMATS = { EAN_13: 'EAN13', EAN_8: 'EAN8', UPC_A: 'UPC', CODE_128: 'CODE128', CODE_39: 'CODE39', ITF: 'ITF', CODABAR: 'codabar', QR_CODE: 'QR' };
  let brouillon = null, lecteur = null, verrou = null;
  const charge = src => new Promise((ok, non) => { if (document.querySelector(`script[src="${src}"]`)?.dataset.pret) return ok(); const s = document.createElement('script'); s.src = src; s.onload = () => { s.dataset.pret = 1; ok(); }; s.onerror = () => { s.remove(); non(new Error('chargement')); }; document.head.append(s); });
  // Le mode sombre de Samsung Internet repeint les pages, même les dessins et les images, sans que le site puisse le refuser.
  // Il ne touche pas aux surfaces 3D (WebGL) ni aux vidéos : le code y est donc peint avec son propre fond blanc.
  // Tout est en pixels entiers de l'écran, pour des traits bien nets.
  let plan = null, toile = null;
  const pixel = (place, modules) => Math.max(1, Math.floor(place * devicePixelRatio / modules));
  const cadre = (nom, l, H, noirs) => { plan = { l, h: H, noirs }; return `<div class="toile" role="img" aria-label="${nom}" style="width:${l / devicePixelRatio}px;height:${H / devicePixelRatio}px"></div>`; };
  const suites = (l, fn) => { let x = 0; for (const t of l.match(/1+|0+/g) || []) { if (t[0] === '1') fn(x, t.length); x += t.length; } };
  function codeBarres(c, place, grand, hauteur) {
    const o = {}; JsBarcode(o, c.num, { format: c.fmt }); const bits = o.encodings.map(x => x.data).join('').replace(/^0+|0+$/g, ''); if (!bits) throw new Error('code');
    const n = bits.length + 22, u = pixel(place, n), bord = 6 * u, noirs = [], haut = Math.round((grand ? Math.min(innerWidth * .56, 300) : hauteur) * devicePixelRatio);
    suites(bits, (x, t) => noirs.push(grand ? [bord, (x + 11) * u, haut, t * u] : [(x + 11) * u, bord, t * u, haut]));
    return grand ? cadre('Code-barres', haut + 2 * bord, n * u, noirs) : cadre('Code-barres', n * u, haut + 2 * bord, noirs);
  }
  function codeQr(texte, niveau, place) {
    const q = qrcode(0, niveau); q.addData(texte); q.make(); const n = q.getModuleCount(), u = pixel(place, n + 8), noirs = [];
    for (let y = 0; y < n; y++) suites(Array.from({ length: n }, (_, x) => +q.isDark(y, x)).join(''), (x, t) => noirs.push([(x + 4) * u, (y + 4) * u, t * u, u]));
    return cadre('QR code', (n + 8) * u, (n + 8) * u, noirs);
  }
  const surface = () => Object.assign(document.createElement('canvas'), { width: plan.l, height: plan.h });
  function peindre2d(c) { const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, plan.l, plan.h); x.fillStyle = '#000'; for (const r of plan.noirs) x.fillRect(...r); return c; }
  function peindre3d(c) {
    const g = c.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) return peindre2d(surface());
    g.clearColor(1, 1, 1, 1); g.clear(g.COLOR_BUFFER_BIT); g.enable(g.SCISSOR_TEST); g.clearColor(0, 0, 0, 1);
    for (const [x, y, l, H] of plan.noirs) { g.scissor(x, plan.h - y - H, l, H); g.clear(g.COLOR_BUFFER_BIT); }
    return c;
  }
  function enVideo() {
    const c = peindre2d(surface()), v = document.createElement('video'); v.muted = v.playsInline = true; v.disablePictureInPicture = true; v.srcObject = c.captureStream();
    let n = 0; const redit = () => { if (v.isConnected && n++ < 20) { peindre2d(c); setTimeout(redit, 100); } }; setTimeout(redit); v.play().catch(() => v.replaceWith(c)); return v;
  }
  const videoChoisie = () => MEMOIRE.lire('popote-code', '') === 'video';
  function tracer() {
    toile?.getContext?.('webgl')?.getExtension('WEBGL_lose_context')?.loseContext(); toile = null;
    const b = D.querySelector('.toile'); if (!b) return;
    toile = videoChoisie() && HTMLCanvasElement.prototype.captureStream ? enVideo() : peindre3d(surface()); b.append(toile);
    // Recale la surface sur un pixel entier : un demi-pixel de décalage griserait les bords.
    const r = b.getBoundingClientRect(), d = devicePixelRatio, ecart = v => (Math.round(v * d) - v * d) / d; Object.assign(toile.style, { left: ecart(r.left) + 'px', top: ecart(r.top + D.scrollTop) + 'px' });
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && D.classList.contains('clair')) tracer(); });
  addEventListener('resize', () => { if (D.classList.contains('clair')) remplir(); });
  const largeurCode = () => innerWidth >= 700 ? 500 : innerWidth - 12;
  function dessinCode(c, t = 'p') {
    const [, l, haut, carre] = TAILLES[t], max = largeurCode();
    if (c.fmt === 'QR') return codeQr(c.num, 'M', carre ? Math.min(carre, max) : Math.min(max, innerHeight * .6));
    return t === 'c' ? codeBarres(c, innerHeight - 170, true) : codeBarres(c, l ? Math.min(l, max) : max, false, haut || Math.min(innerHeight * .38, 260));
  }
  // Tailles du code, au choix : les bornes fixes veulent un petit code, les douchettes préfèrent parfois un grand.
  // « Petit » fait environ 36 mm de large, comme sur une vraie carte. Le choix est gardé sur le téléphone.
  const TAILLES = { p: ['Petit', 210, 90, 130], m: ['Moyen', 290, 130, 200], g: ['Grand', 0, 0, 0], c: ['Couché'] };
  const taille = () => { const t = MEMOIRE.lire('popote-taille', 'p'); return TAILLES[t] ? t : 'p'; };
  let vueCarte = null;
  const panCarte = () => { const c = toutesCartes()[vueCarte]; if (!c) return ''; const t = c.fmt === 'QR' && taille() === 'c' ? 'g' : taille(); let code; try { code = dessinCode(c, t); } catch { code = '<p>Ce code ne peut pas être dessiné. Donne le numéro à la caisse.</p>'; } return `<div class="caisse${t === 'c' ? ' grand' : ''}"><h2>${h(c.nom)}</h2><div class="code">${code}</div><p class="numero">${h(c.num.replace(/(\d{4})(?=\d)/g, '$1 '))}</p><div class="segments" role="group" aria-label="Taille du code">${Object.keys(TAILLES).filter(k => k !== 'c' || c.fmt !== 'QR').map(k => `<button data-act="taille" data-v="${k}" aria-pressed="${t === k}">${TAILLES[k][0]}</button>`).join('')}</div><p class="aide">Le lecteur ne le lit pas ? Essaie une autre taille.</p><div class="actions"><button class="bouton second" data-act="oter-carte">Supprimer la carte</button></div><button class="bouton second" data-act="code-autre">Toujours gris ? Mettre le fond en blanc</button></div>`; };
  const panNouvelle = () => `<h2>Ajouter une carte</h2>${brouillon.scan ? `<div class="scan"><video id="video" playsinline muted></video><i></i><button class="lampe" id="lampe" data-act="lampe" aria-pressed="false" hidden>Lampe</button></div><p class="aide">Place le code dans le cadre, à une quinzaine de centimètres. S’il fait sombre, allume la lampe.</p><button class="bouton second" data-act="stop-scan">Taper le numéro</button>`
    : `${brouillon.num ? '' : `<div class="actions"><button class="bouton" data-act="scan">${icone('carte')} Scanner le code-barres</button><label class="bouton second">Depuis une photo<input type="file" id="photo" accept="image/*" class="cache"></label></div>`}
    <form data-form="carte" class="forme"><label>Magasin<input name="nom" id="cnom" required maxlength="30" value="${h(brouillon.nom)}" placeholder="Super U" autocomplete="off"></label><label>Numéro de la carte<input name="num" id="cnum" required maxlength="80" value="${h(brouillon.num)}" autocomplete="off" inputmode="numeric"></label>
    <fieldset><legend>Couleur</legend><div class="couleurs">${COULEURS.map((c, i) => `<button type="button" style="background:${c}" data-act="couleur" data-v="${i}" aria-label="Couleur ${i + 1}" aria-pressed="${brouillon.coul === i}"></button>`).join('')}</div></fieldset>
    <label class="bascule"><input type="checkbox" name="commun" ${brouillon.commun ? 'checked' : ''}> Partager cette carte avec le foyer</label><div class="bas"><button class="bouton">Enregistrer la carte</button></div></form>`}`;
  const garde = () => { const f = D.querySelector('[data-form=carte]'); if (f) Object.assign(brouillon, { nom: f.nom.value, num: f.num.value, commun: f.commun.checked }); };
  const trouve = r => { brouillon.num = r.getText(); brouillon.fmt = FORMATS[ZXing.BarcodeFormat[r.getBarcodeFormat()]] || 'CODE128'; brouillon.lu = brouillon.num; brouillon.scan = false; arretScan(); remplir(); navigator.vibrate?.(60); dire('Code lu : ' + brouillon.num); };
  async function scanner() {
    garde(); brouillon.scan = true; remplir();
    try { await charge('lib/zxing.min.js'); if (!brouillon?.scan) return; const l = lecteur = new ZXing.BrowserMultiFormatReader(); await l.decodeFromConstraints({ video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } } }, $('#video'), r => { if (r && brouillon?.scan) trouve(r); }); if (lecteur === l) eclaircir($('#video')); }
    catch (e) { console.warn(e); if (brouillon) { arretScan(); brouillon.scan = false; remplir(); dire(e.name === 'NotAllowedError' ? 'La caméra est refusée. Autorise-la, ou tape le numéro.' : 'La caméra ne démarre pas. Tape le numéro ou choisis une photo.'); } }
  }
  // Image trop sombre : on demande plus de lumière à la caméra, puis on éclaircit l'aperçu.
  let piste = null, veille = 0;
  function eclaircir(v) {
    piste = v?.srcObject?.getVideoTracks()[0]; if (!piste) return;
    const c = piste.getCapabilities?.() || {}, regle = o => piste?.applyConstraints({ advanced: [o] }).catch(() => { });
    const auto = {}; ['focusMode', 'exposureMode', 'whiteBalanceMode'].forEach(k => { if (c[k]?.includes?.('continuous')) auto[k] = 'continuous'; }); if (Object.keys(auto).length) regle(auto);
    if (c.torch) $('#lampe').hidden = false;
    const t = document.createElement('canvas'); t.width = 32; t.height = 24; const x = t.getContext('2d', { willReadFrequently: true }); let pousse = false;
    clearInterval(veille); veille = setInterval(() => {
      if (!v.isConnected || !v.videoWidth) return; x.drawImage(v, 0, 0, 32, 24); const p = x.getImageData(0, 0, 32, 24).data; let s = 0; for (let i = 0; i < p.length; i += 4) s += p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11;
      const clarte = s / (p.length / 4); v.style.filter = clarte < 100 ? `brightness(${Math.min(2.4, 115 / Math.max(clarte, 1)).toFixed(2)})` : '';
      if (clarte < 80 && !pousse && c.exposureCompensation?.max > 0) { pousse = true; regle({ exposureCompensation: c.exposureCompensation.max * .6 }); }
    }, 500);
  }
  const lampe = b => { const on = b.getAttribute('aria-pressed') !== 'true'; piste?.applyConstraints({ advanced: [{ torch: on }] }).then(() => b.setAttribute('aria-pressed', on)).catch(() => dire('La lampe ne répond pas sur ce téléphone.')); };
  const arretScan = () => { clearInterval(veille); piste = null; try { lecteur?.reset(); } catch { } lecteur = null; verrou?.release?.().catch(() => { }); verrou = null; };

  // ---------- Foyer partagé ----------
  let crea = null, invit = null;
  const regles = c => JSON.stringify({ rules: { '.read': false, '.write': false, foyers: { [c]: { '.read': true, '.write': true } } } }, null, 2);
  const panCreer = () => `<h2>Créer notre foyer</h2><p>À faire une seule fois, avec ton compte Google personnel. C’est gratuit et sans carte bancaire.</p><ol class="etapes"><li>Ouvre <a href="https://console.firebase.google.com/" target="_blank" rel="noopener">la console Firebase</a> et crée un projet. Tu peux refuser Google Analytics.</li><li>Dans le menu, ouvre « Realtime Database », crée la base en Belgique (europe-west1) et choisis le mode verrouillé.</li><li>Dans l’onglet « Règles », remplace tout par ce texte, puis publie.<pre>${h(regles(crea))}</pre><button class="bouton second" data-act="copier-regles">Copier les règles</button></li><li>Dans l’onglet « Données », copie l’adresse de la base et colle-la ici.<form data-form="creer" class="forme"><label>Adresse de la base<input id="url" name="u" required placeholder="https://….firebasedatabase.app" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="url"></label><p class="erreur" id="err" role="alert"></p><button class="bouton">Connecter</button></form></li></ol>`;
  const panRejoindre = () => `<h2>Rejoindre un foyer</h2>${invit ? `<p>Tu as reçu une invitation. Les menus et la liste de ce foyer remplaceront ceux de ce téléphone.</p><p class="erreur" id="err" role="alert"></p><div class="bas"><button class="bouton" data-act="accepter">Rejoindre le foyer</button></div>` : `<p>Colle ici le lien d’invitation reçu. Les menus de ce foyer remplaceront ceux de ce téléphone.</p><form data-form="rejoindre" class="forme"><label>Lien d’invitation<input id="lien" name="l" required autocomplete="off" autocapitalize="off" spellcheck="false"></label><p class="erreur" id="err" role="alert"></p><button class="bouton">Rejoindre</button></form>`}`;
  const panInviter = () => { const l = MEMOIRE.versLien(MEMOIRE.foyer); return `<h2>Inviter</h2><p>Scanne ce code avec l’autre téléphone, ou envoie le lien par message.</p><div class="qr">${codeQr(l, 'L', Math.min(largeurCode(), innerHeight * .58))}</div><div class="actions"><button class="bouton" data-act="envoyer-lien">${icone('partage')} Envoyer le lien</button></div><p class="aide">Sur iPhone, installe d’abord l’appli sur l’écran d’accueil, puis colle le lien dans Foyer, « J’ai une invitation ».</p>`; };
  async function connecter(f, bouton) {
    const e = D.querySelector('#err'); e.textContent = ''; bouton.disabled = true;
    try { await MEMOIRE.connecter(f); localStorage.removeItem('popote-code'); invit = null; periode = null; fermer(); vue = 'foyer'; afficher(true); dire('C’est connecté. Vos menus sont partagés.'); }
    catch (x) { bouton.disabled = false; e.textContent = { adresse: 'Cette adresse n’est pas celle d’une base Firebase. Elle finit par firebasedatabase.app.', refus: 'La base refuse l’accès. Vérifie que les règles copiées sont bien publiées.' }[x.message] || 'La base ne répond pas. Vérifie l’adresse et ta connexion.'; }
  }
  // ---------- Affiche des menus en PDF ----------
  let affiche = null;
  const partageable = () => { try { return !!affiche?.fichier && !!navigator.canShare?.({ files: [affiche.fichier] }); } catch { return false; } };
  const panAffiche = () => `<h2>Menus en PDF</h2><div class="apercu" role="img" aria-label="Aperçu de l’affiche des menus">${affiche.fichier ? '' : 'Je dessine l’affiche…'}</div>${affiche.pages > 1 ? '<p class="aide">Deuxième page : les goûters.</p><div class="apercu" role="img" aria-label="Aperçu des goûters"></div>' : ''}<div class="actions">${partageable() ? `<button class="bouton" data-act="envoyer-pdf">${icone('partage')} Envoyer</button>` : ''}<button class="bouton${partageable() ? ' second' : ''}" data-act="garder-pdf"${affiche.fichier ? '' : ' disabled'}>Enregistrer</button></div>`;
  // Un prénom sur deux, chaque jour, à partir de la date choisie dans « Foyer ».
  const tour = j => { const { a, b, d } = E().reg?.tour || {}, n = ecart(j, d || TOUR); return a && b && n >= 0 ? (n % 2 ? b : a) : ''; };
  function semainesEcrites() {
    const js = jours(P()), long = (j, plus) => date(j).toLocaleDateString('fr-FR', { weekday: 'long', ...plus }).replace(/\b1\b/, '1er'), a = js[0], b = js.at(-1), court = { day: 'numeric' }, entier = { day: 'numeric', month: 'long' };
    const dates = a === b ? long(a, entier) : `du ${long(a, date(a).getMonth() === date(b).getMonth() ? court : entier)} au ${long(b, entier)}`, maj1 = t => t[0].toUpperCase() + t.slice(1);
    const plat = (j, m) => { const x = repas(j, m), r = x && parId[x.r]; return r || x?.t ? { nom: r ? r.nom : x.t, r, p: x.p } : null; };
    const page = (titre, cles) => ({ titre, dates: maj1(dates), corvee: cles[0] === 'm' && js.some(tour) ? `Corvée du jour : ${reg().tour.t || CORVEE}` : '', jours: js.map(j => ({ nom: maj1(long(j)), num: String(date(j).getDate()), qui: cles[0] === 'm' ? tour(j) : '', repas: cles.flatMap(m => {
      const x = plat(j, m), autre = plat(j, m + '2'), dessert = plat(j, m + 'd'), plus = [autre && (autre.p ? `${autre.p} : ${autre.nom}` : `ou ${autre.nom}`), dessert && `Dessert : ${dessert.nom}`].filter(Boolean);
      // Sans plat principal, le deuxième plat ou le dessert prend sa place.
      return x ? [{ moment: nomMoment[m], ...x, plus }] : plus.length ? [{ moment: nomMoment[m], nom: plus[0], r: (autre || dessert).r, plus: plus.slice(1) }] : [];
    }) })) });
    return [page('Au menu cette semaine', ['m', 's']), page('Les goûters de la semaine', ['g'])].filter(p => p.jours.some(j => j.repas.length));
  }
  async function creerAffiche() {
    const moi = affiche = { nom: `menus-du-${date(P()).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-')}.pdf` }; ouvrirPanneau(panAffiche);
    try {
      const s = semainesEcrites(), { pdf, images } = await AFFICHE.creer(s, D.querySelector('.apercu').clientWidth);
      if (affiche !== moi || panneau !== panAffiche) return;
      moi.pages = images.length; moi.fichier = new File([pdf], moi.nom, { type: 'application/pdf' }); remplir();
      D.querySelectorAll('.apercu').forEach((b, i) => b.replaceChildren(AFFICHE.apercu(images[i])));
    } catch (e) { console.warn(e); if (affiche === moi && panneau === panAffiche) { fermer(); dire('L’affiche n’a pas pu être créée. Réessaie.'); } }
  }
  const garderPdf = () => { const u = URL.createObjectURL(affiche.fichier), l = Object.assign(document.createElement('a'), { href: u, download: affiche.nom }); document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); dire('PDF enregistré dans tes téléchargements'); };
  const envoyerPdf = async () => { try { await navigator.share({ files: [affiche.fichier], title: 'Menus de la semaine' }); } catch (e) { if (e.name !== 'AbortError') { console.warn(e); garderPdf(); } } };

  const envoyer = async (titre, texte) => { if (navigator.share) { try { await navigator.share({ title: titre, text: texte }); return; } catch (e) { if (e.name === 'AbortError') return; } } copier(texte); };
  const copier = async t => { try { await navigator.clipboard.writeText(t); dire('Copié'); } catch { dire('Copie impossible. Sélectionne le texte à la main.'); } };

  // ---------- Bouton retour du téléphone ----------
  // Chaque écran ou panneau ouvert est une étape : retour revient à la précédente au lieu de quitter l'appli.
  const S = Date.now(); let pile = [], pos = 0, garde0 = false, attend = false, suivi = 0, remplace = false;
  const cle = () => { const r = vue === 'recettes', p = D.open ? panneau : null; return [vue, choix, r && fetes, r && !fetes ? filtre.type : '', r && fetes ? occasion : '', vue === 'semaine' && gouters, p, p === panFiche ? fiche : null]; };
  const memes = (a, b) => a.every((x, i) => x === b[i]);
  const noter = () => { if (pile[pos]) Object.assign(pile[pos], { y: scrollY, nb: nbVues, filtre: { ...filtre, envies: new Set(filtre.envies) } }); };
  const etape = c => ({ c, fiche, large: D.className.includes('large'), y: 0, nb: nbVues, filtre: { ...filtre, envies: new Set(filtre.envies) } });
  function suivre() { clearTimeout(suivi); suivi = setTimeout(() => {
    if (attend) return;
    const c = cle(); if (memes(c, pile[pos].c)) return;
    let i = pos - 1; while (i >= 0 && !memes(c, pile[i].c)) i--;
    if (i >= 0) { attend = true; const n = i - pos; pos = i; pile.length = i + 1; history.go(n); return; }
    if (remplace) { remplace = false; pile[pos] = etape(c); return; }
    pile.length = ++pos; pile.push(etape(c)); history.pushState({ s: S, n: pos }, '');
  }); }
  function montrer(e) {
    const [v, c, f, t, o, g, p, fi] = e.c, ici = cle();
    if (!memes(e.c.slice(0, 6), ici.slice(0, 6))) {
      vue = v; choix = c; gouters = g; if (v === 'recettes') { fetes = f; occasion = o || occasion; filtre = { ...e.filtre, type: f ? e.filtre.type : t, envies: new Set(e.filtre.envies) }; }
      nbVues = e.nb; afficher(); scrollTo(0, e.y);
    }
    if (!p || p === panFiche && !parId[fi.id]) { if (D.open) fermer(); return; }
    if (e.fiche) fiche = e.fiche; arretScan(); ouvrirPanneau(p, e.large);
  }
  addEventListener('popstate', e => {
    if (attend) { attend = false; return suivre(); }
    const x = e.state; if (!x) return; if (x.s !== S) return history.back();
    if (x.n < 0) { garde0 = false; pos = 0; pile.length = 1; return dire('Appuie encore sur retour pour quitter'); }
    if (pile[x.n]) { pos = x.n; montrer(pile[pos]); }
  });
  // Le navigateur ne retient une étape que si on a touché l'écran : la première protège l'accueil.
  document.addEventListener('click', () => { if (!garde0) { garde0 = true; history.pushState({ s: S, n: 0 }, ''); } noter(); }, true);
  // Certains téléphones ferment eux-mêmes le panneau : on revient plutôt au panneau précédent.
  D.addEventListener('cancel', e => { if (e.target === D && e.cancelable && pos) { e.preventDefault(); history.back(); } });
  D.addEventListener('close', suivre);

  // ---------- Actions ----------
  const ajouteRec = (n, f, r, q, c) => { const s = sansAccent(n); if (Object.values(E().rec || {}).some(x => x?.n && sansAccent(x.n) === s)) return dire('Déjà dans tes récurrents'); const pr = PRODUITS.find(x => sansAccent(x.n) === s); maj({ ['rec/' + neuf()]: { n, ...(q ? { q } : {}), ...(c ? { c: 1 } : {}), r: r || pr?.r || devineRayon(n), f: f ?? pr?.f ?? 4 } }); };
  const pourQui = c => c.m[1] === '2' && c.p?.trim() ? { p: c.p.trim().slice(0, 30) } : {};
  const place = (j, m, id, n, c) => { maj({ [`plan/${j}/${m}`]: { r: id, n: n || reg().p, ...(c ? pourQui(c) : {}) } }); };
  const A = {
    aller: d => { vue = d.v; choix = null; nbVues = 24; afficher(true); },
    periode: d => { periode = decale(P(), +d.d); if (periode === debutDe(aujourdhui())) periode = null; afficher(); },
    'vider-mots': (d, b) => { if (!b.dataset.sur) { b.dataset.sur = 1; b.textContent = 'Touche encore pour tout effacer'; setTimeout(() => { delete b.dataset.sur; b.textContent = 'Vider les mots'; }, 4000); return; } maj({ mots: null }); dire('Mots effacés sur vos téléphones'); },
    'mot-vu': () => maj(Object.fromEntries(mots().filter(([k, x]) => x.de !== MOI && !x.vu && sonnes.has(k)).map(([k]) => [`mots/${k}/vu`, Date.now()]))),
    'mot-ajouter': d => { const a = aAcheter(E().mots?.[d.k]?.t || ''); maj({ [`mots/${d.k}/vu`]: Date.now(), ...Object.fromEntries(a.map(t => { const x = lireProduit(t); return ['plus/' + neuf(), { n: x.n, ...(x.q ? { q: x.q } : {}), r: devineRayon(x.n) }]; })) }); dire('Ajouté à la liste : ' + a.join(', ')); },
    fermer, cocher: d => cocher(d.t, d.k), 'oter-plus': d => maj({ ['plus/' + d.k]: null }),
    choisir: d => {
      // Pour un dessert ou un goûter, la recherche s'ouvre sur les desserts ; elle revient à tout pour un repas.
      if (sucre(d.m)) { fetes = false; filtre = { q: '', type: 'dessert', cuisine: '', envies: new Set(), saison: false, fav: false }; } else if (repas(d.j, d.m)?.t === FROID) { fetes = false; filtre = { q: '', type: 'froid', cuisine: '', envies: new Set(), saison: false, fav: false }; } else if (['dessert', 'froid'].includes(filtre.type)) filtre.type = '';
      choix = { j: d.j, m: d.m, p: repas(d.j, d.m)?.p || '' }; ecrire(d.j, d.m); if (D.open) fermer(); vue = 'recettes'; nbVues = 24; afficher(true);
    },
    mode: d => { MEMOIRE.ecrire('popote-detail', !!d.v); gouters = false; afficher(); }, gouters: d => { gouters = !!d.v; afficher(); },
    annuler: () => { choix = null; vue = 'semaine'; afficher(true); },
    libre: d => { const c = choix; choix = null; vue = 'semaine'; maj({ [`plan/${c.j}/${c.m}`]: d.v ? { t: d.v, ...pourQui(c) } : null }); scrollTo(0, 0); if (!d.v) dire(`Supprimé ${quand(c.j, c.m)}`); },
    lire: d => { ecrit.v = d.v; relire(); }, 'lire-n': d => { ecrit.n = Math.min(30, Math.max(1, ecrit.n + +d.d)); relire(); }, 'lire-sans': d => { ecrit.sans.has(d.k) ? ecrit.sans.delete(d.k) : ecrit.sans.add(d.k); relire(); },
    ecrit: () => {
      const l = lireRepas(), r = parId[l.choisi], c = choix, t = ecrit.t.trim(), ing = l.choisi === 'i' && Object.keys(l.ing).length ? l.ing : null; choix = null; vue = 'semaine';
      maj({ [`plan/${c.j}/${c.m}`]: { ...(r ? { r: r.id, n: ecrit.n } : { t, ...(ing ? { i: ing, n: ecrit.n } : {}) }), ...pourQui(c) } }); scrollTo(0, 0);
      if (r) dire(`Recette ajoutée : ${r.nom}`); else if (ing) dire(`Dans la liste : ${resume(ing)}`);
    },
    onglet: d => { fetes = !!d.v; nbVues = 24; afficher(); }, occasion: d => { occasion = d.v; deplie.clear(); afficher(); }, deplier: d => { deplie.add(d.v); $('#resultats').innerHTML = resultats(); }, 'tout-fetes': () => { occasion = ''; filtre.q = ''; deplie.clear(); afficher(); },
    'retour-menu': () => { fiche = fiche.retour; ouvrirPanneau(panFiche, true); },
    ouvrir: d => { if (D.open && panneau === panFiche && parId[fiche.id].plats) { fiche = { id: d.id, n: couverts(parId[d.id], fiche.n, parId[fiche.id]), retour: fiche }; return ouvrirPanneau(panFiche, true); } fiche = { id: d.id, j: d.j, m: d.m, n: d.j ? repas(d.j, d.m).n || 4 : parId[d.id].pour ? parId[d.id].pour : parId[d.id].pieces ? 4 : choix?.m[1] === '2' ? 1 : reg().p }; ouvrirPanneau(panFiche, true); },
    'fiche-n': d => { fiche.n = Math.min(30, Math.max(1, fiche.n + +d.d)); if (fiche.j) maj({ [`plan/${fiche.j}/${fiche.m}/n`]: fiche.n }); remplir(); },
    retirer: () => { const f = fiche; fermer(); maj({ [`plan/${f.j}/${f.m}`]: null }); },
    autre: () => { const p = proposer([{ j: fiche.j, m: fiche.m }], { envies: (reg().envies || []).filter(e => TOUTES[e]), viande: reg().viande ?? 99 }); const x = Object.values(p)[0]; if (!x) return dire('Pas d’autre idée avec ces critères'); x.n = fiche.n; fiche.id = x.r; maj(p); remplir(); D.scrollTop = 0; },
    adopter: d => place(d.j, 's', d.id), 'autre-idee': () => { tirage++; afficher(); },
    placer: () => ouvrirPanneau(panPlacer), prendre: () => { const c = choix; choix = null; fermer(); vue = 'semaine'; place(c.j, c.m, fiche.id, fiche.n, c); scrollTo(0, 0); },
    ici: d => { fermer(); place(d.j, d.m, fiche.id, fiche.n); dire(`Ajouté ${quand(d.j, d.m)}`); },
    fav: d => maj({ ['fav/' + d.id]: E().fav?.[d.id] ? null : true }),
    envie: d => { filtre.envies.has(d.v) ? filtre.envies.delete(d.v) : filtre.envies.add(d.v); filtrer(); }, type: d => { filtre.type = filtre.type === d.v ? '' : d.v; filtrer(); }, saison: () => { filtre.saison = !filtre.saison; filtrer(); }, favoris: () => { filtre.fav = !filtre.fav; filtrer(); },
    'tout-voir': () => { filtre = { q: '', type: '', cuisine: '', envies: new Set(), saison: false, fav: false }; nbVues = 24; afficher(); },
    composer: () => { const g = reg(); compo = { envies: (g.envies || []).filter(e => TOUTES[e]), viande: g.viande === 9 ? 99 : g.viande, repas: g.repas, refaire: false }; ouvrirPanneau(panCompo); },
    'c-envie': d => { compo.envies = compo.envies.includes(d.v) ? compo.envies.filter(x => x !== d.v) : [...compo.envies, d.v]; remplir(); }, 'c-viande': d => { compo.viande = +d.v; remplir(); }, 'c-repas': d => { compo.repas = d.v; remplir(); },
    'c-go': () => { const plan = proposer(casesCompo(), compo); fermer(); maj({ ...plan, 'reg/envies': compo.envies.length ? compo.envies : null, 'reg/viande': compo.viande, 'reg/repas': compo.repas }); const n = Object.keys(plan).length; dire(n ? `${n} repas proposés, touche un plat pour le changer` : 'Aucune recette ne convient, assouplis les critères'); },
    recurrents: () => { rechercheProduit = ''; ouvrirPanneau(panRecurrents); }, idee: d => { ajouteRec(d.n); remplir(); }, 'oter-rec': d => { maj({ ['rec/' + d.k]: null }); remplir(); },
    'rec-ici': d => { const x = E().rec[d.k], p = P(); maj(estDu(x, p) ? { [`rec/${d.k}/force`]: null, [`rec/${d.k}/skip`]: p, ...(x.last === p ? { [`rec/${d.k}/last`]: x.prec || null } : {}) } : { [`rec/${d.k}/skip`]: null, [`rec/${d.k}/force`]: p }); remplir(); },
    produit: d => { const x = E().plus?.[d.k]; produit = x ? { id: d.k, n: x.n, q: x.q || '', r: rayonActuel(x) } : { n: $('#ajout')?.value.trim() || '', q: '', r: '' }; if (!x && produit.n) Object.assign(produit, lireProduit(produit.n)); ouvrirPanneau(panProduit); },
    recette: d => { const x = E().recettes?.[d.id]; maRecette = x ? { ...x, id: d.id } : { n: '', g: 'plat', t: 30, p: reg().p, i: '', f: '', e: '' }; ouvrirPanneau(panRecette, true); D.scrollTop = 0; },
    'oter-recette': () => { if (!confirmer) { confirmer = true; D.querySelector('[data-act=oter-recette]').textContent = 'Touche encore pour supprimer'; setTimeout(() => { confirmer = false; const b = D.querySelector('[data-act=oter-recette]'); if (b) b.textContent = 'Supprimer cette recette'; }, 3500); return; } const id = maRecette.id; confirmer = false; fermer(); maj({ ['recettes/' + id]: null, ['fav/m_' + id]: null }); dire('Recette supprimée'); },
    'idee-faite': d => maj({ [`idees/${d.k}/f`]: E().idees?.[d.k]?.f ? null : 1 }), 'oter-idee': d => maj({ ['idees/' + d.k]: null }),
    'envoyer-idees': () => envoyer('Idées pour Popote', 'Idées pour Popote :\n' + idees().filter(([, x]) => !x.f).map(([, x]) => '- ' + x.t).join('\n')),
    affiche: creerAffiche, 'envoyer-pdf': envoyerPdf, 'garder-pdf': garderPdf,
    partager: () => { const l = liste(P()).items.filter(x => !x.fait); if (!l.length) return dire('La liste est vide'); envoyer('Liste de courses', rayonsVus.filter(r => l.some(x => x.r === r)).map(r => RAYONS[r].toUpperCase() + '\n' + l.filter(x => x.r === r).map(x => '- ' + x.nom + (x.q ? ' : ' + x.q : '')).join('\n')).join('\n\n')); },
    'nouvelle-carte': () => { brouillon = { nom: '', num: '', coul: 0, commun: true }; ouvrirPanneau(panNouvelle); }, scan: scanner, lampe: (d, b) => lampe(b), 'stop-scan': () => { arretScan(); brouillon.scan = false; remplir(); }, couleur: d => { garde(); brouillon.coul = +d.v; remplir(); },
    'code-autre': () => { MEMOIRE.ecrire('popote-code', videoChoisie() ? '' : 'video'); remplir(); dire('Affichage du code changé'); },
    taille: d => { MEMOIRE.ecrire('popote-taille', d.v); remplir(); D.scrollTop = 0; },
    carte: d => { vueCarte = d.id; ouvrirPanneau(panCarte); navigator.wakeLock?.request('screen').then(v => { if (D.open) verrou = v; else v.release(); }).catch(() => { }); },
    'oter-carte': () => { if (!E().cartes?.[vueCarte]) { const c = cartesLocales(); delete c[vueCarte]; MEMOIRE.ecrire('popote-cartes', c); fermer(); afficher(); } else { fermer(); maj({ ['cartes/' + vueCarte]: null }); } },
    personnes: d => maj({ 'reg/p': Math.min(20, Math.max(1, reg().p + +d.d)) }), evite: d => maj({ ['evite/' + d.v]: E().evite?.[d.v] ? null : true }),
    creer: () => { crea = localStorage.getItem('popote-code') || MEMOIRE.nouveauCode(); localStorage.setItem('popote-code', crea); ouvrirPanneau(panCreer); }, 'copier-regles': () => copier(regles(crea)),
    rejoindre: () => { invit = null; ouvrirPanneau(panRejoindre); }, accepter: (d, b) => connecter(invit, b), inviter: () => ouvrirPanneau(panInviter), 'envoyer-lien': () => envoyer('Notre foyer Popote', MEMOIRE.versLien(MEMOIRE.foyer)),
    theme: d => { if (d.v) localStorage.setItem('popote-theme', d.v); else localStorage.removeItem('popote-theme'); appliquerTheme(); afficher(); },
    actualiser: async (d, b) => { b.disabled = true; b.textContent = 'Mise à jour…'; try { const f = ['./', ...[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(x => x.src || x.href)]; await Promise.all(f.map(u => fetch(u, { cache: 'reload' }).then(r => { if (!r.ok) throw new Error('HTTP'); }))); await (await navigator.serviceWorker?.getRegistration())?.update(); location.reload(); } catch { b.disabled = false; b.textContent = 'Mettre à jour maintenant'; dire('Pas de réseau. Réessaie plus tard.'); } },
    quitter: () => { MEMOIRE.quitter(); afficher(); dire('Ce téléphone n’est plus relié. Tes menus restent ici.'); }
  };
  let confirmer = false;
  const filtrer = () => { nbVues = 24; afficher(); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) A[b.dataset.act](b.dataset, b); });
  let relit = 0;
  document.addEventListener('input', e => {
    if (e.target.id === 'ring') { clearTimeout(relit); relit = setTimeout(() => { const c = $('#compris'); if (c) c.innerHTML = compris(e.target.value); }, 250); }
    if (e.target.id === 'pour-qui' && choix) choix.p = e.target.value;
    if (e.target.id === 'autre-repas' && ecrit) { ecrit.t = e.target.value; ecrit.v = ''; clearTimeout(relit); relit = setTimeout(relire, 200); }
    if (e.target.id === 'q') { filtre.q = e.target.value; nbVues = 24; $('#resultats').innerHTML = resultats(); observer(); } });
  document.addEventListener('change', async e => {
    const t = e.target;
    if (t.dataset.tour) return maj({ ['reg/tour/' + t.dataset.tour]: t.value.trim().slice(0, 60) || null });
    if (t.dataset.reg) { periode = null; maj({ ['reg/' + t.dataset.reg]: +t.value }); }
    else if (t.dataset.recRayon) { const k = t.dataset.recRayon; maj({ [`rec/${k}/r`]: t.value, [`rec/${k}/c`]: 1 }); dire(`${E().rec[k].n} : rayon ${RAYONS[t.value]}`); }
    else if (t.dataset.rec) { maj({ [`rec/${t.dataset.rec}/f`]: +t.value }); remplir(); }
    else if (t.id === 'cuisine') { filtre.cuisine = t.value; filtrer(); }
    else if (t.id === 'refaire') { compo.refaire = t.checked; remplir(); }
    else if (t.id === 'eviter' && t.value) maj({ ['evite/' + t.value]: true });
    else if (t.id === 'photo' && t.files[0]) { garde(); const u = URL.createObjectURL(t.files[0]); try { await charge('lib/zxing.min.js'); trouve(await new ZXing.BrowserMultiFormatReader().decodeFromImageUrl(u)); } catch { dire('Aucun code lisible sur cette photo. Tape le numéro.'); } URL.revokeObjectURL(u); }
  });
  document.addEventListener('submit', e => {
    e.preventDefault(); const f = e.target, b = f.querySelector('button.bouton');
    if (f.dataset.form === 'plus') { const n = f.n.value.trim(); if (!n) return; f.n.value = ''; const x = lireProduit(n); maj({ ['plus/' + neuf()]: { n: x.n, ...(x.q ? { q: x.q } : {}), r: devineRayon(x.n) } }); $('#ajout')?.focus(); }
    if (f.dataset.form === 'mot') { const t = f.t.value.trim(); if (!t) return; f.t.value = ''; const vieux = Object.entries(E().mots || {}).filter(([, x]) => !(x?.d > Date.now() - 7 * JOUR)); maj({ ...Object.fromEntries(vieux.map(([k]) => ['mots/' + k, null])), ['mots/' + neuf()]: { t, d: Date.now(), de: MOI } }); dire(MEMOIRE.statut === 'ok' ? 'Mot envoyé' : 'Le mot partira au retour du réseau'); }
    if (f.dataset.form === 'idee') { const t = f.n.value.trim(); if (!t) return; f.n.value = ''; maj({ ['idees/' + neuf()]: { t, d: Date.now() } }); dire('Idée notée'); }
    if (f.dataset.form === 'produit') { const n = f.n.value.trim(), q = f.q.value.trim(); if (!n) return; const r = f.r.value || devineRayon(n), id = produit.id; if (f.rec?.checked) { ajouteRec(n, 4, r, q, !!f.r.value); } else maj({ ['plus/' + (id || neuf())]: { ...(id ? E().plus?.[id] : {}), n, q: q || null, r, c: f.r.value ? 1 : null } }); if ($('#ajout')) $('#ajout').value = ''; fermer(); if (!f.rec?.checked) dire(id ? 'Produit modifié' : `${n} : ajouté au rayon ${RAYONS[r]}`); }
    if (f.dataset.form === 'libre') { const n = f.n.value.trim(); if (n) { ecrit.t = n; A.ecrit(); } else if (repas(choix.j, choix.m)) A.libre({ v: '' }); }
    if (f.dataset.form === 'recette') { const n = f.n.value.trim(), i = f.i.value.trim(); if (!n || !i) return; const id = maRecette.id || neuf(); maj({ ['recettes/' + id]: { n, g: f.g.value, t: +f.t.value, p: +f.p.value, i, f: f.f.value.trim(), e: [...f.querySelectorAll('[name=e]:checked')].map(c => c.value).join('') } }); majRecettes(); remplace = true; dire(maRecette.id ? 'Recette modifiée' : 'Recette ajoutée à la base'); A.ouvrir({ id: 'm_' + id }); D.scrollTop = 0; }
    if (f.dataset.form === 'rec') { const n = f.n.value.trim(); if (!n) return; ajouteRec(n); remplir(); $('#nrec').focus(); }
    if (f.dataset.form === 'carte') { garde(); const num = brouillon.num.trim(), nom = brouillon.nom.trim(); if (!num || !nom) return; const c = { nom, num, coul: brouillon.coul, fmt: brouillon.lu === num ? brouillon.fmt : formatDe(num.replace(/\s/g, '')) }; if (brouillon.lu !== num) c.num = num.replace(/\s/g, ''); try { dessinCode(c); } catch { return dire('Ce numéro ne donne pas un code valide. Vérifie-le.'); } const id = neuf(), commun = brouillon.commun; fermer(); if (commun) maj({ ['cartes/' + id]: c }); else { MEMOIRE.ecrire('popote-cartes', { ...cartesLocales(), [id]: c }); afficher(); } dire('Carte enregistrée'); }
    if (f.dataset.form === 'creer') connecter({ u: f.u.value, c: crea }, b);
    if (f.dataset.form === 'rejoindre') { const i = MEMOIRE.depuisLien(f.l.value); if (!i) $('#err').textContent = 'Ce lien n’est pas une invitation complète. Copie-le en entier.'; else connecter(i, b); }
  });
  let prevu = 0; MEMOIRE.abonner(q => { if (q === 'statut' && vue !== 'foyer') return point(); cancelAnimationFrame(prevu); prevu = requestAnimationFrame(() => { afficher(); if (q !== 'statut') montrerMots(); }); });
  document.addEventListener('visibilitychange', montrerMots); D.addEventListener('close', montrerMots);
  function lienRecu() { const i = MEMOIRE.depuisLien(location.hash); if (!i) return; history.replaceState(history.state, '', location.pathname + location.search); if (MEMOIRE.foyer?.c === i.c) return; invit = i; ouvrirPanneau(panRejoindre); }
  addEventListener('hashchange', lienRecu);
  document.querySelectorAll('nav button').forEach(b => { b.innerHTML = icone(b.dataset.v) + `<span>${b.textContent}</span>`; });
  pile = [etape(cle())]; history.replaceState({ s: S, n: -1 }, '');
  afficher(); MEMOIRE.ouvrir(); lienRecu(); montrerMots();
  // Une appli installée peut rester des jours en mémoire : à chaque retour à l'écran, on cherche une nouvelle version.
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    const avant = !!navigator.serviceWorker.controller; let aJour = false;
    const recharger = () => { if (!aJour || D.open || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) return false; location.reload(); return true; };
    // La nouvelle version se charge sans que l'écran saute : sous le dessin d'ouverture, sinon quand l'appli passe à l'arrière-plan.
    window.rechargerSousLeDessin = recharger;
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { const voir = () => { if (document.hidden) recharger(); else r.update().catch(() => { }); }; voir(); document.addEventListener('visibilitychange', voir); setInterval(voir, 18e5); }).catch(e => console.warn(e));
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (avant) { aJour = true; if (document.hidden) recharger(); } });
  }
})();
