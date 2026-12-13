// 画面质感：地面平面反射、开局烘焙的接触阴影（AO）、墙脚暗角、窗外多层视差城市 + 雨窗
// 全部是代码生成；反射每帧把场景镜像再画一遍（中档半分辨率，高档全分辨率，低档关闭）
import * as THREE from 'three';
import { CELL, N, WALL_H } from './map.js';

// 所有地面 / 墙材质共用的一组 uniform（材质按主题缓存、跨局复用，所以 uniform 也全局共用，每局更新取值）
export const LU = {
  tRefl: { value: null }, uReflMat: { value: new THREE.Matrix4() }, uReflOn: { value: 0 },
  tAO: { value: null }, uWorld: { value: N * CELL }, uTime: { value: 0 },
};

// ---------- 平面反射（地面是 y=0 的一整块平面） ----------
const _c = new THREE.Vector3(), _t = new THREE.Vector3(), _u = new THREE.Vector3(), _r = new THREE.Matrix4(), _pl = new THREE.Plane(), _q = new THREE.Vector4(), _cp = new THREE.Vector4();
export class FloorReflection {
  constructor() {
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.cam = new THREE.PerspectiveCamera();
    this.hide = []; this.scale = 0.5; this.on = true;
    LU.tRefl.value = this.rt.texture;
  }
  setSize(w, h, scale) {
    this.scale = scale; this.on = scale > 0;
    if (this.on) this.rt.setSize(Math.max(4, (w * scale) | 0), Math.max(4, (h * scale) | 0));
  }
  render(renderer, scene, camera) {
    LU.uReflOn.value = this.on ? 1 : 0; LU.tRefl.value = this.rt.texture; // 菜单背景和局内各有一份，渲染前切换
    if (!this.on) return;
    const cam = this.cam;
    camera.updateMatrixWorld();
    _c.setFromMatrixPosition(camera.matrixWorld);
    _r.extractRotation(camera.matrixWorld);
    _t.set(0, 0, -1).applyMatrix4(_r).add(_c); _u.set(0, 1, 0).applyMatrix4(_r);
    cam.position.set(_c.x, -_c.y, _c.z); cam.up.set(_u.x, -_u.y, _u.z); cam.lookAt(_t.x, -_t.y, _t.z);
    cam.far = camera.far; cam.updateMatrixWorld();
    const P = cam.projectionMatrix; P.copy(camera.projectionMatrix); P.elements[8] *= -1; P.elements[12] *= -1;
    LU.uReflMat.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(P).multiply(cam.matrixWorldInverse);
    // 斜裁剪近平面：只画地面以上的东西
    _pl.set(new THREE.Vector3(0, 1, 0), 0).applyMatrix4(cam.matrixWorldInverse);
    _cp.set(_pl.normal.x, _pl.normal.y, _pl.normal.z, _pl.constant);
    const e = P.elements;
    _q.set((Math.sign(_cp.x) + e[8]) / e[0], (Math.sign(_cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    _cp.multiplyScalar(2 / _cp.dot(_q));
    e[2] = _cp.x; e[6] = _cp.y; e[10] = _cp.z + 1 - 0.003; e[14] = _cp.w;
    cam.projectionMatrixInverse.copy(P).invert();
    for (const o of this.hide) o.visible = false;
    const prev = renderer.getRenderTarget();
    renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(scene, cam);
    renderer.setRenderTarget(prev);
    for (const o of this.hide) o.visible = true;
  }
  dispose() { this.rt.dispose(); if (LU.tRefl.value === this.rt.texture) LU.tRefl.value = null; }
}

const WPOS_V = `
  vec4 lkW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    lkW = instanceMatrix * lkW;
  #endif
  lkW = modelMatrix * lkW; vLkW = lkW.xyz; vLkR = uReflMat * lkW;`;

// 地面材质：叠加真实倒影（按粗糙度模糊、按法线贴图扰动、菲涅尔），并乘上烘焙的接触阴影
// k：倒影强度（湿滑黑曜石 ≈ 1，木地板 ≈ 0.35）；wet：额外降低粗糙度的程度
export function floorLook(mat, k, wet = 0, seam = 0) {
  if (mat.userData.look) return mat; mat.userData.look = true;
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, LU, { uReflK: { value: k }, uWet: { value: wet }, uSeam: { value: seam } });
    sh.vertexShader = 'uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>' + WPOS_V);
    sh.fragmentShader = 'uniform sampler2D tRefl, tAO; uniform float uReflOn, uReflK, uWorld, uWet, uSeam; varying vec3 vLkW; varying vec4 vLkR;\n' + sh.fragmentShader
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  roughnessFactor = max(0.03, roughnessFactor * (1.0 - uWet));')
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
  float lkAO = texture2D(tAO, vLkW.xz / uWorld).r;
  // 石材拼缝：uSeam 为砖块边长（米），0 表示不画
  float lkSeam = 0.0;
  if (uSeam > 0.0) { vec2 sq = vLkW.xz / uSeam, sd = abs(fract(sq + 0.5) - 0.5) * uSeam, sw = max(fwidth(vLkW.xz), vec2(1e-4));
    lkSeam = max(1.0 - smoothstep(0.0025, 0.0025 + sw.x * 1.5, sd.x), 1.0 - smoothstep(0.0025, 0.0025 + sw.y * 1.5, sd.y)); }
  lkAO *= 1.0 - lkSeam * 0.8;
  reflectedLight.indirectDiffuse *= lkAO; reflectedLight.directDiffuse *= mix(1.0, lkAO, 0.6);
  reflectedLight.indirectSpecular *= lkAO * mix(1.0, 0.12, uReflOn * min(1.0, uReflK * 1.5)); // 有真实倒影时，环境贴图的假反光大幅减弱`)
      .replace('#include <opaque_fragment>', `
  if (uReflOn > 0.5) {
    vec2 ruv = vLkR.xy / vLkR.w + (normal.xy - nonPerturbedNormal.xy) * 0.035;
    float rr = roughnessFactor;
    vec3 rc = min(textureLod(tRefl, ruv, rr * 6.0).rgb, vec3(1.6)); // 限亮，避免筒灯倒影变成刺眼方块
    float fr = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 4.0);
    float s = uReflK * (1.0 - rr) * (1.0 - rr) * mix(0.16, 1.0, fr) * mix(0.55, 1.0, lkAO) * (1.0 - lkSeam * 0.7);
    outgoingLight = outgoingLight * (1.0 - s * 0.5) + rc * s;
  }
  #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'floorLook';
  return mat;
}

// 墙：墙脚和天花板交界处变暗（接触阴影）
export function wallLook(mat, panels = false) {
  if (mat.userData.look) return mat; mat.userData.look = true;
  mat.onBeforeCompile = sh => {
    sh.uniforms.uReflMat = LU.uReflMat;
    sh.vertexShader = 'uniform mat4 uReflMat; varying vec3 vLkW; varying vec4 vLkR;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>' + WPOS_V);
    sh.fragmentShader = 'varying vec3 vLkW;\n' + sh.fragmentShader.replace('#include <aomap_fragment>', `#include <aomap_fragment>
  float lkAO = mix(0.45, 1.0, smoothstep(0.0, 0.7, vLkW.y)) * mix(0.6, 1.0, smoothstep(${WALL_H.toFixed(2)}, ${(WALL_H - 0.6).toFixed(2)}, vLkW.y));
  reflectedLight.indirectDiffuse *= lkAO; reflectedLight.directDiffuse *= mix(1.0, lkAO, 0.5); reflectedLight.indirectSpecular *= lkAO;` + (panels ? `
  // 金属墙板分缝：竖缝每 1 米，横缝在踢脚线、腰线和顶线；缝本身压暗，缝上沿留一条细高光模拟倒角
  float pwA = vLkW.x + vLkW.z, pfw = max(fwidth(pwA), 1e-4), pfy = max(fwidth(vLkW.y), 1e-4);
  float pvx = abs(fract(pwA + 0.5) - 0.5);
  float pv = 1.0 - smoothstep(0.004, 0.004 + pfw * 1.5, pvx);
  float ph = 0.0, pe = 0.0;
  for (int i = 0; i < 3; i++) { float y = i == 0 ? 0.12 : (i == 1 ? 1.05 : 2.75); float d = vLkW.y - y;
    ph = max(ph, 1.0 - smoothstep(0.004, 0.004 + pfy * 1.5, abs(d)));
    pe = max(pe, (1.0 - smoothstep(0.0, pfy * 1.5, abs(d - 0.009)))); }
  float pseam = max(pv, ph);
  reflectedLight.directDiffuse *= 1.0 - pseam * 0.85; reflectedLight.indirectDiffuse *= 1.0 - pseam * 0.85; reflectedLight.indirectSpecular *= 1.0 - pseam * 0.9;
  reflectedLight.directSpecular += vec3(0.05, 0.09, 0.09) * pe * (1.0 - pv);` : ''));
  };
  mat.customProgramCacheKey = () => 'wallLook' + (panels ? 'P' : '');
  return mat;
}

// ---------- 展柜玻璃：菲涅尔（正看几乎透明，斜看变亮变实），比真折射便宜得多 ----------
export function glassLook(mat, edge = 0.9) {
  if (mat.userData.look) return mat; mat.userData.look = true;
  mat.depthWrite = false;
  mat.onBeforeCompile = sh => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `#include <opaque_fragment>
  float lkF = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.0);
  gl_FragColor.a = mix(gl_FragColor.a, ${edge.toFixed(2)}, lkF);
  gl_FragColor.rgb += diffuseColor.rgb * lkF * 0.35;`);
  };
  mat.customProgramCacheKey = () => 'glassLook';
  return mat;
}

// ---------- 开局烘焙地面接触阴影：墙根、家具和容器底下变暗 ----------
export function bakeFloorAO(map) {
  const px = 8, n = N * px, c = document.createElement('canvas'); c.width = c.height = n;
  const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, n, n);
  x.filter = `blur(${px * 0.55}px)`;
  x.fillStyle = 'rgba(0,0,0,0.62)';
  for (let y = 0; y < N; y++) for (let i = 0; i < N; i++) if (map.at(i, y) === 1) x.fillRect(i * px - 1.5, y * px - 1.5, px + 3, px + 3);
  x.fillStyle = 'rgba(0,0,0,0.5)';
  const s = px / CELL;
  for (const b of map.colliders || []) if (b.y1 > 0.25) x.fillRect(b.x0 * s - 1, b.z0 * s - 1, (b.x1 - b.x0) * s + 2, (b.z1 - b.z0) * s + 2);
  x.filter = 'none';
  // 墙内本身全黑没关系（看不到），只用到地面那一侧的渐变
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
  if (LU.tAO.value) LU.tAO.value.dispose();
  LU.tAO.value = t; LU.uWorld.value = N * CELL;
  return t;
}

// ---------- 落地窗：多层视差城市 + 天空 + 雨滴（矩阵暗夜） ----------
const PAL = {
  matrix: {
    top: [0.004, 0.008, 0.011], hor: [0.022, 0.042, 0.047], haze: [0.026, 0.05, 0.055], bld: [0.008, 0.012, 0.014],
    win: [0.55, 0.75, 0.78], win2: [0.9, 0.7, 0.45], acc: [0.15, 1.4, 1.2], sun: [0.0, 0.0, 0.0], rain: 1, lit: 0.32, fog: 1,
  },
  solstice: {
    top: [0.22, 0.3, 0.5], hor: [1.7, 0.95, 0.48], haze: [0.62, 0.4, 0.27], bld: [0.13, 0.095, 0.1],
    win: [1.9, 1.3, 0.62], win2: [1.0, 1.1, 1.3], acc: [2.2, 1.0, 0.4], sun: [6.0, 3.4, 1.4], rain: 0, lit: 0.55, fog: 0.6,
  },
};
const WIN_V = `
varying vec3 vW, vN, vT; varying vec2 vUv;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0); vW = w.xyz;
  vN = normalize(mat3(m) * vec3(0.0, 0.0, 1.0)); vT = normalize(mat3(m) * vec3(1.0, 0.0, 0.0)); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const WIN_F = `
uniform float uTime, uRain, uLit, uFogK; uniform vec3 uTop, uHor, uHaze, uBld, uWin, uWin2, uAcc, uSunC, uSun;
varying vec3 vW, vN, vT; varying vec2 vUv;
float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 sky(vec3 d) {
  float h = d.y;
  vec3 c = h > 0.0 ? mix(uHor, uTop, smoothstep(0.0, 0.45, h)) : mix(uHor * 0.6, uHaze * 0.35, smoothstep(0.0, -0.3, h));
  float s = max(dot(d, uSun), 0.0);
  return c + uSunC * (pow(s, 90.0) * 1.6 + pow(s, 7.0) * 0.18);
}
// 一层楼群：窗外 D 米处一排楼，W 宽，楼顶高度在 [hmin, hmax]；返回颜色和遮挡
vec4 layer(vec3 ro, vec3 rd, float D, float W, float hmin, float hmax, float sd, float fogK) {
  float dn = max(dot(rd, -vN), 1e-3), t = D / dn;
  vec3 p = ro + rd * t;
  float u = dot(p, vT) + sd * 997.0, id = floor(u / W), fu = fract(u / W);
  float top = mix(hmin, hmax, pow(h1(id + sd), 1.7));
  float gap = 0.06 + 0.16 * h1(id * 3.1 + sd);
  vec2 g = vec2((fu - gap) / (1.0 - gap) * W / 3.2, p.y / 3.6), gi = floor(g), gf = fract(g);
  vec2 fw = fwidth(g); float aa = clamp(1.6 - max(fw.x, fw.y) * 2.2, 0.0, 1.0);   // 远处窗格小于像素时改成平均亮度，避免噪点
  float lit = step(1.0 - uLit * (0.55 + 0.45 * h1(id * 5.3)), h2(gi + id * 7.31 + sd));
  float wm = smoothstep(0.12, 0.2, gf.x) * smoothstep(0.88, 0.8, gf.x) * smoothstep(0.22, 0.3, gf.y) * smoothstep(0.86, 0.78, gf.y);
  vec3 wc = mix(uWin, uWin2, step(0.7, h2(gi * 1.37 + id))) * (0.45 + 0.9 * h2(gi.yx + id));
  vec3 detail = uBld * (0.75 + 0.5 * h1(id * 1.7)) * (1.0 - wm * 0.4) + wm * lit * wc;
  vec3 avg = uBld * 0.85 + uWin * uLit * 0.22;
  vec3 c = mix(avg, detail, aa);
  // 楼顶航空灯 / 冠顶灯带
  float crown = smoothstep(0.9, 0.0, abs(p.y - top + 1.2)) * step(0.5, h1(id * 9.7 + sd));
  c += uAcc * crown * 0.8;
  float cov = step(gap, fu) * step(p.y, top);
  c = mix(c, uHaze, 1.0 - exp(-t * fogK));
  return vec4(c, cov);
}
void main() {
  vec3 rd = normalize(vW - cameraPosition);
  vec2 uv = vUv;
  // 雨：玻璃上的水珠（静止 + 下滑）折射背后的画面
  vec2 off = vec2(0.0); float drop = 0.0;
  if (uRain > 0.5) {
    vec2 g = uv * vec2(26.0, 34.0), gi = floor(g), gf = fract(g) - 0.5;
    float r = h2(gi); vec2 c0 = vec2(h2(gi + 3.1), h2(gi + 7.7)) - 0.5;
    float d = length((gf - c0 * 0.6) * vec2(1.0, 0.8));
    float m = smoothstep(0.16 * r, 0.05 * r, d) * step(0.45, r);
    float col = floor(uv.x * 46.0), sp = 0.15 + 0.35 * h1(col);
    float y = fract(uv.y * 1.3 + uTime * sp + h1(col * 5.3));
    float sx = abs(fract(uv.x * 46.0) - 0.5);
    float slide = smoothstep(0.22, 0.05, sx) * smoothstep(0.0, 0.03, y) * smoothstep(0.09, 0.03, y) * step(0.82, h1(col * 1.9));
    float trail = smoothstep(0.12, 0.0, sx) * smoothstep(0.03, 0.4, y) * (1.0 - y) * step(0.82, h1(col * 1.9)) * 0.5;
    drop = max(m, max(slide, trail));
    off = (gf - c0 * 0.6) * m * 0.18 + vec2(0.0, 0.05) * slide;
    rd = normalize(rd + (vT * off.x + vec3(0.0, off.y, 0.0)) * 0.8);
  }
  vec3 c = sky(rd);
  vec4 L;
  L = layer(vW, rd, 620.0, 64.0, -40.0, 210.0, 3.0, 0.0011 * uFogK); c = mix(c, L.rgb, L.a);
  L = layer(vW, rd, 240.0, 42.0, -110.0, 95.0, 1.0, 0.0022 * uFogK); c = mix(c, L.rgb, L.a);
  L = layer(vW, rd, 90.0, 30.0, -160.0, 15.0, 2.0, 0.004 * uFogK); c = mix(c, L.rgb, L.a);
  if (uRain > 0.5) {
    // 远处的雨丝
    vec2 q = vec2(uv.x * 140.0 + uv.y * 4.0, uv.y * 7.0 + uTime * 5.5);
    float ln = step(0.93, h2(floor(q))) * smoothstep(0.5, 0.1, abs(fract(q.x) - 0.5)) * smoothstep(0.0, 0.4, fract(q.y)) * smoothstep(1.0, 0.6, fract(q.y));
    c += uHaze * ln * 1.4;
    c = mix(c, c * 0.65 + uHaze * 0.25, drop * 0.6);
    c += vec3(0.35, 0.5, 0.52) * drop * 0.03;
  }
  // 玻璃本身：边缘略暗、微弱反光
  float edge = smoothstep(0.0, 0.03, uv.x) * smoothstep(1.0, 0.97, uv.x) * smoothstep(0.0, 0.03, uv.y) * smoothstep(1.0, 0.97, uv.y);
  c *= mix(0.55, 1.0, edge);
  c += uHaze * 0.04 * pow(1.0 - abs(dot(rd, vN)), 3.0);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;
const WINS = [];
export function windowMat(theme = 'solstice') {
  const p = PAL[theme] || PAL.solstice, v = a => new THREE.Vector3(...a);
  const m = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }, uRain: { value: p.rain }, uLit: { value: p.lit }, uFogK: { value: p.fog },
      uTop: { value: v(p.top) }, uHor: { value: v(p.hor) }, uHaze: { value: v(p.haze) }, uBld: { value: v(p.bld) },
      uWin: { value: v(p.win) }, uWin2: { value: v(p.win2) }, uAcc: { value: v(p.acc) }, uSunC: { value: v(p.sun) },
      uSun: { value: new THREE.Vector3(-40, 7, -25).normalize() },
    },
    vertexShader: WIN_V, fragmentShader: WIN_F,
  });
  WINS.push(m); if (WINS.length > 3) WINS.shift();
  return m;
}
export function tickLook(dt) { LU.uTime.value += dt; for (const m of WINS) m.uniforms.uTime.value += dt; }

// ---------- 柔光光束：在光柱贴片上叠缓慢飘动的灰尘噪声；侧对（看成一条线）和贴脸时淡出，避免硬边 ----------
export function beamLook(mat) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.uTime = LU.uTime;
    sh.vertexShader = 'varying vec3 vBmW; varying float vBmF;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  vec4 bmW = modelMatrix * instanceMatrix * vec4(position, 1.0); vBmW = bmW.xyz;
  vec3 bmN = normalize(mat3(modelMatrix * instanceMatrix) * vec3(0.0, 0.0, 1.0));
  vec3 bmV = cameraPosition - bmW.xyz;
  vBmF = smoothstep(0.15, 0.55, abs(dot(bmN, normalize(bmV)))) * smoothstep(0.8, 2.6, length(bmV));`);
    sh.fragmentShader = 'uniform float uTime; varying vec3 vBmW; varying float vBmF;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  vec3 bq = vBmW * 2.2 + vec3(0.0, uTime * 0.12, uTime * 0.05);
  float bn = sin(bq.x * 1.7 + sin(bq.y * 2.3)) * sin(bq.z * 1.9 + sin(bq.x * 1.3 + uTime * 0.2)) * 0.5 + 0.5;
  diffuseColor.a *= vBmF * mix(0.55, 1.25, bn);`);
  };
  mat.customProgramCacheKey = () => 'beamLook';
  return mat;
}
