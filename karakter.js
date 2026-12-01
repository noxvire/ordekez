// Ortak karakter tasarlama paneli (Ördek Adası vb. oyunlar için). Her oyun kendi kayıt anahtarını kullanır.
import { makeDuck, norm, ozelMi, izinli, kilitMi, rozetli, RENKLER, SUSLER, GAGA, KATEGORI, GOZ } from './ordek3d.js?v=13';
const ROZ_AD = { itfaiye: 'Asansör Kat 1: yangını söndür', basma: 'Asansör Kat 2: butona 10 kez bas', dedektif: 'Asansör Kat 3: mürettebat olarak kazan', sinsi: 'Asansör Kat 3: sahtekâr olarak kazan' };
const rozetler = () => { try { return JSON.parse(localStorage.getItem('as_env') || '{}').rozet || []; } catch (e) { return []; } };
const pick = a => a[Math.floor(Math.random() * a.length)];

export const KARAKTER_CSS = `
.kEd{display:flex;gap:14px;align-items:stretch;flex-wrap:wrap}
.kEd .kSol{flex:0 0 300px;text-align:center}.kEd .kSag{flex:1 1 320px;min-width:0;text-align:left;display:flex;flex-direction:column}
.kEd canvas.kPv{width:100%;max-width:300px;height:auto;display:block;margin:0 auto;border-radius:16px;background:radial-gradient(circle at 50% 65%,rgba(255,240,180,.3),transparent 70%);cursor:grab;touch-action:pan-y}
.kRow{display:flex;gap:5px;justify-content:center;flex-wrap:wrap;margin:4px 0}.kRow button{border:0;border-radius:10px;padding:6px 9px;font:800 12px Nunito;background:rgba(255,255,255,.14);color:#fff;cursor:pointer}
.kTabs{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}.kTabs button{border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.25);color:#dfe6f8;border-radius:11px;padding:5px 9px;font:800 12px Nunito;cursor:pointer}.kTabs button.on{background:#ffd23f;color:#3a2400;border-color:#ffd23f}
.kOpts{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:7px;max-height:40vh;overflow:auto;padding:2px}
.kOpts .oc{border:1px solid rgba(255,255,255,.12);background:rgba(0,0,0,.25);border-radius:11px;padding:4px 3px 5px;cursor:pointer;color:#dfe6f8;font:800 11px Nunito;display:flex;flex-direction:column;align-items:center;gap:2px}
.kOpts .oc canvas{width:70px;height:70px;border-radius:8px}.kOpts .oc.on{border-color:#ffd23f;box-shadow:0 0 10px rgba(255,210,63,.5);color:#ffe27a}.kOpts .oc.ozel{border-color:#c81a2a;color:#ff9a9a}.kOpts .oc.rk{opacity:.5}.kOpts .oc.rk canvas{filter:grayscale(1) brightness(.6)}
.kCols{margin-top:8px}.kCols .cr{margin-bottom:6px}.kCols b{display:block;font:800 12px Nunito;opacity:.8;margin-bottom:3px}.kCols .sws{display:flex;flex-wrap:wrap;gap:5px;align-items:center}.kCols .sw{width:22px;height:22px;border-radius:50%;border:2px solid rgba(255,255,255,.35);cursor:pointer}.kCols .sw.on{border-color:#ffd23f;box-shadow:0 0 0 2px #ffd23f}
.kCols .pick{position:relative;width:22px;height:22px;border-radius:50%;background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red);border:2px solid rgba(255,255,255,.4);overflow:hidden;display:inline-block}.kCols .pick input{position:absolute;inset:-6px;opacity:0;cursor:pointer;width:40px}
.kMsg{font:800 12px Nunito;min-height:16px;margin-top:4px;color:#ffd23f}`;

export function karakterEditor(THREE, host, { key, ilk, hesap = '' }) {
  host.innerHTML = `<div class="kEd"><div class="kSol"><canvas class="kPv" width="400" height="380"></canvas><div class="kRow"><button data-pa="idle">🧍</button><button data-pa="selam">👋</button><button data-pa="walk">🚶</button><button data-pa="sevin">🙌</button><button data-pa="dans">💃</button><button class="kRnd">🎲 Rastgele</button></div><div class="kMsg"></div></div><div class="kSag"><div class="kTabs"></div><div class="kOpts"></div><div class="kCols"></div></div></div>`;
  const q = s => host.querySelector(s), msg = t => q('.kMsg').innerHTML = t;
  let HESAP = (hesap || '').toLowerCase();
  let DUCK = norm((() => { try { const v = localStorage.getItem(key); if (v) return JSON.parse(v); return ilk ? JSON.parse(localStorage.getItem(ilk) || '{}') : {}; } catch (e) { return {}; } })());
  DUCK = rozetli(izinli(DUCK, HESAP), rozetler());
  const cv = q('.kPv'); let r; try { r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); } catch (e) { msg('3D önizleme açılamadı'); return { get duck() { return DUCK; } }; }
  r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.setPixelRatio(1); r.setSize(400, 380, false);
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#fff', '#b0a490', 1.4)); const dl = new THREE.DirectionalLight('#fff4e0', 2.2); dl.position.set(2, 4, -4); sc.add(dl);
  const cm = new THREE.PerspectiveCamera(30, 400 / 380, .1, 20); cm.position.set(0, 1.0, -3.9); cm.lookAt(0, .78, 0);
  const pv = { d: null, yaw: .35, anim: 'idle', drag: null, on: true };
  const PCOL = { renk: ['Vücut rengi', RENKLER], gaga: ['Gaga ve ayak', GAGA], gobek: ['Göbek rengi', [null].concat(RENKLER)] };
  const TABS = [{ k: 'renk', ad: 'Vücut', ic: '🐥', cols: ['renk', 'gaga', 'gobek'] }, { k: 'goz', ad: 'Gözler', ic: '👀', o: GOZ, v: 'yuz' }].concat(Object.entries(KATEGORI).map(([k, v]) => ({ k, ad: v.ad, ic: v.ic, o: v.o, cols: [k + 'R'], v: { sapka: 'kafa', yuz: 'yuz', kulak: 'kafa', boyun: 'govde', sirt: 'arka', el: 'tam' }[k] })));
  let TAB = TABS[0];
  const kaydet = () => { try { localStorage.setItem(key, JSON.stringify(DUCK)); } catch (e) {} };
  function build() { if (pv.d) sc.remove(pv.d.root); pv.d = makeDuck(THREE, DUCK); pv.d.root.rotation.y = pv.yaw; sc.add(pv.d.root); kaydet(); }
  const TV = { kafa: [0, 1.25, -1.9, 1.2], yuz: [0, 1.1, -1.4, 1.1], govde: [0, .75, -2, .7], arka: [0, .9, -2.7, .7], tam: [.3, .9, -3.2, .75] };
  function thumb(c2, cfg, view) { const d = makeDuck(THREE, cfg); d.root.rotation.y = view === 'arka' ? Math.PI * .85 : .3; d.update(.01, {}); sc.remove(pv.d.root); sc.add(d.root); const [x, y, z, ly] = TV[view] || TV.tam; const c = new THREE.PerspectiveCamera(30, 1, .1, 20); c.position.set(x, y, z); c.lookAt(0, ly, 0); r.setSize(140, 140, false); r.render(sc, c); c2.getContext('2d').drawImage(r.domElement, 0, 0, 140, 140, 0, 0, c2.width, c2.height); sc.remove(d.root); sc.add(pv.d.root); r.setSize(400, 380, false); d.root.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  function tabs() { const e = q('.kTabs'); e.innerHTML = ''; for (const T of TABS) { const b = document.createElement('button'); b.innerHTML = `${T.ic} ${T.ad}`; b.classList.toggle('on', T === TAB); b.onclick = () => { TAB = T; tabs(); opts(); cols(); }; e.appendChild(b); } }
  function opts() { const box = q('.kOpts'); box.innerHTML = ''; if (!TAB.o) { box.style.display = 'none'; return; } box.style.display = '';
    for (const [k, ad] of Object.entries(TAB.o)) { const oz = ozelMi(TAB.k, k); if (oz && oz !== HESAP) continue; const rz = kilitMi(TAB.k, k), rk = rz && !rozetler().includes(rz); const b = document.createElement('button'); b.className = 'oc' + (DUCK[TAB.k] === k ? ' on' : '') + (oz ? ' ozel' : '') + (rk ? ' rk' : ''); const c = document.createElement('canvas'); c.width = c.height = 140; b.appendChild(c); b.insertAdjacentHTML('beforeend', `<span>${rk ? '🔒' : ''}${ad}</span>`);
      b.onclick = () => { if (rk) { msg(`🔒 Rozetle açılır: ${ROZ_AD[rz] || rz}`); return; } DUCK[TAB.k] = k; build(); box.querySelectorAll('.oc').forEach(x => x.classList.toggle('on', x === b)); }; box.appendChild(b); const cfg = Object.assign({}, DUCK, { [TAB.k]: k }); setTimeout(() => thumb(c, cfg, TAB.v), 0); } }
  function cols() { const box = q('.kCols'); box.innerHTML = ''; for (const k of TAB.cols || []) { const [lbl, arr] = PCOL[k] || ['Renk', SUSLER]; const rw = document.createElement('div'); rw.className = 'cr'; rw.innerHTML = `<b>${lbl}</b>`; const sw = document.createElement('div'); sw.className = 'sws';
    for (const c of arr) { const b = document.createElement('button'); b.className = 'sw' + (DUCK[k] === c ? ' on' : ''); b.style.background = c || 'linear-gradient(135deg,#fff 50%,#ffd23f 50%)'; b.onclick = () => { DUCK[k] = c; build(); cols(); if (TAB.o) opts(); }; sw.appendChild(b); }
    const p = document.createElement('label'); p.className = 'pick'; const i = document.createElement('input'); i.type = 'color'; i.value = DUCK[k] || '#ffffff'; i.oninput = () => { DUCK[k] = i.value; build(); }; i.onchange = () => { cols(); if (TAB.o) opts(); }; p.appendChild(i); sw.appendChild(p); rw.appendChild(sw); box.appendChild(rw); } }
  host.querySelectorAll('[data-pa]').forEach(b => b.onclick = () => pv.anim = b.dataset.pa);
  q('.kRnd').onclick = () => { DUCK.renk = pick(RENKLER); DUCK.gaga = pick(GAGA.slice(0, 4)); DUCK.gobek = null; DUCK.goz = pick(Object.keys(GOZ)); for (const k in KATEGORI) { const ks = Object.keys(KATEGORI[k].o); DUCK[k] = Math.random() < (k === 'sapka' ? .85 : .45) ? pick(ks.slice(1)) : 'yok'; DUCK[k + 'R'] = pick(SUSLER); } DUCK = rozetli(izinli(DUCK, HESAP), rozetler()); for (const kat of ['goz', 'sapka', 'sirt', 'el']) if (ozelMi(kat, DUCK[kat]) && Math.random() < .6) DUCK[kat] = kat === 'goz' ? 'normal' : 'yok'; build(); opts(); cols(); pv.anim = 'sevin'; setTimeout(() => pv.anim = 'idle', 1300); };
  cv.addEventListener('pointerdown', e => pv.drag = e.clientX); addEventListener('pointerup', () => pv.drag = null); addEventListener('pointermove', e => { if (pv.drag == null) return; pv.yaw += (e.clientX - pv.drag) * .012; pv.drag = e.clientX; });
  function loop() { if (!pv.on) return; if (pv.drag == null) pv.yaw += .004; pv.d.root.rotation.y = pv.yaw; pv.d.update(.016, { hiz: pv.anim === 'walk' ? 1 : 0, selam: pv.anim === 'selam', sevin: pv.anim === 'sevin', dans: pv.anim === 'dans' }); r.render(sc, cm); requestAnimationFrame(loop); }
  build(); tabs(); opts(); cols(); loop();
  return { get duck() { return DUCK; }, setHesap(h) { HESAP = (h || '').toLowerCase(); const b = JSON.stringify(DUCK); DUCK = izinli(DUCK, HESAP); if (JSON.stringify(DUCK) !== b) build(); opts(); if (HESAP === 'noxvire') msg('😈 Sana özel parçalar açık'); }, durdur() { pv.on = false; }, devam() { if (!pv.on) { pv.on = true; build(); loop(); } } };
}
