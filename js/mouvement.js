// Mouvement de la liste de courses : la case se retourne, le nom se barre, puis le produit
// se soulève, passe au-dessus des autres et se pose en bas de son rayon avec un petit rebond. La liste est redessinée en entier à chaque changement (et une
// deuxième fois quand le foyer répond) : on compare avant et après, et on reprend une
// animation en cours là où elle en était. Seul le mouvement est ici, jamais les données.
(function () {
  const calme = matchMedia('(prefers-reduced-motion:reduce)');
  const DOUX = 'cubic-bezier(.22,.8,.2,1)', LOCAL = 'cubic-bezier(.4,0,.2,1)';
  const POSE = 260, GLISSE = 620, ROULE = 260; // temps de lecture, déplacement, chiffres (ms)
  // Ressort : dépasse un peu l'arrivée puis se stabilise. Repli pour les navigateurs sans linear().
  const REBOND = CSS.supports('transition-timing-function', 'linear(0, 1)') ? `linear(${Array.from({ length: 41 }, (_, i) => {
    const t = i / 40, z = .6, w = 10, d = w * Math.sqrt(1 - z * z); return i === 40 ? 1 : +(1 - Math.exp(-z * w * t) * (Math.cos(d * t) + z * w / d * Math.sin(d * t))).toFixed(4);
  }).join(',')})` : 'cubic-bezier(.34,1.4,.64,1)';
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
    jouer(boite, { transform: ['perspective(90px) rotateY(-170deg) scale(.8)', 'perspective(90px) rotateY(0deg) scale(1)'] }, 480, 0, age, REBOND);
    jouer(boite, { backgroundColor: ['transparent', getComputedStyle(boite).backgroundColor] }, 160, 0, age);
    jouer(trait, { strokeDasharray: [`${n} ${n}`, `${n} ${n}`], strokeDashoffset: [n, 0] }, 200, 90, age, LOCAL);
    const r = document.createRange(); r.selectNodeContents(b); const lignes = r.getClientRects(), o = b.getBoundingClientRect();
    if (lignes.length !== 1) return void jouer(b, { textDecorationColor: ['transparent', getComputedStyle(b).color] }, 200, 40, age);
    const i = document.createElement('i'); i.className = 'barre'; i.style.width = lignes[0].width + 'px'; i.style.top = lignes[0].top - o.top + lignes[0].height * .56 + 'px';
    const a = jouer(i, { transform: ['scaleX(0)', 'none'] }, 220, 40, age, LOCAL);
    if (a) { b.classList.add('se-barre'); b.append(i); a.onfinish = () => { i.remove(); b.classList.remove('se-barre'); }; }
  }

  // Le produit se soulève vers nous, voyage au-dessus des autres, tombe à sa place et rebondit.
  function voler(li, ecart, attente, age) {
    const duree = Math.max(260, Math.min(GLISSE, POSE + GLISSE - age)), dos = Math.sign(ecart) * 6, plat = '0 0 0 rgb(8 12 26/0), 0 0 0 1px transparent', haut = '0 16px 28px -8px rgb(8 12 26/.38), 0 0 0 1px var(--trait)';
    jouer(li, { scale: [1, 1.035, 1.035, 1], boxShadow: [plat, haut, haut, plat], offset: [0, .22, .55, .72] }, GLISSE, POSE, age, 'ease-in-out');
    return jouer(li, [{ transform: `translateY(${ecart}px)`, easing: 'cubic-bezier(.6,0,.7,.9)' }, { transform: 'none', offset: .7, easing: 'cubic-bezier(.2,.7,.5,1)' }, { transform: `translateY(${dos}px)`, offset: .83, easing: 'cubic-bezier(.5,0,.8,.4)' }, { transform: 'none' }], duree, attente, 0, 'linear');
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
        // Le produit en vol ne reçoit pas les appuis : on ne coche jamais le mauvais.
        const vol = age !== undefined, c1 = vol ? 'en-vol' : 'se-range'; li.classList.add(c1); s.classList.add('ouvert');
        const a = vol ? voler(li, v.y - y, attente, age) : jouer(li, { transform: [`translateY(${v.y - y}px)`, 'none'] }, 520, attente + 120, 0, REBOND);
        a.onfinish = () => { li.classList.remove(c1); if (!s.querySelector('.en-vol,.se-range')) s.classList.remove('ouvert'); };
      }
      rouler(s.querySelector('h3 span, summary span'), k, m.nb.get(k), t);
    }
    rouler(z.querySelector('.compte span'), 'total', m.nb.get('total'), t);
    const i = z.querySelector('.avance i'), l = i?.getBoundingClientRect().width;
    if (i && m.avance !== undefined && Math.abs(l - m.avance) > .5) jouer(i, { width: [m.avance + 'px', l + 'px'] }, 520, 0, 0, REBOND);
  }
  window.MOUVEMENT = { mesurer, rejouer, jouer, cocher, REBOND };
})();
