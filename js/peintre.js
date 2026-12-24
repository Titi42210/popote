// Peint un dessin SVG soi-même, trait par trait, dans un « worker », à l'écart de la page.
// Raison : le mode sombre de Samsung Internet ternit les images SVG et les canvas de la page, et l'affiche PDF avec.
// Le dessin arrive sous forme d'arbre [balise, attributs, enfants ou texte].
(() => {
  const nombre = (v, d = 0) => v === undefined ? d : parseFloat(v), TOUR = Math.PI * 2;
  function transformer(x, t) {
    for (const [, nom, v] of (t || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const [a, b, c] = v.trim().split(/[\s,]+/).map(Number);
      if (nom === 'translate') x.translate(a, b || 0); else if (nom === 'scale') x.scale(a, b ?? a);
      else if (nom === 'rotate') { if (b === undefined) x.rotate(a * TOUR / 360); else { x.translate(b, c); x.rotate(a * TOUR / 360); x.translate(-b, -c); } }
      else throw new Error('transform ' + nom);
    }
  }
  function forme(nom, a) {
    const n = k => nombre(a[k]);
    if (nom === 'path') return new Path2D(a.d);
    if (nom === 'polygon') return new Path2D('M' + a.points + 'Z');
    const p = new Path2D();
    if (nom === 'circle') p.arc(n('cx'), n('cy'), n('r'), 0, TOUR);
    else if (nom === 'ellipse') p.ellipse(n('cx'), n('cy'), n('rx'), n('ry'), 0, 0, TOUR);
    else if (nom === 'rect') {
      const X = n('x'), Y = n('y'), l = n('width'), h = n('height'), rx = Math.min(nombre(a.rx ?? a.ry), l / 2), ry = Math.min(nombre(a.ry ?? a.rx), h / 2);
      if (!rx || !ry) p.rect(X, Y, l, h);
      else { const q = TOUR / 4; p.ellipse(X + l - rx, Y + ry, rx, ry, 0, -q, 0); p.ellipse(X + l - rx, Y + h - ry, rx, ry, 0, 0, q); p.ellipse(X + rx, Y + h - ry, rx, ry, 0, q, 2 * q); p.ellipse(X + rx, Y + ry, rx, ry, 0, 2 * q, 3 * q); p.closePath(); }
    } else throw new Error('balise ' + nom);
    return p;
  }
  const HERITE = ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'fill-opacity', 'stroke-opacity', 'font-family', 'font-weight', 'font-size', 'text-anchor', 'paint-order'];
  function tracer(x, [nom, a, dedans], style, voile, decoupes) {
    if (nom === 'clipPath') return;
    const s = { ...style }; for (const k of HERITE) if (a[k] !== undefined) s[k] = a[k];
    voile *= nombre(a.opacity, 1); x.save(); transformer(x, a.transform);
    if (a['clip-path']) { const p = new Path2D(); for (const [n, b] of decoupes[a['clip-path'].slice(5, -1)]) p.addPath(forme(n, b)); x.clip(p); }
    if (nom === 'svg') {
      const [vx, vy, vl, vh] = a.viewBox.split(' ').map(Number), l = nombre(a.width), h = nombre(a.height);
      x.translate(nombre(a.x), nombre(a.y)); x.beginPath(); x.rect(0, 0, l, h); x.clip(); x.scale(l / vl, h / vh); x.translate(-vx, -vy);
    }
    if (nom === 'svg' || nom === 'g' || nom === 'text') { if (nom !== 'text' || Array.isArray(dedans)) for (const e of dedans) tracer(x, e, s, voile, decoupes); return x.restore(); }
    const remplir = f => { if (s.fill === 'none') return; x.globalAlpha = voile * nombre(s['fill-opacity'], 1); x.fillStyle = s.fill || '#000'; f(); };
    const border = f => { if (!s.stroke || s.stroke === 'none') return; x.globalAlpha = voile * nombre(s['stroke-opacity'], 1); x.strokeStyle = s.stroke; x.lineWidth = nombre(s['stroke-width'], 1); x.lineCap = s['stroke-linecap'] || 'butt'; x.lineJoin = s['stroke-linejoin'] || 'miter'; x.miterLimit = 4; x.setLineDash((s['stroke-dasharray'] || '').split(/[\s,]+/).filter(Boolean).map(Number)); f(); };
    if (nom === 'tspan') {
      x.font = `${s['font-weight']} ${s['font-size']}px ${s['font-family']}`; x.textAlign = s['text-anchor'] === 'middle' ? 'center' : 'left';
      border(() => x.strokeText(dedans, nombre(a.x), nombre(a.y))); remplir(() => x.fillText(dedans, nombre(a.x), nombre(a.y)));
    } else { const p = forme(nom, a); remplir(() => x.fill(p)); border(() => x.stroke(p)); }
    x.restore();
  }
  // Rend chaque page en JPEG, et en petit pour l'aperçu.
  async function peindre({ pages, large, long, apercu, police }, toile) {
    const ici = typeof document === 'undefined';
    if (ici && police) { const f = new FontFace('Bricolage', police, { weight: '200 800' }); await f.load(); self.fonts.add(f); }
    const r = [];
    for (const arbre of pages) {
      const c = toile(large, long), x = c.getContext('2d', { alpha: false }), decoupes = {};
      const noter = ([n, a, d]) => { if (n === 'clipPath') decoupes[a.id] = d; else if (Array.isArray(d)) d.forEach(noter); }; noter(arbre);
      tracer(x, arbre, {}, 1, decoupes);
      const b = c.convertToBlob ? await c.convertToBlob({ type: 'image/jpeg', quality: .9 }) : await new Promise(o => c.toBlob(o, 'image/jpeg', .9)); if (!b) throw new Error('image');
      const p = toile(apercu, Math.round(apercu * long / large)), y = p.getContext('2d', { alpha: false }); y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, p.width, p.height);
      r.push({ jpeg: await b.arrayBuffer(), petit: p.transferToImageBitmap ? p.transferToImageBitmap() : p });
    }
    return r;
  }
  if (typeof document === 'undefined') self.onmessage = async e => { try { const r = await peindre(e.data, (l, h) => new OffscreenCanvas(l, h)); self.postMessage({ r }, r.flatMap(p => [p.jpeg, p.petit])); } catch (x) { self.postMessage({ erreur: String(x) }); } };
  else window.PEINTRE = d => peindre(d, (l, h) => Object.assign(document.createElement('canvas'), { width: l, height: h }));
})();
