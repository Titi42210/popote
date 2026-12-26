// L'affiche des menus en PDF : un dessin SVG aux dimensions d'une feuille A4, peint en image (js/peintre.js) puis rangé dans un PDF, le tout dans le téléphone.
window.AFFICHE = (() => {
  // ---------- Personnages : tête centrée en 0,0, environ 180 de large ----------
  const PERSO = (() => {
const E='#2B1A24', T=(s,w=5)=>`stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
let uid=0;
const TETE='M-86,-22 C-92,38 -66,92 0,96 C66,92 92,38 86,-22 C82,-100 -82,-100 -86,-22Z';
function oeil(x,y,c,{fille,ferme,clin}={}){
  if(ferme||clin) return `<path d="M${x-18},${y+4} Q${x},${y-18} ${x+18},${y+4}" fill="none" ${T(E,6)}/>`+(fille?`<path d="M${x+Math.sign(x)*17},${y+2} l${Math.sign(x)*9},-5" fill="none" ${T(E,4)}/>`:'');
  const s=Math.sign(x),id='o'+(++uid);
  return `<clipPath id="${id}"><path d="M${x-19},${y} C${x-18},${y-28} ${x+18},${y-28} ${x+19},${y} C${x+17},${y+25} ${x-17},${y+25} ${x-19},${y}Z"/></clipPath>
  <g clip-path="url(#${id})"><rect x="${x-24}" y="${y-30}" width="48" height="60" fill="#fff"/>
  <ellipse cx="${x-s*1.5}" cy="${y}" rx="15.500" ry="20" fill="${c[1]}"/><ellipse cx="${x-s*1.5}" cy="${y+8}" rx="12" ry="11" fill="${c[0]}"/>
  <ellipse cx="${x-s*1.5}" cy="${y-1}" rx="7" ry="10" fill="${E}"/><rect x="${x-24}" y="${y-30}" width="48" height="15" fill="${E}" opacity=".22"/></g>
  <circle cx="${x-6}" cy="${y-8}" r="6" fill="#fff"/><circle cx="${x+6}" cy="${y+9}" r="3" fill="#fff"/>
  <path d="M${x-20},${y-3} C${x-17},${y-27} ${x+17},${y-27} ${x+20},${y-3}" fill="none" ${T(E,6.5)}/>`+
  (fille?`<path d="M${x+s*19},${y-7} l${s*11},-7 M${x+s*15},${y-15} l${s*9},-9" fill="none" ${T(E,4.5)}/>`:'');
}
const bouche={
  rire:(y)=>`<path d="M-24,${y} Q0,${y+6} 24,${y} Q20,${y+30} 0,${y+30} Q-20,${y+30} -24,${y}Z" fill="#8E2436" ${T(E,5)}/><path d="M-12,${y+25} Q0,${y+13} 12,${y+25} Q0,${y+31} -12,${y+25}Z" fill="#F48A8E"/><path d="M-19,${y+3.5} Q0,${y+8} 19,${y+3.5} L17,${y+9} Q0,${y+13} -17,${y+9}Z" fill="#fff"/>`,
  sourire:(y)=>`<path d="M-20,${y} Q0,${y+20} 20,${y}" fill="none" ${T(E,5.5)}/>`,
  levres:(y)=>`<path d="M-21,${y} Q0,${y+5} 21,${y} Q14,${y+22} 0,${y+22} Q-14,${y+22} -21,${y}Z" fill="#8E2436" ${T('#B23A55',5)}/><path d="M-16,${y+3} Q0,${y+7} 16,${y+3} L14,${y+8} Q0,${y+11} -14,${y+8}Z" fill="#fff"/>`,
  bisou:(y)=>`<path d="M-7,${y+2} q11,0 9,7 q-2,4 -7,4 q8,0 6,8 q-2,5 -9,4" fill="none" ${T('#B23A55',5)}/>`
};
function casquette(c,{ombre,dessous,motif='',devant=true}={}){
  const id='c'+(++uid);
  if(!devant) return `<path id="${id}" d="M-94,-26 C-104,-128 -44,-140 0,-140 C44,-140 104,-128 94,-26 C60,-52 -60,-52 -94,-26Z" fill="${c}" ${T(E)}/>
   <path d="M30,-137 C84,-128 98,-88 94,-28 L70,-39 C76,-90 60,-120 30,-137Z" fill="${ombre}"/>
   <path d="M-40,-46 C-38,-94 38,-94 40,-46 C20,-51 -20,-51 -40,-46Z" fill="${motif}" ${T(E,4)}/><path d="M-44,-46 Q0,-58 44,-46 L44,-60 Q0,-72 -44,-60Z" fill="${c}" ${T(E,4)}/><rect x="-12" y="-72" width="24" height="24" rx="4" fill="none" stroke="#D9DEE8" stroke-width="5"/>`;
  return `<path d="M-93,-34 C-102,-128 -46,-142 0,-142 C46,-142 102,-128 93,-34Z" fill="${c}" ${T(E)}/>
   <path d="M34,-139 C84,-128 98,-90 91,-40 L66,-46 C74,-92 62,-122 34,-139Z" fill="${ombre}"/>
   <path d="M-34,-66 C-36,-104 -20,-130 0,-141 C20,-130 36,-104 34,-66" fill="none" ${T(ombre,3.5)}/><ellipse cx="0" cy="-142" rx="10" ry="5" fill="${ombre}" ${T(E,4)}/>
   ${motif}
   <path d="M-100,-30 C-92,-82 92,-82 100,-30 C70,-52 -70,-52 -100,-30Z" fill="${c}" ${T(E)}/>
   <path d="M-100,-30 C-70,-54 70,-54 100,-30 C66,-42 -66,-42 -100,-30Z" fill="${dessous||ombre}" ${T(E,4)}/>`;
}
const coeur=(x,y,s,c)=>`<path transform="translate(${x},${y}) scale(${s})" d="M0,10 C-22,-6 -12,-20 0,-9 C12,-20 22,-6 0,10Z" fill="${c}"/>`;
const etoile=(x,y,r,c)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;p+=`${x+q*Math.cos(a)},${y+q*Math.sin(a)} `}return `<polygon points="${p}" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`};
const lunettes=(c,r=31)=>`<g fill="#fff" fill-opacity="0" stroke="${c}" stroke-width="5"><circle cx="-38" cy="14" r="${r}"/><circle cx="38" cy="14" r="${r}"/><path d="M-8,10 Q0,2 8,10 M-69,8 L-86,2 M69,8 L86,2" fill="none"/></g><path d="M-62,24 l9,10 M14,24 l9,10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>`;
const soleil=(forme,o={})=>{ // lunettes de soleil
  const v=forme==='av'?s=>`M${s*8},-4 L${s*70},-10 C${s*76},22 ${s*62},44 ${s*42},44 C${s*22},44 ${s*8},24 ${s*8},-4Z`:s=>`M${s*8},14 a31,31 0 1 ${s>0?1:0} ${s*62},0 a31,31 0 1 ${s>0?1:0} ${-s*62},0Z`;
  return [-1,1].map(s=>`<path d="${v(s)}" fill="${o.verre||'#2C2436'}" ${T(o.bord||'#17121C',6)}/>`).join('')+`<path d="M-10,2 Q0,-6 10,2 M-70,0 L-88,-4 M70,0 L88,-4" fill="none" ${T(o.bord||'#17121C',6)}/><path d="M-56,20 L-36,-1 M-46,28 L-24,5 M22,20 L42,-1" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>`;
};
function buste(c,o,{capuche,col,h=260}={}){
  return `<path d="M-34,70 L-34,120 L34,120 L34,70Z" fill="${o.peau2}" ${T(E)}/>
  <path d="M-128,${h} C-134,150 -104,122 -40,112 Q0,${col==='v'?176:136} 40,112 C104,122 134,150 128,${h}Z" fill="${c[0]}" ${T(E)}/>
  <path d="M74,120 C112,130 132,156 126,${h-3} L92,${h-3} C100,190 96,150 74,120Z" fill="${c[1]}"/>`+
  (capuche?`<path d="M-62,112 C-50,96 -34,100 -30,108 Q0,150 30,108 C34,100 50,96 62,112 C50,150 20,164 0,166 C-20,164 -50,150 -62,112Z" fill="${c[1]}" ${T(E)}/><path d="M-20,160 v34 M20,160 v34" fill="none" ${T('#fff',5)}/>`:'');
}
const oreille=(p,p2)=>[-1,1].map(s=>`<path d="M${s*82},4 C${s*112},-14 ${s*112},42 ${s*80},42Z" fill="${p}" ${T(E)}/><path d="M${s*88},12 q${s*11},4 ${s*1},18" fill="none" ${T(p2,4)}/>`).join('');
const joues=(c='#F58B7C')=>`<ellipse cx="-56" cy="46" rx="15" ry="9" fill="${c}" opacity=".55"/><ellipse cx="56" cy="46" rx="15" ry="9" fill="${c}" opacity=".55"/>`;
const tete=(p,p2)=>`<path d="${TETE}" fill="${p}" ${T(E)}/><path d="M56,-62 C84,-20 78,52 18,93 C70,86 90,38 84,-22 C82,-44 72,-58 56,-62Z" fill="${p2}" opacity=".7"/><path d="M-82,-40 Q0,-8 82,-40 L80,-24 Q0,4 -80,-24Z" fill="${p2}" opacity=".75"/>`;
const sourcils=(c,w=7,d=0)=>`<path d="M-56,${-24+d} Q-38,${-35+d} -22,${-27+d} M22,${-27+d} Q38,${-35+d} 56,${-24+d}" fill="none" ${T(c,w)}/>`;
const nez=`<path d="M-3,38 q5,5 9,0" fill="none" ${T('#C9785E',4.5)}/>`;
const tresse=(x,y,n,c,c2,att)=>{let s='';for(let i=n-1;i>=0;i--){const w=21-i*1.6;s+=`<path d="M${x-w},${y+i*23} q${w*.1},-13 ${w},-9 q${w*.9},-4 ${w},9 q-2,21 -${w},25 q-${w-2},-4 -${w},-25Z" fill="${i%2?c:c2}" ${T(E,4)}/>`}const yb=y+n*23;return `<path d="M${x-9},${yb+2} Q${x-17},${yb+30} ${x-2},${yb+44} Q${x+17},${yb+28} ${x+9},${yb+2}Z" fill="${c}" ${T(E,4)}/>`+s+`<rect x="${x-11}" y="${yb-5}" width="22" height="11" rx="5" fill="${att}" ${T(E,3.5)}/>`};

function papa(o={}){
  const p='#F7C4A4',p2='#E9A182',b='#B4572A',b2='#8E3F1E',b3='#D67B42';
  return (o.sansCorps?'':buste(o.haut||['#F4F6FB','#CBD5EA'],{peau2:p2},{h:o.h}))+oreille(p,p2)+tete(p,p2)+
  // cheveux ras
  (o.chef==='rien'?`<path d="M-88,-14 C-94,-104 -46,-112 0,-112 C46,-112 94,-104 88,-14 C82,-44 72,-62 48,-68 C20,-76 -20,-76 -48,-68 C-72,-62 -82,-44 -88,-14Z" fill="#A2683D" ${T(E)}/><path d="M-50,-84 l8,-12 M-20,-92 l6,-12 M14,-92 l8,-11 M44,-84 l8,-10" fill="none" ${T('#7C4A28',4)}/>`:'')+
  joues()+
  `<path class="barbe" d="M-91,2 C-104,60 -112,96 -92,140 L-80,128 C-78,158 -66,176 -50,190 L-44,174 C-34,198 -16,212 2,220 L8,200 C24,204 36,194 46,178 L54,190 C70,172 80,152 80,128 L94,138 C110,96 104,58 91,2 C84,34 66,44 46,46 C24,34 10,42 0,48 C-10,42 -24,34 -46,46 C-66,44 -84,34 -91,2Z" fill="${b}" ${T(E)}/>
   <path d="M62,48 C84,40 92,24 92,14 C102,60 106,96 92,132 L78,122 C80,150 70,170 55,184 L46,172 C74,132 78,90 62,48Z" fill="${b2}" opacity=".75"/>
   <path d="M-70,74 Q-76,104 -64,128 M-44,96 Q-46,136 -30,164 M-12,112 Q-10,150 0,184 M22,104 Q28,134 18,160" fill="none" ${T(b3,5)}/>`+
  bouche[o.bouche||'rire'](62)+
  `<path d="M0,52 C-14,38 -44,42 -58,66 C-40,70 -16,72 0,60 C16,72 40,70 58,66 C44,42 14,38 0,52Z" fill="${b3}" ${T(E,4.5)}/>`+
  `<path d="M-9,34 Q0,46 10,34" fill="none" ${T('#C9785E',5)}/>`+
  (o.lunettes==='soleil'?soleil('av',o.verres):oeil(-37,8,['#8FB59A','#4F7A66'],o)+oeil(37,8,['#8FB59A','#4F7A66'],{...o,clin:o.clin}))+
  sourcils('#8E4A26',9,o.lunettes==='soleil'?-6:-2)+
  (o.chef==='rien'&&o.surTete?`<g transform="translate(0,-92) scale(1.02,.8)">${soleil('av',{verre:'#3B4A78'})}</g>`:'')+
  (o.chef==='envers'?casquette('#34343F',{ombre:'#1E1E28',motif:p,devant:false}):o.chef==='rien'?'':casquette(o.cCas||'#34343F',{ombre:'#1E1E28',motif:etoile(0,-100,17,'#fff')}));
}
function maman(o={}){
  const p='#FBD0B5',p2='#EFAE93',c=o.clair?'#8A5130':'#5A2F2A',c2=o.clair?'#A9693F':'#7A4238';
  return `<path d="M-94,-30 C-118,60 -116,130 -104,176 C-84,190 -62,180 -52,150 L52,150 C66,180 88,186 106,172 C116,120 118,50 94,-30Z" fill="${c}" ${T(E)}/>`+
  buste(['#34343F','#1E1E28'],{peau2:p2},{col:'v',h:o.h})+
  `<path d="M-34,116 Q0,160 34,116" fill="none" ${T('#E8B23A',3.5)}/>`+[[-4,-4],[4,-4],[-4,4],[4,4]].map(q=>`<circle cx="${q[0]}" cy="${142+q[1]}" r="4.500" fill="#FFE9A6" stroke="#C98F1C" stroke-width="1.500"/>`).join('')+
  tete(p,p2)+joues('#F47C84')+nez+bouche[o.bouche||'levres'](54)+
  (o.lunettes==='soleil'?soleil('r'):oeil(-38,12,['#B9A24E','#6B7A3A'],{fille:1,...o})+oeil(38,12,['#B9A24E','#6B7A3A'],{fille:1,...o}))+
  sourcils('#4A2622',6,-3)+
  // mèches
  `<path d="M-88,-52 C-112,0 -108,70 -92,116 C-86,92 -84,70 -80,40 C-78,8 -66,-20 -40,-52Z" fill="${c}" ${T(E)}/><path d="M88,-52 C112,0 108,70 94,122 C86,92 84,70 80,40 C78,8 66,-20 40,-52Z" fill="${c}" ${T(E)}/><path d="M-90,-20 Q-100,30 -93,74 M92,-20 Q100,30 95,70" fill="none" ${T(c2,5)}/>`+
  (o.chef==='rien'?`<path d="M-94,0 C-108,-112 -40,-122 0,-120 C44,-122 108,-108 94,4 C86,-36 60,-60 14,-78 C-8,-52 -62,-44 -94,0Z" fill="${c}" ${T(E)}/><path d="M-66,-58 Q-40,-92 0,-98 M30,-96 Q62,-86 76,-54" fill="none" ${T(c2,6)}/>`:
  casquette('#F08FBE',{ombre:'#D9669E',dessous:'#3558D6',motif:coeur(0,-94,1.5,'#fff')}))+
  (o.chef==='rien'?'':tresse(-74,108,5,c,c2,'#E63946'));
}
function garcon(o={}){
  const p='#FCD3B6',p2='#F0B093';
  return buste(['#3E4A66','#2A3349'],{peau2:p2},{capuche:1,h:o.h})+oreille(p,p2)+tete(p,p2)+
  `<path d="M-86,-30 C-92,-4 -88,10 -80,20 L-68,-14 L-56,2 L-40,-24 L-18,-6 L-4,-28 L20,-8 L36,-26 L58,0 L68,-16 L80,20 C88,10 92,-4 86,-30Z" fill="#C79A5B" ${T(E,4.5)}/>`+
  joues()+nez+bouche[o.bouche||'sourire'](58)+oeil(-38,16,['#9CC3DA','#4E7F9E'],o)+oeil(38,16,['#9CC3DA','#4E7F9E'],o)+lunettes('#B9A06A')+
  casquette('#2446B8',{ombre:'#17307F',motif:etoile(0,-100,17,'#F2B705')});
}
function fille(o={}){
  const p='#FDD6BC',p2='#F2B49A',c='#EDBE6B',c2='#D39A45';
  return `<path d="M60,-30 C130,-40 160,30 138,90 C132,130 142,150 158,168 C110,176 82,140 84,90 C86,40 70,20 60,10Z" fill="${c}" ${T(E)}/><path d="M104,0 C130,30 112,80 116,124" fill="none" ${T(c2,6)}/>`+
  buste(['#EC3E6A','#C22550'],{peau2:p2},{capuche:1,h:o.h})+oreille(p,p2)+`<circle cx="-94" cy="44" r="5" fill="#F2B705" ${T(E,3)}/><circle cx="94" cy="44" r="5" fill="#F2B705" ${T(E,3)}/>`+tete(p,p2)+
  `<path d="M-86,-34 C-96,0 -92,26 -86,48 C-78,30 -76,8 -66,-10 C-40,-14 -10,-20 6,-34 C24,-18 50,-12 66,-10 C76,8 78,30 86,48 C92,26 96,0 86,-34Z" fill="${c}" ${T(E,4.5)}/>`+
  joues('#F47C84')+nez+bouche[o.bouche||'rire'](54)+oeil(-38,16,['#A5CFE8','#4A86B8'],{fille:1,...o})+oeil(38,16,['#A5CFE8','#4A86B8'],{fille:1,...o})+lunettes('#D9A441')+
  casquette('#F6E3C8',{ombre:'#DFC29B',motif:coeur(0,-94,1.4,'#EC3E6A')});
}
// Cuisine
const vapeur=(x,y,s=1,c='#fff')=>`<g class="vapeur" fill="none" stroke="${c}" stroke-width="${9*s}" stroke-linecap="round" opacity=".9"><path d="M${x-34*s},${y} q-16,${-18*s} 0,${-36*s} t0,${-36*s}"/><path d="M${x},${y-8*s} q-16,${-20*s} 0,${-40*s} t0,${-40*s}"/><path d="M${x+34*s},${y} q-16,${-18*s} 0,${-36*s} t0,${-36*s}"/></g>`;
const carotte=(x,y,r,s=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M-4,-40 C-28,-74 -16,-86 -4,-58 C-6,-96 12,-96 6,-58 C18,-84 32,-72 6,-40Z" fill="#3FA35B" ${T(E)}/><path d="M-24,-34 C-20,-48 20,-48 24,-34 C22,10 8,46 0,58 C-8,46 -22,10 -24,-34Z" fill="#FF8A34" ${T(E)}/><path d="M-20,-14 h14 M20,2 h-13 M-13,18 h10" fill="none" ${T('#D9601A',4)}/></g>`;
const tomate=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><circle r="30" fill="#EF4444" ${T(E)}/><path d="M12,-24 A30,30 0 0 1 8,28 A40,40 0 0 0 12,-24Z" fill="#B92C1E"/><path d="M0,-24 l-16,-8 12,-2 4,-12 5,12 13,1 -18,9Z" fill="#3FA35B" ${T(E,4)}/><ellipse cx="-12" cy="-8" rx="5" ry="8" fill="#fff" opacity=".75" transform="rotate(25 -12 -8)"/></g>`;
const champi=(x,y,r,s=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M-12,0 L-14,36 Q0,46 14,36 L12,0Z" fill="#FFF1DC" ${T(E)}/><path d="M-36,4 C-36,-42 36,-42 36,4 Q0,14 -36,4Z" fill="#D99A6C" ${T(E)}/><circle cx="-12" cy="-14" r="6" fill="#FFF1DC"/><circle cx="12" cy="-10" r="4.500" fill="#FFF1DC"/></g>`;
const poireau=(x,y,r,s=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M-14,60 L-14,-20 L-40,-70 L-14,-52 L-6,-92 L6,-54 L34,-76 L14,-20 L14,60Z" fill="#3FA35B" ${T(E)}/><path d="M-14,60 L-14,6 Q0,-6 14,6 L14,60Z" fill="#E9F6D8" ${T(E,4)}/></g>`;
function marmite({c='#2446B8',c2='#17307F',visage=true,yeux='ouvert',w=1}={}){
  return `<path d="M-128,24 h-24 a16,16 0 0 0 0,34 h28 M128,24 h24 a16,16 0 0 1 0,34 h-28" fill="none" ${T(E,18)}/><path d="M-128,24 h-24 a16,16 0 0 0 0,34 h28 M128,24 h24 a16,16 0 0 1 0,34 h-28" fill="none" stroke="#F2B705" stroke-width="8" stroke-linecap="round"/>
  <path d="M-130,0 L-122,104 Q-118,142 -78,142 L78,142 Q118,142 122,104 L130,0Z" fill="${c}" ${T(E,7)}/><path d="M86,4 L126,4 L119,104 Q114,138 78,138 L40,138 Q82,120 86,4Z" fill="${c2}"/><path d="M-108,30 L-102,96" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".45"/>
  <rect x="-142" y="-18" width="284" height="30" rx="15" fill="#F2B705" ${T(E,7)}/><path d="M-122,-7 h120" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`+
  (visage?`<g transform="translate(0,62)">${yeux==='ouvert'?[-44,44].map(x=>`<ellipse cx="${x}" cy="0" rx="14" ry="18" fill="${E}"/><circle cx="${x-5}" cy="-7" r="6" fill="#fff"/><circle cx="${x+5}" cy="7" r="3" fill="#fff"/>`).join(''):`<path d="M-60,4 Q-44,-20 -28,4 M28,4 Q44,-20 60,4" fill="none" ${T('#fff',9)}/>`}
  <ellipse cx="-72" cy="24" rx="15" ry="9" fill="#FF8FA3"/><ellipse cx="72" cy="24" rx="15" ry="9" fill="#FF8FA3"/>
  <path d="M-22,14 Q0,20 22,14 Q18,44 0,44 Q-18,44 -22,14Z" fill="#8E2436" ${T(E)}/><path d="M-11,38 Q0,26 11,38 Q0,46 -11,38Z" fill="#F48A8E"/></g>`:'');
}
    return { papa, maman, garcon, fille, marmite, carotte, tomate, champi, poireau };
  })();

  // ---------- Dessin de la feuille ----------
  const W = 794, H = 1123, N = '#2B1A24', COULEURS = ['#E63946', '#F28C28', '#2F9E5B', '#2446B8', '#8A4FBF', '#E0508A', '#128C98'];
  const net = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]).replace(/[\u0000-\u001f\ufffe\uffff]/g, ' ');
  const pose = (x, y, s, c, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${c}</g>`;
  const rayons = (cx, cy, c, n) => { let d = ''; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, b = a + Math.PI / n; d += `M${cx} ${cy}L${[a, b].map(q => `${(cx + 1500 * Math.cos(q)).toFixed()} ${(cy + 1500 * Math.sin(q)).toFixed()}`).join('L')}Z`; } return `<path d="${d}" fill="${c}"/>`; };
  const regle = document.createElement('canvas').getContext('2d');
  function lignes(t, l, s, g) {
    regle.font = `${g} ${s}px Bricolage`; const r = []; let c = '';
    for (const m of t.split(/\s+/)) { const e = c ? c + ' ' + m : m; if (!c || regle.measureText(e).width <= l) c = e; else { r.push(c); c = m; } }
    r.push(c); r.trop = r.some(x => regle.measureText(x).width > l); return r;
  }
  // Texte centré en hauteur sur y. La taille baisse jusqu'à tenir dans la largeur l et en « max » lignes.
  function texte(t, x, y, l, s, { g = 700, c = N, a = 'start', max = 2, h = 1.14, bord = '' } = {}) {
    let r; for (; ; s -= .5) { r = lignes(String(t).trim(), l, s, g); if ((r.length <= max && !r.trop) || s < 9) break; }
    const y0 = y - (r.length - 1) * s * h / 2 + s * .35;
    return `<text font-family="Bricolage, sans-serif" font-weight="${g}" font-size="${s}" fill="${c}" text-anchor="${a}"${bord ? ` stroke="${bord}" stroke-width="${s * .2}" stroke-linejoin="round" paint-order="stroke"` : ''}>${r.map((k, i) => `<tspan x="${x}" y="${(y0 + i * s * h).toFixed(1)}">${net(k)}</tspan>`).join('')}</text>`;
  }
  const plat = (r, x, y, t) => `<svg x="${x - t / 2}" y="${y - t / 2}" width="${t}" height="${t}" viewBox="0 0 200 200">${dessinPlat(r).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`;

  // s = { titre, dates, corvee, jours: [{ nom, num, qui, repas: [{ moment, nom, r, plus: [texte] }] }] }
  // r est la recette, absente pour « Restes » ou « Restaurant » ; plus : deuxième plat et dessert, en petit dessous.
  function dessiner(s) {
    const P = PERSO, n = s.jours.length, pas = Math.min(746 / n, 150), haut = 142 + (746 - pas * n) / 2, k = pas - 9, t = k * .86;
    let d = `<rect width="${W}" height="${H}" fill="#FFC93C"/>${rayons(W / 2, 980, '#FFDB70', 22)}` + texte(s.titre, W / 2, 62, 720, 58, { g: 800, a: 'middle', c: '#E63946', bord: '#fff', max: 1 }) + texte(s.dates, W / 2, s.corvee ? 104 : 110, 700, 23, { a: 'middle', max: 1 }) + (s.corvee ? texte(s.corvee, W / 2, 128, 700, 16.5, { a: 'middle', max: 1 }) : '');
    s.jours.forEach((j, i) => {
      const y = haut + i * pas, m = y + k / 2, c = COULEURS[i % 7], l = 590 / (j.repas.length || 1);
      d += `<rect x="34" y="${y + 4}" width="726" height="${k}" rx="22" fill="${N}"/><rect x="34" y="${y}" width="726" height="${k}" rx="22" fill="#fff" stroke="${N}" stroke-width="3.5"/><path d="M56 ${y}H158V${y + k}H56a22 22 0 0 1-22-22V${y + 22}a22 22 0 0 1 22-22Z" fill="${c}" stroke="${N}" stroke-width="3.5"/>`
        + texte(j.nom, 96, m - (j.qui ? 29 : 14), 112, 21, { g: 800, a: 'middle', c: '#fff', max: 1 }) + texte(j.num, 96, m + (j.qui ? -1 : 16), 100, 31, { g: 800, a: 'middle', c: '#fff', max: 1 })
        + (j.qui ? `<rect x="41" y="${m + 18}" width="110" height="24" rx="12" fill="#fff"/>` + texte(j.qui, 96, m + 30, 98, 16, { g: 800, a: 'middle', c, max: 1 }) : '');
      if (!j.repas.length) d += texte('Rien de prévu', 180, m, 500, 20, { c: '#8B7F86' });
      j.repas.forEach((x, q) => {
        const x0 = 168 + q * l, xt = x0 + (x.r ? t + 10 : 14), seul = j.repas.length === 1;
        if (q) d += `<path d="M${x0 - 2} ${y + 16}V${y + k - 16}" stroke="#E6DCD2" stroke-width="3" stroke-linecap="round"/>`;
        if (x.r) d += plat(x.r, x0 + 4 + t / 2, m, t);
        d += texte(x.moment, xt, m - ((x.plus || []).length ? 35 : 31), 100, 14.5, { c, max: 1, g: 800 }) ;
        const large = x0 + l - xt - 10, p = x.plus || [];
        if (!p.length) d += texte(x.nom, xt, m + 12, large, seul ? 23 : 17.5, { max: seul ? 2 : 3, h: 1.08 });
        else { d += texte(x.nom, xt, m - (p.length > 1 ? 9 : 3), large, seul ? 20 : 15.5, { max: seul ? 1 : 2, h: 1.05 }); p.forEach((t, z) => { d += texte(t, xt, m + (p.length > 1 ? 16 : 27) + z * 16, large, 13.5, { c: '#6A5560', max: 1 }); }); }
      });
    });
    d += pose(150, 966, .62, P.papa({ h: 420 }), -4) + pose(640, 974, .6, P.maman({ h: 420 }), 4) + pose(282, 1030, .52, P.garcon({ h: 400 }), -3) + pose(510, 1030, .52, P.fille({ h: 400 }), 3)
      + `<rect x="-10" y="1082" width="820" height="60" fill="#fff" stroke="${N}" stroke-width="4"/><rect y="1096" width="${W}" height="8" fill="#2446B8"/><rect y="1109" width="${W}" height="4" fill="#F2B705"/>`
      + pose(396, 1036, .52, P.poireau(-74, -62, -16) + P.carotte(74, -46, 18) + P.tomate(38, -24) + P.champi(-22, -44, -6, 1.1) + P.marmite());
    return d;
  }

  // ---------- Image, puis PDF ----------
  const LARGE = 1654, LONG = 2339; // A4 à 200 points par pouce
  let police = null;
  const lirePolice = () => police ||= fetch('polices/bricolage-grotesque-latin-wght-normal.woff2').then(r => { if (!r.ok) throw new Error('police'); return r.arrayBuffer(); }).catch(e => { police = null; throw e; });
  const arbre = e => [e.tagName, Object.fromEntries([...e.attributes].map(a => [a.name, a.value])), e.children.length ? [...e.children].map(arbre) : e.tagName === 'tspan' ? e.textContent : []];
  const auLoin = d => new Promise((oui, non) => { const w = new Worker('js/peintre.js'), fin = (f, x) => { w.terminate(); f(x); }; w.onmessage = e => e.data.r ? fin(oui, e.data.r) : fin(non, new Error(e.data.erreur)); w.onerror = e => fin(non, new Error(e.message || 'worker')); w.postMessage(d); });
  // Une page par semaine donnée. Rend le PDF et les aperçus, larges de « largeur » pixels.
  async function creer(semaines, largeur) {
    const [p] = await Promise.all([lirePolice(), document.fonts.load('700 20px Bricolage'), document.fonts.load('800 20px Bricolage')]);
    const pages = semaines.map(s => arbre(new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" width="${LARGE}" height="${LONG}" viewBox="0 0 ${W} ${H}">${dessiner(s)}</svg>`, 'image/svg+xml').documentElement));
    const demande = { pages, large: LARGE, long: LONG, apercu: Math.min(LARGE, Math.round(largeur * devicePixelRatio)), police: p };
    let r; try { r = await auLoin(demande); } catch (e) { console.warn(e); r = await PEINTRE(demande); }
    return { pdf: enPdf(r.map(x => new Uint8Array(x.jpeg))), images: r.map(x => x.petit) };
  }
  function enPdf(images) {
    const code = new TextEncoder(), bouts = [], places = []; let n = 0;
    const ecrire = d => { if (typeof d === 'string') d = code.encode(d); bouts.push(d); n += d.length; };
    const objet = (...d) => { places.push(n); ecrire(places.length + ' 0 obj\n'); d.forEach(ecrire); ecrire('\nendobj\n'); };
    const pose = 'q 595 0 0 842 0 0 cm /I Do Q', total = 3 + 2 * images.length;
    ecrire('%PDF-1.4\n');
    objet('<</Type/Catalog/Pages 2 0 R>>');
    objet(`<</Type/Pages/Kids[${images.map((_, i) => 4 + 2 * i + ' 0 R').join(' ')}]/Count ${images.length}>>`);
    objet(`<</Length ${pose.length}>>stream\n${pose}\nendstream`);
    images.forEach((x, i) => {
      objet(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${5 + 2 * i} 0 R>>>>/Contents 3 0 R>>`);
      objet(`<</Type/XObject/Subtype/Image/Width ${LARGE}/Height ${LONG}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${x.length}>>stream\n`, x, '\nendstream');
    });
    const table = n;
    ecrire(`xref\n0 ${total + 1}\n0000000000 65535 f \n${places.map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('')}trailer<</Size ${total + 1}/Root 1 0 R>>\nstartxref\n${table}\n%%EOF`);
    return new Blob(bouts, { type: 'application/pdf' });
  }

  // Aperçu à l'écran en WebGL : le mode sombre de Samsung Internet grise tout le reste.
  function apercu(petit) {
    const c = Object.assign(document.createElement('canvas'), { width: petit.width, height: petit.height }), g = c.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true });
    if (!g) { c.getContext('2d').drawImage(petit, 0, 0); return c; }
    const p = g.createProgram(), nuance = (type, code) => { const s = g.createShader(type); g.shaderSource(s, code); g.compileShader(s); g.attachShader(p, s); };
    nuance(g.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}');
    nuance(g.FRAGMENT_SHADER, 'precision highp float;varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}');
    g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, petit);
    for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v);
    g.drawArrays(g.TRIANGLE_STRIP, 0, 4); return c;
  }
  return { creer, apercu };
})();
