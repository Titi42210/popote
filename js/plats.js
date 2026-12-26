// Plats écrits à la main : « steak haché frites » devient 4 steaks hachés et 800 g de frites, sans passer par une recette.
(function () {
  const { ING, RECETTES, sansAccent } = BASE;
  // Expressions courantes, des plus précises aux plus générales : [ce qui est écrit, quantités par personne].
  const PLATS = [
    // Nouilles instantanées : un paquet par personne, dans la saveur écrite.
    [/yakisobas?/, 'nouillesyakisoba 1'], ...'curry vert:curryvert|poulet epice:pouletepice|boeuf epice:boeufepice|poulets?:poulet|boeufs?:boeuf|canards?:canard|porcs?:porc|crevettes?:crevette|fruits de mer:fruitsmer|legumes?:legume|champignons?:champignon|curry:curry|fromages?:fromage|carbonara:carbonara|teriyaki:teriyaki|miso:miso|kimchi:kimchi|coco:coco'.split('|').map(x => x.split(':')).map(([m, k]) => [new RegExp(`(?:nouilles? instantanees?|yum ?yum) (?:sautees )?(?:au |aux |a la |gout |saveur |sauce )?${m}`), `nouilles${k} 1`]), [/nouilles? instantanees?|yum ?yum/, 'nouillespoulet 1'],
    [/steaks?( haches?)? surgeles?/, 'steaksurgele 1'], [/steaks? haches?|steaks?/, 'steakhache 1'], [/(viande|boeuf) hachee?/, 'boeufhache 125'],
    [/(cheese ?burger|ham ?burger|burger)s?/, 'painburger 1,steakhache 1,cheddar 25,laitue 0.1,tomate 0.25'], [/hot ?dogs?/, 'painhotdog 1,knack 1'],
    [/croques?( monsieur| madame)?/, 'paindemie 4,jambon 1,rape 40'], [/kebabs?/, 'kebab 130,painpita 1,laitue 0.1,tomate 0.5'], [/(tacos?|fajitas?|wraps?)/, 'tortilla 2,poulet 120,rape 30'],
    [/raclettes?/, 'raclette 200,pommedeterre 250,jambon 1,jambonsec 1,cornichon 4'], [/pizzas?/, 'pizzaprete 0.5'], [/ravioles?/, 'ravioles 120'], [/raviolis?/, 'raviolis 0.5'],
    [/(cordons? bleus?)/, 'cordonbleu 1'], [/nuggets?/, 'nuggets 120'], [/(poissons?|colin|cabillaud) panes?/, 'poissonpane 1'], [/(knacki?s?|saucisses? de strasbourg|saucisses? de francfort)/, 'knack 2'], [/chipo(lata)?s?/, 'chipolata 2'],
    [/merguez/, 'merguez 2'], [/saucisses? fumees?/, 'saucissefumee 0.5'], [/saucisses?/, 'saucisse 1'], [/saucissons? (a cuire|chauds?)/, 'saucissoncuire 0.25'], [/saucissons?/, 'saucisson 0.25'], [/boulettes?/, 'boulettes 120'],
    [/omelettes?/, 'oeuf 2.5,beurre 5'], [/oeufs?( au plat| dure?s?| brouilles| a la coque)?/, 'oeuf 2'],
    [/(pates?|spaghettis?|penne|tagliatelles?) (a la |sauce )?(carbonara|carbo)/, 'spaghetti 100,lardon 50,oeuf 1,parmesan 20'],
    [/pates? (a la |sauce |au |aux )?(bolognaise|bolo)/, 'spaghetti 100,potbolo 0.25'], [/(sauce )?(bolognaise|bolo)/, 'potbolo 0.25'], [/pates? (au |a la )?pesto/, 'penne 100,pesto 25'],
    [/(pates?|macaronis?|nouilles)(?! (brisees?|feuilletees?|a pizza))/, 'penne 100'], [/spaghettis?/, 'spaghetti 100'], [/coquillettes?/, 'coquillettes 100'], [/tagliatelles?/, 'tagliatelle 100'], [/gnocchis?/, 'gnocchi 180'],
    [/frites?/, 'frites 200'], [/potatoes?/, 'potatoes 200'], [/purees? (de |aux? )?carottes?/, 'carotte 2,pommedeterre 80'], [/purees?/, 'pommedeterre 250,lait 40,beurre 10'], [/(pommes? de terre|patates?|pdt)(?! douces?)/, 'pommedeterre 250'],
    [/riz/, 'riz 75'], [/semoule/, 'semoule 80'], [/lentilles?/, 'lentille 75'], [/haricots? verts?/, 'haricotvert 180'], [/haricots? rouges?/, 'haricotrouge 0.5'], [/petits? pois/, 'petitpois 150'], [/(poelee de |poelee )?legumes?( verts?)?/, 'poelee 200'], [/ratatouille/, 'ratatouille 0.5'],
    [/epinards?/, 'epinard 200'], [/salades?( vertes?)?/, 'laitue 0.25'], [/soupes?|veloutes?|potages?/, 'soupeprete 300'], [/crudites?/, 'carotte 0.5,concombre 0.25,tomate 0.5'],
    [/poulets? (rotis?|entiers?|fermiers?)/, 'pouletentier 0.25'], [/cuisses? de poulet/, 'cuissepoulet 1'], [/(filets?|escalopes?|blancs?|aiguillettes?) de poulet|poulets?/, 'poulet 150'], [/(escalopes? de )?dindes?/, 'dinde 150'], [/(magrets?( de canard)?|canards?)/, 'canard 0.5'],
    [/(cotes?|cotelettes?) de porc/, 'cotedeporc 1'], [/rotis? de boeuf|rosbif/, 'rotiboeuf 180'], [/rotis?( de porc)?/, 'rotiporc 180'], [/jambons? (crus?|secs?)/, 'jambonsec 2'], [/jambons? de poulet/, 'jambonpoulet 2'], [/jambons?/, 'jambon 1.5'], [/lardons?/, 'lardon 50'],
    [/saumons? fumes?/, 'saumonfume 60'], [/(paves? de )?saumons?/, 'saumon 1'], [/poissons?|cabillauds?/, 'cabillaud 150'], [/thons?/, 'thon 0.5'], [/crevettes?/, 'crevette 100'], [/moules/, 'moule 500'],
    [/fromages? rapes?|gruyere|emmental/, 'rape 30'], [/creme( fraiche)?/, 'creme 40'], [/sarassons?/, 'sarasson 125'], [/curry/, 'curry 0.25'], [/mozza(rella)?/, 'mozzarella 0.5'], [/chevres?/, 'chevre 40'], [/champignons?/, 'champignon 100'], [/tomates? cerises?/, 'tomatecerise 80'], [/choux? fleurs?/, 'choufleur 0.25'], [/oignons?/, 'oignon 0.5'], [/carottes? rapees?/, 'carotterapee 120'],
    [/crepes?/, 'farine 65,oeuf 1,lait 125'], [/galettes?( de sarrasin| de ble noir| bretonnes?)?/, 'galettesarrasin 2'], [/yaourts?/, 'yaourt 125'], [/glaces?/, 'glacevanille 100']
  ].map(([x, t]) => [new RegExp(`(?:(\\d+)\\s*(kg|g)?\\s+(?:de |d')?)?\\b(?:${x.source})\\b`), t.split(',').map(p => { const [k, q] = p.split(' '); return [k, +q]; })]);
  // Un repas pris ailleurs ou déjà prêt n'ajoute rien à la liste.
  const AILLEURS = /\b(restes?|restos?|restaurants?|cantine|invites?|chez|mcdo|mac ?do|livraison|livre|a emporter|commande|pique ?nique|traiteur)\b/;
  const VIDES = new Set('de du des d la le les l a au aux en et avec un une ou sur sans son sa ses mon ma mes notre nos maison grille grilles grillee grillees vapeur poele poeles saute sautes chaud chaude froid froide nature simple petit petite petits petites bon bonne'.split(' '));
  const net = t => sansAccent(t).replace(/[^a-z0-9]+/g, ' ').trim();
  const court = m => m.length > 3 ? m.replace(/[sx]$/, '') : m;
  const mots = t => net(t).split(' ').filter(m => m && !VIDES.has(m) && !/^\d+$/.test(m)).map(court);
  const protege = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Portion d'un ingrédient de la base écrit par son nom entier.
  const portion = i => i.rayon === 'X' ? 1 : i.unite === 'g' ? 'RCVP'.includes(i.type || '-') ? 150 : i.type === 'v' ? 180 : i.rayon === 'C' ? 40 : 60 : { '': 1, ml: 50, tranche: 1.5, 'boîte': .5, pot: .25, bouquet: .25, botte: .25, sachet: .25 }[i.unite] ?? .5;
  let noms = null, fiches = null, connues = 0;

  // Ce que l'appli comprend. ing : { clé: quantité pour n personnes } ; recettes : celles qui correspondent ; mieux : la recette seule explique tout le texte.
  function comprendre(texte, n, dessert) {
    const c = lire(texte, n, dessert); if (!c.reste.length || c.recettes.length) return c;
    const mieux = lire(net(texte).split(' ').map(m => c.reste.includes(court(m)) ? RECHERCHE.corriger(m) : m).join(' '), n, dessert);
    return mieux.reste.length < c.reste.length || mieux.recettes.length ? mieux : c;
  }
  function lire(texte, n, dessert) {
    let t = ' ' + net(texte) + ' '; const ing = {}, ajoute = (k, q) => { if (ING[k]) ing[k] = (ing[k] || 0) + q; };
    const vide = { ing, recettes: [], reste: [], mieux: false }; if (!t.trim() || AILLEURS.test(t)) return vide;
    t = t.replace(/\bsalades? (de |d )/, ' '); // « salade de tomates » : pas de salade verte
    for (const [x, plat] of PLATS) {
      const m = t.match(x); if (!m) continue; t = t.replace(x, ' ');
      // « 6 saucisses » ou « 500 g de frites » : la quantité écrite est celle du repas, elle porte sur le premier ingrédient.
      const [k0, q0] = plat[0], ecrit = !m[1] ? 0 : m[2] ? (ING[k0]?.unite === 'g' ? m[1] * (m[2] === 'kg' ? 1000 : 1) : 0) : ING[k0]?.unite === '' ? +m[1] : 0;
      plat.forEach(([k, q]) => ajoute(k, ecrit ? q * ecrit / q0 : q * n));
    }
    noms ??= Object.values(ING).filter(i => !i.perso).flatMap(i => [...new Set([net(i.un), net(i.des)])].map(x => [new RegExp(`\\b${protege(x)}\\b`), i, x.length])).sort((a, b) => b[2] - a[2]);
    for (const [x, i] of noms) if (x.test(t)) { t = t.replace(x, ' '); ajoute(i.id, portion(i) * n); }
    const tous = mots(texte), reste = mots(t); if (!tous.length) return vide;
    if (!fiches || connues !== RECETTES.length) { connues = RECETTES.length; fiches = null; }
    fiches ??= RECETTES.filter(r => !r.plats && !r.quand).map(r => ({ r, nom: mots(r.nom), large: mots(r.cherche) }));
    const dans = (l, m) => l.some(x => x === m || m.length > 3 && x.startsWith(m)), pates = r => BASE.TYPES.pates[1](r);
    const recettes = fiches.filter(({ r, nom, large }) => r.envies.has('dessert') === !!dessert && !r.envies.has('base') && tous.some(m => dans(nom, m)) && tous.every(m => dans(nom, m) || !reste.includes(m) && (dans(large, m) || m === 'pate' && pates(r))))
      .map(f => ({ r: f.r, s: tous.filter(m => dans(f.nom, m)).length * 10 - f.nom.length })).sort((a, b) => b.s - a.s || a.r.nom.length - b.r.nom.length).slice(0, 2).map(x => x.r);
    return { ing, recettes, reste, mieux: !!recettes.length && (!!reste.length || !Object.keys(ing).length) };
  }
  window.PLATS = { comprendre };
})();
