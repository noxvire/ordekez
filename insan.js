// Ördekez Kargo — blok insan modeli (oyun + karakter yapıcı ortak)
import * as THREE from './three-uzay.js';

export const SECENEK = {
  sacTip: [['kisa', 'Kısa'], ['kahkul', 'Kâkül'], ['yan', 'Yana taranmış'], ['jole', 'Geriye jöleli'], ['kivircik', 'Kıvırcık'], ['afro', 'Afro'], ['uzun', 'Uzun düz'], ['orta', 'Orta boy dalgalı'], ['dalgali', 'Uzun dalgalı'], ['kahkulUzun', 'Kâküllü uzun'], ['atkuyrugu', 'At kuyruğu'], ['orgu', 'Örgü'], ['ikiOrgu', 'İki örgü'], ['topuz', 'Topuz'], ['ikiTopuz', 'İki topuz'], ['mohikan', 'Mohikan'], ['dazlak', 'Kısa kazıtılmış'], ['kel', 'Kel']],
  sakal: [['yok', 'Yok'], ['biyik', 'Bıyık'], ['palabiyik', 'Pala bıyık'], ['kirli', 'Kirli sakal'], ['sakal', 'Sakal'], ['uzunSakal', 'Uzun sakal'], ['keci', 'Keçi sakalı'], ['cember', 'Bıyık + keçi'], ['favori', 'Favori']],
  goz: [['nokta', 'Nokta'], ['buyuk', 'Büyük'], ['kirpik', 'Kirpikli'], ['yorgun', 'Yorgun'], ['kizgin', 'Kızgın'], ['mutlu', 'Mutlu'], ['kapali', 'Kapalı'], ['sasi', 'Şaşı']],
  agiz: [['duz', 'Düz'], ['gulumse', 'Gülümseyen'], ['sirit', 'Sırıtan'], ['uzgun', 'Üzgün'], ['saskin', 'Şaşkın'], ['dil', 'Dil çıkaran'], ['ruj', 'Ruj']],
  yuzEk: [['yanak', 'Allık'], ['cil', 'Çil'], ['yara', 'Yara izi'], ['ben', 'Ben']],
  ustTip: [['uzunkol', 'Uzun kollu'], ['tisort', 'Tişört'], ['atlet', 'Atlet'], ['vyaka', 'V yaka gömlek'], ['acikGomlek', 'Açık gömlek'], ['gomlek', 'Gömlek'], ['kazak', 'Kazak'], ['balikci', 'Balıkçı yaka'], ['kapusonlu', 'Kapüşonlu'], ['forma', 'Forma'], ['cizgili', 'Çizgili'], ['elbise', 'Elbise']],
  ceket: [['yok', 'Yok'], ['ceket', 'Ceket'], ['takim', 'Takım + kravat'], ['deri', 'Deri ceket'], ['hirka', 'Hırka'], ['yelek', 'Yelek'], ['mont', 'Şişme mont'], ['palto', 'Uzun palto'], ['onluk', 'Önlük'], ['onluk2', 'Mutfak önlüğü']],
  altTip: [['pantolon', 'Pantolon'], ['esofman', 'Eşofman'], ['sort', 'Şort'], ['etek', 'Etek'], ['uzunEtek', 'Uzun etek']],
  ayakTip: [['ayakkabi', 'Ayakkabı'], ['bot', 'Bot'], ['spor', 'Spor ayakkabı'], ['terlik', 'Terlik']],
  sapkaTip: [['yok', 'Yok'], ['kep', 'Kep'], ['tersKep', 'Ters kep'], ['bere', 'Bere'], ['fotr', 'Fötr'], ['kovboy', 'Kovboy'], ['bandana', 'Bandana'], ['asci', 'Aşçı şapkası'], ['tac', 'Taç'], ['kask', 'Kask'], ['parti', 'Parti şapkası'], ['basortu', 'Başörtüsü']],
  gozlukTip: [['yok', 'Yok'], ['normal', 'Gözlük'], ['kalin', 'Kalın çerçeve'], ['yuvarlak', 'Yuvarlak'], ['gunes', 'Güneş gözlüğü'], ['tekGoz', 'Göz bandı']],
  aksesuar: [['kulaklik', 'Kulaklık'], ['atki', 'Atkı'], ['kravat', 'Kravat'], ['papyon', 'Papyon'], ['kolye', 'Kolye'], ['hacKolye', 'Haç kolye'], ['zincir', 'Zincir'], ['yuzuk', 'Yüzük'], ['kupe', 'Küpe'], ['dovme', 'Dikenli kol dövmesi'], ['maske', 'Maske'], ['kediKulak', 'Kedi kulağı'], ['canta', 'Sırt çantası'], ['belCanta', 'Bel çantası'], ['saat', 'Kol saati'], ['baston', 'Baston'], ['telefon', 'Elde telefon'], ['kahve', 'Elde kahve']],
};
export const VARSAYILAN = { ten: '#e8b890', sac: '#2a1a10', sacTip: 'kisa', ust: '#3a5a8a', ust2: '#e8e0d0', ustTip: 'uzunkol', ceket: 'yok', ceketRenk: '#5a4a3a', alt: '#2a2a3a', altTip: 'pantolon', ayak: '#1a1a1a', ayakTip: 'ayakkabi', sakal: 'yok', goz: 'nokta', gozRenk: '#111111', agiz: 'duz', yuzEk: [], sapkaTip: 'yok', sapkaRenk: '#3a3a3a', gozlukTip: 'yok', gozlukRenk: '#2a2a2a', aks: [], aksRenk: '#c83a2a', boy: 1, kilo: 1 };

// eski kısa yazımları (biyik, hirka, yelek, sapka…) yeni şemaya çevirir ve siler, böylece düzenlenebilir
export function cfgCoz(c0 = {}) {
  const c = Object.assign({}, c0), o = Object.assign({}, VARSAYILAN, c); o.aks = [...(c.aks || [])]; o.yuzEk = [...(c.yuzEk || [])];
  const renk = v => typeof v === 'string' && v[0] === '#';
  if (c.uzunSac && !c.sacTip) o.sacTip = 'uzun';
  if (c.biyik && !c.sakal) o.sakal = 'biyik';
  if (c.etek && !c.altTip) { o.altTip = 'etek'; if (renk(c.etek)) o.alt = c.etek; }
  if (renk(c.hirka) && (!c.ceket || renk(c.ceket))) { o.ceket = 'hirka'; o.ceketRenk = c.hirka; }
  if (renk(c.yelek) && (!c.ceket || renk(c.ceket))) { o.ceket = 'yelek'; o.ceketRenk = c.yelek; }
  if (renk(c.sapka) && !c.sapkaTip) { o.sapkaTip = 'kep'; o.sapkaRenk = c.sapka; }
  if (renk(c.basortu) && !c.sapkaTip) { o.sapkaTip = 'basortu'; o.sapkaRenk = c.basortu; }
  if (renk(c.gozluk) && !c.gozlukTip) { o.gozlukTip = 'normal'; o.gozlukRenk = c.gozluk; }
  if (c.onluk && (!c.ceket || renk(c.ceket))) { o.ceket = 'onluk'; o.ceketRenk = renk(c.onluk) ? c.onluk : '#f4f4ee'; }
  if (c.baston && !o.aks.includes('baston')) o.aks.push('baston');
  if (c.kulaklik && !o.aks.includes('kulaklik')) { o.aks.push('kulaklik'); if (renk(c.kulaklik)) o.aksRenk = c.kulaklik; }
  if (renk(o.ceket)) o.ceket = 'ceket';
  for (const k of ['uzunSac', 'biyik', 'etek', 'hirka', 'yelek', 'sapka', 'basortu', 'gozluk', 'onluk', 'baston', 'kulaklik']) delete o[k];
  return o;
}

// piksel dokular (saç teli, kumaş)
const DOKU = {};
function renkDoku(hex, tur, hl) { const key = hex + tur + (hl || ''); if (DOKU[key]) return DOKU[key]; const N = 8, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), b = new THREE.Color(hex), h = {}; b.getHSL(h);
  let s = 7; for (const ch of key) s = (s * 31 + ch.charCodeAt(0)) | 0; const r = () => ((s = (Math.imul(s, 1103515245) + 12345) | 0) >>> 0) / 4294967296;
  for (let x = 0; x < N; x++) { const ser = (r() - .5) * (tur === 'sac' ? .12 : .03); for (let y = 0; y < N; y++) { const v = tur === 'sac' ? ser + (r() - .5) * .07 : (r() - .5) * .03; const cc = new THREE.Color().setHSL(h.h, h.s, Math.max(0, Math.min(1, h.l + v))); g.fillStyle = hl && r() < .3 ? hl : '#' + cc.getHexString(); g.fillRect(x, y, 1, 1); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; return DOKU[key] = t; }
function dokuAl(src) { if (DOKU[src]) return DOKU[src]; const t = new THREE.TextureLoader().load(src); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; return DOKU[src] = t; }
function shade(hex, a) { const c = new THREE.Color(hex), h = {}; c.getHSL(h); c.setHSL(h.h, h.s, Math.max(0, Math.min(1, h.l + a))); return '#' + c.getHexString(); }

export function insan(cfg0 = {}) {
  const c = cfgCoz(cfg0), g = new THREE.Group(), govde = new THREE.Group(); g.add(govde);
  const MC = {}, M = (col, tur) => { const key = col + (tur || ''); return MC[key] || (MC[key] = new THREE.MeshStandardMaterial(tur ? { color: '#ffffff', map: renkDoku(col, tur, tur === 'sac' ? c.sac2 : null), roughness: .9 } : { color: col, roughness: .9 })); };
  const ten = M(c.ten), ust = M(c.ust, 'kumas'), alt = M(c.alt, 'kumas'), ayak = M(c.ayak), sac = M(c.sac, 'sac');
  const k = (w, h, d, x, y, z, m, p = govde) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; p.add(b); return b; };
  const pv = (x, y) => { const p = new THREE.Group(); p.position.set(x, y, 0); govde.add(p); return p; };
  const W = Math.max(.8, Math.min(1.4, c.kilo || 1)), BY = Math.max(.82, Math.min(1.18, c.boy || 1)), aks = c.aks || [], AR = c.aksRenk || '#c83a2a', am = M(AR);
  // bacaklar + ayakkabı
  const sort = c.altTip === 'sort', bL = pv(-.11 * W, .86), bR = pv(.11 * W, .86);
  for (const b of [bL, bR]) { if (sort) { k(.19 * W, .34, .21, 0, -.17, 0, alt, b); k(.15, .44, .17, 0, -.56, 0, ten, b); } else k(.18 * W, .78, .2, 0, -.39, 0, alt, b);
    if (c.altTip === 'esofman') k(.02, .7, .21, (b === bL ? -1 : 1) * .09 * W, -.38, 0, M('#f4f4f4'), b);
    const at = c.ayakTip; if (at === 'bot') k(.21, .26, .3, 0, -.74, .04, ayak, b); else if (at === 'spor') { k(.21, .11, .3, 0, -.8, .05, M('#f4f4f4'), b); k(.21, .03, .31, 0, -.84, .05, ayak, b); } else if (at === 'terlik') { k(.21, .04, .3, 0, -.84, .05, ayak, b); k(.15, .08, .2, 0, -.78, .02, ten, b); } else k(.2, .1, .28, 0, -.8, .04, ayak, b); }
  // gövde
  const uw = .46 * W, ud = .26 * Math.min(1.25, W), u2 = M(c.ust2 || '#e8e0d0', 'kumas'), on = ud / 2, ut = c.ustTip;
  k(uw, .66, ud, 0, 1.2, 0, ust);
  if (ut === 'gomlek') { k(.16, .08, .04, -.06, 1.5, on + .01, u2); k(.16, .08, .04, .06, 1.5, on + .01, u2); for (let i = 0; i < 3; i++) k(.03, .03, .02, 0, 1.4 - i * .15, on + .01, u2); }
  if (ut === 'vyaka') { k(.14, .16, .02, 0, 1.46, on + .005, ten); k(.08, .1, .02, 0, 1.33, on + .005, ten); k(.1, .06, .05, -.1, 1.52, on - .005, ust); k(.1, .06, .05, .1, 1.52, on - .005, ust); }
  if (ut === 'kazak') { k(uw + .02, .08, ud + .02, 0, .9, 0, ust); k(.24, .08, .2, 0, 1.53, 0, ust); }
  if (ut === 'balikci') k(.24, .14, .22, 0, 1.56, 0, ust);
  if (ut === 'kapusonlu') { k(.36, .3, .1, 0, 1.6, -.16, ust); k(.24, .14, .04, 0, 1.05, on + .01, ust); }
  if (ut === 'forma') { k(.2, .2, .02, 0, 1.24, on + .005, u2); }
  if (ut === 'cizgili') for (let i = 0; i < 4; i++) k(uw + .005, .05, ud + .005, 0, .98 + i * .15, 0, u2);
  if (ut === 'atlet') k(.26, .14, .02, 0, 1.46, on + .002, ten);
  if (ut === 'acikGomlek') { k(.18, .64, .02, 0, 1.2, on + .003, ten); k(.09, .1, .05, -.11, 1.5, on + .005, ust); k(.09, .1, .05, .11, 1.5, on + .005, ust); k(.025, .62, .03, -.095, 1.2, on + .008, M(shade(c.ust, -.12))); k(.025, .62, .03, .095, 1.2, on + .008, M(shade(c.ust, -.12))); }
  if (c.altTip === 'etek' || c.altTip === 'uzunEtek' || ut === 'elbise') { const L = c.altTip === 'uzunEtek' ? .82 : .56, renk = ut === 'elbise' ? ust : alt; k(.5 * W, L, .32 * Math.min(1.2, W), 0, .9 - L / 2, 0, renk); }
  const ck = c.ceket, CR = c.ceketRenk || '#5a4a3a', cm = ck === 'deri' ? new THREE.MeshStandardMaterial({ color: CR, roughness: .35, metalness: .15 }) : M(CR, 'kumas');
  if (ck === 'yelek') { k(uw + .02, .52, ud + .02, 0, 1.24, -.005, cm); k(.16, .5, .02, 0, 1.24, on + .012, ust); }
  else if (ck === 'onluk' || ck === 'onluk2') { k(.4 * W, ck === 'onluk' ? .72 : .5, .02, 0, ck === 'onluk' ? 1.0 : .9, on + .02, cm); if (ck === 'onluk2') k(.22, .22, .02, 0, 1.36, on + .02, cm); }
  else if (ck && ck !== 'yok') { const kal = ck === 'mont' ? .07 : .03; k(uw + kal, .66 + (ck === 'mont' ? .04 : 0), ud + kal, 0, 1.2, -.01, cm);
    if (ck === 'mont') for (let i = 0; i < 3; i++) k(uw + kal + .01, .02, ud + kal + .01, 0, 1.0 + i * .18, -.01, M(shade(CR, -.12)));
    k(ck === 'takim' ? .16 : .12, .62, .02, 0, 1.2, on + kal / 2 + .005, ck === 'takim' ? u2 : ust);
    if (ck === 'takim') { k(.06, .44, .02, 0, 1.28, on + kal / 2 + .012, am); k(.08, .06, .02, 0, 1.5, on + kal / 2 + .012, am); }
    if (ck === 'palto') k(uw + .04, .5, ud + .04, 0, .72, -.01, cm);
    if (ck === 'deri') { k(.08, .12, .02, -.1, 1.48, on + .03, M(shade(CR, -.1))); k(.08, .12, .02, .1, 1.48, on + .03, M(shade(CR, -.1))); } }
  // kollar
  const ceketKol = ck && !['yok', 'yelek', 'onluk', 'onluk2'].includes(ck), kolM = ceketKol ? cm : ust, kisaKol = !ceketKol && (ut === 'tisort' || ut === 'forma'), kolsuz = !ceketKol && ut === 'atlet', mk = ck === 'mont' ? .04 : 0;
  const kL = pv(-(uw / 2 + .08 + mk / 2), 1.5), kR = pv(uw / 2 + .08 + mk / 2, 1.5);
  for (const kk of [kL, kR]) { if (kolsuz) k(.12, .62, .14, 0, -.3, 0, ten, kk); else if (kisaKol) { k(.13, .26, .15, 0, -.12, 0, kolM, kk); k(.11, .36, .13, 0, -.43, 0, ten, kk); } else k(.13 + mk, .62, .15 + mk, 0, -.3, 0, kolM, kk); k(.12, .12, .13, 0, -.66, 0, ten, kk); }
  if (aks.includes('dovme')) { const dm = M('#16141a'), kr = M('#a8302a');
    const halka = (y, w) => { k(w, .03, w + .02, 0, y, 0, dm, kL); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; k(.012, .05, .012, Math.cos(a) * (w / 2 + .006), y + (i % 2 ? .015 : -.015), Math.sin(a) * (w / 2 + .016), dm, kL); } };
    if (kolsuz) halka(-.12, .125); if (kolsuz || kisaKol) halka(-.5, .115); k(.06, .05, .005, .0, -.66, .066, kr, kL); }
  if (aks.includes('saat')) k(.135, .05, .145, 0, -.56, 0, M('#d8b040'), kL);
  if (aks.includes('yuzuk')) { const ym = new THREE.MeshStandardMaterial({ color: '#c8c8d0', roughness: .3, metalness: .7 }); for (const kk of [kL, kR]) k(.13, .03, .14, 0, -.7, 0, ym, kk); }
  if (aks.includes('telefon')) { k(.08, .14, .02, 0, -.72, .08, M('#1a1a1a'), kR); k(.06, .11, .005, 0, -.72, .092, new THREE.MeshBasicMaterial({ color: '#7ac8ff' }), kR); }
  if (aks.includes('kahve')) { k(.08, .12, .08, 0, -.75, .07, M('#f4f0e8'), kR); k(.085, .04, .085, 0, -.7, .07, M('#6a4a2a'), kR); }
  if (aks.includes('baston')) k(.04, .92, .04, 0, -1.0, .06, M('#5a3a20'), kR);
  // kafa
  const bas = new THREE.Group(); bas.position.y = 1.56; govde.add(bas);
  k(.1, .08, .1, 0, .02, 0, ten, bas); k(.32, .34, .3, 0, .22, 0, ten, bas);
  const STP = c.sapkaTip, ortu = STP === 'basortu', kapali = STP && STP !== 'yok' && !['bandana', 'tac', 'parti'].includes(STP), st = c.sacTip; let sacUst = .41;
  // saç: kafayı saran ince kabuk + tipe göre parçalar (şapka varsa üst hacim kısılır, başörtüsünde saç gizlenir)
  if (!ortu && st !== 'kel') {
    if (st === 'dazlak') { k(.33, .02, .31, 0, .4, 0, sac, bas); k(.33, .22, .02, 0, .27, -.155, sac, bas); for (const x of [-1, 1]) k(.01, .12, .18, x * .162, .32, -.05, sac, bas); }
    else if (st === 'mohikan') { k(.33, .02, .31, 0, .4, 0, M(shade(c.sac, .1)), bas); if (!kapali) { k(.08, .16, .34, 0, .48, -.01, sac, bas); sacUst = .56; } }
    else {
      const hacim = kapali ? 0 : ({ kivircik: .08, afro: .16, dalgali: .04, orta: .05, kahkulUzun: .02 }[st] || 0);
      const tw = .36 + hacim, th = .07 + hacim * .6; k(tw, th, .34 + hacim, 0, .38 + th / 2, -.01, sac, bas); sacUst = .38 + th;
      k(tw, .3, .05 + hacim * .4, 0, .25, -.17 - hacim * .2, sac, bas); // ense
      for (const x of [-1, 1]) k(.03 + hacim * .4, .14, .22, x * (.175 + hacim * .2), .32, -.04, sac, bas); // şakaklar
      if (['kisa', 'kivircik', 'afro'].includes(st) && !kapali) k(.3, .035, .03, 0, .385, .158, sac, bas);
      if (st === 'kahkul' || st === 'kahkulUzun') k(.34, .08, .03, 0, .36, .162, sac, bas);
      if (st === 'yan') { k(.24, .06, .03, -.05, .37, .162, sac, bas); k(.07, .1, .03, -.14, .34, .162, sac, bas); }
      if (st === 'jole') k(.34, .025, .03, 0, .395, .155, M(shade(c.sac, .14)), bas);
      if ((st === 'kivircik' || st === 'afro') && !kapali) for (const x of [-1, 1]) k(.05 + hacim * .3, .2, .26 + hacim * .4, x * (.18 + hacim * .35), .32, -.03, sac, bas);
      if (st === 'uzun' || st === 'dalgali' || st === 'kahkulUzun') { const d = st === 'dalgali' ? .05 : .02; k(.38 + d, .6, .06 + d, 0, .06, -.175 - d / 2, sac, bas); for (const x of [-1, 1]) { k(.04 + d / 2, .48, .24, x * (.18 + d / 3), .13, -.03, sac, bas); k(.05 + d / 2, .3, .12, x * (.19 + d / 3), -.2, .02, sac, bas); } if (st === 'dalgali') for (const x of [-1, 1]) k(.06, .1, .12, x * .22, -.34, .02, sac, bas); }
      if (st === 'orta') { k(.4, .4, .09, 0, .16, -.19, sac, bas); k(.3, .06, .03, 0, .39, .16, sac, bas); k(.1, .07, .03, .1, .35, .162, sac, bas); for (const x of [-1, 1]) { k(.05, .26, .2, x * .2, .25, -.07, sac, bas); k(.06, .12, .12, x * .2, .08, -.12, sac, bas); } }
      if (st === 'atkuyrugu') { k(.1, .1, .1, 0, .36, -.21, sac, bas); k(.08, .34, .08, 0, .15, -.24, sac, bas); }
      if (st === 'orgu') for (let i = 0; i < 5; i++) k(.08 - i * .006, .08, .08, 0, .28 - i * .085, -.22, i % 2 ? M(shade(c.sac, -.08)) : sac, bas);
      if (st === 'ikiOrgu') for (const x of [-1, 1]) for (let i = 0; i < 4; i++) k(.07, .08, .07, x * .2, .14 - i * .085, -.02, i % 2 ? M(shade(c.sac, -.08)) : sac, bas);
      if (st === 'topuz' && !kapali) { k(.16, .14, .16, 0, sacUst + .06, -.06, sac, bas); sacUst += .12; }
      if (st === 'ikiTopuz' && !kapali) for (const x of [-1, 1]) k(.12, .12, .12, x * .14, sacUst + .03, -.04, sac, bas);
    } }
  // yüz: resim varsa kafanın önüne doku olarak giydirilir, yoksa bloklarla çizilir
  const gzM = M(c.gozRenk || '#111'), gy = .25, gz = .155, yuzEk = c.yuzEk || [];
  if (c.yuzResim) { const y = new THREE.Mesh(new THREE.PlaneGeometry(.32, .34), new THREE.MeshStandardMaterial({ map: dokuAl(c.yuzResim), roughness: .9 })); y.position.set(0, .22, .1505); bas.add(y); }
  else {
    const G = c.goz;
    if (G === 'kirpik') { for (const x of [-1, 1]) { k(.07, .045, .02, x * .072, gy - .005, gz, M('#f8f4f0'), bas); k(.034, .045, .02, x * .068, gy - .005, gz + .004, gzM, bas); k(.012, .012, .02, x * .062, gy + .006, gz + .008, M('#ffffff'), bas); k(.08, .014, .02, x * .074, gy + .024, gz + .006, M('#1a1210'), bas); k(.018, .014, .02, x * .118, gy + .032, gz + .006, M('#1a1210'), bas); } }
    else if (G === 'buyuk') { k(.08, .08, .02, -.075, gy, gz, M('#ffffff'), bas); k(.08, .08, .02, .075, gy, gz, M('#ffffff'), bas); k(.045, .05, .02, -.07, gy - .005, gz + .005, gzM, bas); k(.045, .05, .02, .07, gy - .005, gz + .005, gzM, bas); }
    else if (G === 'yorgun') { for (const x of [-1, 1]) { k(.06, .03, .02, x * .07, gy - .01, gz, gzM, bas); k(.07, .02, .02, x * .07, gy + .02, gz + .002, M(shade(c.ten, -.25)), bas); } }
    else if (G === 'mutlu' || G === 'kapali') { k(.06, .02, .02, -.07, gy, gz, gzM, bas); k(.06, .02, .02, .07, gy, gz, gzM, bas); }
    else if (G === 'sasi') { k(.05, .05, .02, -.05, gy, gz, gzM, bas); k(.05, .05, .02, .05, gy, gz, gzM, bas); }
    else { k(.05, .05, .02, -.07, gy, gz, gzM, bas); k(.05, .05, .02, .07, gy, gz, gzM, bas); }
    if (G === 'kizgin') { const r = k(.08, .025, .02, -.07, gy + .05, gz, sac, bas); r.rotation.z = -.35; const l = k(.08, .025, .02, .07, gy + .05, gz, sac, bas); l.rotation.z = .35; }
    else if (G === 'kirpik') { const kz = M(shade(c.sac, -.05)); for (const x of [-1, 1]) { const b = k(.07, .012, .02, x * .075, gy + .06, gz, kz, bas); b.rotation.z = x * -.12; } }
    else { k(.07, .02, .02, -.07, gy + .055, gz, sac, bas); k(.07, .02, .02, .07, gy + .055, gz, sac, bas); }
    const A = c.agiz, dudak = M(A === 'ruj' ? '#c8283a' : '#' + new THREE.Color(c.ten).lerp(new THREE.Color('#b04a4a'), .55).getHexString());
    if (A === 'gulumse') { k(.07, .016, .02, 0, .135, gz, dudak, bas); k(.016, .016, .02, -.042, .143, gz, dudak, bas); k(.016, .016, .02, .042, .143, gz, dudak, bas); }
    else if (A === 'sirit') { k(.14, .05, .02, 0, .13, gz, M('#3a1a1a'), bas); k(.12, .02, .021, 0, .145, gz, M('#f4f4f4'), bas); }
    else if (A === 'uzgun') { k(.1, .025, .02, 0, .14, gz, dudak, bas); k(.025, .025, .02, -.06, .125, gz, dudak, bas); k(.025, .025, .02, .06, .125, gz, dudak, bas); }
    else if (A === 'saskin') k(.05, .05, .02, 0, .13, gz, M('#3a1a1a'), bas);
    else if (A === 'dil') { k(.1, .025, .02, 0, .14, gz, dudak, bas); k(.05, .05, .02, .02, .11, gz + .004, M('#e86a7a'), bas); }
    else if (A === 'ruj') k(.09, .035, .02, 0, .135, gz, dudak, bas);
    else k(.1, .025, .02, 0, .13, gz, dudak, bas);
    if (yuzEk.includes('yanak')) { const yc = new THREE.Color(c.ten).lerp(new THREE.Color('#ff8a9a'), .35); for (const x of [-1, 1]) k(.045, .022, .02, x * .105, .185, gz - .003, M('#' + yc.getHexString()), bas); }
    if (yuzEk.includes('cil')) for (const [x, y] of [[-.1, .2], [-.12, .18], [-.08, .185], [.1, .2], [.12, .18], [.08, .185]]) k(.012, .012, .02, x, y, gz, M(shade(c.ten, -.25)), bas);
    if (yuzEk.includes('ben')) k(.015, .015, .02, .07, .16, gz + .002, M('#3a2010'), bas);
  }
  if (yuzEk.includes('yara')) { const y = k(.015, .1, .02, -.08, .26, .158, M(shade(c.ten, -.3)), bas); y.rotation.z = .5; }
  // sakal
  const sk = c.yuzResim ? 'yok' : c.sakal;
  if (['biyik', 'sakal', 'uzunSakal', 'cember'].includes(sk)) k(.16, .04, .02, 0, .165, .16, sac, bas);
  if (sk === 'palabiyik') { k(.2, .045, .025, 0, .165, .16, sac, bas); k(.04, .07, .025, -.1, .14, .16, sac, bas); k(.04, .07, .025, .1, .14, .16, sac, bas); }
  if (sk === 'kirli') k(.32, .14, .02, 0, .1, .152, M(shade(c.ten, -.18)), bas);
  if (sk === 'sakal' || sk === 'uzunSakal') { k(.34, .16, .06, 0, .08, .13, sac, bas); k(.05, .22, .26, -.165, .16, 0, sac, bas); k(.05, .22, .26, .165, .16, 0, sac, bas); if (sk === 'uzunSakal') k(.26, .2, .08, 0, -.07, .12, sac, bas); }
  if (sk === 'keci' || sk === 'cember') k(.08, .1, .04, 0, .06, .15, sac, bas);
  if (sk === 'cember') { k(.025, .08, .025, -.07, .12, .155, sac, bas); k(.025, .08, .025, .07, .12, .155, sac, bas); }
  if (sk === 'favori') { k(.03, .14, .1, -.165, .26, .07, sac, bas); k(.03, .14, .1, .165, .26, .07, sac, bas); }
  // gözlük
  const GT = c.gozlukTip;
  if (GT && GT !== 'yok') { const gm = M(c.gozlukRenk || '#2a2a2a');
    if (GT === 'tekGoz') { k(.09, .08, .02, .075, gy, .168, M('#111'), bas); const ip = k(.36, .015, .02, 0, gy + .03, .165, M('#111'), bas); ip.rotation.z = -.25; }
    else { if (GT === 'gunes') { k(.11, .07, .02, -.075, gy, .168, M('#0a0a0e'), bas); k(.11, .07, .02, .075, gy, .168, M('#0a0a0e'), bas); }
      else { const w2 = GT === 'yuvarlak' ? .085 : .1, t = GT === 'kalin' ? .03 : .015; for (const x of [-.075, .075]) { k(w2, t, .02, x, gy + .04, .168, gm, bas); k(w2, t, .02, x, gy - .04, .168, gm, bas); k(t, .08, .02, x - w2 / 2, gy, .168, gm, bas); k(t, .08, .02, x + w2 / 2, gy, .168, gm, bas); } }
      k(.05, .02, .02, 0, gy + .01, .168, gm, bas); k(.02, .02, .3, -.17, gy + .01, .02, gm, bas); k(.02, .02, .3, .17, gy + .01, .02, gm, bas); } }
  // şapkalar
  const SR = c.sapkaRenk || '#3a3a3a', sm = M(SR, 'kumas'), hy = .39;
  if (STP === 'kep' || STP === 'tersKep') { k(.37, .13, .35, 0, hy + .06, -.005, sm, bas); k(.34, .03, .17, 0, hy + .01, STP === 'kep' ? .23 : -.24, sm, bas); k(.05, .03, .05, 0, hy + .135, -.005, M(shade(SR, -.15)), bas); }
  if (STP === 'bere') { k(.38, .17, .36, 0, hy + .07, -.01, sm, bas); k(.39, .06, .37, 0, hy - .02, -.01, M(shade(SR, -.15), 'kumas'), bas); k(.08, .06, .08, 0, hy + .18, -.01, M(shade(SR, .15)), bas); }
  if (STP === 'fotr') { k(.5, .03, .5, 0, hy + .03, 0, sm, bas); k(.34, .16, .32, 0, hy + .13, 0, sm, bas); k(.35, .04, .33, 0, hy + .07, 0, M('#1a1a1a'), bas); }
  if (STP === 'kovboy') { k(.62, .03, .5, 0, hy + .03, 0, sm, bas); for (const x of [-1, 1]) { const r = k(.12, .03, .5, x * .32, hy + .07, 0, sm, bas); r.rotation.z = x * .5; } k(.32, .17, .3, 0, hy + .13, 0, sm, bas); k(.33, .03, .31, 0, hy + .07, 0, M('#5a3a20'), bas); }
  if (STP === 'bandana') { k(.44, .09, .42, 0, sacUst - .03, -.01, sm, bas); k(.35, .06, .03, 0, .37, .168, sm, bas); k(.08, .08, .04, 0, sacUst - .04, -.19, sm, bas); }
  if (STP === 'asci') { k(.34, .08, .32, 0, hy + .03, 0, M('#f8f8f4'), bas); k(.4, .22, .38, 0, hy + .18, 0, M('#ffffff'), bas); }
  if (STP === 'tac') { const tm = new THREE.MeshStandardMaterial({ color: '#e8c040', roughness: .3, metalness: .6 }); k(.3, .06, .28, 0, sacUst + .02, 0, tm, bas); for (const [x, z] of [[-.12, .12], [0, .12], [.12, .12], [-.12, -.12], [.12, -.12]]) k(.05, .08, .05, x, sacUst + .09, z, tm, bas); }
  if (STP === 'kask') { k(.4, .2, .38, 0, hy + .06, -.01, new THREE.MeshStandardMaterial({ color: SR, roughness: .4 }), bas); k(.42, .03, .1, 0, hy - .03, .2, M(shade(SR, -.15)), bas); }
  if (STP === 'parti') { const p = new THREE.Mesh(new THREE.ConeGeometry(.1, .3, 8), M(SR)); p.position.set(.05, sacUst + .14, 0); p.rotation.z = -.2; bas.add(p); }
  if (STP === 'basortu') { k(.38, .2, .34, 0, .4, -.03, sm, bas); k(.06, .36, .32, -.19, .22, -.03, sm, bas); k(.06, .36, .32, .19, .22, -.03, sm, bas); k(.38, .34, .08, 0, .23, -.17, sm, bas); k(.3, .08, .26, 0, .04, -.01, sm, bas); k(.36, .2, .1, 0, -.04, -.1, sm, bas); }
  // aksesuarlar (kafa)
  if (aks.includes('kulaklik')) { k(.38, .04, .06, 0, Math.max(.47, sacUst + .03), -.01, am, bas); k(.06, .12, .12, -.2, .25, 0, am, bas); k(.06, .12, .12, .2, .25, 0, am, bas); }
  if (aks.includes('kediKulak')) for (const x of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.06, .12, 4), am); e.position.set(x * .11, sacUst + .05, 0); e.rotation.y = Math.PI / 4; bas.add(e); }
  if (aks.includes('kupe')) for (const x of [-1, 1]) k(.025, .04, .025, x * .17, .15, .02, M(c.kupeRenk || '#e8c040'), bas);
  if (aks.includes('maske')) k(.3, .12, .02, 0, .13, .163, M(AR === '#c83a2a' ? '#a8d8e8' : AR), bas);
  // aksesuarlar (gövde)
  if (aks.includes('atki')) { k(.34, .1, .32, 0, 1.5, 0, am); k(.1, .3, .04, .08, 1.32, on + .03, am); }
  if (aks.includes('kravat') && ck !== 'takim') { k(.06, .44, .02, 0, 1.28, on + .012, am); k(.08, .06, .02, 0, 1.5, on + .012, am); }
  if (aks.includes('papyon')) { k(.06, .05, .03, -.04, 1.5, on + .015, am); k(.06, .05, .03, .04, 1.5, on + .015, am); k(.025, .03, .035, 0, 1.5, on + .015, M(shade(AR, -.2))); }
  if (aks.includes('hacKolye') || aks.includes('zincir')) { const zm = new THREE.MeshStandardMaterial({ color: '#c8c8d0', roughness: .3, metalness: .7 }); k(.02, .2, .02, -.06, 1.43, on + .012, zm); k(.02, .2, .02, .06, 1.43, on + .012, zm); k(.1, .02, .02, 0, 1.33, on + .012, zm); if (aks.includes('hacKolye')) { const hm = M('#e8d8b0'); k(.025, .09, .02, 0, 1.27, on + .014, hm); k(.07, .02, .02, 0, 1.29, on + .014, hm); } }
  if (aks.includes('kolye')) { k(.18, .015, .02, 0, 1.46, on + .01, M('#e8c040')); k(.04, .05, .02, 0, 1.42, on + .012, M('#e8c040')); }
  if (aks.includes('canta')) { k(.34 * W, .42, .14, 0, 1.18, -on - .07, am); k(.04, .5, .03, -.12, 1.25, on + .01, M(shade(AR, -.3))); k(.04, .5, .03, .12, 1.25, on + .01, M(shade(AR, -.3))); }
  if (aks.includes('belCanta')) { k(.26, .1, .08, 0, .92, on + .04, am); k(uw + .01, .03, ud + .01, 0, .93, 0, M(shade(AR, -.3))); }
  govde.scale.set(1, BY, 1);
  let t = Math.random() * 9;
  return { g, bas, cfg: c, boy: 2.0 * BY, update(dt, s = {}) { t += dt; const y = s.yuru || 0; bL.rotation.x = Math.sin(t * 7) * .5 * y; bR.rotation.x = -Math.sin(t * 7) * .5 * y; kL.rotation.x = -Math.sin(t * 7) * .5 * y + (s.konus ? Math.sin(t * 5) * .15 : 0); kR.rotation.x = Math.sin(t * 7) * .5 * y + (s.el ? -1.6 + Math.sin(t * 9) * .2 : 0); bas.rotation.x = s.konus ? Math.sin(t * 11) * .04 : Math.sin(t * 1.3) * .03; bas.rotation.y = Math.sin(t * .7) * .12; } };
}

// Supabase'deki kayıtlı karakterler (karakter yapıcıdan)
export const SB_URL = 'https://servvglgsudtjouqknvx.supabase.co', SB_KEY = 'sb_publishable_LGSMfulqXck-aU3N37Fc0g_zeJQ239J';
export async function karakterleriGetir() {
  let liste = []; try { liste = JSON.parse(localStorage.getItem('kg_karakterler') || '[]'); } catch (e) {}
  try { const r = await fetch(`${SB_URL}/rest/v1/rpc/kg_karakter_liste`, { method: 'POST', headers: { apikey: SB_KEY, 'Content-Type': 'application/json' }, body: '{}' }); if (r.ok) { const d = await r.json(); if (Array.isArray(d)) { const m = new Map(liste.map(x => [x.kod, x])); for (const x of d) m.set(x.kod, x); liste = [...m.values()]; } } } catch (e) {}
  return liste;
}
