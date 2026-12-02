// Ördekez Kargo — blok insan modeli (oyun + karakter yapıcı ortak)
// cfg: ten, sac, sacTip, ust, ustTip, ceket, alt, altTip, ayak, sakal, goz, gozRenk, agiz, kas,
//      sapka, sapkaTip, basortu, gozluk, gozlukTip, kulaklik, atki, canta, baston, onluk, yelek, boy, kilo
// eski anahtarlar da çalışır: uzunSac, biyik, etek, hirka
import * as THREE from './three-uzay.js';

export const SECENEK = {
  sacTip: [['kisa', 'Kısa'], ['uzun', 'Uzun'], ['dalgali', 'Uzun dalgalı'], ['atkuyrugu', 'At kuyruğu'], ['topuz', 'Topuz'], ['kivircik', 'Kıvırcık'], ['yan', 'Yana taranmış'], ['mohikan', 'Mohikan'], ['kel', 'Kel']],
  sakal: [['yok', 'Yok'], ['biyik', 'Bıyık'], ['kirli', 'Kirli sakal'], ['sakal', 'Sakal'], ['keci', 'Keçi sakalı']],
  goz: [['nokta', 'Nokta'], ['buyuk', 'Büyük'], ['yorgun', 'Yorgun'], ['kizgin', 'Kızgın'], ['mutlu', 'Mutlu']],
  agiz: [['duz', 'Düz'], ['gulumse', 'Gülümseyen'], ['uzgun', 'Üzgün'], ['saskin', 'Şaşkın']],
  ustTip: [['uzunkol', 'Uzun kollu'], ['tisort', 'Tişört'], ['vyaka', 'V yaka gömlek'], ['gomlek', 'Gömlek'], ['kazak', 'Kazak'], ['kapusonlu', 'Kapüşonlu'], ['elbise', 'Elbise']],
  ceket: [['yok', 'Yok'], ['ceket', 'Ceket'], ['hirka', 'Hırka'], ['yelek', 'Yelek'], ['palto', 'Uzun palto']],
  altTip: [['pantolon', 'Pantolon'], ['sort', 'Şort'], ['etek', 'Etek'], ['uzunEtek', 'Uzun etek']],
  sapkaTip: [['yok', 'Yok'], ['kep', 'Kep'], ['bere', 'Bere'], ['fotr', 'Fötr'], ['basortu', 'Başörtüsü']],
  gozlukTip: [['yok', 'Yok'], ['normal', 'Gözlük'], ['gunes', 'Güneş gözlüğü'], ['yuvarlak', 'Yuvarlak']],
  aksesuar: [['kulaklik', 'Kulaklık'], ['atki', 'Atkı'], ['canta', 'Sırt çantası'], ['baston', 'Baston'], ['onluk', 'Önlük']],
};
export const VARSAYILAN = { ten: '#e8b890', sac: '#2a1a10', sacTip: 'kisa', ust: '#3a5a8a', ustTip: 'uzunkol', ceket: 'yok', ceketRenk: '#5a4a3a', alt: '#2a2a3a', altTip: 'pantolon', ayak: '#1a1a1a', sakal: 'yok', goz: 'nokta', gozRenk: '#111111', agiz: 'duz', sapkaTip: 'yok', sapkaRenk: '#3a3a3a', gozlukTip: 'yok', gozlukRenk: '#2a2a2a', aksRenk: '#c83a2a', boy: 1, kilo: 1 };

// eski kısa yazımları yeni şemaya çevir
export function cfgCoz(c = {}) {
  const o = Object.assign({}, VARSAYILAN, c);
  if (c.uzunSac && !c.sacTip) o.sacTip = 'uzun';
  if (c.biyik && !c.sakal) o.sakal = 'biyik';
  if (c.etek && !c.altTip) { o.altTip = 'etek'; o.alt = c.etek; }
  if (c.hirka && !c.ceketTip && (!c.ceket || c.ceket === true || c.ceket[0] === '#')) { o.ceket = 'hirka'; o.ceketRenk = c.hirka; }
  if (c.yelek && typeof c.yelek === 'string' && c.yelek[0] === '#') { o.ceket = 'yelek'; o.ceketRenk = c.yelek; }
  if (c.sapka && typeof c.sapka === 'string' && !c.sapkaTip) { o.sapkaTip = 'kep'; o.sapkaRenk = c.sapka; }
  if (c.basortu && typeof c.basortu === 'string') { o.sapkaTip = 'basortu'; o.sapkaRenk = c.basortu; }
  if (c.gozluk && typeof c.gozluk === 'string' && !c.gozlukTip) { o.gozlukTip = 'normal'; o.gozlukRenk = c.gozluk; }
  return o;
}

export function insan(cfg0 = {}) {
  const c = cfgCoz(cfg0), g = new THREE.Group(), govde = new THREE.Group(); g.add(govde);
  const MC = {}, M = col => MC[col] || (MC[col] = new THREE.MeshStandardMaterial({ color: col, roughness: .9 }));
  const ten = M(c.ten), ust = M(c.ust), alt = M(c.alt), ayak = M(c.ayak), sac = M(c.sac);
  const k = (w, h, d, x, y, z, m, p = govde) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; p.add(b); return b; };
  const pv = (x, y) => { const p = new THREE.Group(); p.position.set(x, y, 0); govde.add(p); return p; };
  const W = Math.max(.8, Math.min(1.4, c.kilo || 1)), BY = Math.max(.82, Math.min(1.18, c.boy || 1));
  // bacaklar
  const sort = c.altTip === 'sort', bL = pv(-.11 * W, .86), bR = pv(.11 * W, .86);
  for (const b of [bL, bR]) { if (sort) { k(.19 * W, .34, .21, 0, -.17, 0, alt, b); k(.15, .44, .17, 0, -.56, 0, ten, b); } else k(.18 * W, .78, .2, 0, -.39, 0, alt, b); k(.2, .1, .28, 0, -.8, .04, ayak, b); }
  // gövde
  const uw = .46 * W, ud = .26 * Math.min(1.25, W);
  k(uw, .66, ud, 0, 1.2, 0, ust);
  if (c.ustTip === 'gomlek') { k(.16, .08, .04, -.06, 1.5, ud / 2 + .01, M('#f4f0e8')); k(.16, .08, .04, .06, 1.5, ud / 2 + .01, M('#f4f0e8')); for (let i = 0; i < 3; i++) k(.03, .03, .02, 0, 1.4 - i * .15, ud / 2 + .01, M('#f4f0e8')); }
  if (c.ustTip === 'vyaka') { k(.14, .16, .02, 0, 1.46, ud / 2 + .005, ten); k(.08, .1, .02, 0, 1.33, ud / 2 + .005, ten); k(.1, .06, .05, -.1, 1.52, ud / 2 - .005, ust); k(.1, .06, .05, .1, 1.52, ud / 2 - .005, ust); }
  if (c.ustTip === 'kazak') { k(uw + .02, .08, ud + .02, 0, .9, 0, ust); k(.24, .08, .2, 0, 1.53, 0, ust); }
  if (c.ustTip === 'kapusonlu') { k(.36, .3, .1, 0, 1.6, -.16, ust); k(.24, .14, .04, 0, 1.05, ud / 2 + .01, ust); }
  if (c.altTip === 'etek' || c.altTip === 'uzunEtek' || c.ustTip === 'elbise') { const L = c.altTip === 'uzunEtek' ? .82 : .56, renk = c.ustTip === 'elbise' ? ust : alt; k(.5 * W, L, .32 * Math.min(1.2, W), 0, .9 - L / 2, 0, renk); }
  if (c.ceket && c.ceket !== 'yok') { const cm = M(c.ceketRenk || '#5a4a3a'), uzun = c.ceket === 'palto';
    if (c.ceket === 'yelek') { k(uw + .02, .52, ud + .02, 0, 1.24, -.005, cm); k(.16, .5, .02, 0, 1.24, ud / 2 + .012, ust); }
    else { k(uw + .03, .66, ud + .03, 0, 1.2, -.01, cm); k(.12, .62, .02, 0, 1.2, ud / 2 + .015, ust); if (uzun) k(uw + .04, .5, ud + .04, 0, .72, -.01, cm); }
  }
  if (c.onluk || (c.aks || []).includes('onluk')) k(.4 * W, .72, .02, 0, 1.0, ud / 2 + .02, M(c.onluk && c.onluk[0] === '#' ? c.onluk : '#f4f4ee'));
  // kollar
  const kolM = c.ceket && c.ceket !== 'yok' && c.ceket !== 'yelek' ? M(c.ceketRenk || '#5a4a3a') : ust, kisaKol = c.ustTip === 'tisort' && (!c.ceket || c.ceket === 'yok' || c.ceket === 'yelek');
  const kL = pv(-(uw / 2 + .08), 1.5), kR = pv(uw / 2 + .08, 1.5);
  for (const kk of [kL, kR]) { if (kisaKol) { k(.13, .26, .15, 0, -.12, 0, kolM, kk); k(.11, .36, .13, 0, -.43, 0, ten, kk); } else k(.13, .62, .15, 0, -.3, 0, kolM, kk); k(.12, .12, .13, 0, -.66, 0, ten, kk); }
  // kafa
  const bas = new THREE.Group(); bas.position.y = 1.56; govde.add(bas);
  k(.1, .08, .1, 0, .02, 0, ten, bas); k(.32, .34, .3, 0, .22, 0, ten, bas);
  const st = c.sacTip; let sacUst = .42;
  if (st !== 'kel' && st !== 'mohikan') { k(.34, .12, .32, 0, .42, -.01, sac, bas); k(.34, .26, .08, 0, .28, -.13, sac, bas); }
  if (st === 'kel') { /* kel */ }
  if (st === 'uzun') { k(.36, .52, .1, 0, .1, -.16, sac, bas); k(.06, .34, .26, -.18, .2, -.02, sac, bas); k(.06, .34, .26, .18, .2, -.02, sac, bas); }
  if (st === 'dalgali') { k(.42, .16, .38, 0, .45, -.03, sac, bas); k(.44, .74, .14, 0, .02, -.17, sac, bas); for (const x of [-1, 1]) { k(.09, .5, .3, x * .2, .14, -.03, sac, bas); k(.08, .34, .12, x * .23, -.24, .02, sac, bas); } k(.12, .06, .04, -.08, .38, .15, sac, bas); k(.12, .06, .04, .08, .38, .15, sac, bas); sacUst = .53; }
  if (st === 'atkuyrugu') { k(.1, .1, .1, 0, .36, -.2, sac, bas); k(.09, .32, .09, 0, .16, -.24, sac, bas); }
  if (st === 'topuz') { k(.16, .14, .16, 0, .55, -.06, sac, bas); sacUst = .62; }
  if (st === 'kivircik') { k(.44, .2, .4, 0, .44, -.02, sac, bas); k(.44, .3, .14, 0, .28, -.15, sac, bas); k(.05, .2, .3, -.2, .28, -.02, sac, bas); k(.05, .2, .3, .2, .28, -.02, sac, bas); sacUst = .54; }
  if (st === 'yan') { k(.24, .08, .06, -.05, .38, .14, sac, bas); }
  if (st === 'mohikan') { k(.08, .16, .34, 0, .46, -.01, sac, bas); sacUst = .54; }
  if (st === 'kisa') k(.3, .05, .05, 0, .37, .14, sac, bas);
  // yüz: resim varsa kafanın önüne doku olarak giydirilir, yoksa bloklarla çizilir
  const gzM = M(c.gozRenk || '#111'), gy = .25, gz = .155;
  if (c.yuzResim) { const y = new THREE.Mesh(new THREE.PlaneGeometry(.32, .34), new THREE.MeshStandardMaterial({ map: dokuAl(c.yuzResim), roughness: .9 })); y.position.set(0, .22, .1505); bas.add(y); }
  else {
  if (c.goz === 'buyuk') { k(.08, .08, .02, -.075, gy, gz, M('#ffffff'), bas); k(.08, .08, .02, .075, gy, gz, M('#ffffff'), bas); k(.045, .05, .02, -.07, gy - .005, gz + .005, gzM, bas); k(.045, .05, .02, .07, gy - .005, gz + .005, gzM, bas); }
  else if (c.goz === 'yorgun') { k(.06, .03, .02, -.07, gy - .01, gz, gzM, bas); k(.06, .03, .02, .07, gy - .01, gz, gzM, bas); k(.07, .02, .02, -.07, gy + .02, gz + .002, M(shade(c.ten, -.25)), bas); k(.07, .02, .02, .07, gy + .02, gz + .002, M(shade(c.ten, -.25)), bas); }
  else if (c.goz === 'mutlu') { k(.06, .02, .02, -.07, gy, gz, gzM, bas); k(.06, .02, .02, .07, gy, gz, gzM, bas); }
  else { k(.05, .05, .02, -.07, gy, gz, gzM, bas); k(.05, .05, .02, .07, gy, gz, gzM, bas); }
  if (c.goz === 'kizgin') { const r = k(.08, .025, .02, -.07, gy + .05, gz, sac, bas); r.rotation.z = -.35; const l = k(.08, .025, .02, .07, gy + .05, gz, sac, bas); l.rotation.z = .35; }
  else if (c.kas !== false) { k(.07, .02, .02, -.07, gy + .055, gz, sac, bas); k(.07, .02, .02, .07, gy + .055, gz, sac, bas); }
  const dudak = M('#8a4a3a');
  if (c.agiz === 'gulumse') { k(.1, .025, .02, 0, .13, gz, dudak, bas); k(.025, .025, .02, -.06, .145, gz, dudak, bas); k(.025, .025, .02, .06, .145, gz, dudak, bas); }
  else if (c.agiz === 'uzgun') { k(.1, .025, .02, 0, .14, gz, dudak, bas); k(.025, .025, .02, -.06, .125, gz, dudak, bas); k(.025, .025, .02, .06, .125, gz, dudak, bas); }
  else if (c.agiz === 'saskin') k(.05, .05, .02, 0, .13, gz, M('#3a1a1a'), bas);
  else k(.1, .025, .02, 0, .13, gz, dudak, bas);
  }
  // sakal
  const sk = c.yuzResim ? 'yok' : c.sakal;
  if (sk === 'biyik' || sk === 'sakal') k(.16, .04, .02, 0, .165, .16, sac, bas);
  if (sk === 'kirli') k(.32, .14, .02, 0, .1, .152, M(shade(c.ten, -.18)), bas);
  if (sk === 'sakal') { k(.34, .16, .06, 0, .08, .13, sac, bas); k(.05, .22, .26, -.165, .16, .0, sac, bas); k(.05, .22, .26, .165, .16, .0, sac, bas); }
  if (sk === 'keci') k(.08, .1, .04, 0, .06, .15, sac, bas);
  // gözlük
  if (c.gozlukTip && c.gozlukTip !== 'yok') { const gm = M(c.gozlukRenk || '#2a2a2a');
    if (c.gozlukTip === 'gunes') { k(.11, .07, .02, -.075, gy, .168, M('#0a0a0e'), bas); k(.11, .07, .02, .075, gy, .168, M('#0a0a0e'), bas); }
    else { const w2 = c.gozlukTip === 'yuvarlak' ? .085 : .1; for (const x of [-.075, .075]) { k(w2, .015, .02, x, gy + .04, .168, gm, bas); k(w2, .015, .02, x, gy - .04, .168, gm, bas); k(.015, .08, .02, x - w2 / 2, gy, .168, gm, bas); k(.015, .08, .02, x + w2 / 2, gy, .168, gm, bas); } }
    k(.05, .02, .02, 0, gy + .01, .168, gm, bas); k(.02, .02, .3, -.17, gy + .01, .02, gm, bas); k(.02, .02, .3, .17, gy + .01, .02, gm, bas); }
  // şapkalar
  const sm = M(c.sapkaRenk || '#3a3a3a');
  if (c.sapkaTip === 'kep') { k(.36, .12, .36, 0, Math.max(.46, sacUst + .02), 0, sm, bas); k(.34, .03, .18, 0, .43, .22, sm, bas); }
  if (c.sapkaTip === 'bere') { k(.38, .18, .36, 0, .46, -.01, sm, bas); k(.38, .06, .36, 0, .37, -.01, M(shade(c.sapkaRenk || '#3a3a3a', -.15)), bas); }
  if (c.sapkaTip === 'fotr') { k(.5, .03, .5, 0, .43, 0, sm, bas); k(.34, .16, .32, 0, .53, 0, sm, bas); k(.35, .04, .33, 0, .47, 0, M('#1a1a1a'), bas); }
  if (c.sapkaTip === 'basortu') { k(.38, .2, .32, 0, .4, -.03, sm, bas); k(.06, .36, .3, -.19, .22, -.03, sm, bas); k(.06, .36, .3, .19, .22, -.03, sm, bas); k(.38, .3, .08, 0, .24, -.16, sm, bas); k(.3, .08, .26, 0, .04, -.01, sm, bas); }
  // aksesuarlar
  const aks = c.aks || [], am = M(c.aksRenk || '#c83a2a');
  if (aks.includes('kulaklik') || c.kulaklik) { const km = c.kulaklik && c.kulaklik[0] === '#' ? M(c.kulaklik) : am; k(.36, .04, .06, 0, Math.max(.46, sacUst + .03), -.01, km, bas); k(.06, .12, .12, -.19, .25, 0, km, bas); k(.06, .12, .12, .19, .25, 0, km, bas); }
  if (aks.includes('atki')) { k(.34, .1, .32, 0, 1.5, 0, am); k(.1, .3, .04, .08, 1.32, ud / 2 + .03, am); }
  if (aks.includes('canta')) { k(.34 * W, .42, .14, 0, 1.18, -ud / 2 - .07, am); k(.04, .5, .03, -.12, 1.25, ud / 2 + .01, M(shade(c.aksRenk || '#c83a2a', -.3))); k(.04, .5, .03, .12, 1.25, ud / 2 + .01, M(shade(c.aksRenk || '#c83a2a', -.3))); }
  if (aks.includes('baston') || c.baston) k(.04, .92, .04, 0, -1.0, .06, M('#5a3a20'), kR);
  govde.scale.set(1, BY, 1);
  let t = Math.random() * 9;
  return { g, bas, cfg: c, update(dt, s = {}) { t += dt; const y = s.yuru || 0; bL.rotation.x = Math.sin(t * 7) * .5 * y; bR.rotation.x = -Math.sin(t * 7) * .5 * y; kL.rotation.x = -Math.sin(t * 7) * .5 * y + (s.konus ? Math.sin(t * 5) * .15 : 0); kR.rotation.x = Math.sin(t * 7) * .5 * y + (s.el ? -1.6 + Math.sin(t * 9) * .2 : 0); bas.rotation.x = s.konus ? Math.sin(t * 11) * .04 : Math.sin(t * 1.3) * .03; bas.rotation.y = Math.sin(t * .7) * .12; } };
}
const DOKU = {}; function dokuAl(src) { if (DOKU[src]) return DOKU[src]; const t = new THREE.TextureLoader().load(src); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; return DOKU[src] = t; }
function shade(hex, a) { const c = new THREE.Color(hex); const h = {}; c.getHSL(h); c.setHSL(h.h, h.s, Math.max(0, Math.min(1, h.l + a))); return '#' + c.getHexString(); }

// Supabase'deki kayıtlı karakterler (karakter yapıcıdan)
export const SB_URL = 'https://servvglgsudtjouqknvx.supabase.co', SB_KEY = 'sb_publishable_LGSMfulqXck-aU3N37Fc0g_zeJQ239J';
export async function karakterleriGetir() {
  let liste = []; try { liste = JSON.parse(localStorage.getItem('kg_karakterler') || '[]'); } catch (e) {}
  try { const r = await fetch(`${SB_URL}/rest/v1/rpc/kg_karakter_liste`, { method: 'POST', headers: { apikey: SB_KEY, 'Content-Type': 'application/json' }, body: '{}' }); if (r.ok) { const d = await r.json(); if (Array.isArray(d)) { const m = new Map(liste.map(x => [x.kod, x])); for (const x of d) m.set(x.kod, x); liste = [...m.values()]; } } } catch (e) {}
  return liste;
}
