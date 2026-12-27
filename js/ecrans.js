// Rebond et relief des écrans : changement d'onglet, semaine, recettes, fenêtres, mots.
// Même principe que mouvement.js : l'écran est redessiné en entier, on compare avant et après.
// Un effet en cours est repris si le foyer répond et fait redessiner l'écran entre-temps.
(function () {
  const calme = matchMedia('(prefers-reduced-motion:reduce)'), { jouer, cocher, REBOND } = MOUVEMENT, ORDRE = ['semaine', 'recettes', 'courses', 'mots', 'foyer'];
  const enCours = new Map(); // clé : { t, n (rang dans la cascade) }
  const visible = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  const nav = () => document.querySelector('nav [aria-current]');

  // Ce qui peut changer sur l'écran : clé, élément et état.
  function relever(z) {
    const m = new Map(), poser = (k, el, e) => m.set(k, { el, e });
    z.querySelectorAll('.plat').forEach(b => poser(`plat|${b.dataset.j}|${b.dataset.m}`, b, b.querySelector('b')?.textContent));
    z.querySelectorAll('.mots li').forEach(l => poser('mot|' + l.className + l.querySelector('p').textContent, l, 1));
    z.querySelectorAll('[aria-pressed]:not([data-act=cocher])').forEach(b => { if (!b.closest('.segments')) { const d = b.dataset; poser(['bouton', d.act, d.v, d.id, d.k].join('|'), b, b.getAttribute('aria-pressed')); } });
    return m;
  }
  const segments = z => [...z.querySelectorAll('.segments')].map(s => { const b = s.querySelector('[aria-pressed=true]'); return b && { cle: [...s.children].map(x => x.dataset.act + x.dataset.v).join(), v: b.dataset.v, x: b.offsetLeft, l: b.offsetWidth }; });
  const liste = z => [...z.querySelectorAll('.recette [data-act=ouvrir]')].slice(0, 6).map(b => b.dataset.id).join();

  // Une pastille glisse de l'ancien bouton choisi vers le nouveau.
  function glisser(parent, de, vers) {
    parent.querySelector(':scope>.pastille')?.remove();
    const i = document.createElement('i'); i.className = 'pastille'; i.setAttribute('aria-hidden', 'true');
    Object.assign(i.style, { left: vers.offsetLeft + 'px', top: vers.offsetTop + 'px', width: vers.offsetWidth + 'px', height: vers.offsetHeight + 'px' });
    parent.append(i); vers.classList.add('sous-pastille');
    const a = i.animate([{ transform: `translate(${de.x - vers.offsetLeft}px,${(de.y ?? vers.offsetTop) - vers.offsetTop}px)`, width: de.l + 'px' }, { transform: 'none', width: vers.offsetWidth + 'px' }], { duration: 480, easing: REBOND });
    const fin = () => { i.remove(); vers.classList.remove('sous-pastille'); }; a.onfinish = fin; a.oncancel = fin;
  }

  const EFFETS = {
    // Le repas choisi tombe sur la journée, son assiette tourne un peu en se posant.
    plat(b, age, n) {
      const at = n * 45, pl = '0 0 0 rgb(8 12 26/0)';
      jouer(b, { opacity: [0, 1] }, 140, at, age, 'ease-out');
      jouer(b, { transform: ['translateY(-16px) scale(1.06)', 'none'] }, 560, at, age, REBOND);
      jouer(b, { boxShadow: ['0 18px 26px -8px rgb(8 12 26/.4)', pl] }, 320, at, age, 'ease-in');
      const s = b.querySelector('.vignette svg'); if (s) jouer(s, { transform: ['rotate(-40deg)', 'none'] }, 700, at + 40, age, REBOND);
    },
    mot(l, age) { l.style.transformOrigin = l.classList.contains('moi') ? '100% 100%' : '0 100%'; jouer(l, { opacity: [0, 1] }, 120, 0, age, 'ease-out'); jouer(l, { transform: ['scale(.6)', 'none'] }, 520, 0, age, REBOND); },
    bouton(b, age) {
      const li = b.closest('.idees li'); if (li) { if (li.classList.contains('fait')) cocher(li, age); return; }
      const el = b.matches('.fav') ? b.querySelector('svg') : b.closest('.tuiles') ? b.querySelector('span') : b;
      jouer(el, { transform: [b.matches('.fav') ? 'scale(.4) rotate(-20deg)' : 'scale(.9)', 'none'] }, 520, 0, age, REBOND);
    },
    // Les blocs visibles arrivent l'un après l'autre, comme posés.
    ecran(z, age, dx) {
      const xs = [...z.querySelectorAll('.periode>div,.une,.jour,.tuiles,.rayon,.recette,.menu-fete,.bloc,.mots li,.fidelite')].filter(visible).slice(0, 10);
      xs.forEach((x, i) => {
        jouer(x, { opacity: [0, 1] }, 180, i * 28, age, 'ease-out');
        jouer(x, { transform: [dx ? `translateX(${dx * 48}px)` : 'translateY(26px) scale(.965)', 'none'] }, 560, i * 28, age, REBOND);
      });
      const une = z.querySelector('.une>svg'); if (une) jouer(une, { transform: ['rotate(-50deg) scale(.8)', 'none'] }, 800, 60, age, REBOND);
    },
  };

  function avant(z, vue, periode) {
    if (calme.matches || !z.firstElementChild) return null;
    const n = nav(); return { vue, periode, m: relever(z), seg: segments(z), liste: liste(z), nav: n && { x: n.offsetLeft, y: n.offsetTop, l: n.offsetWidth } };
  }
  function apres(z, a, vue, periode) {
    if (!a) return;
    // Après la fin de l'action (le défilement est alors à sa place), mais avant l'affichage.
    queueMicrotask(() => {
      const t = performance.now(), m = relever(z);
      if (a.vue !== vue) {
        enCours.clear(); enCours.set('ecran', { t, n: 0 });
        const n = nav(); if (n && a.nav) { glisser(n.parentNode, a.nav, n); jouer(n.querySelector('svg'), { transform: ['translateY(5px) scale(.75)', 'none'] }, 560, 0, 0, REBOND); }
      } else if (a.periode !== periode) { enCours.clear(); enCours.set('ecran', { t, n: a.periode < periode ? 1 : -1 }); }
      else {
        let rang = 0;
        for (const [k, { e }] of m) {
          const v = a.m.get(k), type = k.slice(0, k.indexOf('|'));
          if (type === 'bouton' ? v && v.e !== e : v?.e !== e) enCours.set(k, { t, n: type === 'plat' ? Math.min(rang++, 13) : 0 });
        }
        if (a.liste && liste(z) !== a.liste) enCours.set('ecran', { t, n: 0 });
        const seg = segments(z); [...z.querySelectorAll('.segments')].forEach((s, i) => { const o = a.seg.find(x => x && x.cle === seg[i]?.cle); if (o && o.v !== seg[i].v) glisser(s, { x: o.x, l: o.l }, s.querySelector('[aria-pressed=true]')); });
      }
      for (const [k, c] of enCours) {
        const age = t - c.t; if (age > 1500) { enCours.delete(k); continue; }
        const el = k === 'ecran' ? z : m.get(k)?.el; if (el) EFFETS[k.split('|')[0]](el, age, c.n);
      }
    });
  }

  // ---------- Fenêtres ----------
  let source = null; // dessin de la recette qu'on vient de toucher
  document.addEventListener('click', e => { const s = e.target.closest?.('#vue [data-act=ouvrir]')?.querySelector('svg:not(.ic)'); source = s ? { s, r: s.getBoundingClientRect(), t: performance.now() } : null; }, true);
  function ouvrir(D) {
    if (calme.matches) return;
    const cible = D.querySelector('.fiche>.image svg'), s = source; source = null;
    const r = cible?.getBoundingClientRect();
    D.animate({ transform: ['translateY(70px) scale(.97)', 'none'], opacity: [0, 1] }, { duration: 520, easing: REBOND });
    if (!cible || !s || performance.now() - s.t > 500 || !HTMLElement.prototype.showPopover) return;
    // Le plat s'envole de sa carte jusqu'à la fiche, au-dessus de tout.
    const v = document.createElement('div'); v.className = 'vol'; v.popover = 'manual'; v.setAttribute('aria-hidden', 'true'); v.append(s.s.cloneNode(true));
    Object.assign(v.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.append(v); v.showPopover(); cible.style.opacity = 0;
    const a = v.animate([{ transform: `translate(${s.r.left - r.left}px,${s.r.top - r.top}px) scale(${s.r.width / r.width})` }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.3,1.12,.5,1)' });
    const fin = () => { cible.style.opacity = ''; v.remove(); }; a.onfinish = fin; a.oncancel = fin; D.addEventListener('close', fin, { once: true });
  }
  // La fenêtre fermée redescend : une copie inerte joue la sortie, la vraie est déjà fermée.
  function fermer(D) {
    if (calme.matches || !D.open || D.classList.contains('clair') || D.querySelector('video,canvas')) return;
    const r = D.getBoundingClientRect(), y = D.scrollTop, f = D.cloneNode(true), voile = document.createElement('div');
    [f, ...f.querySelectorAll('*')].forEach(x => ['id', 'data-act', 'name', 'for', 'aria-label'].forEach(n => x.removeAttribute(n)));
    f.inert = true; f.setAttribute('aria-hidden', 'true'); f.classList.add('sortie'); voile.className = 'voile';
    Object.assign(f.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.append(voile, f); f.scrollTop = y;
    voile.animate({ opacity: [1, 0] }, { duration: 200, fill: 'forwards' });
    f.animate({ transform: ['none', 'translateY(90px) scale(.97)'], opacity: [1, 0] }, { duration: 200, easing: 'cubic-bezier(.4,0,1,.8)', fill: 'forwards' }).onfinish = () => { f.remove(); voile.remove(); };
  }
  const bulle = b => { if (!calme.matches) b.animate({ transform: ['translateY(24px) scale(.85)', 'none'], opacity: [0, 1] }, { duration: 460, easing: REBOND }); };
  window.ECRANS = { avant, apres, ouvrir, fermer, bulle };
})();
