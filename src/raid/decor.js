// 场景美术：程序化纹理（人字拼木地板、大理石、地毯、瓷砖、墙纸护墙板、藻井天花）、窗外 3D 城市、灯具、家具。
// 全部用代码画，没有图片或模型文件。
import { salon, fittings, aisle, panelBay, bakeSalonLight } from './auction.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CELL, N, WALL_H } from './map.js';
import { heightField, normalTex, roughTex, wrapTex } from './proctex.js';
import { glassLook, holoMat, rift, liquidMat, poolMat, ANIM, regHide } from './look.js';

const R = Math.random, V2 = THREE.Vector2;
const S = o => new THREE.MeshStandardMaterial(o);
const glow = (r, g, b) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b) }); // 亮度可以超过 1，后期泛光会让它发光
function cv(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
// 画布亮度 → 高度场（正方形画布）
function lum(c) { const n = c.width, d = c.getContext('2d').getImageData(0, 0, n, n).data, h = new Float32Array(n * n); for (let i = 0; i < n * n; i++) h[i] = (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 765; return h; }
function grain(c, w, h, a) { const d = c.getImageData(0, 0, w, h); for (let i = 0; i < d.data.length; i += 4) { const n = (R() - 0.5) * a; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n; } c.putImageData(d, 0, 0); }
// 一套 颜色 / 法线 / 粗糙度 贴图
function texSet(n, color, height, rough, k, rep) {
  const h = lum(height);
  return { map: wrapTex(color, rep, true), normalMap: normalTex(h, n, k, rep), roughnessMap: rough ? wrapTex(rough, rep) : null };
}

// ---------- 地面 ----------
// 人字拼木地板：板长 L、宽 W；两条"台阶"状的板带交替铺满（周期 2L，正好平铺）
function parquet() {
  const n = 512, W = 32, L = 128, seen = new Set(), planks = [];
  for (let m = -3; m <= 3; m++) for (let k = -20; k <= 20; k++) {
    const bx = m * L + k * W, by = -m * L + k * W;
    for (const p of [[bx, by, L, W], [bx + L, by + W - L, W, L]]) {
      const x = ((p[0] % n) + n) % n, y = ((p[1] % n) + n) % n, key = x + ',' + y + ',' + p[2];
      if (!seen.has(key)) { seen.add(key); planks.push([x, y, p[2], p[3]]); }
    }
  }
  const each = (c, f) => { for (const p of planks) for (const ox of [0, -n]) for (const oy of [0, -n]) f(c, p[0] + ox, p[1] + oy, p[2], p[3]); };
  const col = cv(n, n, (c) => {
    for (const p of planks) { p.c = `hsl(${24 + R() * 9},${38 + R() * 16}%,${25 + R() * 13}%)`; }
    each(c, (c, x, y, w, h) => {
      const p = planks.find(q => (q[0] - x) % n === 0 && (q[1] - y) % n === 0 && q[2] === w);
      c.fillStyle = p.c; c.fillRect(x, y, w, h);
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
      const hor = w > h;
      for (let i = 0; i < 7; i++) {
        c.strokeStyle = `rgba(${R() < 0.5 ? '35,18,8' : '120,72,38'},${0.12 + R() * 0.18})`; c.lineWidth = 0.6 + R() * 1.4; c.beginPath();
        const o = R() * (hor ? h : w), f = 0.02 + R() * 0.05, a = 1 + R() * 2, ph = R() * 6;
        for (let t = 0; t <= (hor ? w : h); t += 4) hor ? c.lineTo(x + t, y + o + Math.sin(t * f + ph) * a) : c.lineTo(x + o + Math.sin(t * f + ph) * a, y + t);
        c.stroke();
      }
      c.restore();
      c.strokeStyle = 'rgba(18,9,4,.75)'; c.lineWidth = 1.5; c.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    });
    grain(c, n, n, 10);
  });
  const hgt = cv(n, n, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, n, n); each(c, (c, x, y, w, h) => { c.fillStyle = `rgb(${215 + R() * 40 | 0},0,0)`; c.strokeStyle = '#000'; c.lineWidth = 2.5; c.strokeRect(x, y, w, h); }); });
  const rgh = cv(n, n, c => { c.fillStyle = 'rgb(130,130,130)'; c.fillRect(0, 0, n, n); each(c, (c, x, y, w, h) => { c.strokeStyle = 'rgb(220,220,220)'; c.lineWidth = 2; c.strokeRect(x, y, w, h); }); grain(c, n, n, 30); });
  return texSet(n, col, hgt, rgh, 3, 1);
}
// 大理石：一格（2 米）= 2×2 块 1 米的米金卡拉卡塔石板，每块纹路不同
function marble(theme = 'solstice') {
  const n = 512, t = n / 2, isM = theme === 'matrix';
  const vein = (c, x0, y0) => {
    const count = isM ? 6 : 4;
    for (let v = 0; v < count; v++) {
      let x = x0 + R() * t, y = y0 + R() * t, a = R() * 6.28; const pts = [];
      for (let s = 0; s < 70; s++) { pts.push([x, y]); a += (R() - 0.5) * 0.5; x += Math.cos(a) * 6; y += Math.sin(a) * 6; }
      const stList = isM
        ? [[9, 'rgba(95,112,118,.12)'], [3.2, 'rgba(155,172,178,.18)'], [1.1, 'rgba(215,226,230,.26)']]
        : [[10, 'rgba(195,152,88,.14)'], [3.5, 'rgba(175,134,76,.18)'], [1.2, 'rgba(130,104,74,.20)']];
      for (const [w, st] of stList) { c.lineWidth = w * (0.5 + R()); c.strokeStyle = st; c.beginPath(); pts.forEach(p => c.lineTo(p[0], p[1])); c.stroke(); }
    }
  };
  const col = cv(n, n, c => {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const x0 = i * t, y0 = j * t, g = c.createLinearGradient(x0, y0, x0 + t, y0 + t);
      if (isM) {
        const b = 26 + R() * 10; g.addColorStop(0, `rgb(${b},${b + 5},${b + 7})`); g.addColorStop(1, `rgb(${b - 6},${b - 1},${b + 1})`);
      } else {
        const b = 222 + R() * 10; g.addColorStop(0, `rgb(${b},${b - 8},${b - 18})`); g.addColorStop(1, `rgb(${b - 12},${b - 20},${b - 32})`);
      }
      c.fillStyle = g; c.fillRect(x0, y0, t, t);
      c.save(); c.beginPath(); c.rect(x0, y0, t, t); c.clip(); c.filter = 'blur(3px)';
      for (let m = 0; m < 4; m++) {
        c.fillStyle = isM ? 'rgba(42,54,58,0.16)' : `rgba(${180 + R() * 35 | 0},${145 + R() * 30 | 0},${100 + R() * 25 | 0},0.08)`;
        c.beginPath(); c.ellipse(x0 + R() * t, y0 + R() * t, 28 + R() * 55, 16 + R() * 38, R() * 3.14, 0, 7); c.fill();
      }
      c.filter = isM ? 'blur(0.7px)' : 'blur(1.2px)'; vein(c, x0, y0); c.filter = 'none'; c.restore();
    }
    c.strokeStyle = isM ? 'rgba(130,114,78,0.52)' : 'rgba(115,96,74,.75)'; c.lineWidth = 2; for (let i = 0; i <= 2; i++) { c.beginPath(); c.moveTo(i * t, 0); c.lineTo(i * t, n); c.moveTo(0, i * t); c.lineTo(n, i * t); c.stroke(); }
    grain(c, n, n, 4);
  });
  const hgt = cv(n, n, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, n, n); c.strokeStyle = '#000'; c.lineWidth = 3; for (let i = 0; i <= 2; i++) { c.beginPath(); c.moveTo(i * t, 0); c.lineTo(i * t, n); c.moveTo(0, i * t); c.lineTo(n, i * t); c.stroke(); } });
  const rgh = cv(n, n, c => {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const rv = (isM ? 42 : 32) + (R() * (isM ? 16 : 24) | 0); c.fillStyle = `rgb(${rv},${rv},${rv})`; c.fillRect(i * t, j * t, t, t); }
    if (isM) {
      c.save(); c.filter = 'blur(6px)';
      for (let k = 0; k < 7; k++) {
        c.fillStyle = k < 4 ? 'rgba(18,18,18,0.65)' : 'rgba(115,115,115,0.45)';
        c.beginPath(); c.ellipse(R() * n, R() * n, 30 + R() * 75, 16 + R() * 40, R() * 3.14, 0, 7); c.fill();
      }
      c.filter = 'none'; c.restore();
    }
    c.strokeStyle = isM ? 'rgb(185,185,185)' : 'rgb(195,195,195)'; c.lineWidth = 3; for (let i = 0; i <= 2; i++) { c.beginPath(); c.moveTo(i * t, 0); c.lineTo(i * t, n); c.moveTo(0, i * t); c.lineTo(n, i * t); c.stroke(); } grain(c, n, n, isM ? 12 : 10);
  });
  return texSet(n, col, hgt, rgh, isM ? 2.6 : 2, 1);
}
// 酒店地毯：菱格 + 圆形团花，灰度画好再由房间颜色染色；一格铺 2×2 个图案
function carpet() {
  const n = 256;
  const col = cv(n, n, c => {
    c.fillStyle = '#d4d4d4'; c.fillRect(0, 0, n, n);
    c.strokeStyle = '#8c8c8c'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, n / 2); c.lineTo(n / 2, 0); c.lineTo(n, n / 2); c.lineTo(n / 2, n); c.closePath(); c.stroke();
    c.strokeStyle = '#f2f2f2'; c.lineWidth = 2; c.stroke();
    const flower = (x, y, s) => {
      c.fillStyle = '#9a9a9a'; for (let k = 0; k < 8; k++) { c.save(); c.translate(x, y); c.rotate(k * Math.PI / 4); c.beginPath(); c.ellipse(0, s * 0.55, s * 0.18, s * 0.42, 0, 0, 7); c.fill(); c.restore(); }
      c.fillStyle = '#ededed'; c.beginPath(); c.arc(x, y, s * 0.32, 0, 7); c.fill(); c.fillStyle = '#7a7a7a'; c.beginPath(); c.arc(x, y, s * 0.14, 0, 7); c.fill();
    };
    flower(n / 2, n / 2, 44); for (const [x, y] of [[0, 0], [n, 0], [0, n], [n, n]]) flower(x, y, 30);
    c.fillStyle = '#ababab'; for (const [x, y] of [[n / 4, n / 4], [3 * n / 4, n / 4], [n / 4, 3 * n / 4], [3 * n / 4, 3 * n / 4]]) { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); }
    grain(c, n, n, 34);
  });
  const fib = heightField(n, { blur: 0 });
  return { map: wrapTex(col, 2, true), normalMap: normalTex(fib, n, 2.2, 2), roughnessMap: null };
}
// 瓷砖（后厨、医务室）：25 厘米方砖
function tiles() {
  const n = 256, t = 32;
  const col = cv(n, n, c => { c.fillStyle = '#7d7a76'; c.fillRect(0, 0, n, n); for (let y = 0; y < n; y += t) for (let x = 0; x < n; x += t) { const b = 228 + R() * 18 | 0; c.fillStyle = `rgb(${b},${b},${b - 4})`; c.fillRect(x + 1.5, y + 1.5, t - 3, t - 3); } grain(c, n, n, 6); });
  const hgt = cv(n, n, c => { c.fillStyle = '#000'; c.fillRect(0, 0, n, n); c.fillStyle = '#fff'; for (let y = 0; y < n; y += t) for (let x = 0; x < n; x += t) c.fillRect(x + 2, y + 2, t - 4, t - 4); });
  const rgh = cv(n, n, c => { c.fillStyle = 'rgb(200,200,200)'; c.fillRect(0, 0, n, n); c.fillStyle = 'rgb(40,40,40)'; for (let y = 0; y < n; y += t) for (let x = 0; x < n; x += t) c.fillRect(x + 2, y + 2, t - 4, t - 4); });
  return texSet(n, col, hgt, rgh, 2, 1);
}
const FM = {};
// 地面材质：0 地毯 1 木地板 2 大理石 3 瓷砖
export function floorMats(theme = 'solstice') {
  if (FM[theme]) return FM[theme];
  const isM = theme === 'matrix';
  const c = carpet(), p = parquet(), m = marble(theme), t = tiles();
  FM[theme] = [
    S({ ...c, roughness: 0.97, normalScale: new V2(0.7, 0.7) }),
    S({ ...p, roughness: 1, normalScale: new V2(0.6, 0.6), envMapIntensity: 1.15 }),
    S({ ...m, roughness: 1, normalScale: new V2(isM ? 0.55 : 0.42, isM ? 0.55 : 0.42), envMapIntensity: isM ? 1.55 : 1.55 }),
    S({ ...t, color: isM ? new THREE.Color(0x222c2e) : new THREE.Color(0xffffff), roughness: isM ? 0.5 : 1, normalScale: new V2(0.6, 0.6), envMapIntensity: isM ? 1.4 : 0.8 }),
  ];
  return FM[theme];
}

// ---------- 墙：大马士革花纹墙纸 + 护墙木板（至日酒店） / 黑曜石金属板（矩阵穹顶） ----------
const WM = {};
export function wallMat(theme = 'solstice') {
  if (WM[theme]) return WM[theme];
  const isM = theme === 'matrix';
  const n = 512, py = n / WALL_H, sq = CELL / WALL_H;
  const yCrown = 16, yRail = Math.round(n - 1.0 * py), yPanel = yRail + 12, yBase = n - 22;
  const motif = (c, x, y) => {
    c.save(); c.translate(x, y); c.scale(1, sq);
    c.beginPath(); for (const s of [1, -1]) { c.moveTo(0, -46); c.bezierCurveTo(s * 34, -34, s * 38, 2, s * 10, 12); c.bezierCurveTo(s * 34, 20, s * 22, 44, 0, 50); } c.fill();
    c.beginPath(); c.arc(0, -56, 6, 0, 7); c.fill();
    c.lineWidth = 3; for (const s of [1, -1]) { c.beginPath(); c.arc(s * 30, -6, 10, 0.5, 5.6); c.stroke(); c.beginPath(); c.moveTo(s * 8, 54); c.quadraticCurveTo(s * 30, 64, s * 44, 52); c.stroke(); }
    c.restore();
  };
  const layout = (c, paper, crown, rail, wood, panelIn, base, drawMotif) => {
    c.fillStyle = paper; c.fillRect(0, 0, n, yRail);
    if (drawMotif) { c.save(); c.beginPath(); c.rect(0, yCrown, n, yRail - yCrown); c.clip(); for (let row = 0; row < 8; row++) for (let col = -1; col < 5; col++) drawMotif(c, col * 128 + (row % 2) * 64 + 64, yCrown + 30 + row * 128 * sq); c.restore(); }
    c.fillStyle = crown; c.fillRect(0, 0, n, yCrown);
    c.fillStyle = rail; c.fillRect(0, yRail, n, yPanel - yRail);
    c.fillStyle = wood; c.fillRect(0, yPanel, n, yBase - yPanel);
    for (const x of [18, n / 2 + 10]) { c.fillStyle = panelIn; c.fillRect(x, yPanel + 14, n / 2 - 28, yBase - yPanel - 28); }
    c.fillStyle = base; c.fillRect(0, yBase, n, n - yBase);
  };
  const col = cv(n, n, c => {
    if (isM) {
      layout(c, '#1a2124', '#141a1c', '#5c523c', '#12181a', '#182022', '#0b0f10', null);
      c.save(); c.beginPath(); c.rect(0, yCrown, n, yRail - yCrown); c.clip();
      for (let v = 0; v < 14; v++) {
        let vx = R() * n, vy = yCrown + R() * (yRail - yCrown), a = Math.PI * 0.48 + (R() - 0.5) * 0.6;
        c.strokeStyle = v % 2 === 0 ? 'rgba(130,148,154,0.08)' : 'rgba(180,196,200,0.07)';
        c.lineWidth = 1.2 + R() * 2.8; c.beginPath();
        for (let s = 0; s < 45; s++) { c.lineTo(vx, vy); a += (R() - 0.5) * 0.4; vx += Math.cos(a) * 6; vy += Math.sin(a) * 6; }
        c.stroke();
      }
      c.restore();
      c.fillStyle = 'rgba(6,10,11,0.55)'; for (let x = 0; x < n; x += 128) c.fillRect(x, yCrown, 2, yRail - yCrown);
      c.fillStyle = 'rgba(130,114,78,0.28)'; c.fillRect(0, yCrown, n, 2); c.fillRect(0, yRail + 2, n, 2);
    } else {
      layout(c, '#e6dac4', '#f3ead9', '#c99c4e', '#3e2212', '#4c2b17', '#1c1008', (c, x, y) => { c.fillStyle = 'rgba(155,115,62,.14)'; c.strokeStyle = 'rgba(155,115,62,.14)'; motif(c, x, y); });
      c.fillStyle = 'rgba(110,82,52,.14)'; for (let x = 0; x < n; x += 128) c.fillRect(x, yCrown, 2, yRail - yCrown);
      c.fillStyle = '#c89e52'; c.fillRect(0, yCrown, n, 3);
      c.fillStyle = '#2c180c'; c.fillRect(0, yRail - 3, n, 3); c.fillRect(0, yPanel - 2, n, 3);
      c.fillStyle = 'rgba(255,220,160,.28)'; c.fillRect(0, yRail + 2, n, 2);
    }
    const aoTop = c.createLinearGradient(0, 0, 0, 72); aoTop.addColorStop(0, 'rgba(10,5,2,0.44)'); aoTop.addColorStop(1, 'rgba(10,5,2,0)');
    c.fillStyle = aoTop; c.fillRect(0, 0, n, 72);
    const aoBot = c.createLinearGradient(0, n - 56, 0, n); aoBot.addColorStop(0, 'rgba(8,4,2,0)'); aoBot.addColorStop(1, 'rgba(8,4,2,0.5)');
    c.fillStyle = aoBot; c.fillRect(0, n - 56, n, 56);
    grain(c, n, n, 6);
  });
  const hgt = cv(n, n, c => layout(c, '#808080', '#e0e0e0', '#ffffff', '#909090', '#c0c0c0', '#d0d0d0', isM ? null : (c, x, y) => { c.fillStyle = '#8c8c8c'; c.strokeStyle = '#8c8c8c'; motif(c, x, y); }));
  const rgh = cv(n, n, c => layout(c, isM ? 'rgb(92,92,92)' : 'rgb(205,205,205)', 'rgb(160,160,160)', 'rgb(68,68,68)', isM ? 'rgb(82,82,82)' : 'rgb(105,105,105)', isM ? 'rgb(82,82,82)' : 'rgb(95,95,95)', 'rgb(110,110,110)', null));
  WM[theme] = S({ ...texSet(n, col, hgt, rgh, 5, 1), roughness: 1, normalScale: new V2(0.8, 0.8), envMapIntensity: isM ? 1.25 : 0.9 });
  return WM[theme];
}

// ---------- 天花板：每格一个方形藻井 ----------
const CM = {};
export function ceilMat(theme = 'solstice') {
  if (CM[theme]) return CM[theme];
  const isM = theme === 'matrix';
  const n = 256, b = 26;
  const col = cv(n, n, c => {
    c.fillStyle = isM ? '#131a1c' : '#efe5d2'; c.fillRect(0, 0, n, n);
    const g = c.createLinearGradient(0, b, 0, n - b);
    if (isM) { g.addColorStop(0, '#0c1113'); g.addColorStop(0.2, '#182124'); g.addColorStop(1, '#131a1c'); }
    else { g.addColorStop(0, '#bfa98c'); g.addColorStop(0.16, '#f2e8d4'); g.addColorStop(1, '#e6dac4'); }
    c.fillStyle = g; c.fillRect(b, b, n - 2 * b, n - 2 * b);
    c.strokeStyle = isM ? 'rgba(75,92,96,0.22)' : 'rgba(186,142,74,.55)'; c.lineWidth = 2.5; c.strokeRect(b, b, n - 2 * b, n - 2 * b); c.strokeRect(b + 8, b + 8, n - 2 * b - 16, n - 2 * b - 16);
    grain(c, n, n, 5);
  });
  const hgt = cv(n, n, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, n, n); c.fillStyle = '#555'; c.fillRect(b, b, n - 2 * b, n - 2 * b); c.fillStyle = '#888'; c.fillRect(b + 8, b + 8, n - 2 * b - 16, n - 2 * b - 16); });
  CM[theme] = S({ ...texSet(n, col, hgt, null, 4, N), roughness: 0.85, emissive: isM ? 0x020707 : 0x050302, normalScale: new V2(0.7, 0.7) });
  return CM[theme];
}

// ---------- 窗外的 3D 城市：只在开局渲染一次到立方体贴图 ----------
const CITY = {};
export function cityCube(renderer, theme = 'solstice') {
  if (CITY[theme]) return CITY[theme];
  const isM = theme === 'matrix';
  const sc = new THREE.Scene(), sun = new THREE.Vector3(-40, 7, -25).normalize();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { sun: { value: sun } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: isM
      ? `uniform vec3 sun; varying vec3 vD;
        void main(){ vec3 d = normalize(vD); float h = d.y;
          vec3 top = vec3(.02,.04,.05), mid = vec3(.05,.10,.11), hor = vec3(.12,.21,.22), low = vec3(.02,.04,.05);
          vec3 c = h > 0. ? mix(mix(hor, mid, smoothstep(0., .22, h)), top, smoothstep(.22, .7, h)) : mix(hor * .5, low, smoothstep(0., -.16, h));
          float s = max(dot(d, sun), 0.); c += vec3(.18,.34,.36) * pow(s, 24.) + vec3(.06,.14,.15) * pow(s, 5.) * (1. - smoothstep(0., .5, h));
          gl_FragColor = vec4(c, 1.); }`
      : `uniform vec3 sun; varying vec3 vD;
        void main(){ vec3 d = normalize(vD); float h = d.y;
          vec3 top = vec3(.26,.36,.56), mid = vec3(.95,.70,.52), hor = vec3(2.35,1.5,.82), low = vec3(.18,.12,.10);
          vec3 c = h > 0. ? mix(mix(hor, mid, smoothstep(0., .18, h)), top, smoothstep(.18, .65, h)) : mix(hor * .55, low, smoothstep(0., -.14, h));
          float s = max(dot(d, sun), 0.); c += vec3(3.8,2.2,.95) * pow(s, 85.) + vec3(.95,.52,.22) * pow(s, 6.) * (1. - smoothstep(0., .55, h));
          gl_FragColor = vec4(c, 1.); }`,
  }));
  sc.add(sky);
  const fac = isM
    ? cv(512, 512, c => {
      c.fillStyle = '#0b1113'; c.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 32; y++) {
        c.fillStyle = 'rgba(40,85,90,.06)'; c.fillRect(0, y * 16, 512, 11);
        for (let x = 0; x < 16; x++) {
          const r = R();
          c.fillStyle = r < 0.10 ? '#c8dfe2' : r < 0.16 ? '#68beb8' : r < 0.19 ? '#d49a58' : r < 0.45 ? '#162426' : '#0c1416';
          c.fillRect(x * 32 + 4, y * 16 + 3, 24, 9);
        }
        c.fillStyle = '#070b0c'; c.fillRect(0, y * 16 + 13, 512, 3);
      }
      c.fillStyle = '#070b0c'; for (let x = 0; x < 16; x++) c.fillRect(x * 32, 0, 2, 512);
      c.fillStyle = '#080c0d'; c.fillRect(0, 0, 4, 4);
    })
    : cv(256, 256, c => {
      c.fillStyle = '#3b3234'; c.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 8; y++) {
        c.fillStyle = y % 2 === 0 ? 'rgba(255,210,155,.08)' : 'rgba(120,145,180,.06)';
        c.fillRect(0, y * 32, 256, 22);
        for (let x = 0; x < 8; x++) {
          const r = R();
          c.fillStyle = r < 0.14 ? '#ffd694' : r < 0.2 ? '#d6e4f4' : r < 0.62 ? '#6e5750' : '#43383c';
          c.fillRect(x * 32 + 5, y * 32 + 6, 22, 18);
        }
        c.fillStyle = '#231d1f'; c.fillRect(0, y * 32 + 27, 256, 5);
      }
      c.fillStyle = '#080c0d'; c.fillRect(0, 0, 4, 4);
    });
  const facT = wrapTex(fac, 1, true); facT.magFilter = THREE.LinearFilter; facT.minFilter = THREE.LinearMipmapLinearFilter;
  const geos = [], sunH = new THREE.Vector3(sun.x, 0, sun.z).normalize(), uvScale = isM ? 18 : 12;
  for (let i = 0; i < 340; i++) {
    const a = R() * 6.283, d = 160 + Math.pow(R(), 1.3) * 800, w = 16 + R() * 40, dd = 16 + R() * 40, h = 40 + Math.pow(R(), 2.2) * 230;
    const g = new THREE.BoxGeometry(w, h, dd), uv = g.attributes.uv, nr = g.attributes.normal, cl = [];
    for (let k = 0; k < uv.count; k++) {
      const nx = nr.getX(k), ny = nr.getY(k), nz = nr.getZ(k);
      if (Math.abs(ny) > 0.5) uv.setXY(k, 0.005, 0.995); else uv.setXY(k, uv.getX(k) * (Math.abs(nx) > 0.5 ? dd : w) / uvScale, uv.getY(k) * h / uvScale);
      const lit = Math.max(0, nx * sunH.x + nz * sunH.z);
      if (isM) cl.push(0.45 + lit * 0.35, 0.65 + lit * 0.55, 0.68 + lit * 0.5);
      else cl.push(0.62 + lit * 0.85, 0.56 + lit * 0.52, 0.66 + lit * 0.2);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3));
    g.translate(Math.cos(a) * d, -165 + h / 2, Math.sin(a) * d); geos.push(g);
  }
  const city = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshBasicMaterial({ map: facT, vertexColors: true }));
  geos.forEach(g => g.dispose()); sc.add(city);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshBasicMaterial({ color: isM ? 0x051012 : 0x241914 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -165; sc.add(ground);
  sc.fog = new THREE.Fog(isM ? new THREE.Color(0.09, 0.17, 0.18) : new THREE.Color(1.05, 0.78, 0.54), isM ? 110 : 130, isM ? 820 : 880);
  const rt = new THREE.WebGLCubeRenderTarget(1024, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  new THREE.CubeCamera(1, 3000, rt).update(renderer, sc);
  sc.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); facT.dispose();
  rt.texture.mapping = THREE.CubeRefractionMapping;
  const frame = isM
    ? cv(512, 1024, c => {
      const g = c.createLinearGradient(0, 0, 0, 1024);
      g.addColorStop(0, '#b4c8cc'); g.addColorStop(1, '#82989c');
      c.fillStyle = g; c.fillRect(0, 0, 512, 1024);
      c.strokeStyle = 'rgba(195,225,228,0.18)'; c.lineWidth = 1.6;
      for (let i = 0; i < 120; i++) { const rx = R() * 512, ry = R() * 1024; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 4, ry + 18 + R() * 44); c.stroke(); }
      c.fillStyle = 'rgba(210,235,238,0.22)';
      for (let i = 0; i < 180; i++) { c.beginPath(); c.arc(R() * 512, R() * 1024, 0.8 + R() * 1.4, 0, 7); c.fill(); }
      c.fillStyle = '#0a0e10'; c.fillRect(0, 0, 512, 24); c.fillRect(0, 1000, 512, 24); c.fillRect(0, 0, 16, 1024); c.fillRect(496, 0, 16, 1024); c.fillRect(0, 256, 512, 14); c.fillRect(0, 784, 512, 14);
    })
    : cv(256, 512, c => {
      const g = c.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0, '#fffaf2'); g.addColorStop(1, '#ddd0c4');
      c.fillStyle = g; c.fillRect(0, 0, 256, 512);
      c.fillStyle = '#0c0f10'; c.fillRect(0, 0, 256, 12); c.fillRect(0, 500, 256, 12); c.fillRect(0, 0, 8, 512); c.fillRect(248, 0, 8, 512); c.fillRect(0, 128, 256, 7); c.fillRect(0, 392, 256, 7);
    });
  const fT = wrapTex(frame, 1, true); fT.wrapS = fT.wrapT = THREE.ClampToEdgeWrapping;
  CITY[theme] = new THREE.MeshBasicMaterial({ map: fT, envMap: rt.texture, combine: THREE.MultiplyOperation, reflectivity: 1, refractionRatio: 1, fog: false });
  return CITY[theme];
}

// ---------- 家具和灯具的材质 ----------
let PM = null;
export function propMats() {
  if (PM) return PM;
  const wood = (base, dark) => cv(256, 256, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 80; i++) { const y0 = R() * h, a = 2 + R() * 6, f = 0.01 + R() * 0.03, ph = R() * 6; c.strokeStyle = `rgba(${R() < 0.6 ? dark : '160,110,70'},${0.12 + R() * 0.25})`; c.lineWidth = 0.6 + R() * 2; c.beginPath(); for (let x = 0; x <= w; x += 4) c.lineTo(x, y0 + Math.sin(x * f + ph) * a); c.stroke(); }
    grain(c, w, h, 8);
  });
  const fine = heightField(128, { blur: 1 }), weave = heightField(128, { blur: 0 });
  const nFine = normalTex(fine, 128, 1.5, 3), nWeave = normalTex(weave, 128, 2.5, 12), rFine = roughTex(fine, 128, 0.5, 0.25, 3);
  const box = m => { m.userData.box = true; return m; };
  const mWood = box(S({ map: wrapTex(wood('#3b1f10', '18,8,3'), 1, true), roughness: 0.36, normalMap: nFine, normalScale: new V2(0.2, 0.2), envMapIntensity: 1.1 }));
  const mOak = box(S({ map: wrapTex(wood('#8a5a34', '60,32,14'), 1, true), roughness: 0.45, normalMap: nFine, normalScale: new V2(0.2, 0.2) }));
  const fab = c => box(S({ color: c, roughness: 0.95, normalMap: nWeave, normalScale: new V2(0.5, 0.5) }));
  const mar = marble(), marM = marble('matrix');
  const rackFaceTex = wrapTex(cv(512, 512, (c, w, h) => {
    c.fillStyle = '#0b1012'; c.fillRect(0, 0, w, h);
    for (let bay = 0; bay < 16; bay++) {
      const y = bay * 32 + 2;
      c.fillStyle = bay % 3 === 0 ? '#141c1f' : '#101618'; c.fillRect(8, y, w - 16, 28);
      c.strokeStyle = '#222e32'; c.lineWidth = 1; c.strokeRect(8, y, w - 16, 28);
      c.fillStyle = '#070a0b'; for (let x = 22; x < w - 110; x += 14) c.fillRect(x, y + 7, 8, 14);
      for (let l = 0; l < 4; l++) {
        const lx = w - 92 + l * 18, r = R();
        c.fillStyle = r < 0.55 ? '#4ce8d8' : r < 0.8 ? '#58e078' : '#e8a848';
        c.fillRect(lx, y + 11, 5, 5);
      }
    }
  }), 1, true);
  const termScreenTex = wrapTex(cv(256, 192, (c, w, h) => {
    c.fillStyle = '#081416'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#2b7a74'; c.lineWidth = 2; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#4ce0cf'; c.fillRect(14, 14, w - 28, 18);
    c.fillStyle = '#081416'; c.font = 'bold 11px monospace'; c.fillText('MATRIX // NODE_60F', 20, 27);
    c.fillStyle = 'rgba(76,224,207,0.75)';
    for (let i = 0; i < 6; i++) c.fillRect(16, 44 + i * 16, 80 + ((i * 53) % 110), 6);
    c.strokeStyle = '#6cf5e6'; c.lineWidth = 2; c.beginPath();
    for (let x = 16; x < w - 16; x += 6) c.lineTo(x, 158 + Math.sin(x * 0.08) * 12);
    c.stroke();
  }), 1, true);
  PM = {
    onyx: box(S({roughness:.27, map:wrapTex(cv(512,512,c=>{
      c.fillStyle='#191719';c.fillRect(0,0,512,512);
      for(let j=0;j<44;j++){
        c.strokeStyle=j%5?'#413734':'#bb9157'; c.lineWidth=j%5?2:.9;
        let y=R()*900-180;c.beginPath();
        for(let x=0;x<=512;x+=8){c.lineTo(x,y);y+=R()*14-10;}
        c.stroke();
      }
      grain(c,512,512,9);
    }),1,true)})),
    wood: mWood, oak: mOak, dark: box(S({ map: mWood.map, color: 0x6a5a52, roughness: 0.45, normalMap: nFine, normalScale: new V2(0.2, 0.2) })),
    leather: box(S({ color: 0x5b2d1b, roughness: 0.55, roughnessMap: rFine, normalMap: nFine, normalScale: new V2(0.6, 0.6) })),
    fabric: fab(0x6e1f26), teal: fab(0x1e4a4d), cream: fab(0xe2d6be), cloth: fab(0xf1ece2),
    marble: box(S({ map: mar.map, normalMap: mar.normalMap, roughnessMap: mar.roughnessMap, roughness: 1, normalScale: new V2(0.3, 0.3) })),
    darkMarble: box(S({ map: marM.map, normalMap: marM.normalMap, roughnessMap: marM.roughnessMap, roughness: 1, normalScale: new V2(0.4, 0.4), envMapIntensity: 1.3 })),
    darkMetal: S({ color: 0x191e21, metalness: 0.78, roughness: 0.36, normalMap: nFine, normalScale: new V2(0.18, 0.18) }),
    rackFace: S({ map: rackFaceTex, roughness: 0.42, metalness: 0.5, emissive: 0x0b2020, emissiveIntensity: 0.35 }),
    termScreen: S({ map: termScreenTex, roughness: 0.25, emissive: 0x1c5c56, emissiveIntensity: 0.75 }),
    brass: S({ color: 0xd4a654, metalness: 0.95, roughness: 0.24 }), steel: S({ color: 0x8f959b, metalness: 0.85, roughness: 0.35 }),
    black: S({ color: 0x1d1e21, metalness: 0.6, roughness: 0.45 }), ceramic: S({ color: 0x1a1a1c, roughness: 0.25 }), white: S({ color: 0xf4f1ea, roughness: 0.3 }),
    plant: S({ color: 0x2c5428, roughness: 0.7 }), green: S({ color: 0x3f4a3a, roughness: 0.7 }), red: S({ color: 0x8a2420, roughness: 0.5 }),
    amber: S({ color: 0x8a4a12, roughness: 0.08, emissive: 0x4a2004, emissiveIntensity: 1 }), bottleG: S({ color: 0x1c4a24, roughness: 0.08, emissive: 0x0a2a10 }), bottleC: S({ color: 0xb8c4c4, roughness: 0.05, metalness: 0.3, emissive: 0x2a2a26 }),
    glass: glassLook(S({ color: 0xbfe8ff, transparent: true, opacity: 0.14, roughness: 0.04, metalness: 0.3 })),
    shade: glow(2.2, 1.45, 0.8), bulb: glow(3.6, 2.6, 1.6), led: glow(2.1, 1.4, 0.85), cyanLed: glow(0.45, 2.05, 1.95), whiteLed: glow(1.85, 2.15, 2.2), back: glow(1.1, 0.62, 0.32), candle: glow(3, 1.6, 0.6), screen: glow(0.4, 1.4, 2.6),
  };
  Object.assign(PM,fittings(PM));
  return PM;
}

// ---------- 几何小工具 ----------
const RB = (w, h, d, r = 0.04) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const Cy = (r, h, s = 16, rt = r, open = false) => new THREE.CylinderGeometry(rt, r, h, s, 1, open);
const Lt = (pts, s = 20) => new THREE.LatheGeometry(pts.map(p => new V2(p[0], p[1])), s);
function add(g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz); g.add(m); return m; }
function sub(g, x, z, ry) { const s = new THREE.Group(); s.position.set(x, 0, z); s.rotation.y = ry; g.add(s); return s; }
// 按世界尺寸重算贴图坐标（方盒投影，1 单位 = 1 米）
function boxUV(g) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    uv[i * 2] = ax >= ay && ax >= az ? p.getZ(i) : p.getX(i); uv[i * 2 + 1] = ay > ax && ay > az ? p.getZ(i) : p.getY(i);
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
// 把一组静态物体按材质合并成少数几个网格（世界坐标），大幅减少绘制调用
export function bakeWorld(root, scene, cast = false) {
  root.updateMatrixWorld(true);
  const by = new Map(), olds = [], dyns = [];
  // userData.dyn 的子树（会动的机械臂、自定义着色器的全息/冷却液）不合并，原样挂回场景
  const skip = new Set();
  root.traverse(o => { if (o.userData.dyn) { dyns.push(o); o.traverse(c => skip.add(c)); } });
  root.traverse(o => {
    if (!o.isMesh || skip.has(o)) return;
    // 保持索引，避免将圆角和曲面展开为重复的三角形顶点
    const g=o.geometry.clone();
    if(!g.index){
      const size=g.attributes.position.count;
      const indices=size>65535?new Uint32Array(size):new Uint16Array(size);
      for(let i=0;i<size;i++)indices[i]=i;
      g.setIndex(new THREE.BufferAttribute(indices,1));
    }
    g.applyMatrix4(o.matrixWorld);
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    if (!g.attributes.uv) boxUV(g);
    if (!by.has(o.material)) by.set(o.material, []); by.get(o.material).push(g); olds.push(o.geometry);
  });
  for (const [m, gs] of by) { const g = mergeGeometries(gs); if(m.userData.box)boxUV(g); if(m.userData.hall)bakeSalonLight(g,m); gs.forEach(x => x.dispose()); const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; mesh.castShadow = cast; scene.add(mesh); }
  olds.forEach(g => g.dispose());
  for (const o of dyns) { o.matrixWorld.decompose(o.position, o.quaternion, o.scale); scene.add(o); }
}

// ---------- 家具（局部坐标：-z 一侧靠墙，格子 2×2 米居中） ----------
function chair(g, M, x, z, ry) {
  const s = sub(g, x, z, ry);
  add(s, RB(0.46, 0.08, 0.46, 0.03), M.fabric, 0, 0.46, 0);
  for (const [a, b] of [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]]) add(s, Cy(0.018, 0.44, 8), M.wood, a, 0.22, b);
  add(s, RB(0.44, 0.5, 0.06, 0.03), M.fabric, 0, 0.76, -0.21, -0.12);
  add(s, B(0.04, 0.5, 0.04), M.wood, -0.2, 0.74, -0.22, -0.12); add(s, B(0.04, 0.5, 0.04), M.wood, 0.2, 0.74, -0.22, -0.12);
}
const BOTTLE = [[0, 0], [0.034, 0], [0.036, 0.17], [0.03, 0.2], [0.013, 0.24], [0.012, 0.31], [0.015, 0.32], [0, 0.32]];
let SCI = null;
function sciMats() {
  if (SCI) return SCI;
  SCI = { cradle:holoMat(), liquid:liquidMat() };
  return SCI;
}
export const PROPS = {
  column(g,M){
    // 黑色大理石柱身，金色人字纹画在贴图里；立体部分只留粗的柱础、束带和扇形柱头
    const H=9;
    add(g,B(1.14,H,1.14),M.columnFace,0,H/2);
    for(const [w,h,y,m] of [[1.42,.2,.1,M.blackStone],[1.32,.1,.25,M.gilding],[1.24,.5,.55,M.blackStone],[1.22,.06,.83,M.gilding]])add(g,B(w,h,w),m,0,y);
    for(const [w,y] of [[1.26,H-1.25],[1.36,H-.7],[1.48,H-.35]])add(g,B(w,.16,w),M.gilding,0,y);
    add(g,B(1.3,.3,1.3),M.blackStone,0,H-.52);
    for(let i=0;i<4;i++){
      const side=sub(g,0,0,i*Math.PI/2);
      // 柱头扇形：5 片粗金片，宽度 7 厘米以上
      for(let k=-2;k<=2;k++)add(side,B(.07,.62-Math.abs(k)*.1,.06),M.gilding,k*.13,H-1.62+Math.abs(k)*.04,.6,0,0,-k*.32);
      add(side,B(.36,.08,.07),M.gilding,0,H-1.95,.6);
    }
  },
  velvet(g,M,theme,p){
    for(const x of [-.61,0,.61]){
      const seat=sub(g,x,0,Math.sin(p.y*8+x)*.052);
      add(seat,B(.53,.12,.48),M.velvet,0,.46);
      // 单片弧顶椅背，边缘露出一圈包边
      const shape=new THREE.Shape();
      shape.moveTo(-.235,.46);shape.lineTo(-.27,.984);
      shape.bezierCurveTo(-.27,1.14,.27,1.14,.27,.984);shape.lineTo(.235,.46);
      shape.closePath();
      add(seat,new THREE.ExtrudeGeometry(shape,{depth:.062,bevelEnabled:true,bevelSegments:1,bevelThickness:.017,bevelSize:.014,curveSegments:7}),M.velvet,0,0,.18,.093);
      for(const s of [-1,1]) for(const t of [-1,1]){
        add(seat,B(.038,.43,.042),M.wood,s*.204,.217,t*.19,-t*.07);
        add(seat,B(.041,.045,.045),M.gilding,s*.204,.031,t*.203);
      }
      add(seat,B(.54,.043,.5),M.wood,0,.392);
      // 包边沿椅背倾斜，不悬在背面
      for(const t of [-1,1])add(seat,B(.021,.53,.031),M.wood,t*.253,.727,.316,.093,0,-t*.06);
      for(const t of [-1,0,1])add(seat,Cy(.009,.014,6),M.gilding,t*.13,.946,.348,Math.PI/2);
      if((p.x+p.y)%5===0&&x===0){
        add(seat,B(.2,.013,.26),M.cream,0,.53,0,0,.36);
        add(seat,new THREE.PlaneGeometry(.17,.085),M.label,0,.54,0,-Math.PI/2,0,.36);
      }
    }
  },
  stage(g,M){
    add(g,B(1.999,.22,1.98),M.wood,0,.11);
  },
  rostrum(g,M){
    M={...M,onyx:M.blackStone};
    for(const [w,h,d,mat] of [[1.98,.16,1.94,M.onyx],[1.84,.32,1.62,M.wood],[1.65,.47,1.31,M.onyx]]){
      add(g,B(w,h,d),mat,0,h/2);
      add(g,B(w,.018,d+.012),M.gilding,0,h-.024);
    }
    for(const [w,y,h] of [[.98,.54,.15],[.71,1,.9],[1.25,1.52,.14]])
      add(g,B(w,h,w*.66),M.gilding,0,y);
    add(g,B(.6,.81,.51),M.wood,0,1.03);
    for(let i=-6;i<=6;i++)add(g,B(.016,.32,.022),M.gilding,.23*Math.sin(i*.22),.84+.23*Math.cos(i*.22),.268,0,0,-i*.22);
    add(g,B(.54,.038,.34),M.cream,-.17,1.61);
    add(g,Cy(.056,.18,12),M.wood,.39,1.656,0,0,0,Math.PI/2);
    add(g,Cy(.016,.31,8),M.wood,.39,1.655,.14,Math.PI/2);
    add(g,Cy(.017,.38,8),M.black,-.44,1.765,0,-.32);
    add(g,Cy(.047,.14,10),M.gilding,-.44,1.945,-.06,Math.PI/2);
  },
  antique(g,M,theme,p){
    add(g,B(1.25,.78,.72),M.blackStone,0,.39);
    const lot=(p.x+p.y)%3,plate=new THREE.PlaneGeometry(.41,.102);
    const uv=plate.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setY(i,(2-lot+uv.getY(i))/3);
    add(g,plate,M.catalog,0,.63,.368);
    add(g,B(1.2,.95,.68),M.glass,0,1.28);
    for(const y of [.08,.8,1.76])add(g,B(1.27,.045,.73),M.gilding,0,y);
    add(g,B(.95,.025,.45),M.shade,0,1.72);
    for(const x of [-.6,.6])for(const z of [-.34,.34])add(g,B(.018,.96,.018),M.gilding,x,1.28,z);
    add(g,B(1.12,.042,.65),M.brocade,0,.844);
    if(lot===0){
      add(g,Lt([[.12,0],[.09,.06],[.195,.24],[.18,.36],[.053,.52],[.081,.65]],24),M.enamel,0,.866);
      for(const [r,y] of [[.123,.88],[.194,1.21],[.081,1.52]])add(g,Cy(r,.024,24),M.gilding,0,y);
    }else if(lot===1){
      add(g,B(.52,.14,.4),M.wood,0,.943);
      add(g,B(.52,.38,.07),M.velvet,0,1.175,-.21,-.23);
      add(g,new THREE.TorusGeometry(.144,.018,6,24),M.gilding,0,1.185,-.16,-.23);
      add(g,new THREE.OctahedronGeometry(.073),M.bottleG,0,1.06,-.063);
    }else{
      add(g,B(.52,.64,.035),M.cream,0,1.17,0,-.41);
      for(const s of [-1,1])add(g,Cy(.042,.68,10),M.wood,0,1.17+s*.296,-s*.13,0,0,Math.PI/2);
      add(g,new THREE.PlaneGeometry(.46,.571),M.painting,0,1.18,.024,-.41);
    }
  },
  barrier(g,M){
    for(const x of [-.59,.59])for(const s of [-1,1]) add(g,B(.09,1.07,.08),M.oak,x,.5,s*.16,s*-.34);
    add(g,B(1.88,.24,.1),M.oak,0,.87);
    for(const s of [-1,1])for(let i=-4;i<=4;i++)add(g,B(.093,.235,.011),i%2?M.cream:M.dark,i*.2,.87,s*.054,0,0,-.37);
    add(g,B(1.42,.09,.06),M.wood,0,.39);
  },
  strongbox(g,M){
    add(g,B(1.34,1.64,.85),M.dark,0,.82,-.4);
    add(g,B(1.22,1.52,.09),M.brass,0,.82,.055);
    add(g,B(1.13,1.43,.06),M.onyx,0,.82,.12);
    add(g,new THREE.TorusGeometry(.24,.025,6,20),M.brass,0,.82,.24);
    for(let i=0;i<3;i++) add(g,B(.5,.025,.03),M.brass,0,.82,.24,0,0,i*Math.PI/3);
    add(g,Cy(.025,.3),M.brass,.36,1.79,-.4);
    add(g,Cy(.2,.2,8,.12),M.shade,.36,1.96,-.4);
  },
  bed: (g, M) => {
    add(g, RB(1.85, 0.3, 2.0, 0.03), M.wood, 0, 0.15, 0.02);
    add(g, RB(1.74, 0.24, 1.9, 0.07), M.cloth, 0, 0.42, 0.02);
    add(g, RB(1.82, 0.1, 1.25, 0.05), M.fabric, 0, 0.56, 0.36);
    for (const x of [-0.42, 0.42]) add(g, RB(0.62, 0.15, 0.38, 0.07), M.cloth, x, 0.6, -0.68, -0.25);
    add(g, RB(1.96, 1.15, 0.12, 0.05), M.teal, 0, 0.58, -0.96);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) add(g, new THREE.SphereGeometry(0.018, 6, 4), M.brass, -0.75 + j * 0.3, 0.55 + i * 0.24, -0.9);
  },
  sofa: (g, M) => {
    add(g, RB(1.9, 0.3, 0.86, 0.05), M.leather, 0, 0.25, 0);
    add(g, RB(1.9, 0.55, 0.22, 0.07), M.leather, 0, 0.62, -0.33, -0.08);
    for (const s of [-1, 1]) { add(g, RB(0.18, 0.56, 0.86, 0.07), M.leather, s * 0.86, 0.38, 0); add(g, RB(0.8, 0.14, 0.64, 0.06), M.leather, s * 0.41, 0.46, 0.06); add(g, RB(0.38, 0.36, 0.12, 0.05), M.teal, s * 0.55, 0.66, -0.17, -0.35, s * 0.25); }
    for (const [x, z] of [[-0.85, -0.36], [0.85, -0.36], [-0.85, 0.36], [0.85, 0.36]]) add(g, Cy(0.025, 0.1, 8, 0.018), M.brass, x, 0.05, z);
  },
  table: (g, M) => {
    add(g, Cy(0.3, 0.03, 24), M.black, 0, 0.015, 0); add(g, Cy(0.06, 0.72, 12), M.black, 0, 0.37, 0);
    add(g, Cy(0.55, 0.04, 32), M.oak, 0, 0.74, 0);
    add(g, Cy(0.585, 0.02, 32), M.cloth, 0, 0.77, 0); add(g, Cy(0.6, 0.22, 32, 0.585, true), M.cloth, 0, 0.67, 0);
    for (const x of [-0.3, 0.3]) { add(g, Cy(0.11, 0.012, 20), M.white, x, 0.787, 0); add(g, Cy(0.025, 0.1, 10, 0.03), M.glass, x * 0.6, 0.83, 0.25); }
    add(g, Cy(0.035, 0.07, 10), M.candle, 0, 0.82, 0); add(g, Lt([[0, 0], [0.06, 0.02], [0.07, 0.12], [0.03, 0.24], [0.035, 0.3], [0, 0.3]]), M.ceramic, 0, 0.78, -0.18);
    chair(g, M, -0.74, 0, Math.PI / 2); chair(g, M, 0.74, 0, -Math.PI / 2);
  },
  stool: (g, M) => {
    add(g, Cy(0.2, 0.02, 20), M.brass, 0, 0.01, 0); add(g, Cy(0.025, 0.68, 10), M.brass, 0, 0.35, 0);
    add(g, new THREE.TorusGeometry(0.17, 0.012, 6, 20), M.brass, 0, 0.3, 0, Math.PI / 2);
    add(g, RB(0.38, 0.08, 0.38, 0.035), M.leather, 0, 0.72, 0);
  },
  planter: (g, M) => {
    add(g, Lt([[0, 0], [0.24, 0], [0.3, 0.06], [0.33, 0.55], [0.35, 0.58], [0.3, 0.58], [0, 0.56]], 20), M.ceramic);
    add(g, Cy(0.025, 0.9, 6), M.wood, 0, 0.95, 0);
    for (let i = 0; i < 16; i++) { const a = i * 2.4, h = 0.9 + (i % 5) * 0.16, r = 0.18 + (i % 3) * 0.06; add(g, new THREE.SphereGeometry(0.22, 7, 5), M.plant, Math.cos(a) * r, h, Math.sin(a) * r, 0.5 + R() * 0.4, -a, 0.9, 0.3, 1, 0.07); }
  },
  pillar: (g, M, theme) => {
    if (theme === 'matrix') {
      add(g, RB(1.48, 0.16, 1.48, 0.02), M.darkMetal, 0, 0.08, 0);
      add(g, B(1.22, WALL_H - 0.3, 1.22), M.darkMarble, 0, WALL_H / 2, 0);
      add(g, RB(1.46, 0.16, 1.46, 0.02), M.darkMetal, 0, WALL_H - 0.08, 0);
      for (const sx of [-0.605, 0.605]) for (const sz of [-0.605, 0.605]) {
        add(g, B(0.045, WALL_H - 0.44, 0.045), M.black, sx, WALL_H / 2, sz);
        add(g, B(0.024, WALL_H - 0.5, 0.024), M.cyanLed, sx * 1.02, WALL_H / 2, sz * 1.02);
      }
      return;
    }
    add(g,B(1.14,WALL_H,1.14),M.onyx,0,WALL_H/2);
    for(const y of [.06,.17,.27,1.38,3.12,3.23,3.34]){
      const w=1.21+Math.max(0,.29-Math.min(y,WALL_H-y));
      add(g,B(w,.085,w),M.brass,0,y);
    }
    for(let j=0;j<4;j++){
      const side=sub(g,0,0,j*Math.PI/2);
      for(const s of [-1,1]){
        add(side,B(.027,3,.03),M.brass,s*.51,1.7,.58);
        for(const y of [.75,.84,2.52,2.61])add(side,B(.69,.045,.04),M.brass,s*.245,y,.58,0,0,-s*.77);
      }
    }
  },
  shelf: (g, M) => {
    for (const s of [-1, 1]) add(g, B(0.06, 2.3, 0.46), M.wood, s * 0.9, 1.15, -0.74);
    add(g, B(1.76, 2.3, 0.03), M.back, 0, 1.15, -0.96);
    add(g, B(1.84, 0.5, 0.46), M.wood, 0, 0.25, -0.74); add(g, B(1.9, 0.08, 0.5), M.wood, 0, 2.34, -0.74);
    const bot = Lt(BOTTLE, 10), bm = [M.amber, M.bottleG, M.bottleC];
    for (const y of [0.52, 1.0, 1.48, 1.96]) {
      add(g, B(1.76, 0.025, 0.42), M.glass, 0, y, -0.74);
      for (let x = -0.78; x < 0.8; x += 0.1 + R() * 0.08) if (R() < 0.8) { const k = 0.8 + R() * 0.45; add(g, bot, bm[(R() * 3) | 0], x, y + 0.013, -0.74 + (R() - 0.5) * 0.12, 0, 0, 0, k, k, k); }
    }
    add(g, B(1.76, 0.015, 0.02), M.led, 0, 2.29, -0.55);
  },
  locker: (g, M) => {
    add(g, B(1.6, 2.1, 0.6), M.steel, 0, 1.07, -0.65);
    for (const x of [-0.27, 0.27]) add(g, B(0.012, 2.0, 0.012), M.black, x, 1.07, -0.345);
    for (const x of [-0.53, 0, 0.53]) { for (let i = 0; i < 4; i++) add(g, B(0.3, 0.012, 0.012), M.black, x, 1.78 + i * 0.05, -0.345); add(g, B(0.02, 0.14, 0.03), M.black, x + 0.18, 1.1, -0.34); }
    add(g, B(1.6, 0.06, 0.6), M.black, 0, 0.03, -0.65);
  },
  counter: (g, M) => {
    add(g, B(1.9, 0.98, 0.7), M.wood, 0, 0.49, -0.42);
    for (const x of [-0.62, 0, 0.62]) add(g, RB(0.54, 0.62, 0.04, 0.015), M.wood, x, 0.52, -0.06);
    add(g, RB(2.0, 0.06, 0.86, 0.02), M.marble, 0, 1.01, -0.4); add(g, B(1.9, 0.015, 0.02), M.led, 0, 0.975, 0.01);
    add(g, Cy(0.025, 1.9, 10), M.brass, 0, 0.17, 0.12, 0, 0, Math.PI / 2);
    for (const x of [-0.8, 0, 0.8]) add(g, B(0.03, 0.16, 0.16), M.brass, x, 0.17, 0.05);
    for (const x of [-0.5, 0.35]) add(g, Lt([[0, 0], [0.035, 0], [0.04, 0.1], [0, 0.1]], 10), M.glass, x, 1.04, -0.3);
  },
  desk: (g, M) => {
    add(g, RB(1.7, 0.05, 0.85, 0.012), M.wood, 0, 0.75, -0.42);
    for (const s of [-1, 1]) { add(g, B(0.45, 0.72, 0.76), M.wood, s * 0.6, 0.36, -0.44); for (let i = 0; i < 3; i++) add(g, B(0.12, 0.015, 0.02), M.brass, s * 0.6, 0.18 + i * 0.22, -0.055); }
    add(g, Cy(0.08, 0.02, 14), M.brass, 0.55, 0.785, -0.62); add(g, Cy(0.01, 0.36, 6), M.brass, 0.55, 0.96, -0.62);
    add(g, Cy(0.1, 0.08, 14, 0.06, true), M.shade, 0.55, 1.14, -0.62);
    add(g, B(0.34, 0.015, 0.24), M.black, -0.15, 0.785, -0.36); add(g, B(0.34, 0.22, 0.012), M.screen, -0.15, 0.9, -0.49, -0.2);
  },
  plinth: (g, M, theme) => {
    if (theme === 'matrix') {
      add(g, B(0.9, 0.92, 0.9), M.darkMarble, 0, 0.46, 0);
      add(g, B(0.92, 0.04, 0.92), M.darkMetal, 0, 0.94, 0);
      for (const [cx, cz] of [[-0.41, -0.41], [0.41, -0.41], [-0.41, 0.41], [0.41, 0.41]]) add(g, B(0.025, 0.88, 0.025), M.darkMetal, cx, 1.38, cz);
      add(g, B(0.84, 0.88, 0.84), M.glass, 0, 1.38, 0);
      add(g, B(0.9, 0.06, 0.9), M.darkMetal, 0, 1.82, 0);
      add(g, B(0.72, 0.02, 0.72), M.whiteLed, 0, 1.78, 0);
      add(g, new THREE.TorusKnotGeometry(0.14, 0.04, 80, 10), M.steel, 0, 1.26, 0, 0.4, R() * 3, 0);
      add(g, new THREE.OctahedronGeometry(0.09), M.cyanLed, 0, 1.26, 0);
      return;
    }
    add(g, B(0.9, 1.1, 0.9), M.marble, 0, 0.55, 0); add(g, B(0.96, 0.03, 0.96), M.brass, 0, 1.115, 0);
    add(g, new THREE.TorusKnotGeometry(0.15, 0.045, 80, 10), M.brass, 0, 1.42, 0, 0.4, R() * 3, 0);
  },
  bench: (g, M) => {
    add(g, RB(1.8, 0.14, 0.65, 0.02), M.darkMarble, 0, 0.37, 0);
    for (const s of [-0.72, 0.72]) add(g, B(0.08, 0.3, 0.56), M.darkMetal, s, 0.15, 0);
    add(g, B(1.6, 0.03, 0.06), M.steel, 0, 0.28, 0);
  },
  // ---------- 矩阵图科幻道具 ----------
  // 全息投影台：八棱金属立柱（带灯环）+ 光锥 + 漂浮旋转的全息地球（经纬网 + 实体 + 三道轨道环）
  holo(g,M){
    for(const [radius,y,mat] of [[.98,.08,M.darkMetal],[.94,.18,M.cyanLed],[.89,.26,M.black],[.72,.38,M.steel]])
      add(g,Cy(radius,.13,32),mat,0,y);
    // 投影统一用世界坐标做呼吸动画，合并后只绘制一次
    const h=sciMats().cradle;
    add(g,new THREE.SphereGeometry(1,40,16,0,Math.PI*2,Math.PI/2,Math.PI/2),h,0,3.06,0,0,0,0,1.9,1.21,.97);
    add(g,new THREE.SphereGeometry(1,32,14,Math.PI*1.5,Math.PI,0,Math.PI/2),h,-.78,3.06,0,0,0,0,1.14,1.14,.97);
    add(g,new THREE.TorusGeometry(1,.018,6,56),h,0,3.06,0,Math.PI/2,0,0,1.89,.96,1);
    for(const z of [-.47,.47]){
      const arc=new THREE.QuadraticBezierCurve3(new THREE.Vector3(-1.78,1.61,z),new THREE.Vector3(0,.65,z),new THREE.Vector3(1.78,1.61,z));
      add(g,new THREE.TubeGeometry(arc,28,.051,7),h);
      for(const s of [-1,1]) add(g,Cy(.048,.93,8),h,s*.91,1.7,z,0,0,s*.31);
    }
    for(const s of [-1,1]){
      add(g,B(.04,.87,3.9),M.glass,s*1.67,.54);
      for(const y of [.12,1])add(g,B(.095,.064,4),M.steel,s*1.67,y);
      for(const z of [-1.95,0,1.95])add(g,B(.072,1,.072),M.darkMetal,s*1.67,.5,z);
    }
  },
  // 液冷服务器舱：八棱玻璃舱，里面是发光的机架，外面一层带气泡的半透明冷却液，上下金属箍，顶部接管道
  coolpod: (g, M) => {
    const H = sciMats(), z = -0.45, h = 2.35;
    add(g, Cy(0.64, 0.24, 8), M.darkMetal, 0, 0.12, z, 0, Math.PI / 8);
    add(g, Cy(0.64, 0.26, 8), M.darkMetal, 0, h + 0.13, z, 0, Math.PI / 8);
    for (const y of [0.27, h - 0.02]) add(g, Cy(0.62, 0.05, 8), M.steel, 0, y, z, 0, Math.PI / 8);
    add(g, B(0.62, h - 0.3, 0.5), M.darkMetal, 0, h / 2 + 0.12, z);
    add(g, B(0.56, h - 0.45, 0.012), M.rackFace, 0, h / 2 + 0.12, z + 0.252);
    for (let i = 0; i < 9; i++) add(g, B(0.5, 0.012, 0.012), M.cyanLed, 0, 0.45 + i * 0.2, z + 0.26);
    const d = new THREE.Group(); d.userData.dyn = true; g.add(d);
    add(d, Cy(0.55, h - 0.3, 8, 0.55, true), H.liquid, 0, h / 2 + 0.12, z, 0, Math.PI / 8);
    add(g, Cy(0.6, h - 0.28, 8, 0.6, true), M.glass, 0, h / 2 + 0.12, z, 0, Math.PI / 8);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; add(g, B(0.035, h - 0.28, 0.035), M.darkMetal, Math.cos(a) * 0.6, h / 2 + 0.12, z + Math.sin(a) * 0.6, 0, -a); }
    for (const x of [-0.25, 0.25]) add(g, Cy(0.05, WALL_H - h - 0.26, 12), M.steel, x, (WALL_H + h + 0.26) / 2, z - 0.2);
    add(g, B(0.2, 0.05, 0.02), M.screen, 0.3, 0.14, z + 0.6);
  },
  // 机械臂工作站：工作台 + 三节机械臂（底座转动、大臂小臂摆动），夹爪头带青色灯
  robotarm: (g, M) => {
    add(g, RB(1.7, 0.08, 0.8, 0.015), M.darkMetal, 0, 0.88, -0.55);
    for (const s of [-1, 1]) add(g, B(0.08, 0.84, 0.7), M.darkMetal, s * 0.78, 0.42, -0.55);
    add(g, B(1.6, 0.02, 0.02), M.cyanLed, 0, 0.85, -0.16);
    add(g, RB(0.3, 0.12, 0.22, 0.02), M.steel, -0.35, 0.98, -0.5); add(g, B(0.2, 0.02, 0.14), M.screen, -0.35, 1.045, -0.5);
    add(g, Cy(0.16, 0.08, 20), M.darkMetal, 0.42, 0.96, -0.6);
    const yaw = new THREE.Group(); yaw.position.set(0.42, 1.0, -0.6); yaw.scale.setScalar(1.45); yaw.userData.dyn = true; g.add(yaw);
    add(yaw, Cy(0.11, 0.16, 18), M.steel, 0, 0.08, 0);
    const sh = new THREE.Group(); sh.position.y = 0.18; yaw.add(sh);
    add(sh, new THREE.SphereGeometry(0.075, 14, 10), M.darkMetal, 0, 0, 0);
    add(sh, RB(0.09, 0.5, 0.09, 0.02), M.steel, 0, 0.25, 0); add(sh, B(0.012, 0.4, 0.012), M.cyanLed, 0.047, 0.25, 0);
    const el = new THREE.Group(); el.position.y = 0.5; sh.add(el);
    add(el, new THREE.SphereGeometry(0.06, 12, 8), M.darkMetal, 0, 0, 0);
    add(el, RB(0.07, 0.42, 0.07, 0.015), M.steel, 0, 0.21, 0);
    const hd = new THREE.Group(); hd.position.y = 0.42; el.add(hd);
    add(hd, Cy(0.045, 0.08, 14), M.darkMetal, 0, 0.02, 0); add(hd, new THREE.TorusGeometry(0.046, 0.008, 6, 18), M.cyanLed, 0, 0.05, 0, Math.PI / 2);
    for (const s of [-1, 1]) add(hd, B(0.015, 0.09, 0.03), M.steel, s * 0.025, 0.1, 0);
    // 焊接火花：几根短亮线在夹爪下方闪烁飞溅
    const sparks = []; const spM = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.2, 1.1), fog: false });
    for (let i = 0; i < 7; i++) { const m = add(hd, B(0.004, 0.004, 0.05), spM, 0, 0.16, 0); sparks.push(m); }
    const ph = R() * 6;
    ANIM.push(t => {
      const on = Math.sin(t * 3.1 + ph) > 0.2;
      for (let i = 0; i < sparks.length; i++) { const m = sparks[i], k = (t * 7 + i * 0.37) % 1; m.visible = on;
        if (on) { const a = i * 2.4 + Math.floor(t * 7 + i * 0.37) * 1.7; m.position.set(Math.cos(a) * k * 0.14, 0.16 + k * 0.08 - k * k * 0.2, Math.sin(a) * k * 0.14); m.rotation.set(a, a * 1.3, 0); m.scale.setScalar(1 - k); } } yaw.rotation.y = -0.5 + Math.sin(t * 0.45 + ph) * 0.9; sh.rotation.x = 0.55 + Math.sin(t * 0.6 + ph) * 0.3; el.rotation.x = 1.45 + Math.sin(t * 0.8 + ph * 1.3) * 0.35; hd.rotation.y = t * 1.2; });
  },
  serverbank: (g, M) => {
    add(g, B(1.3, 2.3, 0.72), M.darkMetal, 0, 1.15, -0.46);
    for(const s of [-1,1]){
      add(g,B(.024,2.1,.58),M.rackFace,s*.652,1.15,-.46);
      add(g,B(.02,2.12,.62),M.glass,s*.675,1.15,-.46);
      add(g,B(1.32,.024,.76),M.cyanLed,0,1.16+s*1.11,-.46);
    }
    add(g, B(1.12, 2.08, 0.03), M.rackFace, 0, 1.16, -0.095);
    add(g, B(1.16, 2.12, 0.025), M.glass, 0, 1.16, -0.075);
    for (const s of [-0.52, 0.52]) add(g, B(0.025, 0.45, 0.03), M.black, s, 1.16, -0.055);
  },
  bookshelf: (g, M) => {
    add(g, B(1.65, 2.25, 0.04), M.dark, 0, 1.125, -0.88);
    for (const s of [-0.8, 0.8]) add(g, B(0.05, 2.25, 0.44), M.wood, s, 1.125, -0.68);
    add(g, B(1.68, 0.06, 0.48), M.wood, 0, 2.26, -0.68);
    add(g, B(1.66, 0.03, 0.46), M.brass, 0, 2.29, -0.68);
    const bm = [M.red, M.teal, M.leather, M.brass, M.dark];
    for (const y of [0.16, 0.66, 1.16, 1.66]) {
      add(g, B(1.56, 0.035, 0.42), M.wood, 0, y, -0.68);
      for (let x = -0.68; x < 0.68; x += 0.075) if (R() < 0.86) add(g, B(0.055, 0.28 + R() * 0.1, 0.24), bm[(R() * bm.length) | 0], x, y + 0.18, -0.68);
    }
  },
  luggagecart: (g, M) => {
    add(g, RB(1.12, 0.08, 0.68, 0.02), M.brass, 0, 0.12, 0);
    add(g, B(1.04, 0.03, 0.6), M.fabric, 0, 0.17, 0);
    for (const [cx, cz] of [[-0.48, -0.28], [0.48, -0.28], [-0.48, 0.28], [0.48, 0.28]]) add(g, Cy(0.04, 0.08, 10), M.black, cx, 0.04, cz, 0, 0, Math.PI / 2);
    for (const s of [-0.5, 0.5]) add(g, Cy(0.02, 1.55, 10), M.brass, s, 0.92, 0);
    add(g, new THREE.TorusGeometry(0.5, 0.02, 8, 20, Math.PI), M.brass, 0, 1.68, 0);
    add(g, RB(0.64, 0.34, 0.42, 0.02), M.leather, -0.1, 0.35, 0);
    add(g, RB(0.46, 0.24, 0.32, 0.02), M.red, 0.12, 0.64, 0.02, 0, 0.18);
  },
  labtable: (g, M) => {
    add(g, RB(1.65, 0.06, 0.75, 0.015), M.steel, 0, 0.86, -0.45);
    for (const [lx, lz] of [[-0.75, -0.76], [0.75, -0.76], [-0.75, -0.14], [0.75, -0.14]]) add(g, B(0.055, 0.84, 0.055), M.darkMetal, lx, 0.42, lz);
    add(g, B(1.52, 0.03, 0.62), M.darkMetal, 0, 0.24, -0.45);
    for (let i = 0; i < 4; i++) {
      add(g, Cy(0.04, 0.24, 10), M.glass, -0.5 + i * 0.16, 1.01, -0.55);
      add(g, Cy(0.032, 0.16, 10), i % 2 === 0 ? M.cyanLed : M.amber, -0.5 + i * 0.16, 0.97, -0.55);
    }
    add(g, RB(0.38, 0.2, 0.28, 0.02), M.ceramic, 0.42, 0.99, -0.46);
    add(g, B(0.28, 0.12, 0.02), M.termScreen, 0.42, 1.01, -0.31);
  },
  console: (g, M) => {
    add(g, RB(1.75, 0.78, 0.72, 0.02), M.darkMetal, 0, 0.39, -0.45);
    add(g, RB(1.78, 0.05, 0.76, 0.015), M.steel, 0, 0.8, -0.43);
    for (const s of [-0.46, 0.46]) {
      add(g, B(0.74, 0.46, 0.04), M.darkMetal, s, 1.12, -0.62, 0.12, -s * 0.25);
      add(g, B(0.66, 0.38, 0.02), M.termScreen, s, 1.12, -0.59, 0.12, -s * 0.25);
    }
    add(g, B(0.86, 0.02, 0.22), M.black, 0, 0.835, -0.28);
  },
  crates: (g, M) => {
    add(g, RB(0.84, 0.56, 0.74, 0.02), M.oak, -0.26, 0.28, -0.1);
    add(g, RB(0.7, 0.5, 0.64, 0.02), M.wood, 0.38, 0.25, 0.12, 0, 0.22);
    add(g, RB(0.58, 0.42, 0.52, 0.02), M.green, -0.1, 0.77, -0.05, 0, -0.15);
    add(g, B(0.86, 0.04, 0.04), M.darkMetal, -0.26, 0.54, 0.26);
  },
};

// ---------- 天花板吊顶灯带、筒灯、吊灯、壁灯 ----------
function grandHall(root,M,r){
  const g=sub(root,r.cx*CELL,r.cy*CELL,0), a=r.w*CELL/2,b=r.h*CELL/2,H=r.ceiling;
  const neo=r.type==='dome', trim=neo?M.darkMetal:M.brass, panel=neo?M.black:M.wood, light=neo?M.cyanLed:M.led;
  if(!neo){salon(g,M,a,b,H);return;}
  const fill=H-WALL_H;
  add(g,B(a*2,fill,.14),panel,0,H-fill/2,b-.07);
  for(const s of [-1,1]){
    add(g,B(.15,fill,b*2),panel,s*(a-.075),H-fill/2);
    for(let z=-b+1;z<b;z+=2){
      add(g,B(.12,fill-.36,1.86),neo?M.darkMetal:M.onyx,s*(a-.18),H-fill/2,z);
      add(g,B(.13,fill-.55,.036),trim,s*(a-.25),H-fill/2,z+.86);
    }
    for(const y of [3.47,3.68,H-.78]){
      add(g,B(.62,.16,b*2),trim,s*(a-.31),y);
      add(g,B(.05,.035,b*2),light,s*(a-.63),y);
    }
  }
  // 窗楣和门厅的阶梯铜线
  add(g,B(2*a,.62,.34),panel,0,H-.3,-b+.17);
  for(let x=-a;x<=a;x+=2) add(g,B(.11,H,.16),trim,x,H/2,-b+.1);
  for(let i=0;i<3;i++)for(const s of [-1,1]){
    const t=.52+i*.38,y=H-.72+i*.24;
    add(g,B(.42,.27,2*(b-t)),panel,s*(a-t),y);
    add(g,B(2*(a-t),.27,.42),panel,0,y,s*(b-t));
    add(g,B(.07,.08,2*(b-t)),light,s*(a-t),y-.15);
    add(g,B(2*(a-t),.08,.07),light,0,y-.15,s*(b-t));
  }
  if(neo){
    for(const s of [-1,1]){
      for(const z of [-10,-5,0,5,10]){
        add(g,B(.24,.25,5.1),M.darkMetal,s*4.4,H-.7,z);
        add(g,B(.065,.035,5.1),light,s*4.4,H-.84,z);
        add(g,B(1.92,.17,.19),trim,s*5.25,H-.42,z,0,0,s*.35);
      }
      for(const z of [-12.5,12.5])add(g,B(2.1,.04,.06),light,s*3.55,H-.84,z,0,s*z*.05);
    }
    return;
  }
}

// 酒店旧墙板：把细黄铜嵌线与底色一起过滤，避免远景亚像素金属几何跳闪。
const inlays=new Map();
function hotelInlay(M,stone,fan,lit,rail=false){
  const key=rail?8:+stone+2*fan+4*lit;
  if(inlays.has(key))return inlays.get(key);
  const base=(stone?M.onyx:M.wood).map.image;
  const tex=wrapTex(cv(256,rail?32:256,(c)=>{
    const w=512,h=rail?64:512;
    c.scale(.5,.5);
    c.drawImage(base,0,0,w,h);
    const gold=c.createLinearGradient(0,0,w,h);
    gold.addColorStop(0,'#a26a34');gold.addColorStop(.52,'#d7a862');gold.addColorStop(1,'#a27442');
    if(rail){c.fillStyle=gold;c.fillRect(0,0,w,9);return;}
    c.lineWidth=5;c.strokeStyle=gold;c.strokeRect(36,28,440,456);
    if(fan){
      c.save();c.translate(256,476);c.lineWidth=4;
      for(let j=-5;j<=5;j++){
        c.save();c.rotate(j*.24);c.beginPath();c.moveTo(0,-18);c.lineTo(0,-165);c.stroke();c.restore();
      }
      c.restore();
    }
    if(lit){
      const g=c.createRadialGradient(256,286,0,256,286,166);
      g.addColorStop(0,'#ffd397aa');g.addColorStop(.46,'#ffb3553c');g.addColorStop(1,'#ffb35500');
      c.fillStyle=g;c.fillRect(0,0,w,h);
    }
  }),1,true);
  tex.wrapT=THREE.ClampToEdgeWrapping;tex.anisotropy=2;
  const mat=new THREE.MeshStandardMaterial({map:tex,roughness:.6,color:new THREE.Color().setScalar(lit?1.52:1.24),emissive:0x100905});
  inlays.set(key,mat);
  return mat;
}

export function decorate(scene, map, wallCells, isFloor) {
  const M = propMats(), root = new THREE.Group(), isM = map.theme === 'matrix';
  const ledMat = isM ? M.cyanLed : M.led;
  const plaster = S({ color: isM ? 0x161f21 : 0xe8dcc8, roughness: 0.85, emissive: isM ? 0x030808 : 0x1c140e });
  const dl = [], drop = 0.32, wd = 0.55, yS = WALL_H - drop;
  for (const r of map.rooms) {
    const x0 = r.x * CELL, x1 = (r.x + r.w) * CELL, z0 = r.y * CELL, z1 = (r.y + r.h) * CELL, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
    if (w < 5 || d < 5) continue;
    if(r.ceiling){
      grandHall(root,M,r);
      continue;
    }
    if(!isM) for(const t of [.65,.78]){
      for(const s of [-1,1]){
        const mat=t===.65?M.brass:M.led, h=yS+(t-.55)*1.25;
        add(root,B(w-2*t,.065,.09),mat,cx,h,cz+s*(d/2-t));
        add(root,B(.09,.065,d-2*t),mat,cx+s*(w/2-t),h,cz);
      }
    }
    // 四周吊顶（降低一截），内沿一圈发光灯带；大房间加中间分格藻井梁与灯带
    for (const [px, pz, sx, sz] of [[cx, z0 + wd / 2, w, wd], [cx, z1 - wd / 2, w, wd], [x0 + wd / 2, cz, wd, d - 2 * wd], [x1 - wd / 2, cz, wd, d - 2 * wd]]) add(root, B(sx, drop, sz), plaster, px, WALL_H - drop / 2, pz);
    for (const [px, pz, sx, sz] of [[cx, z0 + wd, w - 2 * wd, 0.03], [cx, z1 - wd, w - 2 * wd, 0.03], [x0 + wd, cz, 0.03, d - 2 * wd], [x1 - wd, cz, 0.03, d - 2 * wd]]) add(root, B(sx, 0.03, sz), ledMat, px, yS + 0.02, pz);
    if (w >= 10) for (let bx = x0 + 6; bx < x1 - 4; bx += 6) {
      add(root, B(0.36, drop, d - 2 * wd), plaster, bx, WALL_H - drop / 2, cz);
      for (const s of [-0.19, 0.19]) add(root, B(0.025, 0.025, d - 2 * wd), ledMat, bx + s, yS + 0.02, cz);
    }
    if (d >= 10) for (let bz = z0 + 6; bz < z1 - 4; bz += 6) {
      add(root, B(w - 2 * wd, drop, 0.36), plaster, cx, WALL_H - drop / 2, bz);
      for (const s of [-0.19, 0.19]) add(root, B(w - 2 * wd, 0.025, 0.025), ledMat, cx, yS + 0.02, bz + s);
    }
    // 吊顶上的筒灯
    for (let x = x0 + 1.2; x < x1 - 0.6; x += 2.4) { dl.push([x, yS, z0 + wd / 2], [x, yS, z1 - wd / 2]); }
    // 吊灯：酒廊、大堂、套房
    if (!isM && (r.type === 'bar' || r.type === 'lobby' || r.type === 'suite' || r.type === 'gallery')) {
      const n = Math.max(1, Math.floor(w / 5));
      for (let i = 0; i < n; i++) {
        const x = x0 + w * (i + 0.5) / n, y = 2.35;
        add(root, Cy(0.006, WALL_H - y, 4), M.black, x, (WALL_H + y) / 2, cz);
        for(const [rad,h] of [[.35,0],[.255,-.12],[.15,-.24]]){
          add(root,Cy(rad,.12,8),M.shade,x,y+h,cz);
          add(root,Cy(rad+.012,.035,8),M.brass,x,y+h+.055,cz);
          for(let j=0;j<8;j++)add(root,B(.018,.13,.018),M.brass,x+rad*Math.sin(j*Math.PI/4),y+h,cz+rad*Math.cos(j*Math.PI/4));
        }
      }
    } else for (let x = x0 + 2; x < x1 - 1; x += 3) for (let z = z0 + 2; z < z1 - 1; z += 3) dl.push([x, WALL_H, z]);
  }
  // 走廊的筒灯
  for (let y = 0; y < N; y += 2) for (let x = 0; x < N; x += 2) if (map.at(x, y) === 0 && !map.rooms.some(r => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h)) dl.push([(x + 0.5) * CELL, WALL_H, (y + 0.5) * CELL]);
  const dg = Cy(0.075, 0.02, 14), dm = new THREE.InstancedMesh(dg, isM ? M.whiteLed : M.bulb, dl.length), m4 = new THREE.Matrix4();
  dl.forEach((p, i) => { m4.makeTranslation(p[0], p[1] - 0.008, p[2]); dm.setMatrixAt(i, m4); }); scene.add(dm);
  // 壁灯：每隔几格一盏，黄铜/黑钢底座 + 发光灯罩 + 上下洗墙光晕；间隔墙面挂画
  const artTex = wrapTex(cv(128, 96, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    if (isM) { g.addColorStop(0, '#071416'); g.addColorStop(0.55, '#124a46'); g.addColorStop(1, '#4ce8d0'); }
    else { g.addColorStop(0, '#2a1d19'); g.addColorStop(0.55, '#8c4b27'); g.addColorStop(1, '#e8a85a'); }
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = isM ? 'rgba(130,255,235,0.45)' : 'rgba(255,226,165,0.45)'; c.beginPath(); c.arc(w * 0.65, h * 0.42, 22, 0, 7); c.fill();
    c.fillStyle = 'rgba(12,14,16,0.65)'; c.fillRect(0, h * 0.66, w, h * 0.34);
  }), 1, true);
  const artMat = S({ map: artTex, roughness: 0.45 });
  const washMats = [];
  for (const [x, y] of wallCells) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    if (!isFloor(x + dx, y + dy)) continue;
    let cx = x - dx, cy = y - dy, ext = true; while (cx >= 0 && cy >= 0 && cx < N && cy < N) { if (map.at(cx, cy) !== 1) { ext = false; break; } cx -= dx; cy -= dy; }
    const px = (x + 0.5 + dx * 0.5) * CELL, pz = (y + 0.5 + dy * 0.5) * CELL, ry = Math.atan2(dx, dy);
    // 矩阵穹顶：墙板接缝和落地窗立柱上的竖向青色灯带（靠泛光和地面倒影出效果）
    if(isM&&!ext&&!map.rooms.some(r=>r.type!=='bridge'&&x+dx>=r.x&&x+dx<r.x+r.w&&y+dy>=r.y&&y+dy<r.y+r.h)){
      const trim=sub(root,px,pz,ry);
      add(trim,B(CELL,.014,.025),M.cyanLed,0,.12,.02);continue;
    }
    if(!isM&&dx===1&&x===map.rooms[0].x-1&&y>=map.rooms[0].y&&y<map.rooms[0].y+map.rooms[0].h)continue;
    if(!isM&&!ext){
      const hall=map.rooms[0],u=x+dx-hall.x,v=y+dy-hall.y;
      if(u>=0&&u<hall.w&&v>=0&&v<hall.h){
        panelBay(sub(root,px,pz,ry),M,(x*7+y*3)%4===0);
        continue;
      }
    }
    if (isM && (x * 3 + y * 5) % 3 === 0) {
      const s = sub(root, px, pz, ry), ox = CELL / 2 - 0.02;
      add(s, B(0.14, WALL_H - 0.1, ext ? 0.1 : 0.05), M.darkMetal, ox, WALL_H / 2, ext ? 0.04 : 0.02);
      add(s, B(0.028, WALL_H - 0.5, 0.03), M.cyanLed, ox, WALL_H / 2, ext ? 0.1 : 0.05);
    }
    if(!isM){
      const f=sub(root,px,pz,ry);
      if(ext){
        for(const s of [-1,1])for(let i=0;i<3;i++){
          const a=.96-i*.15,h=2.55+i*.15;
          add(f,B(.025,.18,.035),M.brass,s*a,h,.048);
          add(f,B(.18,.025,.035),M.brass,s*(a-.075),h+.075,.048);
        }
      } else {
        const room=map.rooms.find(r=>x+dx>=r.x&&x+dx<r.x+r.w&&y+dy>=r.y&&y+dy<r.y+r.h);
        const quiet=['vault','office','suite'].includes(room?.type);
        const lit=(x*7+y*3)%4===0;
        add(f,new THREE.PlaneGeometry(2,2.02),hotelInlay(M,quiet,(x+y)%3===0,lit),0,2.04,.014);
      }
    }
    if (ext) continue;
    // 墙脚和墙腰的立体线脚：酒店是木踢脚 + 黄铜压条 + 木腰线；矩阵图是贴墙走的两根线管和卡箍
    {
      const s = sub(root, px, pz, ry);
      if (isM) {
        for (const [y, r] of [[0.26, 0.028], [0.36, 0.02]]) add(s, Cy(r, CELL, 8), M.darkMetal, 0, y, 0.05, 0, 0, Math.PI / 2);
        add(s, B(0.05, 0.2, 0.09), M.black, -CELL / 2 + 0.3, 0.31, 0.045);
        add(s, B(CELL, 0.012, 0.012), M.cyanLed, 0, 0.06, 0.012);
      } else {
        const rail=hotelInlay(M,false,false,false,true);
        for(const [h,y] of [[.15,.075],[.07,.997]]){
          add(s,B(CELL,h,.03),M.wood,0,y,.015);
          add(s,new THREE.PlaneGeometry(CELL,h),rail,0,y,.033);
        }
      }
    }
    if ((x * 7 + y * 3) % 4 === 0) {
      const s = sub(root, px, pz, ry);
      if (isM) {
        add(s, B(0.08, 0.65, 0.03), M.darkMetal, 0, 1.85, 0.015);
        add(s, B(0.022, 0.54, 0.02), M.cyanLed, 0, 1.85, 0.03);
      } else {
        add(s, B(0.1, 0.22, 0.03), M.brass, 0, 1.85, 0.015); add(s, Cy(0.012, 0.12, 6), M.brass, 0, 1.85, 0.08, Math.PI / 2);
        add(s, Cy(0.09, 0.16, 14, 0.06, true), M.shade, 0, 1.95, 0.14);
      }
      if(!isM)continue; // 酒店壁灯光晕已烘入墙面
      const wo = new THREE.Object3D(); wo.position.set(px + dx * 0.025, 1.88, pz + dy * 0.025); wo.rotation.y = ry; wo.updateMatrix(); washMats.push(wo.matrix);
    } else if ((x * 5 + y * 11) % 6 === 0 && map.at(x + dx, y + dy) === 0) {
      const s = sub(root, px, pz, ry);
      add(s, B(1.15, 0.85, 0.04), isM ? M.ceramic : M.wood, 0, 1.88, 0.02);
      add(s, B(1.06, 0.76, 0.045), isM ? M.steel : M.brass, 0, 1.88, 0.022);
      add(s, B(1.0, 0.7, 0.05), artMat, 0, 1.88, 0.025);
    } else if ((x * 3 + y * 7) % 5 === 0) {
      const s = sub(root, px, pz, ry);
      if (isM) {
        // 壁挂数据屏：金属边框 + 滚动的数据画面 + 下沿灯条
        add(s, B(1.14, 0.7, 0.05), M.darkMetal, 0, 1.75, 0.025);
        add(s, B(1.04, 0.6, 0.052), wallScreen(), 0, 1.75, 0.027);
        add(s, B(0.9, 0.014, 0.02), M.cyanLed, 0, 1.38, 0.05);
      } else {
        // 壁柱：木柱身 + 黄铜柱头和柱础 + 中间凹槽
        add(s, B(0.36, WALL_H - 0.5, 0.07), M.wood, 0, (WALL_H - 0.5) / 2, 0.035);
        for (const sx of [-0.09, 0, 0.09]) add(s, B(0.025, WALL_H - 1.3, 0.074), M.dark, sx, (WALL_H - 0.5) / 2 + 0.1, 0.036);
        add(s, B(0.44, 0.1, 0.1), M.brass, 0, WALL_H - 0.5, 0.05); add(s, B(0.4, 0.05, 0.09), M.brass, 0, WALL_H - 0.43, 0.045);
        add(s, B(0.42, 0.2, 0.09), M.wood, 0, 0.1, 0.045); add(s, B(0.43, 0.015, 0.095), M.brass, 0, 0.205, 0.047);
      }
    }
  }
  if (washMats.length) {
    const washTex = wrapTex(cv(64, 128, (c, w, h) => {
      const vg = c.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, h * 0.5);
      if (isM) { vg.addColorStop(0, 'rgba(110,190,192,0.55)'); vg.addColorStop(0.4, 'rgba(65,135,140,0.22)'); vg.addColorStop(1, 'rgba(20,80,85,0)'); }
      else { vg.addColorStop(0, 'rgba(255,205,135,0.9)'); vg.addColorStop(0.4, 'rgba(255,175,95,0.38)'); vg.addColorStop(1, 'rgba(255,150,70,0)'); }
      c.fillStyle = vg; c.fillRect(0, 0, w, h);
    }), 1, true);
    const wm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.1, 2.1), new THREE.MeshBasicMaterial({ map: washTex, transparent: true, opacity: isM ? 0.22 : 0.36, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), washMats.length);
    washMats.forEach((m, i) => wm.setMatrixAt(i, m));
    scene.add(wm);
  }
  if (isM) sciDecor(scene, root, map, M); else hotelDecor(scene, map, M, root);
  if (isM) floorVents(scene, map, M);
  bakeWorld(root, scene);
}

// 矩阵图壁挂屏：一张数据画面贴图，纹理坐标随时间向上滚动
let WS = null, WSF = null;
function wallScreen() {
  if (WS) { if (!ANIM.includes(WSF)) ANIM.push(WSF); return WS; }
  const t = wrapTex(cv(256, 256, (c, w, h) => {
    c.fillStyle = '#061214'; c.fillRect(0, 0, w, h);
    c.font = 'bold 10px monospace';
    for (let y = 8; y < h; y += 12) {
      const r = R(); c.fillStyle = r < 0.15 ? 'rgba(232,168,72,0.85)' : r < 0.6 ? 'rgba(76,232,216,0.75)' : 'rgba(76,232,216,0.35)';
      let line = ''; for (let i = 0; i < 30; i++) line += R() < 0.2 ? ' ' : '0123456789ABCDEF'[(R() * 16) | 0];
      c.fillText(line, 8, y);
    }
    c.strokeStyle = 'rgba(108,245,230,0.9)'; c.lineWidth = 2; c.beginPath();
    for (let x = 140; x < w - 8; x += 4) c.lineTo(x, 200 + Math.sin(x * 0.11) * 14 + (R() - 0.5) * 8);
    c.stroke();
  }), 1, true);
  WS = S({ map: t, emissiveMap: t, emissive: 0x7af8ea, emissiveIntensity: 0.9, roughness: 0.2, metalness: 0.2 });
  WSF = tt => { t.offset.y = (tt * 0.035) % 1; }; ANIM.push(WSF);
  return WS;
}

// ---------- 至日酒店：房间地毯、走廊长条地毯 ----------
function hotelDecor(scene, map, M, root) {
  for(const e of map.extracts) if(e.active){
    const distances=[N-e.y,e.x,e.y,N-e.x];
    const dock=sub(root,e.x*CELL,e.y*CELL,e.dockYaw??(-distances.indexOf(Math.min(...distances))*Math.PI/2));
    // 中间留空供玩家进出，两侧用阶梯钢架和琥珀信标标识
    for(const s of [-1,1]){
      const x=s*1.72;
      for(const [w,h,y,m] of [[.45,.32,.16,M.onyx],[.34,.1,.36,M.brass],[.18,.85,.82,M.darkMetal],[.16,.35,1.42,M.candle],[.23,.06,1.62,M.brass]])
        add(dock,Cy(w/2,h,8),m,x,y,1.72);
      for(const y of [.22,.88]) add(dock,B(.8,.035,.04),M.brass,s*1.3,y,1.72);
      for(let j=0;j<4;j++)add(dock,B(.026,.69,.035),M.brass,s*(.99+.19*j),.55,1.72,0,0,(j%2?1:-1)*.28);
    }
    const mast=sub(dock,-1.69,1.7,0);
    for(const [w,h,y] of [[.52,.42,.21],[.34,1.64,1.22],[.72,.14,2.1],[.21,.84,2.58]]){
      add(mast,B(w,h,w),M.darkMetal,0,y);
      add(mast,B(w+.04,.05,w+.04),M.brass,0,y+h/2);
      for(const s of [-1,1]) for(let i=0;i<4;i++)add(mast,Cy(.022,.035,6),M.brass,s*w*.37,y+h*(i-1.5)/4,-w/2,Math.PI/2);
    }
    for(let i=0;i<9;i++)add(dock,B(.17,.05,.4),M.steel,-1.39+i*.16,2.13+i*.057,1.66);
    for(const y of [2.28,2.52])add(dock,B(1.53,.022,.021),M.brass,-.7,y,1.43,0,0,.34);
    for(let i=0;i<5;i++)add(dock,B(.022,.36,.022),M.brass,-1.34+i*.31,2.22+i*.107,1.43);
  }
  const inRoom = (x, y) => map.rooms.find(r => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h);
  const rugTex = wrapTex(cv(512, 512, (c, w, h) => {
    c.fillStyle = '#5a1418'; c.fillRect(0, 0, w, h);
    const band = (o, wd, col) => { c.strokeStyle = col; c.lineWidth = wd; c.strokeRect(o, o, w - 2 * o, h - 2 * o); };
    band(10, 10, '#9a7440'); band(24, 6, '#2a0b0c'); band(42, 22, '#6a2219'); band(58, 3, '#b8915a');
    c.fillStyle = 'rgba(190,150,90,0.7)';
    for (let i = 0; i < 16; i++) { const t = (i + 0.5) / 16 * (w - 88) + 44; for (const [x, y] of [[t, 44], [t, h - 44], [44, t], [w - 44, t]]) { c.beginPath(); c.moveTo(x, y - 7); c.lineTo(x + 7, y); c.lineTo(x, y + 7); c.lineTo(x - 7, y); c.fill(); } }
    c.save(); c.translate(w / 2, h / 2);
    for (let k = 0; k < 3; k++) { c.strokeStyle = k === 1 ? '#2a0b0c' : '#c9a05a'; c.lineWidth = 6 - k * 1.5; c.beginPath(); for (let a = 0; a <= 64; a++) { const t = a / 64 * Math.PI * 2, r = (110 - k * 28) * (1 + 0.12 * Math.cos(t * 8)); c.lineTo(Math.cos(t) * r, Math.sin(t) * r * 0.7); } c.stroke(); }
    c.fillStyle = '#d9b46a'; c.beginPath(); c.arc(0, 0, 16, 0, 7); c.fill(); c.restore();
    c.fillStyle = 'rgba(217,180,106,0.35)';
    for (let i = 0; i < 60; i++) { const x = 90 + R() * (w - 180), y = 90 + R() * (h - 180); if (Math.hypot(x - w / 2, (y - h / 2) / 0.7) < 130) continue; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); }
    grain(c, w, h, 18);
  }), 1, true);
  const runTex = wrapTex(cv(128, 256, (c, w, h) => {
    c.fillStyle = '#4a1216'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#93703f'; c.fillRect(6, 0, 6, h); c.fillRect(w - 12, 0, 6, h);
    c.fillStyle = '#2a0b0c'; c.fillRect(18, 0, 4, h); c.fillRect(w - 22, 0, 4, h);
    c.strokeStyle = 'rgba(160,122,70,0.7)'; c.lineWidth = 2;
    for (let y = 32; y < h; y += 64) { c.beginPath(); c.moveTo(w / 2, y - 13); c.lineTo(w / 2 + 11, y); c.lineTo(w / 2, y + 13); c.lineTo(w / 2 - 11, y); c.closePath(); c.stroke(); }
    c.fillStyle = 'rgba(160,122,70,0.6)'; for (let y = 32; y < h; y += 64) { c.beginPath(); c.arc(w / 2, y, 3, 0, 7); c.fill(); c.fillRect(30, y - 1, 12, 2); c.fillRect(w - 42, y - 1, 12, 2); }
    grain(c, w, h, 16);
  }), 1, true);
  const mat = map => { const m = S({ map, roughness: 0.96, normalMap: M.fabric.normalMap, normalScale: new V2(0.5, 0.5) }); m.polygonOffset = true; m.polygonOffsetFactor = -2; return m; };
  const rugM = mat(rugTex), runM = mat(runTex);
  for (const r of map.rooms) {
    if (!['lobby', 'gallery', 'bar', 'vault'].includes(r.type) || r.w < 3 || r.h < 3) continue;
    if(r.type==='lobby'){
      const carpet=new THREE.Mesh(new THREE.PlaneGeometry(2.36,r.h*CELL-.4),aisle());
      carpet.rotation.x=-Math.PI/2;carpet.position.set(Math.floor(r.cx)*CELL+1,.007,r.cy*CELL);
      scene.add(carpet);regHide(carpet);continue;
    }
    // 大房间按约 11 米一块铺几张地毯，形成几个会客区
    const W = r.w * CELL, D = r.h * CELL, nx = Math.max(1, Math.round(W / 11)), nz = Math.max(1, Math.round(D / 11));
    const w = Math.min(W / nx - 2.4, 7.5), d = Math.min(D / nz - 2.4, 6);
    if (w < 2 || d < 2) continue;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), rugM); m.rotation.x = -Math.PI / 2;
      m.position.set(r.x * CELL + W * (i + 0.5) / nx, 0.006, r.y * CELL + D * (j + 0.5) / nz); scene.add(m); regHide(m);
    }
  }
  const ms = [], o = new THREE.Object3D();
  for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
    if (map.at(x, y) === 1 || inRoom(x, y)) continue;
    const wall=(i,j)=>map.at(i,j)===1;
    const zRun=wall(x-1,y)&&wall(x+2,y)&&!wall(x+1,y);
    const xRun=wall(x,y-1)&&wall(x,y+2)&&!wall(x,y+1);
    if(zRun===xRun)continue;
    o.position.set((x+(zRun?1:.5))*CELL,.005,(y+(xRun?1:.5))*CELL);
    o.rotation.set(-Math.PI/2,0,xRun?Math.PI/2:0);o.updateMatrix();ms.push(o.matrix.clone());
  }
  if (ms.length) { const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.84, CELL), runM, ms.length); ms.forEach((m, i) => im.setMatrixAt(i, m)); scene.add(im); regHide(im); }
}

// ---------- 矩阵图：地面散热格栅（下面透出青光） ----------
function floorVents(scene, map, M) {
  const t = wrapTex(cv(128, 64, (c, w, h) => {
    c.fillStyle = '#0d1214'; c.fillRect(0, 0, w, h);
    for (let x = 8; x < w - 8; x += 8) { const g = c.createLinearGradient(0, 8, 0, h - 8); g.addColorStop(0, '#0a3a38'); g.addColorStop(0.5, '#38d8c8'); g.addColorStop(1, '#0a3a38'); c.fillStyle = g; c.fillRect(x, 8, 4, h - 16); }
    c.strokeStyle = '#2a3236'; c.lineWidth = 3; c.strokeRect(2, 2, w - 4, h - 4);
  }), 1, true);
  const m = S({ map: t, emissiveMap: t, emissive: 0x9ffff0, emissiveIntensity: 0.6, roughness: 0.4, metalness: 0.6 }); m.polygonOffset = true; m.polygonOffsetFactor = -2;
  const ms = [], o = new THREE.Object3D();
  for (const r of map.rooms) for (let y = r.y + 1; y < r.y + r.h - 1; y++) for (let x = r.x + 1; x < r.x + r.w - 1; x++) {
    if (map.at(x, y) !== 0 || ((x * 13 + y * 7) % 9) !== 0) continue;
    o.position.set((x + 0.5) * CELL, 0.005, (y + 0.5) * CELL); o.rotation.set(-Math.PI / 2, 0, (x + y) % 2 ? Math.PI / 2 : 0); o.updateMatrix(); ms.push(o.matrix.clone());
  }
  if (ms.length) { const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.2, 0.6), m, ms.length); ms.forEach((mm, i) => im.setMatrixAt(i, mm)); scene.add(im); regHide(im); }
}

// ---------- 矩阵图：天花板电缆桥架、下垂电缆、玻璃地板冷却池 ----------
function sciDecor(scene, root, map, M) {
  const inRoom = (x, y) => map.rooms.find(r => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h);
  const cable = S({ color: 0x0c0e10, roughness: 0.7 });
  // 一段桥架：沿 ax（'x' 或 'z'）方向，中心 (cx, cz)，长 len；网格底板 + 两侧挡边 + 吊杆 + 3 根电缆
  const tray = (cx, cz, len, ax, y) => {
    const s = sub(root, cx, cz, ax === 'x' ? 0 : Math.PI / 2);
    add(s, B(len, 0.012, 0.34), M.darkMetal, 0, y, 0);
    for (const z of [-0.17, 0.17]) add(s, B(len, 0.07, 0.012), M.darkMetal, 0, y + 0.035, z);
    for (let x = -len / 2 + 0.06; x < len / 2; x += 0.12) add(s, B(0.012, 0.014, 0.34), M.black, x, y + 0.008, 0);
    for (const x of [-len / 2 + 0.2, len / 2 - 0.2]) for (const z of [-0.16, 0.16]) add(s, Cy(0.007, WALL_H - y, 5), M.steel, x, (WALL_H + y) / 2, z);
    for (const [z, r] of [[-0.09, 0.032], [0, 0.026], [0.08, 0.036]]) add(s, Cy(r, len, 8), cable, 0, y + 0.012 + r, z, 0, 0, Math.PI / 2);
  };
  for(const e of map.extracts)if(e.active)rift(scene,e.x*CELL,e.y*CELL);
  // 通道保留负空间，只做顶棚边缘灯缝
  for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){
    if(map.at(x,y)===1||inRoom(x,y))continue;
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(map.at(x+dx,y+dy)===1)
      add(root,B(dx?.035:CELL,.02,dy?.035:CELL),M.cyanLed,(x+.5+dx*.38)*CELL,WALL_H-.03,(y+.5+dy*.38)*CELL);
  }
  // 房间：沿长边每 4 米一条，偶尔垂下一根电缆
  const droop = (x0, z0, x1, z1, y, sag) => {
    const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector3(x0 + (x1 - x0) * t, y - Math.sin(t * Math.PI) * sag, z0 + (z1 - z0) * t)); }
    add(root, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.022, 6), cable);
  };
  for (const r of map.rooms) {
    if (!['server','lab'].includes(r.type)) continue;
    const alongX = r.w >= r.h, x0 = r.x * CELL, z0 = r.y * CELL, w = r.w * CELL, d = r.h * CELL, y = WALL_H - 0.34;
    const span = (alongX ? w : d) - 1.6, n = Math.max(1, Math.floor((alongX ? d : w) / 4));
    for (let i = 0; i < n; i++) {
      const o = ((alongX ? d : w) * (i + 0.5)) / n;
      const cx = alongX ? x0 + w / 2 : x0 + o, cz = alongX ? z0 + o : z0 + d / 2;
      tray(cx, cz, span, alongX ? 'x' : 'z', y);
      if (R() < 0.7) { const a = (R() - 0.5) * span * 0.6, L = 1.4 + R() * 1.2;
        if (alongX) droop(cx + a, cz + 0.12, cx + a + L, cz + 0.12, y, 0.35 + R() * 0.5); else droop(cx + 0.12, cz + a, cx + 0.12, cz + a + L, y, 0.35 + R() * 0.5); }
    }
  }
  // 玻璃地板冷却池：放在大厅或实验室里一块 3×2 格的空地上
  for (const r of map.rooms) {
    if (r.type !== 'lab' && r.type !== 'server') continue;
    let spot = null;
    for (let t = 0; t < 40 && !spot; t++) {
      const x = r.x + 1 + Math.floor(R() * Math.max(1, r.w - 4)), y = r.y + 1 + Math.floor(R() * Math.max(1, r.h - 3));
      let ok = x + 3 <= r.x + r.w - 1 && y + 2 <= r.y + r.h - 1;
      for (let yy = y - 1; ok && yy < y + 3; yy++) for (let xx = x - 1; xx < x + 4; xx++) if (map.at(xx, yy) !== 0) ok = false;
      if (ok) spot = { x, y };
    }
    if (!spot) continue;
    const x0 = spot.x * CELL + 0.15, z0 = spot.y * CELL + 0.15, w = 3 * CELL - 0.3, d = 2 * CELL - 0.3;
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(w, d), poolMat()); pool.rotation.x = -Math.PI / 2; pool.position.set(x0 + w / 2, 0.004, z0 + d / 2);
    pool.material.polygonOffset = true; pool.material.polygonOffsetFactor = -2; scene.add(pool); regHide(pool);
    for (const [px, pz, sx, sz] of [[x0 + w / 2, z0, w + 0.12, 0.08], [x0 + w / 2, z0 + d, w + 0.12, 0.08], [x0, z0 + d / 2, 0.08, d], [x0 + w, z0 + d / 2, 0.08, d]]) {
      add(root, B(sx, 0.022, sz), M.darkMetal, px, 0.011, pz);
      add(root, B(sx > sz ? sx : 0.012, 0.006, sx > sz ? 0.012 : sz), M.cyanLed, px + (sx > sz ? 0 : (px < x0 + w / 2 ? 0.03 : -0.03)), 0.024, pz + (sx > sz ? (pz < z0 + d / 2 ? 0.03 : -0.03) : 0));
    }
    if (r.type !== 'dome') break;
  }
}
