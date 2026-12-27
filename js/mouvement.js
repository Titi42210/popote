// Mouvement de la liste de courses : la coche se trace, le nom se barre, puis le produit
// glisse en bas de son rayon. La liste est redessinée en entier à chaque changement (et une
// deuxième fois quand le foyer répond) : on compare avant et après, et on reprend une
// animation en cours là où elle en était. Seul le mouvement est ici, jamais les données.
(function () {
  const calme = matchMedia('(prefers-reduced-motion:reduce)');
  const DOUX = 'cubic-bezier(.22,.8,.2,1)', LOCAL = 'cubic-bezier(.4,0,.2,1)';
  const POSE = 260, GLISSE = 420, ROULE = 260; // temps de lecture, déplacement, chiffres (ms)
  const coches = new Map(), chiffres = new Map(); // changements récents, avec leur heure
  const cle = li => { const d = li.firstElementChild.dataset; return d.t + d.k; };
  const rayons = z => [...z.querySelectorAll('.rayon[data-r]')];
  const total = z => z.querySelector('.compte span')?.textContent;

  // Joue une animation commencée il y a « age » ms.
  function jouer(el, images, duree, attente, age, easing = DOUX, plus) {
    if (age >= duree + attente) return;
    const a = el.animate(images, { duration: duree, delay: attente, easing, fill: 'backwards', ...plus });
    if (age > 0) a.currentTime = age;
    return a;
  }

  // À appeler juste avant de redessiner. « liste » identifie la semaine affichée.
  function mesurer(z, liste) {
    if (calme.matches || !z.querySelector('.rayon[data-r]')) return null;
    const m = { liste, li: new Map(), h: new Map(), nb: new Map([['total', total(z)]]), avance: z.querySelector('.avance i')?.getBoundingClientRect().width };
    for (const s of rayons(z)) {
      const r = s.getBoundingClientRect(); m.h.set(s.dataset.r, r.height); m.nb.set(s.dataset.r, s.querySelector('span')?.textContent);
      if (s.open !== false) for (const li of s.querySelectorAll('li')) m.li.set(cle(li), { y: li.getBoundingClientRect().top - r.top, fait: li.classList.contains('fait') });
    }
    return m;
  }

  function rouler(el, k, avant, t) {
    const ap = el?.textContent; if (!el) return;
    if (avant !== undefined && avant !== ap) chiffres.set(k, { de: avant, a: ap, t });
    const c = chiffres.get(k); if (!c || c.a !== ap || t - c.t >= ROULE) return chiffres.delete(k);
    el.classList.add('roule'); el.dataset.avant = c.de; el.innerHTML = `<span>${ap}</span>`;
    const sens = parseInt(c.de) > parseInt(ap) || ap === 'fini' ? -1 : 1, o = [`translateY(${sens * 100}%)`, 'none'], age = t - c.t;
    const fin = jouer(el.firstChild, { transform: o }, ROULE, 0, age, LOCAL);
    const part = jouer(el, { transform: ['none', `translateY(${-sens * 100}%)`] }, ROULE, 0, age, LOCAL, { pseudoElement: '::before', fill: 'both' });
    if (fin) fin.onfinish = () => { part.cancel(); el.classList.remove('roule'); el.textContent = ap; };
  }

  // La coche se trace et le nom se barre de gauche à droite.
  function cocher(li, age) {
    const boite = li.querySelector('.boite'), trait = boite.querySelector('path'), b = li.querySelector('b'), n = trait.getTotalLength();
    jouer(boite, { transform: ['scale(.84)', 'none'], backgroundColor: ['transparent', getComputedStyle(boite).backgroundColor] }, 180, 0, age);
    jouer(trait, { strokeDasharray: [`${n} ${n}`, `${n} ${n}`], strokeDashoffset: [n, 0] }, 200, 40, age, LOCAL);
    const r = document.createRange(); r.selectNodeContents(b); const lignes = r.getClientRects(), o = b.getBoundingClientRect();
    if (lignes.length !== 1) return void jouer(b, { textDecorationColor: ['transparent', getComputedStyle(b).color] }, 200, 40, age);
    const i = document.createElement('i'); i.className = 'barre'; i.style.width = lignes[0].width + 'px'; i.style.top = lignes[0].top - o.top + lignes[0].height * .56 + 'px';
    const a = jouer(i, { transform: ['scaleX(0)', 'none'] }, 220, 40, age, LOCAL);
    if (a) { b.classList.add('se-barre'); b.append(i); a.onfinish = () => { i.remove(); b.classList.remove('se-barre'); }; }
  }

  // À appeler juste après avoir redessiné, avec le résultat de mesurer().
  function rejouer(z, m, liste) {
    if (!m || m.liste !== liste) { coches.clear(); chiffres.clear(); return; }
    const t = performance.now(), plan = [];
    // On lit toutes les positions d'abord, puis on anime.
    for (const s of rayons(z)) {
      const k = s.dataset.r, r = s.getBoundingClientRect(); if (!m.h.has(k)) continue;
      const lignes = s.open === false ? [] : [...s.querySelectorAll('li')].map(li => ({ li, c: cle(li), y: li.getBoundingClientRect().top - r.top, fait: li.classList.contains('fait') }));
      let debut = -Infinity;
      for (const x of lignes) {
        const v = m.li.get(x.c); if (v && v.fait !== x.fait) coches.set(x.c, { t, fait: x.fait });
        const c = coches.get(x.c); if (!c) continue;
        if (c.fait !== x.fait || t - c.t > POSE + GLISSE) coches.delete(x.c); else { x.age = t - c.t; debut = Math.max(debut, c.t); }
      }
      plan.push({ s, k, lignes, h: r.height, attente: Math.max(0, debut + POSE - t) });
    }
    for (const { s, k, lignes, h, attente } of plan) {
      const av = m.h.get(k); if (s.open !== false && Math.abs(av - h) > 1) jouer(s, { height: [av + 'px', h + 'px'] }, GLISSE, attente, 0);
      for (const { li, c, y, fait, age } of lignes) {
        const v = m.li.get(c); if (age !== undefined && fait) cocher(li, age);
        if (!v) { jouer(li, { opacity: [0, 1], transform: ['translateY(10px)', 'none'] }, 280, 0, 0); continue; }
        if (Math.abs(v.y - y) < 1) continue;
        // Le produit coché passe derrière les autres : on ne touche jamais le mauvais.
        li.classList.add(age !== undefined ? 'passe-dessous' : 'passe-dessus');
        const a = jouer(li, { transform: [`translateY(${v.y - y}px)`, 'none'] }, GLISSE, attente, 0);
        a.onfinish = () => li.classList.remove('passe-dessous', 'passe-dessus');
      }
      rouler(s.querySelector('h3 span, summary span'), k, m.nb.get(k), t);
    }
    rouler(z.querySelector('.compte span'), 'total', m.nb.get('total'), t);
    const i = z.querySelector('.avance i'), l = i?.getBoundingClientRect().width;
    if (i && m.avance !== undefined && Math.abs(l - m.avance) > .5) jouer(i, { width: [m.avance + 'px', l + 'px'] }, GLISSE, 0, 0);
  }
  window.MOUVEMENT = { mesurer, rejouer };
})();
