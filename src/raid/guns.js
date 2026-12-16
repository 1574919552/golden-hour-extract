// 第一人称枪模：全部用代码生成，不依赖任何模型文件。
// 做法：零件用「侧面轮廓挤出 + 倒角」「车床旋转体」「圆柱/方块」拼出来，静态零件按材质合并以减少绘制次数，
// 会动的零件（套筒、枪机、弹匣、泵动护木、镜片）单独成组，供动画使用。
// 坐标约定（枪的本地空间）：枪管轴线 y = 0，枪口朝 -Z。下文的 u = 沿枪管向前的距离（z = -u），v = 高度，单位米。
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { heightField, normalTex, roughTex, drawTex } from './proctex.js';
import { ITEMS } from '../data.js';

const V2 = THREE.Vector2;

// ---------- 材质（全局共享，只生成一次） ----------
let MATS = null;
export function gunMats() {
  if (MATS) return MATS;
  const n = 128;
  const fine = heightField(n, { blur: 1 });
  const stip = heightField(n, { blur: 1, dots: 2600 });
  const weave = heightField(n, { blur: 0, fn: (x, y) => (Math.sin(x * Math.PI / 2) * 0.5 + 0.5) * (Math.sin(y * Math.PI / 2 + (((x >> 1) & 1) * Math.PI)) * 0.5 + 0.5), mix: 0.75 });
  const nFine = normalTex(fine, n, 0.7, 30), rMetal = roughTex(fine, n, 0.55, 0.16, 30);
  const nStip = normalTex(stip, n, 3, 26), rStip = roughTex(stip, n, 0.8, 0.2, 26);
  const nWeave = normalTex(weave, n, 2.2, 40);
  const wood = drawTex(256, 256, (c, w, h) => {
    c.fillStyle = '#5b3420'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const y0 = Math.random() * h, a = 2 + Math.random() * 5, f = 0.01 + Math.random() * 0.02, ph = Math.random() * 6;
      c.strokeStyle = `rgba(${Math.random() < 0.5 ? '30,14,6' : '120,72,40'},${0.15 + Math.random() * 0.3})`; c.lineWidth = 0.6 + Math.random() * 1.8;
      c.beginPath(); for (let x = 0; x <= w; x += 4) c.lineTo(x, y0 + Math.sin(x * f + ph) * a); c.stroke();
    }
  }, 7);
  // 迷彩布：深沉高对比度战术暗色迷彩
  const camo = drawTex(256, 256, (c, w, h) => {
    c.fillStyle = '#272d35'; c.fillRect(0, 0, w, h);
    const cols = ['#1b2026', '#3d4752', '#4e5954', '#14171c', '#2f3740'];
    for (let i = 0; i < 80; i++) {
      c.fillStyle = cols[i % cols.length]; c.globalAlpha = 0.88; c.beginPath();
      const x = Math.random() * w, y = Math.random() * h, r = 8 + Math.random() * 22;
      for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283, rr = r * (0.5 + Math.random() * 0.6); c.lineTo(x + Math.cos(a) * rr * 1.4, y + Math.sin(a) * rr); }
      c.fill();
    }
    c.globalAlpha = 1;
  }, 5);
  // 战术手套纹理：暗灰织物底 + 浅灰对比车缝线与拼接缝
  const gloveTex = drawTex(256, 256, (c, w, h) => {
    c.fillStyle = '#4e5258'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(20,22,25,0.35)'; c.lineWidth = 2;
    for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    for (let x = 0; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    c.strokeStyle = '#c4c9cf'; c.lineWidth = 2; c.setLineDash([7, 5]);
    for (let y = 14; y < h; y += 64) { c.beginPath(); c.moveTo(4, y); c.lineTo(w - 4, y); c.stroke(); }
    for (let x = 14; x < w; x += 64) { c.beginPath(); c.moveTo(x, 4); c.lineTo(x, h - 4); c.stroke(); }
    c.setLineDash([]);
  }, 6);
  // 圆形战术电子表屏幕（赛博青绿发光表盘）
  const lcd = drawTex(128, 128, (c, w, h) => {
    c.fillStyle = '#040a0b'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#44e6d2'; c.lineWidth = 2.2; c.beginPath(); c.arc(64, 64, 54, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(68,230,210,0.28)'; c.lineWidth = 1.2; c.beginPath(); c.arc(64, 64, 42, 0, 7); c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      c.strokeStyle = i % 3 === 0 ? '#7ef2e2' : '#257a72';
      c.lineWidth = i % 3 === 0 ? 2.2 : 1.2;
      c.beginPath(); c.moveTo(64 + Math.cos(a) * 44, 64 + Math.sin(a) * 44); c.lineTo(64 + Math.cos(a) * 51, 64 + Math.sin(a) * 51); c.stroke();
    }
    c.strokeStyle = '#8af5e6'; c.lineWidth = 2.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(64, 64); c.lineTo(64, 34); c.stroke();
    c.beginPath(); c.moveTo(64, 64); c.lineTo(88, 76); c.stroke();
    c.fillStyle = '#44e6d2'; c.beginPath(); c.arc(64, 64, 3.5, 0, 7); c.fill();
  }, 1);
  lcd.wrapS = lcd.wrapT = THREE.ClampToEdgeWrapping; lcd.repeat.set(1, 1);
  // 全息瞄具侧面激光刻字铭牌
  const opticLabel = drawTex(128, 64, (c, w, h) => {
    c.fillStyle = '#1e2024'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#363a42'; c.lineWidth = 2; c.strokeRect(2, 2, w - 4, h - 4);
    c.fillStyle = '#e2e6ec'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.fillText('GH-HOLO', w / 2, 30);
    c.font = 'bold 13px monospace'; c.fillStyle = '#aeb6c2'; c.fillText('UP ▸  |  R ▸', w / 2, 50);
  }, 1);
  opticLabel.wrapS = opticLabel.wrapT = THREE.ClampToEdgeWrapping; opticLabel.repeat.set(1, 1);
  const serialTex = drawTex(128, 32, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.font = 'bold 18px monospace'; c.fillStyle = 'rgba(190,200,206,0.75)'; c.textBaseline = 'middle';
    c.fillText('P9 · GH-0417', 4, h / 2);
  }, 1);
  serialTex.wrapS = serialTex.wrapT = THREE.ClampToEdgeWrapping; serialTex.repeat.set(1, 1);
  const S = o => new THREE.MeshStandardMaterial(o);
  const poly = c => S({ color: c, metalness: 0.05, roughness: 0.88, roughnessMap: rStip, normalMap: nStip, normalScale: new V2(0.45, 0.45) });
  MATS = {
    steel: S({ color: 0x1c1e22, metalness: 0.88, roughness: 0.60, roughnessMap: rMetal, normalMap: nFine, normalScale: new V2(0.25, 0.25) }),
    alum: S({ color: 0x2c3036, metalness: 0.78, roughness: 0.56, roughnessMap: rMetal, normalMap: nFine, normalScale: new V2(0.18, 0.18) }),
    alumD: S({ color: 0x2d3036, metalness: 0.76, roughness: 0.44, side: THREE.DoubleSide }),
    poly: poly(0x222428), tan: poly(0x8c7758), odg: poly(0x4b513b),
    cera: S({ color: 0x33373d, metalness: 0.4, roughness: 0.46, roughnessMap: rMetal, normalMap: nFine, normalScale: new V2(0.2, 0.2) }), // 陶瓷涂层套筒
    edge: S({ color: 0x4a4f56, metalness: 0.92, roughness: 0.3, roughnessMap: rMetal, normalMap: nFine, normalScale: new V2(0.2, 0.2) }),
    stip: S({ color: 0x1a1b1e, metalness: 0.05, roughness: 0.95, normalMap: nStip, normalScale: new V2(1.4, 1.4) }),
    stipTan: S({ color: 0x7c6a4f, metalness: 0.05, roughness: 0.95, normalMap: nStip, normalScale: new V2(1.6, 1.6) }),
    stipOdg: S({ color: 0x444a35, metalness: 0.05, roughness: 0.95, normalMap: nStip, normalScale: new V2(1.6, 1.6) }),
    brassD: S({ color: 0x6e5a36, metalness: 0.9, roughness: 0.42 }),
    serial: S({ map: serialTex, transparent: true, roughness: 0.5, metalness: 0.4 }),
    wood: S({ map: wood, roughness: 0.5, metalness: 0, normalMap: nFine, normalScale: new V2(0.15, 0.15) }),
    rubber: S({ color: 0x161719, roughness: 0.92 }),
    brass: S({ color: 0xc8963e, metalness: 1, roughness: 0.28 }),
    hull: S({ color: 0x8c1d18, roughness: 0.42 }),
    bore: S({ color: 0x060606, roughness: 0.9 }),
    glass: S({ color: 0x0c1a22, metalness: 1, roughness: 0.04 }),
    clear: S({ color: 0x7aa4be, metalness: 0.92, roughness: 0.04, transparent: true, opacity: 0.18, depthWrite: false }),
    glove: S({ map: gloveTex, color: 0xb0b4ba, roughness: 0.88, normalMap: nWeave, normalScale: new V2(0.55, 0.55) }),
    gloveD: S({ color: 0x2a2c30, roughness: 0.8, normalMap: nWeave, normalScale: new V2(0.35, 0.35) }),
    sleeve: S({ map: camo, roughness: 0.94, normalMap: nWeave, normalScale: new V2(0.65, 0.65) }),
    lcd: S({ map: lcd, emissiveMap: lcd, emissive: 0x50f0d8, emissiveIntensity: 0.72, roughness: 0.14 }),
    opticLabel: S({ map: opticLabel, roughness: 0.45, metalness: 0.5 }),
    dot: new THREE.MeshBasicMaterial({ color: 0xff2a1a }),
    trit: new THREE.MeshBasicMaterial({ color: 0xa8ff70 }),
  };
  return MATS;
}

// 两套表面独立缓存，仓库图标仍使用中性材质
const finishes=new Map();
function themed(theme){
  const base=gunMats();
  if(!theme)return base;
  if(finishes.has(theme))return finishes.get(theme);
  const old=theme==='solstice', M={...base,old};
  const paint=(key,color,roughness)=>{
    const mat=base[key].clone();mat.color.setHex(color);mat.roughness=roughness;
    return mat;
  };
  M.cera=paint('cera',old?0x35404b:0x25292f,old?.38:.66);
  if(old){M.cera.envMapIntensity=.33;M.cera.metalness=.64;M.cera.roughness=.59;}
  M.steel=paint('steel',old?0x354352:0x272b30,old?.43:.62);
  M.glove=paint('glove',old?0x804d34:0x555962,old?.47:.79);
  M.gloveD=paint('gloveD',old?0x3e231a:0x1d2126,.48);
  M.sleeve=paint('sleeve',old?0x352e2b:0x282e36,.89);
  M.sleeve.map=null;
  if(old){
    M.edge=paint('edge',0x90714a,.43);
    M.stip=M.stipTan=M.stipOdg=M.tan=M.odg=paint('wood',0xc77855,.42);
  }else{
    M.wood=M.tan=M.odg=M.poly;
    M.stipTan=M.stipOdg=M.stip;
  }
  finishes.set(theme,M);return M;
}

// ---------- 几何工具 ----------
// 侧面轮廓挤出：pts 为 [u, v] 点列，w 为厚度（沿 x），b 为倒角
function P(pts, w, b = 0.0025, holes = null, seg = 6) {
  const s = new THREE.Shape(pts.map(p => new V2(p[0], p[1])));
  if (holes) for (const hp of holes) s.holes.push(new THREE.Path(hp.map(p => new V2(p[0], p[1]))));
  const d = Math.max(0.0005, w - 2 * b);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: seg });
  g.rotateY(Math.PI / 2); g.translate(-d / 2, 0, 0);
  return g;
}
// 沿枪管方向的圆柱：从 u=0 到 u=len，rf 为前端半径
function C(r, len, seg = 16, rf = r) { const g = new THREE.CylinderGeometry(rf, r, len, seg); g.rotateX(-Math.PI / 2); g.translate(0, 0, -len / 2); return g; }
// 车床旋转体：pts 为 [半径, u]
function L(pts, seg = 24) { const g = new THREE.LatheGeometry(pts.map(p => new V2(p[0], p[1])), seg); g.rotateX(-Math.PI / 2); return g; }
// 截面挤出：pts 为 [x, v] 截面点列，沿枪管向前挤出 len（从 u 往前）。注意倒角会让截面整体外扩 b
function XS(pts, len, b = 0.001) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p => new V2(p[0], p[1]))), { depth: Math.max(0.0005, len - 2 * b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 2 });
  g.translate(0, 0, -(len - b)); return g;
}
const Bx = (w, h, l) => new THREE.BoxGeometry(w, h, l);
const RB = (w, h, l, r = 0.004) => new RoundedBoxGeometry(w, h, l, 2, Math.min(r, w / 2.05, h / 2.05, l / 2.05));
const Cap = (r, len) => new THREE.CapsuleGeometry(r, len, 4, 10);
function pin(g, M, x, y, u, r = 0.0032) { const m = mk(g, C(r, 0.003, 10), M.steel, x, y, u, 0, Math.PI / 2); return m; }
function buis(g, M, u, v) {
  mk(g, RB(0.024, 0.009, 0.028, 0.002), M.alum, 0, v, u);
  mk(g, RB(0.022, 0.006, 0.022, 0.002), M.steel, 0, v + 0.0065, u - 0.002);
  mk(g, Bx(0.008, 0.004, 0.006), M.bore, 0, v + 0.008, u - 0.006);
}

function mk(parent, geo, mat, x = 0, y = 0, u = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, -u); m.rotation.set(rx, ry, rz); parent.add(m); return m;
}
// 两点之间放一段胶囊（手指、前臂）。a、b 为 [x, y, u]
function seg(parent, a, b, r, mat) {
  const A = new THREE.Vector3(a[0], a[1], -a[2]), B = new THREE.Vector3(b[0], b[1], -b[2]);
  const d = B.clone().sub(A), len = d.length();
  const m = new THREE.Mesh(Cap(r, Math.max(0.001, len)), mat);
  m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  parent.add(m); return m;
}

// 皮卡汀尼导轨
function rail(g, M, u0, u1, v, w = 0.021) {
  mk(g, Bx(w * 0.8, 0.005, u1 - u0), M.alum, 0, v + 0.0025, (u0 + u1) / 2);
  for (let u = u0 + 0.004; u < u1 - 0.003; u += 0.01) mk(g, Bx(w, 0.0035, 0.0052), M.alum, 0, v + 0.0062, u);
}
// 弯弹匣轮廓
function magPts(uf, ub, vt, len, curve, n = 8) {
  const fr = [], bk = [];
  for (let i = 0; i <= n; i++) { const t = i / n, du = curve * t * t; fr.push([uf + du, vt - len * t]); bk.push([ub + du * 0.9, vt - len * t * 0.985]); }
  return [...fr, ...bk.reverse()];
}
// 扳机护圈（带孔的环）
function guard(g, M, mat, u0, u1, vt, vb) {
  const o = [[u0, vt], [u1, vt], [u1 + 0.002, vt - 0.006], [u1 - 0.004, vb], [u0 - 0.004, vb], [u0 - 0.006, vb + 0.008]];
  const i = [[u0 + 0.004, vt - 0.002], [u1 - 0.004, vt - 0.002], [u1 - 0.006, vb + 0.005], [u0, vb + 0.005]];
  mk(g, P(o, 0.009, 0.0015, [i]), mat);
  mk(g, Bx(0.006, 0.018, 0.005), M.steel, 0, vt - 0.011, (u0 + u1) / 2 - 0.004, -0.25);
}
// 按世界尺寸重算贴图坐标（方盒投影，1 单位 = 1 米），让所有零件的纹理密度一致
function boxUV(g) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let a, b;
    if (ax >= ay && ax >= az) { a = p.getZ(i); b = p.getY(i); } else if (ay >= az) { a = p.getZ(i); b = p.getX(i); } else { a = p.getX(i); b = p.getY(i); }
    uv[i * 2] = a; uv[i * 2 + 1] = b;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
// 合并静态零件：同材质合成一个网格
function bake(group) {
  const by = new Map();
  for (const c of [...group.children]) {
    if (c.isMesh && !c.userData.keep) {
      c.updateMatrix();
      const g = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone();
      g.applyMatrix4(c.matrix); g.clearGroups();
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
      boxUV(g);
      if (!by.has(c.material)) by.set(c.material, []); by.get(c.material).push(g);
      group.remove(c); c.geometry.dispose();
    } else if (c.isGroup) bake(c);
  }
  for (const [m, gs] of by) { const g = mergeGeometries(gs); gs.forEach(x => x.dispose()); group.add(new THREE.Mesh(g, m)); }
}
const part = (g, name, parts) => { const p = new THREE.Group(); p.name = name; g.add(p); parts[name] = p; return p; };

// ---------- 细节：刻线、倒角高光、螺丝、M-LOK 槽、颗粒防滑面、刻印 ----------
const SER = {};
function serialMat(text) {
  if (SER[text]) return SER[text];
  const t = drawTex(256, 32, (c, w, h) => { c.clearRect(0, 0, w, h); c.font = 'bold 17px monospace'; c.fillStyle = 'rgba(190,200,206,0.75)'; c.textBaseline = 'middle'; c.fillText(text, 4, h / 2); }, 1);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1, 1);
  return (SER[text] = new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.5, metalness: 0.4 }));
}
// 两侧对称：沿枪管的刻线、竖向分缝、倒角高光
function etch(g, M, x, v, u0, u1, h = 0.0011) { for (const s of [-1, 1]) { mk(g, Bx(0.0008, h, u1 - u0), M.bore, s * x, v, (u0 + u1) / 2); mk(g, Bx(0.0006, 0.0005, u1 - u0), M.edge, s * x, v - h * 0.5 - 0.00025, (u0 + u1) / 2); } }
function etchV(g, M, x, v0, v1, u, w = 0.0011) { for (const s of [-1, 1]) { mk(g, Bx(0.0008, v1 - v0, w), M.bore, s * x, (v0 + v1) / 2, u); mk(g, Bx(0.0006, v1 - v0, 0.0005), M.edge, s * x, (v0 + v1) / 2, u + w * 0.5 + 0.00025); } }
function hiEdge(g, M, x, v, u0, u1) { for (const s of [-1, 1]) mk(g, Bx(0.0007, 0.0007, u1 - u0), M.edge, s * x, v, (u0 + u1) / 2); }
// 一字螺丝（两侧）
function screw(g, M, x, v, u, r = 0.0022) {
  for (const s of [-1, 1]) { mk(g, C(r, 0.003, 10), M.edge, s * x + 0.0015, v, u, 0, Math.PI / 2); mk(g, Bx(0.0008, r * 1.5, 0.0006), M.bore, s * (x + 0.0016), v, u, 0.6); }
}
// 八棱护木的 M-LOK 长圆槽：两侧 + 底面 + 斜下面（隔一个）
function mlokRail(g, M, R, v, u0, n, step, len) {
  const f = R * Math.cos(Math.PI / 8), d = f * Math.SQRT1_2;
  for (let i = 0; i < n; i++) {
    const u = u0 + i * step;
    for (const s of [-1, 1]) {
      mk(g, RB(0.0016, 0.0062, len, 0.0016), M.bore, s * f, v, u);
      if (i % 2 === 0) mk(g, RB(0.0016, 0.0055, len * 0.8, 0.0016), M.bore, s * d, v - d, u, 0, 0, -s * Math.PI / 4);
    }
    mk(g, RB(0.0062, 0.0016, len, 0.0016), M.bore, 0, v - f, u);
  }
  mk(g, C(R * 1.01, 0.004, 8), M.edge, 0, v, u0 + (n - 1) * step + len, 0, 0, Math.PI / 8);
}
function stipple(g, M, pts, x, mat = M.stip) { for (const s of [-1, 1]) mk(g, P(pts, 0.0016, 0.0005), mat, s * x, 0, 0); }
function serial(g, text, x, v, u, w, h, left = false) {
  const m = mk(g, new THREE.PlaneGeometry(w, h), serialMat(text), left ? -x : x, v, u, 0, left ? -Math.PI / 2 : Math.PI / 2); m.userData.keep = true; return m;
}
// 滚花：一串暗色细环
function knurl(g, M, r, v, u0, n, step, seg = 16) { for (let i = 0; i < n; i++) mk(g, C(r, step * 0.4, seg), M.bore, 0, v, u0 + i * step); }
function qd(g, M, x, v, u) { mk(g, new THREE.TorusGeometry(0.0055, 0.0012, 6, 16), M.steel, x, v, u, 0, Math.PI / 2); }

// ---------- 手和前臂 ----------
// 沿 a→b 方向放一个零件（几何体的 z 轴对准该方向），t 为位置比例
function along(parent, a, b, t, geo, mat) {
  const A = new THREE.Vector3(a[0], a[1], -a[2]), B = new THREE.Vector3(b[0], b[1], -b[2]);
  const m = geo.isObject3D ? geo : new THREE.Mesh(geo, mat); m.position.lerpVectors(A, B, t);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), B.sub(A).normalize()); parent.add(m); return m;
}
// 前臂：连续曲面迷彩袖子（带自然斜向褶皱）+ 袖口翻边
function forearm(g, M, a, b, r) {
  const A = new THREE.Vector3(a[0], a[1], -a[2]), B = new THREE.Vector3(b[0], b[1], -b[2]);
  const d = B.clone().sub(A), len = d.length();
  const geo = new THREE.CylinderGeometry(r * 1.18, r * 0.88, len, 18, 16, false);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const t = (y + len * 0.5) / len;
    const rad = Math.hypot(x, z);
    if (rad > 1e-4) {
      const th = Math.atan2(z, x);
      const fade = Math.min(1, t / 0.14) * Math.min(1, (1 - t) / 0.08);
      const fold = (Math.sin(th * 2 + t * 13) * 0.08 + Math.sin(th * 3 - t * 9) * 0.045) * fade;
      const k = 1 + fold;
      pos.setX(i, x * k); pos.setZ(i, z * k);
    }
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, M.sleeve);
  m.position.copy(A).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  g.add(m);
  along(g, a, b, 0.08, new THREE.TorusGeometry(r * 0.94, r * 0.22, 6, 16), M.sleeve);
}
// 左手腕的圆形战术电子表：深色金属表壳 + 刻度表圈 + 镂空表带 + 发光青绿表盘
function watch(g, M, a, b) {
  if(M.old)return;
  const w = along(g, a, b, 0.11, new THREE.Group(), null);
  w.add(new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.0055, 6, 18), M.rubber));
  for (const dz of [-0.008, 0.008]) { const s = new THREE.Mesh(new THREE.TorusGeometry(0.0335, 0.0022, 5, 16), M.rubber); s.position.z = dz; w.add(s); }
  const c = new THREE.Group(); w.add(c);
  const cs = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.023, 0.011, 24), M.alum); cs.position.y = 0.036; c.add(cs);
  const bz = new THREE.Mesh(new THREE.TorusGeometry(0.0195, 0.0026, 8, 24), M.steel); bz.rotation.x = Math.PI / 2; bz.position.y = 0.0415; c.add(bz);
  for (const x of [-0.022, 0.022]) { const k = new THREE.Mesh(Bx(0.004, 0.005, 0.007), M.steel); k.position.set(x, 0.036, 0.007); c.add(k); }
  const sc = new THREE.Mesh(new THREE.CircleGeometry(0.018, 24), M.lcd); sc.rotation.x = -Math.PI / 2; sc.position.y = 0.0422; sc.userData.keep = true; c.add(sc);
  const gl = new THREE.Mesh(new THREE.CircleGeometry(0.0185, 24), M.clear); gl.rotation.x = -Math.PI / 2; gl.position.y = 0.0432; gl.userData.keep = true; c.add(gl);
  c.rotation.z = 0.55;
}
// 右手握把：anchor = [u, v]（握把中段），tilt = 握把后倾角
function rightHand(g, M, [u, v], tilt = 0.32, trigV = -0.035) {
  const h = new THREE.Group(); h.position.set(0, v, -u); h.rotation.x = -tilt; g.add(h);
  mk(h, RB(0.022, 0.09, 0.07, 0.007), M.glove, 0.024, 0, 0.004);               // 手掌（右侧）
  for (let i = 0; i < 3; i++) seg(h, [0.026, -0.008 - i * 0.022, 0.03], [-0.02, -0.008 - i * 0.022, 0.036], 0.0095, M.glove); // 中指~小指包住前缘
  seg(h, [0.022, 0.03, -0.035], [0.024, 0.034, 0.02], 0.011, M.glove);            // 虎口
  seg(h, [-0.018, 0.026, -0.01], [-0.02, 0.03, 0.035], 0.009, M.glove);            // 拇指（左侧）
  seg(g, [0.02, trigV + 0.004, u + 0.025], [0.016, trigV, u + 0.062], 0.0085, M.glove); // 食指搭扳机
  mk(h, RB(0.008, 0.055, 0.04, 0.003), M.gloveD, 0.037, 0.004, 0.006);           // 手背护板
  for (let i = 0; i < 3; i++) mk(h, RB(0.006, 0.014, 0.012, 0.002), M.gloveD, 0.031, -0.008 - i * 0.022, -0.03); // 指节护垫
  forearm(g, M, [0.03, v - 0.05, u - 0.035], [0.12, v - 0.25, u - 0.44], 0.036);
  seg(g, [0.028, v - 0.045, u - 0.03], [0.05, v - 0.1, u - 0.12], 0.031, M.glove);
  along(g, [0.028, v - 0.045, u - 0.03], [0.05, v - 0.1, u - 0.12], 0.75, new THREE.TorusGeometry(0.031, 0.007, 6, 14), M.gloveD); // 手套袖口魔术贴
}
// 左手 C-clamp 托护木：anchor = [u, v]（护木下沿）
function leftHand(g, M, [u, v], r = 0.024) {
  mk(g, RB(0.05, 0.022, 0.075, 0.007), M.glove, -0.006, v - 0.006, u);           // 手掌托在下方
  for (let i = 0; i < 4; i++) seg(g, [0.022, v - 0.004, u + 0.03 - i * 0.02], [r + 0.004, v + r * 1.2, u + 0.026 - i * 0.021], 0.0085, M.glove); // 手指绕到右侧
  seg(g, [-0.026, v + 0.002, u - 0.022], [-r - 0.002, v + r * 1.35, u + 0.038], 0.0095, M.glove); // 拇指 C-clamp 扣在护木左上侧
  mk(g, RB(0.042, 0.008, 0.05, 0.003), M.gloveD, -0.006, v - 0.019, u);           // 手背护板
  forearm(g, M, [-0.02, v - 0.02, u - 0.04], [-0.21, v - 0.21, u - 0.4], 0.036);
  seg(g, [-0.012, v - 0.014, u - 0.03], [-0.05, v - 0.05, u - 0.11], 0.029, M.glove);
  along(g, [-0.012, v - 0.014, u - 0.03], [-0.05, v - 0.05, u - 0.11], 0.78, new THREE.TorusGeometry(0.029, 0.0065, 6, 14), M.gloveD);
  watch(g, M, [-0.05, v - 0.05, u - 0.11], [-0.21, v - 0.21, u - 0.4]);
}
// 手枪左手双手握持：与右手握把倾角保持一致，包覆右手手指并拇指前伸
function pistolLeftHand(lh, M, [u, v], tilt = 0.3) {
  const h = new THREE.Group(); h.position.set(0, v, -u); h.rotation.x = -tilt; lh.add(h);
  mk(h, RB(0.02, 0.082, 0.064, 0.006), M.glove, -0.024, -0.006, 0.01);
  mk(h, RB(0.007, 0.05, 0.038, 0.003), M.gloveD, -0.036, -0.004, 0.008);
  for (let i = 0; i < 4; i++) seg(h, [-0.024, 0.014 - i * 0.019, 0.036], [0.022, 0.01 - i * 0.019, 0.044], 0.0085, M.glove);
  for (let i = 0; i < 3; i++) mk(h, RB(0.006, 0.013, 0.011, 0.002), M.gloveD, -0.03, 0.008 - i * 0.019, 0.03);
  seg(h, [-0.022, 0.026, 0.01], [-0.019, 0.032, 0.072], 0.009, M.glove);
  seg(lh, [-0.026, v - 0.04, u - 0.025], [-0.055, v - 0.09, u - 0.11], 0.029, M.glove);
  along(lh, [-0.026, v - 0.04, u - 0.025], [-0.055, v - 0.09, u - 0.11], 0.78, new THREE.TorusGeometry(0.029, 0.0065, 6, 14), M.gloveD);
  forearm(lh, M, [-0.055, v - 0.09, u - 0.11], [-0.18, v - 0.25, u - 0.42], 0.035);
  watch(lh, M, [-0.055, v - 0.09, u - 0.11], [-0.18, v - 0.25, u - 0.42]);
}

// ---------- 五把枪 ----------
const BUILD = {
  // 手枪：聚合物枪身 + 钢制套筒，三点夜光瞄具
  p9(g, M, parts) {
    // 套筒：截面挤出（顶部两侧大倒角）+ 前后防滑槽 + 侧面刻线 + 抛壳窗 + 顶部减重窗
    const sl = part(g, 'slide', parts);
    if(M.old){
      mk(g,new THREE.TorusGeometry(.006,.0024,6,16),M.edge,0,.005,-.079,0,Math.PI/2);
      mk(g,RB(.007,.017,.007,.002),M.steel,0,-.006,-.074,.44);
    }
    mk(sl, XS([[-0.0113, -0.0098], [0.0113, -0.0098], [0.0113, 0.0105], [0.0074, 0.0193], [-0.0074, 0.0193], [-0.0113, 0.0105]], 0.19, 0.0012), M.cera, 0, 0, -0.064);
    mk(sl, XS([[-0.011, -0.0097], [0.011, -0.0097], [0.011, 0.0094], [0.0072, 0.0187], [-0.0072, 0.0187], [-0.011, 0.0094]], 0.004, 0.0008), M.edge, 0, 0, 0.124); // 套筒前端倒角面
    mk(sl, RB(0.0236, 0.026, 0.004, 0.0015), M.edge, 0, 0.004, -0.066);         // 尾板
    for (const x of [-1, 1]) {
      for (let i = 0; i < 9; i++) mk(sl, Bx(0.0014, 0.019, 0.0017), M.bore, x * 0.0124, 0.0, -0.058 + i * 0.0042, M.old?.47:.16);  // 后防滑槽
      for (let i = 0; i < 5; i++) mk(sl, Bx(0.0014, 0.016, 0.0017), M.bore, x * 0.0124, 0.001, 0.088 + i * 0.0042, -0.16); // 前防滑槽
      mk(sl, Bx(0.0012, 0.0009, 0.118), M.bore, x * 0.0125, 0.0072, 0.022);       // 侧面刻线
      mk(sl, Bx(0.0012, 0.0009, 0.03), M.bore, x * 0.0125, -0.006, 0.098);
      mk(sl, Bx(0.0012, 0.0055, 0.0009), M.bore, x * 0.0125, -0.0033, 0.0835);
      mk(sl, Bx(0.0005, 0.0008, 0.17), M.edge, x * 0.0104, 0.0158, 0.03, 0, 0, x * 0.62); // 倒角高光线
    }
    mk(sl, Bx(0.006, 0.0012, 0.17), M.edge, 0, 0.0208, 0.03);                     // 顶面中脊
    mk(sl, Bx(0.0026, 0.01, 0.036), M.bore, 0.0121, 0.009, 0.022);                // 抛壳窗（右侧）
    mk(sl, Bx(0.0095, 0.0014, 0.036), M.bore, 0.0044, 0.0207, 0.022);
    mk(sl, RB(0.0022, 0.004, 0.016, 0.0008), M.edge, 0.0128, 0.012, -0.012);     // 抽壳钩
    for (let i = 0; i < 3; i++) mk(sl, Bx(0.0056, 0.0012, 0.0085), M.bore, 0, 0.0209, 0.07 + i * 0.012); // 顶部减重窗
    // 瞄具：后照门带缺口，前准星，三点夜光
    mk(sl, RB(0.016, 0.0065, 0.008, 0.0012), M.steel, 0, 0.0235, -0.056);
    for (const x of [-0.0052, 0.0052]) { mk(sl, Bx(0.0052, 0.0028, 0.008), M.steel, x, 0.0278, -0.056); mk(sl, new THREE.SphereGeometry(0.0011, 6, 4), M.trit, x, 0.0276, -0.0518); }
    mk(sl, RB(0.0034, 0.0088, 0.0065, 0.001), M.steel, 0, 0.0248, 0.116); mk(sl, new THREE.SphereGeometry(0.0012, 6, 4), M.trit, 0, 0.0274, 0.1128);
    // 枪管：枪口冠 + 抛壳窗里露出的枪管节套
    mk(g, C(0.0066, 0.006), M.steel, 0, 0.002, 0.123); mk(g, C(0.0045, 0.002), M.bore, 0, 0.002, 0.128);
    mk(g, L([[0.0067, 0], [0.0067, 0.001], [0.0058, 0.0016], [0.0045, 0.0016]], 18), M.edge, 0, 0.002, 0.1285);
    mk(g, Bx(0.0098, 0.0075, 0.034), M.brassD, 0, 0.0132, 0.022);
    // 枪身：防尘盖导轨 + 机框/套筒分模线 + 分解杆 + 空仓挂机杆 + 弹匣释放钮
    mk(g, P([[-0.06, -0.011], [0.12, -0.011], [0.12, -0.026], [0.04, -0.029], [-0.012, -0.03], [-0.06, -0.026]], 0.024, 0.002), M.poly);
    for (let u = 0.062; u < 0.116; u += 0.011) mk(g, Bx(0.0245, 0.0032, 0.0045), M.bore, 0, -0.0255, u);
    for (const x of [-1, 1]) {
      mk(g, Bx(0.0008, 0.0012, 0.18), M.bore, x * 0.0121, -0.0112, 0.03);       // 分模线
      mk(g, Bx(0.0008, 0.0009, 0.06), M.bore, x * 0.0121, -0.0215, 0.085);      // 枪身侧刻线
    }
    mk(g, RB(0.0035, 0.0055, 0.02, 0.0015), M.steel, -0.0132, -0.0135, -0.012);  // 空仓挂机杆
    mk(g, RB(0.003, 0.0018, 0.008, 0.0008), M.edge, -0.0145, -0.0115, -0.006);
    mk(g, RB(0.0035, 0.009, 0.011, 0.0015), M.steel, -0.0132, -0.0175, 0.036);   // 分解杆
    mk(g, RB(0.0038, 0.0065, 0.0065, 0.0015), M.steel, -0.0148, -0.034, -0.016); // 弹匣释放钮
    pin(g, M, -0.0125, -0.019, 0.012, 0.0022); pin(g, M, 0.0125, -0.019, 0.012, 0.0022);
    pin(g, M, -0.0135, -0.022, -0.052, 0.0022); pin(g, M, 0.0135, -0.022, -0.052, 0.0022);
    mk(g, new THREE.PlaneGeometry(0.018, 0.0045), M.serial, 0.0122, -0.0185, 0.062, 0, Math.PI / 2).userData.keep = true; // 激光刻印编号
    // 握把：主体 + 尾翼 + 两侧颗粒防滑面 + 前后指槽刻线
    mk(g, P([[-0.07, -0.022], [-0.012, -0.026], [-0.034, -0.128], [-0.088, -0.12], [-0.078, -0.06], [-0.074, -0.032], [-0.082, -0.024]], 0.029, 0.005), M.poly);
    mk(g, P([[-0.066, -0.016], [-0.06, -0.022], [-0.08, -0.026], [-0.088, -0.022], [-0.082, -0.017]], 0.022, 0.003), M.poly); // 尾翼
    for (const x of [-1, 1]) {
      mk(g, P([[-0.024, -0.036], [-0.036, -0.112], [-0.08, -0.106], [-0.072, -0.044]], 0.002, 0.0006), M.stip, x * 0.0146, 0, 0);
      mk(g, P([[-0.0235, -0.034], [-0.0245, -0.034], [-0.0365, -0.114], [-0.0355, -0.114]], 0.0016, 0), M.bore, x * 0.0148, 0, 0);
    }
    for (let i = 0; i < 4; i++) mk(g, Bx(0.025, 0.0012, 0.0024), M.bore, 0, -0.06 - i * 0.017, -0.027 - i * 0.0034, -0.2);
    guard(g, M, M.poly, -0.012, 0.036, -0.028, -0.054);
    // 弹匣：钢制弹匣体露出一点 + 加长底板
    const mag = part(g, 'mag', parts);
    mk(mag, Bx(0.024, 0.006, 0.046), M.steel, 0, -0.1225, -0.058, 0.12);
    mk(mag, RB(0.031, 0.009, 0.058, 0.003), M.poly, 0, -0.128, -0.062, 0.12);
    mk(mag, Bx(0.0008, 0.0035, 0.04), M.bore, 0.0157, -0.128, -0.062, 0.12);
    return { sightH: 0.0285, eyeU: -0.058, eyeDist: 0.33, muzzleU: 0.13, grip: [-0.045, -0.062], tilt: 0.3, trigV: -0.038, fore: null, hip: [0.1, -0.062, -0.38] };
  },

  // 冲锋枪：紧凑机匣 + 管式红点
  vesper(g, M, parts) {
    if(M.old){
      mk(g,C(.031,.307,28),M.cera,0,0,-.131);
      for(const u of [-.132,-.104,.15])mk(g,C(.032,.006,24),M.edge,0,0,u);
      for(let j=0;j<7;j++)for(const s of [-1,1])
        mk(g,Bx(.003,.019,.005),M.bore,s*.024,0,.193+j*.015);
    }else mk(g, P([[-0.13, -0.032], [0.17, -0.032], [0.176, -0.025], [0.176, 0.022], [0.166, 0.03], [-0.12, 0.03], [-0.13, 0.022]], 0.042, 0.004), M.cera);
    mk(g, P([[-0.08, -0.03], [0.032, -0.03], [0.032, -0.045], [-0.08, -0.045]], 0.036, 0.003), M.poly);
    mk(g, P([[-0.077, -0.04], [-0.03, -0.04], [-0.046, -0.135], [-0.095, -0.13], [-0.086, -0.07]], 0.03, 0.005), M.poly);
    guard(g, M, M.poly, -0.028, 0.03, -0.044, -0.07);
    mk(g, P([[0.035, -0.03], [0.1, -0.03], [0.098, -0.062], [0.037, -0.062]], 0.034, 0.003), M.poly);
    const mag = part(g, 'mag', parts);
    mk(mag, P([[0.041, -0.058], [0.093, -0.058], [0.104, -0.205], [0.054, -0.208]], 0.024, 0.002), M.steel);
    mk(mag, Bx(0.028, 0.01, 0.055), M.poly, 0, -0.209, 0.079, 0.07);
    mk(g, C(0.024, 0.12, 8), M.poly, 0, -0.004, 0.176, 0, 0, Math.PI / 8);
    mk(g, C(0.008, 0.06), M.steel, 0, 0, 0.29); mk(g, C(0.012, 0.036), M.steel, 0, 0, 0.35); mk(g, C(0.0048, 0.002), M.bore, 0, 0, 0.386);
    if(M.old){
      mk(g,new THREE.TorusGeometry(.012,.002,6,24),M.steel,0,.065,-.061);
      mk(g,Bx(.008,.025,.009),M.edge,0,.043,-.061);
      mk(g,Bx(.003,.04,.004),M.steel,0,.044,.276);
    }else{
    rail(g, M, -0.11, 0.165, 0.03);
    // 管式红点：开口镜筒 + 前镜片 + 红点 + 折叠机械照门 + 侧面刻字铭牌
    mk(g, Bx(0.018, 0.016, 0.03), M.alum, 0, 0.047, 0.025);
    const vLbl = mk(g, new THREE.PlaneGeometry(0.024, 0.012), M.opticLabel, -0.01, 0.047, 0.025, 0, -Math.PI / 2); vLbl.userData.keep = true;
    mk(g, L([[0.0148, 0], [0.0185, 0], [0.0185, 0.052], [0.0148, 0.052], [0.0148, 0]], 28), M.alumD, 0, 0.065, 0);
    mk(g, C(0.006, 0.012), M.alum, 0, 0.087, 0.022, Math.PI / 2); mk(g, C(0.006, 0.012), M.alum, 0.024, 0.065, 0.028, 0, Math.PI / 2);
    const lens = mk(g, C(0.0148, 0.001, 28), M.clear, 0, 0.065, 0.05); lens.userData.keep = true;
    const dot = mk(g, new THREE.SphereGeometry(0.0007, 8, 6), M.dot, 0, 0.065, 0.049); dot.userData.keep = true;
    buis(g, M, -0.088, 0.037);
    mk(g,new THREE.TorusGeometry(.0036,.00023,5,24),M.dot,0,.065,.048);
    }
    for (const s of [-0.0215, 0.0215]) { pin(g, M, s, -0.018, -0.015); pin(g, M, s, -0.018, 0.045); }
    for (const y of [0.012, -0.02]) mk(g, C(0.005, 0.19), M.alum, 0, y, -0.31);
    mk(g, P([[-0.335, -0.068], [-0.31, -0.068], [-0.31, 0.034], [-0.335, 0.034]], 0.034, 0.004), M.rubber);
    mk(g, C(0.005, 0.026), M.steel, -0.034, 0.018, 0.14, 0, Math.PI / 2);
    mk(g, Bx(0.002, 0.016, 0.036), M.bore, 0.0212, 0.008, 0.03);
    const bolt = part(g, 'bolt', parts); mk(bolt, Bx(0.002, 0.011, 0.03), M.steel, 0.0205, 0.008, 0.03);
    // 细节：机匣倒角高光、刻线分缝、螺丝、刻印、护木 M-LOK、颗粒握把、弹匣观察孔、消焰器开槽、枪托挂点
    hiEdge(g, M, 0.0192, 0.0302, -0.11, 0.16);
    etch(g, M, 0.0211, 0.019, -0.118, 0.158); etch(g, M, 0.0211, -0.024, -0.118, 0.02);
    etchV(g, M, 0.0211, -0.028, 0.026, 0.125); etchV(g, M, 0.0211, -0.028, 0.026, -0.098);
    screw(g, M, 0.0205, 0.012, -0.108); screw(g, M, 0.0205, -0.014, 0.155);
    serial(g, 'VESPER 9MM GH-1182', 0.0213, -0.012, 0.085, 0.05, 0.0062, true);
    etch(g, M, 0.0181, -0.039, -0.075, 0.028); etch(g, M, 0.0171, -0.05, 0.042, 0.094);
    mk(g, RB(0.003, 0.005, 0.016, 0.0012), M.steel, -0.019, -0.036, -0.03, 0.3);
    for (let i = 0; i < 3; i++) mk(g, Bx(0.0008, 0.0016, 0.0016), M.edge, -0.0186, -0.031, -0.041 + i * 0.008);
    stipple(g, M, [[-0.042, -0.05], [-0.052, -0.12], [-0.088, -0.116], [-0.08, -0.064]], 0.0155);
    if(!M.old)mlokRail(g, M, 0.024, -0.004, 0.19, 4, 0.027, 0.016);
    mk(g, C(0.0123, 0.002), M.bore, 0, 0, 0.352);
    for (const rz of [0, Math.PI / 2]) mk(g, Bx(0.0255, 0.0024, 0.018), M.bore, 0, 0, 0.377, 0, 0, rz);
    for (let i = 0; i < 5; i++) mk(mag, C(0.0018, 0.003, 8), M.bore, 0.0135, -0.082 - i * 0.025, 0.07 + 0.0125 * (0.024 + i * 0.025) / 0.148, 0, Math.PI / 2);
    for (let i = 0; i < 5; i++) mk(mag, C(0.0018, 0.003, 8), M.bore, -0.0105, -0.082 - i * 0.025, 0.07 + 0.0125 * (0.024 + i * 0.025) / 0.148, 0, Math.PI / 2);
    qd(g, M, -0.019, -0.055, -0.322);
    for (let i = 0; i < 8; i++) mk(g, Bx(0.035, 0.0012, 0.002), M.bore, 0, -0.06 + i * 0.012, -0.3392);
    return { sightH: 0.065, eyeU: 0, eyeDist: 0.2, muzzleU: 0.39, grip: [-0.06, -0.082], tilt: 0.28, trigV: -0.052, fore: [0.215, -0.03], foreR: 0.024, magAt: [0.068, -0.075], hip: [0.092, -0.142, -0.37] };
  },

  // 突击步枪：AR 式上下机匣、自由浮动护木、全息瞄具
  halcyon(g, M, parts) {
    mk(g, P([[-0.105, -0.006], [0.125, -0.006], [0.125, 0.03], [-0.1, 0.03], [-0.105, 0.024]], 0.03, 0.003), M.alum);
    mk(g, P([[-0.095, -0.006], [0.11, -0.006], [0.11, -0.03], [0.1, -0.072], [0.035, -0.072], [0.03, -0.04], [-0.02, -0.04], [-0.07, -0.035], [-0.095, -0.02]], 0.028, 0.003), M.alum);
    mk(g, P([[-0.06, -0.035], [-0.025, -0.04], [-0.043, -0.13], [-0.088, -0.125], [-0.076, -0.07]], 0.03, 0.005), M.tan);
    guard(g, M, M.alum, -0.025, 0.03, -0.038, -0.062);
    const mag = part(g, 'mag', parts);
    mk(mag, P(magPts(0.097, 0.041, -0.066, 0.175, 0.05), 0.024, 0.003), M.tan);
    for (let i = 0; i < 4; i++) mk(mag, Bx(0.0245, 0.004, 0.05), M.bore, 0, -0.1 - i * 0.03, 0.072 + 0.05 * Math.pow((0.034 + i * 0.03) / 0.175, 2), 0.05 + i * 0.08);
    mk(g, C(0.015, 0.17), M.alum, 0, 0.004, -0.27);
    mk(g, P([[-0.355, -0.074], [-0.31, -0.074], [-0.2, -0.022], [-0.17, -0.02], [-0.17, 0.028], [-0.2, 0.034], [-0.355, 0.04]], 0.04, 0.005), M.tan);
    mk(g, Bx(0.042, 0.118, 0.012), M.rubber, 0, -0.017, -0.36);
    if(M.old){
      mk(g,C(.027,.3,18),M.wood,0,.002,.125);
      for(const u of [.13,.4])mk(g,C(.028,.009,18),M.edge,0,.002,u);
    }else{
    mk(g, C(0.025, 0.3, 8), M.alum, 0, 0.002, 0.125, 0, 0, Math.PI / 8);
    mlokRail(g, M, 0.025, 0.002, 0.15, 6, 0.046, 0.024);
    rail(g, M, -0.1, 0.125, 0.03); rail(g, M, 0.13, 0.42, 0.024);
    }
    mk(g, C(0.0085, 0.08), M.steel, 0, 0, 0.42);
    // 鸟笼消焰器（消音器改成配件了）+ 前折叠准星 + 加宽 T 型拉机柄
    mk(g, C(0.0105, 0.05, 12), M.steel, 0, 0, 0.50);
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; mk(g, Bx(0.0025, 0.0025, 0.026), M.bore, Math.cos(a) * 0.0098, Math.sin(a) * 0.0098, 0.535); }
    mk(g, C(0.0062, 0.002), M.bore, 0, 0, 0.551);
    buis(g, M, 0.405, 0.03);
    mk(g, RB(0.048, 0.007, 0.016, 0.002), M.steel, 0, 0.027, -0.098);
    mk(g, C(0.006, 0.026), M.steel, 0.019, 0.012, -0.08);
    mk(g, Bx(0.002, 0.016, 0.04), M.bore, 0.0152, 0.01, 0.02);
    const bolt = part(g, 'bolt', parts); mk(bolt, Bx(0.002, 0.011, 0.034), M.steel, 0.0145, 0.01, 0.02);
    // 机匣销钉、快慢机与空仓挂机释放钮
    for (const s of [-0.0145, 0.0145]) { pin(g, M, s, -0.014, -0.085); pin(g, M, s, -0.014, 0.025); pin(g, M, s, -0.026, -0.025); pin(g, M, s, -0.026, 0.005); }
    mk(g, RB(0.004, 0.008, 0.022, 0.0015), M.steel, -0.0155, -0.022, -0.055, 0.3);
    mk(g, RB(0.004, 0.016, 0.01, 0.0015), M.steel, -0.0155, -0.008, 0.015);
    if(M.old){
      mk(g,new THREE.TorusGeometry(.011,.0023,6,24),M.steel,0,.074,-.068);
      mk(g,RB(.018,.035,.01,.002),M.cera,0,.046,-.068);
      mk(g,Bx(.003,.04,.006),M.steel,0,.054,.4);
    }else{
    // 全息瞄具：斜切梯形护罩 + 激光刻字铭牌 + 黄色警示标 + 锁紧旋钮 + 折叠照门 + 前窗 + 光环十字
    mk(g, P([[-0.022, 0.036], [0.078, 0.036], [0.076, 0.054], [-0.02, 0.054]], 0.045, 0.003), M.alum);
    for (const x of [-0.019, 0.019]) mk(g, P([[0.002, 0.052], [0.062, 0.052], [0.055, 0.1], [0.01, 0.1]], 0.005, 0.002), M.alum, x);
    mk(g, RB(0.044, 0.006, 0.048, 0.0025), M.alum, 0, 0.099, 0.032);
    mk(g, C(0.006, 0.008, 12), M.steel, -0.024, 0.045, -0.002, 0, Math.PI / 2);
    mk(g, Bx(0.012, 0.008, 0.018), M.alum, 0.0, 0.056, -0.012);
    mk(g, Bx(0.002, 0.005, 0.012), M.brass, -0.0225, 0.068, 0.022);
    const hLbl = mk(g, new THREE.PlaneGeometry(0.036, 0.016), M.opticLabel, -0.0232, 0.045, 0.038, 0, -Math.PI / 2); hLbl.userData.keep = true;
    buis(g, M, -0.075, 0.037);
    const win = mk(g, Bx(0.033, 0.042, 0.002), M.clear, 0, 0.074, 0.056); win.userData.keep = true;
    const ring = mk(g, new THREE.TorusGeometry(0.0045, 0.00035, 6, 32), M.dot, 0, 0.074, 0.055); ring.userData.keep = true;
    const dot = mk(g, new THREE.SphereGeometry(0.0006, 6, 4), M.dot, 0, 0.074, 0.055); dot.userData.keep = true;
    }
    // 细节：上机匣倒角高光、上下机匣分缝、前推辅助、防尘盖铰链、快慢机标记、刻印、颗粒握把、城堡螺母、枪托刻线与挂点、消音器滚花、弹匣底板
    hiEdge(g, M, 0.0136, 0.0302, -0.098, 0.122);
    etch(g, M, 0.0152, -0.0062, -0.09, 0.108, 0.0011); etch(g, M, 0.0152, 0.022, -0.095, 0.12);
    etch(g, M, 0.0142, -0.064, 0.04, 0.095);
    mk(g, RB(0.008, 0.009, 0.022, 0.003), M.alum, 0.0172, 0.013, -0.055); mk(g, C(0.0042, 0.004, 12), M.edge, 0.0172, 0.013, -0.07);
    mk(g, C(0.0012, 0.05, 8), M.steel, 0.0157, -0.0015, -0.005);
    for (let i = 0; i < 3; i++) mk(g, Bx(0.0008, 0.0016, 0.0016), M.edge, -0.0152, -0.013, -0.066 + i * 0.011);
    serial(g, 'HALCYON 5.56 GH-2290', 0.0143, -0.048, 0.066, 0.046, 0.0056, true);
    screw(g, M, 0.0225, 0.045, 0.066, 0.0018);
    stipple(g, M, [[-0.036, -0.052], [-0.047, -0.118], [-0.08, -0.114], [-0.07, -0.062]], 0.0155, M.stipTan);
    mk(g, C(0.0175, 0.006, 12), M.steel, 0, 0.004, -0.118);
    for (const rz of [Math.PI / 4, -Math.PI / 4]) mk(g, Bx(0.036, 0.003, 0.0065), M.bore, 0, 0.004, -0.115, 0, 0, rz);
    etch(g, M, 0.0201, 0.016, -0.34, -0.215); etch(g, M, 0.0201, -0.03, -0.33, -0.25);
    mk(g, Bx(0.041, 0.004, 0.018), M.bore, 0, -0.052, -0.33);
    qd(g, M, -0.0165, -0.01, -0.125);
    mk(mag, RB(0.028, 0.008, 0.066, 0.002), M.poly, 0, -0.243, 0.117, 0.04);
    return { sightH: 0.074, eyeU: -0.02, eyeDist: 0.2, muzzleU: 0.552, mountU: 0.502, grip: [-0.05, -0.078], tilt: 0.34, trigV: -0.05, fore: [0.3, -0.026], foreR: 0.025, magAt: [0.07, -0.085], hip: [0.072, -0.128, -0.29] };
  },

  // 泵动霰弹枪：钢制机匣、木质枪托和护木、侧挂弹壳
  breaker(g, M, parts) {
    mk(g, P([[-0.09, -0.03], [0.12, -0.03], [0.12, 0.028], [0.1, 0.032], [-0.07, 0.032], [-0.09, 0.02]], 0.034, 0.004), M.steel);
    mk(g, C(0.0115, 0.44), M.steel, 0, 0.012, 0.12); mk(g, C(0.0085, 0.002), M.bore, 0, 0.012, 0.561);
    mk(g, C(0.011, 0.37), M.steel, 0, -0.016, 0.12); mk(g, C(0.0125, 0.016), M.steel, 0, -0.016, 0.49);
    mk(g, Bx(0.012, 0.03, 0.012), M.steel, 0, -0.002, 0.47);
    mk(g, new THREE.SphereGeometry(0.0028, 8, 6), M.brass, 0, 0.0255, 0.552);
    mk(g, Bx(0.034, 0.004, 0.18), M.steel, 0, 0.0255, 0.2);
    const pump = part(g, 'pump', parts);
    const pm = mk(pump, C(0.022, 0.15, 20), M.wood, 0, -0.008, 0.2); pm.scale.set(1, 0.92, 1);
    for (let i = 0; i < 7; i++) mk(pump, C(0.0224, 0.003, 20), M.bore, 0, -0.008, 0.215 + i * 0.018).scale.set(1, 0.92, 1);
    mk(g, P([[-0.085, 0.022], [-0.085, -0.03], [-0.13, -0.048], [-0.37, -0.105], [-0.375, 0.006], [-0.2, 0.014]], 0.036, 0.008, null, 10), M.wood);
    mk(g, Bx(0.038, 0.118, 0.014), M.rubber, 0, -0.048, -0.38, -0.08);
    guard(g, M, M.steel, -0.02, 0.035, -0.028, -0.054);
    mk(g, Bx(0.004, 0.034, 0.1), M.poly, -0.019, 0.0, 0.015);
    for (let i = 0; i < 4; i++) { const u = -0.02 + i * 0.022; mk(g, C(0.0105, 0.044, 12), M.hull, -0.031, -0.012, u, Math.PI / 2); mk(g, C(0.011, 0.011, 12), M.brass, -0.031, -0.023, u, Math.PI / 2); }
    mk(g, Bx(0.022, 0.004, 0.07), M.bore, 0, -0.0305, 0.06);
    for (const s of [-0.0175, 0.0175]) { pin(g, M, s, -0.01, -0.04); pin(g, M, s, -0.01, 0.03); }
    // 细节：机匣倒角高光、刻线、抛壳口和枪机面、横栓保险、扳机组螺丝、刻印、泵动护木钢箍、弹仓帽滚花、枪颈防滑纹、枪托挂点
    hiEdge(g, M, 0.0152, 0.0315, -0.066, 0.098);
    etch(g, M, 0.0171, 0.02, -0.08, 0.115); etch(g, M, 0.0171, -0.022, -0.085, 0.115);
    etchV(g, M, 0.0171, -0.028, 0.03, 0.108);
    mk(g, Bx(0.002, 0.017, 0.05), M.bore, 0.0171, 0.006, 0.045); mk(g, Bx(0.0015, 0.015, 0.02), M.edge, 0.0166, 0.006, 0.03);
    mk(g, C(0.0035, 0.04, 10), M.steel, 0.02, -0.026, 0.0, 0, Math.PI / 2); mk(g, C(0.0037, 0.003, 10), M.hull, 0.0205, -0.026, 0.0, 0, Math.PI / 2);
    screw(g, M, 0.017, -0.016, -0.065); screw(g, M, 0.017, -0.016, 0.098);
    serial(g, 'BREAKER 12GA GH-0731', 0.0172, -0.014, 0.05, 0.06, 0.0065);
    for (const u of [0.2, 0.346]) mk(pump, C(0.0228, 0.004, 20), M.steel, 0, -0.008, u).scale.set(1, 0.92, 1);
    knurl(g, M, 0.0128, -0.016, 0.493, 3, 0.005, 12);
    screw(g, M, 0.006, -0.002, 0.464, 0.0016);
    stipple(g, M, [[-0.095, 0.012], [-0.095, -0.026], [-0.15, -0.045], [-0.16, 0.006]], 0.0183);
    mk(g, new THREE.TorusGeometry(0.0055, 0.0012, 6, 16), M.steel, 0, -0.106, -0.33, 0, Math.PI / 2);
    for (let i = 0; i < 8; i++) mk(g, Bx(0.002, 0.0012, 0.006), M.bore, 0, 0.0275, 0.13 + i * 0.024);
    return { sightH: 0.027, eyeU: -0.07, eyeDist: 0.27, muzzleU: 0.562, grip: [-0.12, -0.058], tilt: 0.55, trigV: -0.04, fore: [0.27, -0.03], foreR: 0.024, magAt: [0.06, -0.04], hip: [0.072, -0.118, -0.29] };
  },

  // 精确射手步枪：加长护木、枪口制退器、精确枪托、光学瞄准镜
  marrow(g, M, parts) {
    mk(g, P([[-0.12, -0.008], [0.14, -0.008], [0.14, 0.034], [-0.115, 0.034], [-0.12, 0.028]], 0.033, 0.003), M.alum);
    mk(g, P([[-0.11, -0.008], [0.125, -0.008], [0.125, -0.035], [0.115, -0.075], [0.04, -0.075], [0.035, -0.045], [-0.025, -0.045], [-0.08, -0.04], [-0.11, -0.022]], 0.031, 0.003), M.alum);
    mk(g, P([[-0.065, -0.04], [-0.028, -0.045], [-0.046, -0.135], [-0.094, -0.13], [-0.082, -0.075]], 0.031, 0.005), M.odg);
    guard(g, M, M.alum, -0.028, 0.032, -0.043, -0.068);
    const mag = part(g, 'mag', parts);
    mk(mag, P(magPts(0.11, 0.046, -0.07, 0.13, 0.016), 0.028, 0.003), M.steel);
    mk(mag, Bx(0.032, 0.01, 0.072), M.poly, 0, -0.2, 0.094);
    if(M.old)mk(g,C(.029,.36,18),M.wood,0,.003,.14);
    else{
    mk(g, C(0.028, 0.36, 8), M.alum, 0, 0.003, 0.14, 0, 0, Math.PI / 8);
    mlokRail(g, M, 0.028, 0.003, 0.17, 6, 0.05, 0.026);
    rail(g, M, -0.115, 0.14, 0.034); rail(g, M, 0.145, 0.49, 0.029);
    }
    mk(g, C(0.0095, 0.12), M.steel, 0, 0, 0.5);
    mk(g, C(0.015, 0.065), M.steel, 0, 0, 0.62);
    for (let i = 0; i < 3; i++) for (const x of [-0.0152, 0.0152]) mk(g, Bx(0.003, 0.016, 0.009), M.bore, x, 0, 0.634 + i * 0.016);
    mk(g, C(0.0055, 0.002), M.bore, 0, 0, 0.686);
    mk(g, C(0.016, 0.19), M.alum, 0, 0.004, -0.31);
    mk(g, P([[-0.13, 0.03], [-0.13, -0.035], [-0.2, -0.05], [-0.22, -0.1], [-0.405, -0.1], [-0.405, 0.035], [-0.3, 0.04], [-0.29, 0.06], [-0.2, 0.06], [-0.19, 0.035]], 0.045, 0.006), M.odg);
    mk(g, Bx(0.047, 0.138, 0.012), M.rubber, 0, -0.032, -0.41);
    mk(g, Bx(0.046, 0.006, 0.016), M.alum, 0, 0.031, -0.112);
    mk(g, Bx(0.002, 0.017, 0.045), M.bore, 0.0167, 0.012, 0.02);
    const bolt = part(g, 'bolt', parts); mk(bolt, Bx(0.002, 0.012, 0.04), M.steel, 0.016, 0.012, 0.02);
    for (const s of [-0.016, 0.016]) { pin(g, M, s, -0.015, -0.095); pin(g, M, s, -0.015, 0.03); pin(g, M, s, -0.028, -0.028); }
    // 瞄准镜：镜环 + 镜筒（目镜/物镜扩口）+ 调节转轮 + 前后镜片
    for (const u of [-0.03, 0.085]) { mk(g, Bx(0.03, 0.026, 0.016), M.alum, 0, 0.05, u); mk(g, L([[0.0172, -0.008], [0.0172, 0.008]], 20), M.alum, 0, 0.074, u); }
    mk(g, L([[0.0175, -0.118], [0.0215, -0.112], [0.0215, -0.06], [0.0156, -0.045], [0.0156, 0.12], [0.0255, 0.17], [0.0255, 0.212], [0.0225, 0.214]], 32), M.alumD, 0, 0.074, 0);
    mk(g, C(0.011, 0.016, 20), M.alum, 0, 0.096, 0.035, Math.PI / 2); mk(g, C(0.0115, 0.006, 20), M.steel, 0, 0.1, 0.035, Math.PI / 2);
    mk(g, C(0.011, 0.016, 20), M.alum, 0.022, 0.074, 0.035, 0, Math.PI / 2);
    mk(g, C(0.0225, 0.001, 28), M.glass, 0, 0.074, 0.209);
    const lens = part(g, 'lens', parts); const lr = mk(lens, new THREE.CircleGeometry(0.0172, 32), M.glass, 0, 0.074, -0.114); lr.userData.keep = true; // 平面圆片，贴图坐标正好对应画中画画面
    // 细节：上机匣倒角高光、分缝、前推辅助、刻印、颗粒握把、枪托贴腮调节钮和刻线、瞄准镜滚花/转轮刻度/倍率标线
    hiEdge(g, M, 0.0148, 0.0342, -0.11, 0.135);
    etch(g, M, 0.0167, -0.0082, -0.105, 0.12, 0.0011); etch(g, M, 0.0167, 0.025, -0.112, 0.135);
    etch(g, M, 0.0157, -0.066, 0.045, 0.11);
    mk(g, RB(0.008, 0.009, 0.022, 0.003), M.alum, 0.019, 0.016, -0.062); mk(g, C(0.0042, 0.004, 12), M.edge, 0.019, 0.016, -0.077);
    serial(g, 'MARROW 7.62 GH-3355', 0.0157, -0.05, 0.078, 0.046, 0.0056, true);
    screw(g, M, 0.0165, 0.02, 0.12);
    stipple(g, M, [[-0.038, -0.056], [-0.05, -0.122], [-0.086, -0.118], [-0.076, -0.066]], 0.016, M.stipOdg);
    for (const u of [-0.24, -0.33]) mk(g, C(0.0045, 0.006, 12), M.edge, 0.0285, 0.047, u, 0, Math.PI / 2);
    etch(g, M, 0.0226, 0.036, -0.395, -0.2); etch(g, M, 0.0226, -0.06, -0.39, -0.23);
    mk(g, C(0.005, 0.003, 12), M.bore, 0.0242, -0.08, -0.38, 0, Math.PI / 2);
    knurl(g, M, 0.0218, 0.074, -0.108, 7, 0.006, 24);
    for (const y of [0.1, 0.104, 0.108]) mk(g, C(0.0113, 0.0012, 20), M.bore, 0, y, 0.035, Math.PI / 2);
    for (const x of [0.0126, 0.0166, 0.0206]) mk(g, C(0.0113, 0.0012, 20), M.bore, x, 0.074, 0.035, 0, Math.PI / 2);
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; mk(g, Bx(0.0008, 0.004, 0.0012), M.edge, Math.cos(a) * 0.0114, 0.106, 0.035 + Math.sin(a) * 0.0114, 0, -a); }
    mk(g, Bx(0.0012, 0.0016, 0.004), M.edge, 0, 0.0962, -0.085);
    serial(g, 'GH 3-12x44', 0.0158, 0.074, 0.03, 0.034, 0.0045, true);
    return { sightH: 0.074, eyeU: -0.118, eyeDist: 0.1, muzzleU: 0.69, grip: [-0.062, -0.084], tilt: 0.34, trigV: -0.055, fore: [0.33, -0.027], foreR: 0.028, magAt: [0.08, -0.09], hip: [0.072, -0.132, -0.29] };
  },
};

// 生成一把枪（含手臂）。返回 { group, meta, parts }
// 敌人手里的枪：同一套模型，不带手臂，所有零件合成一个几何体，材质颜色写进顶点色（一次绘制）
const GEO = {};
export function gunGeometry(key,theme) {
  const id=theme+':'+key;
  if (GEO[id]) return GEO[id];
  const M = themed(theme), g = new THREE.Group(), meta = BUILD[key](g, M, {});
  g.updateMatrixWorld(true);
  const gs = [];
  g.traverse(o => {
    if (!o.isMesh) return;
    const x = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()); x.applyMatrix4(o.matrixWorld);
    for (const k of Object.keys(x.attributes)) if (k !== 'position' && k !== 'normal') x.deleteAttribute(k);
    const c = o.material.color || new THREE.Color(0.2, 0.2, 0.2), n = x.attributes.position.count, col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
    x.setAttribute('color', new THREE.BufferAttribute(col, 3)); x.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    gs.push(x); o.geometry.dispose();
  });
  const geo = mergeGeometries(gs); gs.forEach(x => x.dispose());
  geo.rotateY(Math.PI); // 敌人朝 +z，枪口也朝 +z：此后零件坐标 (x, v, u)
  return (GEO[id] = { geo, meta });
}

// ---------- 配件外观：消音器/制退器、握把、扩容弹匣、枪托 ----------
const STOCK_AT = { vesper: [-0.335, -0.017, 0.034], halcyon: [-0.355, -0.017, 0.04], marrow: [-0.405, -0.032, 0.045], breaker: [-0.375, -0.048, 0.036] }; // [托底 u, 中心 v, 宽度]
function addMods(g, M, meta, parts, mods, key) {
  if (!mods) return;
  const it = k => (mods[k] && ITEMS[mods[k].key] ? ITEMS[mods[k].key].mod : null);
  const mz = it('muzzle');
  if (mz) {
    const u = (meta.mountU ?? meta.muzzleU) - 0.004, r = mz.r, n = mz.len; // 有消焰器的枪，枪口装置套在消焰器外面
    if (mz.noise < 1) {
      mk(g, C(r, n, 20), M.alum, 0, 0, u);
      mk(g, C(r * 1.05, 0.014, 20), M.steel, 0, 0, u); mk(g, C(r * 1.03, 0.008, 20), M.steel, 0, 0, u + n - 0.008);
      knurl(g, M, r * 1.012, 0, u + 0.03, Math.floor((n - 0.05) / 0.012), 0.012, 20);
      mk(g, C(r * 0.42, 0.002), M.bore, 0, 0, u + n);
    } else {
      mk(g, C(r, n, 12), M.steel, 0, 0, u);
      for (let i = 0; i < 3; i++) for (const x of [-1, 1]) mk(g, Bx(0.003, r * 1.1, 0.007), M.bore, x * r * 0.92, 0, u + 0.012 + i * 0.012);
      mk(g, C(r * 0.55, 0.002), M.bore, 0, 0, u + n);
    }
    meta.muzzleU = u + n;
  }
  const gp = it('grip');
  if (gp && meta.fore && !parts.pump) {
    const fu = meta.fore[0] + 0.065, top = meta.fore[1] + 0.008; // 握把顶贴着护木底面
    if (gp.ads < 1) mk(g, P([[fu - 0.05, top], [fu + 0.03, top], [fu + 0.03, top - 0.014], [fu - 0.035, top - 0.032]], 0.02, 0.003), M.poly); // 斜角握把
    else {
      mk(g, P([[fu - 0.013, top], [fu + 0.014, top], [fu + 0.011, top - 0.085], [fu - 0.013, top - 0.082]], 0.022, 0.004), M.poly); // 垂直握把
      for (let i = 0; i < 4; i++) mk(g, Bx(0.0226, 0.0012, 0.027), M.bore, 0, top - 0.022 - i * 0.015, fu);
      mk(g, C(0.0118, 0.006, 14), M.poly, 0, top - 0.085, fu, Math.PI / 2);
    }
  }
  const mg = it('mag');
  if (mg && parts.mag) {
    const s = mg.magK >= 2 ? 1.5 : 1.3, top = meta.magAt ? meta.magAt[1] + 0.01 : -0.118;
    parts.mag.scale.y = s; parts.mag.position.y = top * (1 - s);
  }
  const st = it('stock'), sa = STOCK_AT[key];
  if (st && sa) {
    const [u, v, w] = sa;
    if (st.recoil < 1) { mk(g, RB(w * 1.06, 0.12, 0.016, 0.004), M.rubber, 0, v, u - 0.006); mk(g, RB(w * 0.85, 0.012, 0.1, 0.003), M.poly, 0, v + 0.058, u + 0.07); for (const x of [-1, 1]) mk(g, C(0.0035, 0.004, 10), M.edge, x * w * 0.43 + 0.002, v + 0.05, u + 0.07, 0, Math.PI / 2); }
    else mk(g, RB(w * 0.9, 0.1, 0.008, 0.003), M.alum, 0, v, u - 0.002);
  }
}

export function buildGunModel(key) {
  const M = gunMats(), g = new THREE.Group();
  BUILD[key](g, M, {});
  bake(g);
  return g;
}

export function buildGun(key, mods = null,theme) {
  const M = themed(theme);
  const g = new THREE.Group(), parts = {};
  const meta = BUILD[key](g, M, parts);
  addMods(g, M, meta, parts, mods, key);
  rightHand(g, M, meta.grip, meta.tilt, meta.trigV);
  if (meta.fore) leftHand(part(g, 'lh', parts), M, meta.fore, meta.foreR);
  else pistolLeftHand(part(g, 'lh', parts), M, meta.grip, meta.tilt);
  bake(g);
  meta.ads = [0, -meta.sightH, meta.eyeU - meta.eyeDist];
  return { group: g, meta, parts };
}

// 释放一把枪的几何体（材质是共享的，不释放）
export function disposeGun(group) { group.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
