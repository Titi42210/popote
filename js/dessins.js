// Dessine chaque plat vu de dessus, à partir d'une forme et de quelques couleurs.
(function () {
  const C = { r: '#D8412F', o: '#EE8B2D', j: '#F3C244', v: '#7DB64A', V: '#2F7443', b: '#A5653A', B: '#5E3524', c: '#F6E3B8', w: '#FCF8EE', p: '#F29A86', m: '#7A3B66', n: '#2C2B33', d: '#E0A44A' };
  const hasard = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ h >>> 15, 1 | h); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const f = n => n.toFixed(1);
  const rond = (x, y, r, c, plus = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" ${plus}/>`;
  const blob = (x, y, r, c, R, plus = '') => {
    const n = 7, p = []; const dec = R() * 6;
    for (let i = 0; i < n; i++) { const a = dec + i / n * 6.283, k = r * (.82 + R() * .34); p.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); }
    let d = ''; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += (i ? 'Q' + f(a[0]) + ' ' + f(a[1]) + ' ' : 'M' + f((p[n - 1][0] + a[0]) / 2) + ' ' + f((p[n - 1][1] + a[1]) / 2) + 'Q' + f(a[0]) + ' ' + f(a[1]) + ' ') + f(m[0]) + ' ' + f(m[1]); }
    return `<path d="${d}Z" fill="${c}" ${plus}/>`;
  };
  const feuille = (x, y, a, l, c) => `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" d="M0 ${-l}Q${f(l * .6)} 0 0 ${l}Q${f(-l * .6)} 0 0 ${-l}Z" fill="${c}"/><path transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" d="M0 ${f(-l * .7)}V${f(l * .7)}" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>`;
  const semis = (R, n, rayon, fn, cx = 100, cy = 100) => { let s = ''; for (let i = 0; i < n; i++) { const a = R() * 6.283, d = Math.sqrt(R()) * rayon; s += fn(cx + Math.cos(a) * d, cy + Math.sin(a) * d, i); } return s; };
  const assiette = (r = 84) => rond(100, 104, r, '#0B1B33', 'opacity=".13"') + rond(100, 100, r, '#FFFFFF') + rond(100, 100, r - 5, 'none', 'stroke="#2446B8" stroke-width="1.6" stroke-opacity=".55"') + rond(100, 100, r * .74, '#F1F4F8');
  const bolVide = (c) => rond(100, 105, 80, '#0B1B33', 'opacity=".14"') + rond(100, 100, 80, '#2446B8') + rond(100, 100, 74, '#FFFFFF') + rond(100, 100, 68, c);
  const herbes = (R, r = 40, n = 7) => semis(R, n, r, (x, y) => feuille(x, y, R() * 360, 4 + R() * 3, R() > .4 ? '#3E8E41' : '#7DB64A'));

  const F = {
    assiette(R, k) { let s = assiette();
      s += blob(76, 84, 27, k[2], R) + semis(R, 9, 20, (x, y) => rond(x, y, 3.2, '#fff', 'opacity=".28"'), 76, 84);
      s += semis(R, 8, 21, (x, y) => blob(x, y, 9, k[1], R, 'stroke="#fff" stroke-opacity=".25"'), 112, 74);
      s += blob(108, 122, 31, k[0], R) + blob(103, 117, 21, '#fff', R, 'opacity=".16"') + [0, 1, 2].map(i => `<path d="M${88 + i * 13} 140l14-34" stroke="#3b1d10" stroke-opacity=".22" stroke-width="4" stroke-linecap="round"/>`).join('');
      return s + herbes(R, 38, 5); },
    bol(R, k) { let s = bolVide(k[0]) + rond(100, 100, 56, '#fff', 'opacity=".09"');
      s += `<path d="M62 96q20-26 42-6t34-10" fill="none" stroke="${k[2]}" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
      return s + semis(R, 15, 48, (x, y, i) => i % 3 ? rond(x, y, 3 + R() * 4, k[1]) : blob(x, y, 7, k[2], R)) + herbes(R, 42, 6); },
    pates(R, k) { let s = assiette();
      for (let i = 0; i < 26; i++) { const a = R() * 360, r = 12 + R() * 38; s += `<ellipse cx="100" cy="100" rx="${f(r)}" ry="${f(r * (.72 + R() * .3))}" transform="rotate(${f(a)} 100 100)" fill="none" stroke="${i % 3 ? '#F2CF73' : '#E3B24C'}" stroke-width="4.6" stroke-dasharray="${f(r * 4)} ${f(r * .9)}"/>`; }
      s += blob(100, 98, 25, k[0], R, 'opacity=".95"') + semis(R, 10, 25, (x, y) => blob(x, y, 6, k[1], R)) + semis(R, 9, 36, (x, y) => rond(x, y, 2.6, k[2]));
      return s + herbes(R, 24, 5); },
    riz(R, k) { let s = bolVide('#EDE7D6') + blob(78, 92, 38, '#FFFDF6', R);
      s += semis(R, 46, 34, (x, y) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="3.4" ry="1.4" transform="rotate(${f(R() * 180)} ${f(x)} ${f(y)})" fill="#DCD3BA"/>`, 78, 92);
      s += blob(118, 110, 38, k[0], R) + semis(R, 11, 31, (x, y, i) => blob(x, y, 8, i % 2 ? k[1] : k[2], R, 'stroke="#fff" stroke-opacity=".2"'), 118, 110);
      return s + herbes(R, 40, 6); },
    gratin(R, k) { let s = `<rect x="16" y="46" width="168" height="118" rx="26" fill="#0B1B33" opacity=".13"/><rect x="4" y="82" width="192" height="36" rx="16" fill="#1D3A9B"/><rect x="16" y="40" width="168" height="118" rx="26" fill="#2446B8"/><rect x="24" y="48" width="152" height="102" rx="20" fill="${k[0]}"/>`;
      for (let i = 0; i < 17; i++) s += blob(40 + R() * 120, 62 + R() * 74, 8 + R() * 9, k[i % 3], R, 'stroke="#7a3d12" stroke-opacity=".12"');
      for (let i = 0; i < 15; i++) s += blob(36 + R() * 128, 60 + R() * 78, 3 + R() * 5, '#C97A2B', R, 'opacity=".55"');
      return s + herbes(R, 42, 6); },
    tarte(R, k) { let s = rond(100, 105, 84, '#0B1B33', 'opacity=".13"'); for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283; s += rond(100 + Math.cos(a) * 75, 100 + Math.sin(a) * 75, 9.5, i % 2 ? '#D9994A' : '#E3AA5C'); }
      s += rond(100, 100, 74, '#E3AA5C') + rond(100, 100, 67, k[0]) + semis(R, 20, 55, (x, y, i) => i % 2 ? blob(x, y, 8, k[1], R) : rond(x, y, 6, k[2], 'stroke="#fff" stroke-opacity=".3"')) + semis(R, 9, 58, (x, y) => blob(x, y, 5, '#C97A2B', R, 'opacity=".45"'));
      return s + '<path d="M100 100L100 24M100 100L166 138" stroke="#fff" stroke-width="2.5" opacity=".75"/>' + herbes(R, 45, 5); },
    paton(R, k) { let s = '<ellipse cx="100" cy="172" rx="78" ry="9" fill="#0B1B33" opacity=".12"/>' + rond(100, 100, 80, '#B98146') + rond(100, 100, 75, '#D9A566') + semis(R, 60, 68, (x, y) => rond(x, y, 1 + R() * 2.4, '#FFFFFF', 'opacity=".65"'));
      [[72, 80], [130, 86], [98, 134]].forEach(([x, y]) => { s += rond(x + 2, y + 5, 29, '#8A5A2B', 'opacity=".35"') + blob(x, y, 31, '#F6E7C6', R, 'stroke="#E2C48D" stroke-width="1.5"') + blob(x - 7, y - 8, 13, '#FFFFFF', R, 'opacity=".5"'); }); return s; },
    cake(R, k) { const pts = (n, x0, y0, w, h) => { let t = ''; for (let i = 0; i < n; i++) { const x = x0 + R() * w, y = y0 + R() * h; t += i % 2 ? rond(x, y, 5, k[2]) + rond(x, y, 1.8, '#F6E3B8') : blob(x, y, 5.5, k[1], R); } return t; };
      let s = '<rect x="14" y="60" width="172" height="104" rx="14" fill="#0B1B33" opacity=".13"/><rect x="14" y="54" width="172" height="104" rx="14" fill="#C08B55"/><rect x="20" y="60" width="160" height="92" rx="10" fill="#D7A46C"/>';
      s += '<path d="M36 76Q36 66 48 66H112V140H36Z" fill="#C98232"/><path d="M42 84Q42 74 54 74H112V134H42Z" fill="' + k[0] + '"/>' + pts(7, 50, 82, 52, 44);
      [118, 142].forEach((x, i) => { s += `<path d="M${x} 78Q${x} 66 ${x + 15} 66T${x + 30} 78V140H${x}Z" fill="#B9722A"/><path d="M${x + 3} 80Q${x + 3} 70 ${x + 15} 70T${x + 27} 80V137H${x + 3}Z" fill="#F7DFA0"/>` + pts(7, x + 8, 80, 14, 50); }); return s; },
    cookies(R, k) { let s = assiette(88); [[74, 78], [128, 84], [96, 130]].forEach(([x, y]) => { s += rond(x + 1, y + 4, 34, '#0B1B33', 'opacity=".12"') + blob(x, y, 36, '#C98A45', R) + blob(x - 2, y - 2, 29, k[0], R) + semis(R, 9, 23, (a, b, i) => `<rect x="${f(a - 5)}" y="${f(b - 4)}" width="10" height="8" rx="2" transform="rotate(${f(R() * 90)} ${f(a)} ${f(b)})" fill="${i % 2 ? '#FFF6E3' : '#8A5230'}"/>`, x, y); }); return s; },
    gaufre(R, k) { let s = assiette(88); const une = (x, y, a) => { let g = '<rect x="-34" y="-46" width="68" height="92" rx="9" fill="#C98232"/><rect x="-31" y="-43" width="62" height="86" rx="7" fill="' + k[0] + '"/>'; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) g += `<rect x="${-27 + i * 19}" y="${-39 + j * 20.5}" width="16" height="17" rx="3" fill="#C98232"/><rect x="${-25 + i * 19}" y="${-36 + j * 20.5}" width="14" height="14" rx="2" fill="#B9722A" opacity=".55"/>`; return `<g transform="translate(${x} ${y}) rotate(${a})">${g}</g>`; };
      s += une(80, 96, -16) + une(118, 104, 13); return s + semis(R, 26, 56, (x, y) => rond(x, y, 1.6, '#FFFFFF', 'opacity=".9"')) + rond(136, 148, 7, k[2]) + rond(148, 138, 6, k[2]) + feuille(140, 158, 60, 7, '#3E8E41'); },
    carottes(R, k) { let s = assiette(); s += semis(R, 22, 26, (x, y) => blob(x, y, 9, k[2], R, 'stroke="#C9B98F" stroke-opacity=".4"'), 68, 82) + blob(118, 112, 40, '#F7E3B5', R, 'opacity=".9"');
      s += semis(R, 26, 40, (x, y) => rond(x, y, 9, '#E9791F') + rond(x, y, 6.5, '#F6983F') + rond(x, y, 2.2, '#FBC27A'), 116, 110) + semis(R, 11, 38, (x, y) => blob(x, y, 6, k[1], R), 116, 110);
      return s + herbes(R, 30, 7); },
    court(R, k) { let s = assiette(); const tube = (x, y, i) => { const a = f(R() * 180), c = i % 3 ? '#F2CB6B' : '#E8B94F'; return `<g transform="translate(${f(x)} ${f(y)}) rotate(${a})"><rect x="-12" y="-5" width="24" height="10" rx="3" fill="${c}"/><path d="M-9-2H9M-9 2H9" stroke="#B9822C" stroke-opacity=".45" stroke-width="1.2"/><ellipse cx="12" cy="0" rx="2.4" ry="5" fill="#A8702A" fill-opacity=".6"/></g>`; };
      s += blob(100, 100, 52, k[0], R, 'opacity=".9"') + semis(R, 44, 48, tube) + semis(R, 9, 40, (x, y) => blob(x, y, 9, k[0], R, 'opacity=".85"')) + semis(R, 11, 42, (x, y) => blob(x, y, 6, k[1], R)) + semis(R, 9, 42, (x, y) => rond(x, y, 3, k[2]));
      return s + herbes(R, 38, 7); },
    saucisson(R, k) { let s = assiette(88); s += semis(R, 9, 24, (x, y) => blob(x, y, 14, '#F0CB62', R, 'stroke="#C99536" stroke-opacity=".5"'), 66, 78);
      s += rond(136, 76, 27, '#2446B8') + rond(136, 76, 23, k[2]) + semis(R, 8, 17, (x, y) => rond(x, y, 1.8, '#3E8E41'), 136, 76);
      for (let i = 0; i < 5; i++) { const x = 58 + i * 21, y = 138 - Math.sin(i / 4 * 3.14) * 6; s += rond(x, y, 21, '#8E3B34') + rond(x, y, 18.5, '#D9776B') + semis(R, 9, 14, (a, b) => rond(a, b, 2.2, '#F8D9CF'), x, y) + semis(R, 3, 12, (a, b) => rond(a, b, 2.2, k[1] === '#F3C244' ? '#7DB64A' : k[1]), x, y); }
      return s + herbes(R, 12, 3); },
    couscous(R, k) { let s = rond(100, 106, 86, '#0B1B33', 'opacity=".14"') + rond(100, 100, 86, '#FFFFFF');
      for (let i = 0; i < 24; i++) s += `<path transform="rotate(${i * 15} 100 100)" d="M100 17l6 9-6 9-6-9Z" fill="${i % 2 ? '#0F8A8A' : '#2446B8'}"/>`;
      s += rond(100, 100, 62, 'none', 'stroke="#0F8A8A" stroke-width="2"') + blob(100, 100, 59, '#F0CF7C', R) + semis(R, 90, 53, (x, y) => rond(x, y, 1.7, R() > .5 ? '#D9AE4C' : '#FBE6AE'));
      return s + semis(R, 15, 34, (x, y, i) => i % 3 ? blob(x, y, 9, k[1 + i % (k.length - 1)], R, 'stroke="#fff" stroke-opacity=".25"') : `<rect x="${f(x - 10)}" y="${f(y - 5)}" width="21" height="10" rx="5" fill="${k[i % k.length]}" stroke="#fff" stroke-opacity=".25" transform="rotate(${f(R() * 180)} ${f(x)} ${f(y)})"/>`) + semis(R, 8, 40, (x, y) => rond(x, y, 4, '#E8C98A', 'stroke="#B98B3F" stroke-opacity=".5"')) + herbes(R, 34, 6); },
    tajine(R, k) { let s = rond(100, 106, 88, '#0B1B33', 'opacity=".15"') + rond(100, 100, 88, '#B4532A') + rond(100, 100, 80, '#D0703D');
      for (let i = 0; i < 28; i++) s += `<path transform="rotate(${i * 360 / 28} 100 100)" d="M100 14v9" stroke="#F6D9A6" stroke-width="3" stroke-linecap="round"/>`;
      s += rond(100, 100, 68, '#8F3F1E') + rond(100, 100, 64, '#C98436') + rond(100, 100, 64, k[0], 'opacity=".4"');
      return s + semis(R, 19, 48, (x, y, i) => blob(x, y, 11 + R() * 5, k[i % 3], R, 'stroke="#fff" stroke-opacity=".2" stroke-width="1.5"')) + semis(R, 9, 50, (x, y) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="5.5" ry="2.2" fill="#FBEBC8" transform="rotate(${f(R() * 180)} ${f(x)} ${f(y)})"/>`) + herbes(R, 48, 7); },
    raviolis(R, k) { let s = assiette(88); [[70, 68, -20], [122, 62, 25], [58, 110, -60], [104, 104, 8], [146, 106, 60], [82, 146, -10], [128, 146, 30]].forEach(([x, y, a]) => { s += `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-25 9Q-22-20 0-20T25 9Q0 17-25 9Z" fill="${k[0]}" stroke="#A9743A" stroke-opacity=".55" stroke-width="1.5"/><path d="M-20 8Q-17-13 0-13T20 8" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>` + [-18, -9, 0, 9, 18].map(i => `<path d="M${i} 11v-5" stroke="#A9743A" stroke-opacity=".6" stroke-width="2"/>`).join('') + '</g>'; }); return s + semis(R, 12, 54, (x, y, i) => rond(x, y, 3.4, k[1 + i % 2])) + herbes(R, 56, 9); },
    feuillete(R, k) { let s = '<rect x="18" y="50" width="164" height="112" rx="14" fill="#0B1B33" opacity=".13"/><rect x="18" y="44" width="164" height="112" rx="14" fill="#C98A3C"/><rect x="24" y="49" width="152" height="102" rx="10" fill="' + k[1] + '"/>';
      s += semis(R, 26, 48, (x, y, i) => blob(100 + (x - 100) * 1.4, 100 + (y - 100) * .9, 8, k[i % 3], R));
      for (let i = 0; i < 6; i++) s += `<path d="M${30 + i * 27} 50l-6 100" stroke="#E9B45F" stroke-width="15"/><path d="M${27 + i * 27} 50l-6 100" stroke="#FFE2A8" stroke-opacity=".6" stroke-width="3"/>`;
      s += '<rect x="21" y="47" width="158" height="106" rx="12" fill="none" stroke="#DDA04C" stroke-width="10"/>'; for (let i = 0; i < 13; i++) s += `<path d="M${30 + i * 11.7} 43v9M${30 + i * 11.7} 148v9" stroke="#A9692A" stroke-opacity=".6" stroke-width="2.4"/>`; return s; },
    pizza(R, k) { let s = rond(100, 105, 86, '#0B1B33', 'opacity=".13"') + rond(100, 100, 86, '#D9984A') + rond(100, 100, 81, '#E8B468') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const a = i * .7 + R() * .4; return rond(100 + Math.cos(a) * 78, 100 + Math.sin(a) * 78, 3 + R() * 2, '#B8732E', 'opacity=".45"'); }).join('') + rond(100, 100, 71, k[0]);
      s += semis(R, 11, 54, (x, y) => blob(x, y, 11, '#FFF6DF', R)) + semis(R, 11, 56, (x, y) => rond(x, y, 7.5, k[2], 'stroke="#000" stroke-opacity=".12"')) + semis(R, 10, 56, (x, y) => blob(x, y, 6, k[1], R));
      return s + '<path d="M22 100H178M61 33L139 167M139 33L61 167" stroke="#8b4a17" stroke-opacity=".28" stroke-width="2"/>' + herbes(R, 50, 6); },
    burger(R, k) { let s = '<ellipse cx="100" cy="170" rx="82" ry="11" fill="#0B1B33" opacity=".13"/><ellipse cx="100" cy="163" rx="84" ry="10" fill="#fff"/><ellipse cx="100" cy="162" rx="84" ry="10" fill="none" stroke="#2446B8" stroke-opacity=".5" stroke-width="1.6"/>';
      s += '<path d="M42 136h116v10q0 14-16 14H58q-16 0-16-14Z" fill="#D9954A"/>';
      s += `<path d="M36 132q8-10 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0v6H36Z" fill="${k[2]}"/><rect x="40" y="110" width="120" height="21" rx="10" fill="${k[0]}"/><path d="M40 108h120l-16 13-14-9-18 14-20-14-20 9Z" fill="${k[3] || '#F3C244'}"/><rect x="46" y="97" width="108" height="12" rx="6" fill="${k[1]}"/>`;
      s += '<path d="M40 97Q38 42 100 42t60 55Z" fill="#E3A354"/><path d="M52 82Q58 54 92 50" stroke="#fff" stroke-opacity=".35" stroke-width="6" fill="none" stroke-linecap="round"/>';
      for (let i = 0; i < 13; i++) { const x = 60 + R() * 80, y = 54 + R() * 30; s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="3.4" ry="2" transform="rotate(${f(R() * 90)} ${f(x)} ${f(y)})" fill="#FFF3D6"/>`; } return s; },
    sandwich(R, k) { let s = assiette(88) + '<g transform="rotate(-24 100 100)"><rect x="20" y="69" width="160" height="66" rx="32" fill="#C98439"/><rect x="26" y="66" width="148" height="28" rx="14" fill="#E3A85A"/>';
      for (let i = 0; i < 12; i++) s += blob(36 + i * 11.6, 100 + R() * 6, 11, k[i % k.length], R);
      s += '<rect x="24" y="108" width="152" height="27" rx="13" fill="#DB9A49"/>'; for (let i = 0; i < 5; i++) s += `<path d="M${46 + i * 25} 113l12 16" stroke="#F8DCA6" stroke-width="4" stroke-linecap="round"/>`; return s + '</g>'; },
    tacos(R, k) { let s = assiette(88); [[-26, 62], [0, 100], [26, 138]].forEach(([a, x]) => { s += `<g transform="translate(${x} 102) rotate(${a * .5})"><path d="M-24-42Q22-40 24 0T-24 42Z" fill="#D9A24B"/>`; for (let i = 0; i < 11; i++) s += blob(-16 + R() * 15, -36 + i * 7, 7.5, k[i % k.length], R); s += '<path d="M-13-42Q28-38 28 0T-13 42Q4 0-13-42Z" fill="#F0C873"/>' + [0, 1, 2, 3].map(() => rond(8 + R() * 12, -22 + R() * 44, 2.2, '#C98A35', 'opacity=".7"')).join('') + '</g>'; }); return s; },
    pita(R, k) { let s = assiette(88) + '<path d="M34 92a66 60 0 0 0 132 0Z" fill="#E9C285"/>'; for (let i = 0; i < 16; i++) s += blob(44 + (i % 8) * 16, i < 8 ? 84 : 72 + R() * 8, 13, k[i % k.length], R); s += '<path d="M32 90q68 26 136 0a68 66 0 0 1-136 0Z" fill="#F0D09A"/>' + semis(R, 9, 28, (x, y) => blob(x, y, 5, '#C98A35', R, 'opacity=".45"'), 100, 126); return s; },
    brochette(R, k) { let s = assiette(88); [70, 100, 130].forEach(y => { s += `<g transform="rotate(-14 100 100)"><path d="M20 ${y}H182" stroke="#B98B52" stroke-width="3.5" stroke-linecap="round"/>`; for (let i = 0; i < 6; i++) s += `<rect x="${40 + i * 20}" y="${y - 11}" width="18" height="22" rx="6" fill="${k[i % 3]}"/><path d="M${44 + i * 20} ${y + 5}l9-11" stroke="#40210f" stroke-opacity=".3" stroke-width="2.4"/>`; s += '</g>'; }); return s + herbes(R, 50, 6); },
    salade(R, k) { let s = bolVide('#DCEBC4'); s += semis(R, 24, 54, (x, y, i) => feuille(x, y, R() * 360, 15 + R() * 8, ['#7DB64A', '#A5CE6B', '#4B9347'][i % 3])); return s + semis(R, 19, 50, (x, y, i) => i % 3 ? blob(x, y, 8, k[i % 3], R, 'stroke="#fff" stroke-opacity=".3"') : rond(x, y, 8, k[0], 'stroke="#fff" stroke-opacity=".3"')); },
    cocotte(R, k) { let s = rond(100, 106, 80, '#0B1B33', 'opacity=".15"') + '<rect x="6" y="80" width="188" height="40" rx="18" fill="#B5322A"/>' + rond(100, 100, 80, '#D8412F') + rond(100, 100, 70, '#F6EFE3') + rond(100, 100, 66, '#8A4526') + rond(100, 100, 66, k[0], 'opacity=".5"');
      return s + semis(R, 19, 50, (x, y, i) => blob(x, y, 11 + R() * 4, k[i % 3], R, 'stroke="#fff" stroke-opacity=".18" stroke-width="1.5"')) + herbes(R, 48, 7); },
    bowl(R, k) { let s = bolVide('#F6F1E4'); const n = k.length; k.forEach((c, i) => { const a = i / n * 6.283 - 1.1, b = (i + 1) / n * 6.283 - 1.1, m = (a + b) / 2; s += `<path d="M100 100L${f(100 + 66 * Math.cos(a))} ${f(100 + 66 * Math.sin(a))}A66 66 0 0 1 ${f(100 + 66 * Math.cos(b))} ${f(100 + 66 * Math.sin(b))}Z" fill="${c}"/>`; s += semis(R, 8, 19, (x, y) => i % 2 ? blob(x, y, 6, '#fff', R, 'opacity=".26"') : rond(x, y, 4.5, '#000', 'opacity=".08"'), 100 + 42 * Math.cos(m), 100 + 42 * Math.sin(m)); });
      return s + rond(100, 100, 17, '#fff') + rond(100, 100, 13, '#F3E9CF') + herbes(R, 13, 4); },
    wok(R, k) { let s = '<g transform="rotate(-38 100 100)"><rect x="170" y="91" width="34" height="18" rx="8" fill="#5E3524"/></g>' + rond(100, 105, 82, '#0B1B33', 'opacity=".14"') + rond(100, 100, 82, '#2C2F3A') + rond(100, 100, 74, '#3D414F');
      for (let i = 0; i < 12; i++) { const r = 20 + R() * 38; s += `<ellipse cx="100" cy="102" rx="${f(r)}" ry="${f(r * .8)}" transform="rotate(${f(R() * 360)} 100 100)" fill="none" stroke="#EFCB7C" stroke-width="4" stroke-dasharray="${f(r * 2)} ${f(r * 1.8)}"/>`; }
      return s + semis(R, 25, 53, (x, y, i) => i % 4 ? blob(x, y, 9, k[i % 3], R, 'stroke="#fff" stroke-opacity=".2"') : feuille(x, y, R() * 360, 10, '#4B9347')); },
    roti(R, k) { let s = '<rect x="12" y="42" width="176" height="126" rx="16" fill="#0B1B33" opacity=".14"/><rect x="12" y="36" width="176" height="126" rx="16" fill="#59606E"/><rect x="20" y="44" width="160" height="110" rx="10" fill="#F4EBD9"/>';
      for (let i = 0; i < 26; i++) { const x = 34 + R() * 132, y = 56 + R() * 86; s += R() > .5 ? blob(x, y, 9, k[1 + i % (k.length - 1)], R) : `<rect x="${f(x - 9)}" y="${f(y - 5)}" width="19" height="10" rx="4" transform="rotate(${f(R() * 180)} ${f(x)} ${f(y)})" fill="${k[1 + i % (k.length - 1)]}"/>`; }
      [[66, 82], [120, 78], [92, 122], [146, 120]].forEach(([x, y]) => { s += blob(x, y, 19, k[0], R, 'stroke="#fff" stroke-opacity=".3"') + blob(x - 4, y - 4, 10, '#fff', R, 'opacity=".18"'); }); return s + herbes(R, 45, 7); }
  };
  window.dessinPlat = (r) => { const R = hasard(r.id), k = [...r.coul].map(c => C[c]); while (k.length < 3) k.push(k[0]); return `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">${(F[r.dessin] || F.assiette)(R, k)}</svg>`; };
})();
