// L'ouverture : un des quatre dessins au hasard, jamais deux fois de suite le même. L'appli se prépare dessous pendant ce temps.
// Le mode sombre de Samsung Internet grise le HTML, les SVG et les canvas 2D, mais pas le WebGL : tout est donc peint en WebGL.
(() => {
  const DUREE = 3500, L = 1080, H = 2337;
  // Couches de ouverture/<nom>.webp : [animation, départ en ms, x et y dans le fichier, largeur, hauteur, x et y à l'écran]
  const COUCHES = {
    cuisine: [["fixe",0,2,2,1080,2337,0,0],["pop",80,2,2343,590,1268,86,649],["pop",180,596,2343,561,1203,449,710],["pop",300,2,3615,488,1020,5,1245],["pop",400,494,3615,504,1020,576,1245],["vapeur",0,1086,5186,162,148,459,1454],["fixe",0,2,5186,1080,230,0,2107],["pot",0,2,4639,652,543,214,1623],["titre",0,658,4639,874,257,112,224],["sous",0,2,5420,674,53,204,490]],
    plage: [["fixe",0,2,3383,1080,1330,0,0],["soleil",0,2,4717,832,831,124,637],["fixe",0,2,2,1080,1790,0,547],["pop",80,2,1796,812,1583,247,754],["pop",200,818,1796,753,1338,32,999],["pot",0,838,4717,514,401,283,1936],["titre",0,2,5552,874,257,112,213],["sous",0,880,5552,578,64,251,468]],
    manga: [["fixe",0,2,2,1080,2337,0,0],["pop",0,2,3459,579,906,18,18],["pop",160,585,3459,543,817,519,18],["pop",320,591,2343,507,1029,18,1291],["pop",480,2,2343,585,1112,477,1208],["titre",0,2,4369,912,266,93,948],["pop",700,918,4369,68,142,23,940],["pop",800,990,4369,73,90,977,954]],
    deux: [["fixe",0,2,2,1080,2337,0,0],["pop",80,2,2343,724,1514,30,823],["pop",200,730,2343,686,1428,371,909],["vapeur",0,1086,4408,162,149,459,1509],["fixe",0,2,4408,1080,230,0,2107],["pot",0,2,3861,652,543,214,1623],["titre",0,658,3861,874,257,112,224],["sous",0,2,4642,674,53,204,490]]
  };
  const FOND = { cuisine: [255, 201, 60], plage: [255, 126, 103], manga: [255, 255, 255], deux: [255, 201, 60] };
  const o = document.getElementById('ouverture');
  // Pas de dessin quand l'appli se recharge toute seule après une mise à jour.
  if (performance.getEntriesByType('navigation')[0]?.type === 'reload') return o.remove();
  let avant; try { avant = localStorage.getItem('popote-ouverture'); } catch { }
  const choix = Object.keys(COUCHES).filter(n => n !== avant), nom = choix[Math.floor(Math.random() * choix.length)];
  try { localStorage.setItem('popote-ouverture', nom); } catch { }

  const toile = document.createElement('canvas'), g = toile.getContext('webgl', { alpha: false, antialias: true });
  if (!g) return o.remove();
  o.append(toile);
  let image = 0;
  const partir = () => { if (o.classList.contains('part') || window.rechargerSousLeDessin?.()) return; o.classList.add('part'); setTimeout(() => { cancelAnimationFrame(image); o.remove(); g.getExtension('WEBGL_lose_context')?.loseContext(); }, 300); };
  o.addEventListener('click', partir);
  const tailler = () => { const d = Math.min(devicePixelRatio || 1, 3); toile.width = innerWidth * d; toile.height = innerHeight * d; g.viewport(0, 0, toile.width, toile.height); };
  const vider = () => { g.clearColor(...FOND[nom].map(c => c / 255), 1); g.clear(g.COLOR_BUFFER_BIT); };
  tailler(); vider(); addEventListener('resize', tailler);

  const nuance = (type, code) => { const s = g.createShader(type); g.shaderSource(s, code); g.compileShader(s); return s; };
  const p = g.createProgram();
  g.attachShader(p, nuance(g.VERTEX_SHADER, 'attribute vec2 a;uniform vec4 r;varying vec2 v;void main(){v=a;vec2 q=r.xy+a*r.zw;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}'));
  g.attachShader(p, nuance(g.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D t;uniform float o;void main(){gl_FragColor=texture2D(t,v)*o;}'));
  g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
  const uR = g.getUniformLocation(p, 'r'), uO = g.getUniformLocation(p, 'o');

  const borne = x => Math.max(0, Math.min(1, x)), rebond = x => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2, doux = x => 1 - (1 - x) ** 3;
  // Pour une couche à l'instant t : [décalage vertical, échelle en largeur, échelle en hauteur, opacité]
  const BOUGE = {
    fixe: () => [0, 1, 1, 1],
    pop: t => { const x = borne(t / 500), e = .7 + .3 * rebond(x); return [170 * (1 - rebond(x)), e, e, borne(x * 2.5)]; },
    titre: t => BOUGE.pop(t - 50),
    sous: t => [0, 1, 1, borne((t - 450) / 300)],
    pot: t => { const x = borne((t - 500) / 900), s = Math.abs(Math.sin(x * 2 * Math.PI)); return [-38 * s, 1 - .03 * s, 1 + .05 * s, 1]; },
    vapeur: t => { const s = Math.sin(t / 380); return [-20 * s, 1, 1, .72 + .28 * s]; },
    soleil: t => [380 * (1 - doux(borne(t / 700))), 1, 1, 1],
  };
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let limite = setTimeout(partir, 2500); // réseau trop lent : on entre sans attendre le dessin
  fetch(`ouverture/${nom}.webp`).then(r => { if (!r.ok) throw r.status; return r.blob(); }).then(b => createImageBitmap(b)).then(async planche => {
    const couches = await Promise.all(COUCHES[nom].map(async c => ({ c, b: await createImageBitmap(planche, c[2], c[3], c[4], c[5], { premultiplyAlpha: 'premultiply' }) })));
    if (!o.isConnected || o.classList.contains('part')) return;
    for (const k of couches) {
      k.t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, k.t);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, k.b); k.b.close();
      for (const [n, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, n, v);
    }
    planche.close(); o.dataset.pret = 1; clearTimeout(limite); limite = setTimeout(partir, DUREE);
    const debut = performance.now();
    const peindre = () => {
      const t = calme ? 9000 : performance.now() - debut, W = toile.width, V = toile.height;
      // Téléphone : le dessin remplit l'écran, calé en bas. Écran large : il est montré en entier, au milieu.
      const e = W / V > .75 ? V / H : Math.max(W / L, V / H), x0 = (W - L * e) / 2, y0 = V - H * e;
      vider();
      for (const { c: [quoi, depart, , , l, h, x, y], t: texture } of couches) {
        const [dy, ex, ey, opacite] = BOUGE[quoi](calme && quoi === 'vapeur' ? 0 : t - depart);
        g.bindTexture(g.TEXTURE_2D, texture); g.uniform1f(uO, opacite);
        g.uniform4f(uR, (x0 + (x + l * (1 - ex) / 2) * e) / W, (y0 + (y + h * (1 - ey) + dy) * e) / V, l * ex * e / W, h * ey * e / V);
        g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
      }
      image = requestAnimationFrame(peindre);
    };
    peindre();
  }).catch(err => { console.warn(err); partir(); });
})();
