// 画面质感：地面平面反射、开局烘焙的接触阴影（AO）、墙脚暗角、窗外多层视差城市 + 雨窗
// 全部是代码生成；反射每帧把场景镜像再画一遍（中档半分辨率，高档全分辨率，低档关闭）
import * as THREE from 'three';
import { westLight } from './auction.js';
import { CELL, N, WALL_H } from './map.js';

const DUMMY_TEX = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
DUMMY_TEX.needsUpdate = true;

// 所有地面 / 墙材质共用的一组 uniform（材质按主题缓存、跨局复用，所以 uniform 也全局共用，每局更新取值）
export const LU = {
  tRefl: { value: DUMMY_TEX }, uReflMat: { value: new THREE.Matrix4() }, uReflOn: { value: 0 },
  tAO: { value: null }, uWorld: { value: N * CELL }, uTime: { value: 0 },
};

// ---------- 平面反射（地面是 y=0 的一整块平面） ----------
const _c = new THREE.Vector3(), _t = new THREE.Vector3(), _u = new THREE.Vector3(), _r = new THREE.Matrix4(), _pl = new THREE.Plane(), _q = new THREE.Vector4(), _cp = new THREE.Vector4();
export class FloorReflection {
  constructor() {
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.cam = new THREE.PerspectiveCamera();
    this.hide = []; this.scale = 0.5; this.on = true;
    LU.tRefl.value = this.rt.texture;
  }
  setSize(w, h, scale) {
    this.scale = scale; this.on = scale > 0;
    if (this.on) this.rt.setSize(Math.max(4, (w * scale) | 0), Math.max(4, (h * scale) | 0));
  }
  render(renderer, scene, camera) {
    if (!this.on) { LU.uReflOn.value = 0; LU.tRefl.value = DUMMY_TEX; return; }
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
    const dotQ = _cp.dot(_q);
    if (Math.abs(dotQ) > 1e-5) {
      _cp.multiplyScalar(2 / dotQ);
      e[2] = _cp.x; e[6] = _cp.y; e[10] = _cp.z + 1 - 0.003; e[14] = _cp.w;
    }
    cam.projectionMatrixInverse.copy(P).invert();
    // 渲染倒影前禁用采样并绑定占位贴图，彻底杜绝 WebGL 反馈环
    LU.uReflOn.value = 0; LU.tRefl.value = DUMMY_TEX;
    for (const o of this.hide) o.visible = false;
    const prev = renderer.getRenderTarget();
    renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(scene, cam);
    renderer.setRenderTarget(prev);
    for (const o of this.hide) o.visible = true;
    LU.tRefl.value = this.rt.texture; LU.uReflOn.value = 1;
  }
  dispose() { this.rt.dispose(); if (LU.tRefl.value === this.rt.texture) LU.tRefl.value = DUMMY_TEX; }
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
    sh.fragmentShader = 'uniform sampler2D tRefl, tAO; uniform float uReflOn, uReflK, uWorld, uWet, uSeam, uTime; varying vec3 vLkW; varying vec4 vLkR;\n' + sh.fragmentShader
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  roughnessFactor = max(0.03, roughnessFactor * (1.0 - uWet));')
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
  float lkAO = texture2D(tAO, vLkW.xz / uWorld).r;
  // 石材拼缝：uSeam 为砖块边长（米），0 表示不画
  float lkSeam = 0.0, lkFlow = 0.0;
  if (uSeam > 0.0) { vec2 sq = vLkW.xz / uSeam, sd = abs(fract(sq + 0.5) - 0.5) * uSeam, sw = max(fwidth(vLkW.xz), vec2(1e-4));
    float sx = 1.0 - smoothstep(0.0025, 0.0025 + sw.x * 1.5, sd.x), sz = 1.0 - smoothstep(0.0025, 0.0025 + sw.y * 1.5, sd.y);
    lkSeam = max(sx, sz);
    // 数据流：部分拼缝里有青色光脉冲沿缝流动（每条缝随机决定有没有、方向和速度）
    vec2 li = floor(sq + 0.5);
    float hx = fract(sin(li.x * 91.7 + 3.1) * 43758.5), hz = fract(sin(li.y * 57.3 + 8.9) * 43758.5);
    float px = fract(vLkW.z * 0.06 * sign(hx - 0.5) - uTime * (0.08 + 0.1 * hx) + hx * 7.0);
    float pz = fract(vLkW.x * 0.06 * sign(hz - 0.5) - uTime * (0.08 + 0.1 * hz) + hz * 7.0);
    float gx = (smoothstep(0.75, 0.97, px) - step(0.97, px)) * step(0.55, hx), gz = (smoothstep(0.75, 0.97, pz) - step(0.97, pz)) * step(0.55, hz);
    float wide = 1.0 - smoothstep(0.0, 0.03, min(sd.x, sd.y));
    lkFlow = max(sx * gx, sz * gz) + wide * max(gx * (1.0 - smoothstep(0.0, 0.03, sd.x)), gz * (1.0 - smoothstep(0.0, 0.03, sd.y))) * 0.12; }
  lkAO *= 1.0 - lkSeam * 0.8;
  reflectedLight.indirectDiffuse *= lkAO; reflectedLight.directDiffuse *= mix(1.0, lkAO, 0.6);
  reflectedLight.indirectSpecular *= lkAO * mix(1.0, 0.12, uReflOn * min(1.0, uReflK * 1.5)); // 有真实倒影时，环境贴图的假反光大幅减弱`)
      .replace('#include <opaque_fragment>', `
  if (uReflOn > 0.5 && vLkR.w > 0.001) {
    vec2 ruv = clamp(vLkR.xy / max(vLkR.w, 1e-4) + (normal.xy - nonPerturbedNormal.xy) * 0.035, vec2(0.002), vec2(0.998));
    float rr = roughnessFactor;
    vec3 rc = min(textureLod(tRefl, ruv, min(rr * 6.0, 2.5)).rgb, vec3(1.6)); // 限亮，避免筒灯倒影变成刺眼方块
    if (any(isnan(rc)) || any(isinf(rc))) rc = vec3(0.0);
    float fr = pow(clamp(1.0 - saturate(dot(normal, normalize(vViewPosition + vec3(1e-7)))), 0.0, 1.0), 4.0);
    float s = uReflK * (1.0 - rr) * (1.0 - rr) * mix(0.16, 1.0, fr) * mix(0.55, 1.0, lkAO) * (1.0 - lkSeam * 0.7);
    outgoingLight = outgoingLight * (1.0 - s * 0.5) + rc * s;
  }
  outgoingLight += vec3(0.12, 1.3, 1.15) * (lkFlow * 1.6 + lkSeam * 0.02 * step(0.001, uSeam)); // 每条缝都有暗青色灯带，部分缝里再跑光脉冲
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
  if(map.theme==='solstice'){
    // 预烘西窗透光、檐下暗部和椅排软影，复用地面遮蔽图
    const hall=map.rooms[0],w=hall.w*px,h=hall.h*px;
    const light=x.getImageData(hall.x*px,hall.y*px,w,h);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const u=i/s,v=j/s,idx=4*(i+j*w);
      const base=.49+.21*Math.min(1,(w-i)/12);
      light.data[idx]*=base+.71*westLight(u,v);
    }
    x.putImageData(light,hall.x*px,hall.y*px);
  }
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
    top: [0.42, 0.36, 0.52], hor: [1.75, 0.92, 0.46], haze: [0.7, 0.42, 0.3], bld: [0.13, 0.095, 0.1],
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
uniform vec2 docks[2];
uniform float uTime, uRain, uLit, uFogK; uniform vec3 uTop, uHor, uHaze, uBld, uWin, uWin2, uAcc, uSunC, uSun;
varying vec3 vW, vN, vT; varying vec2 vUv;
float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float skyNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);
}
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
  float top = mix(hmin, hmax, pow(max(h1(id + sd), 0.0), 1.7));
  if(uRain<.5){
    float side=abs(fu-.56);
    top-=floor(side*8.)*W*.18;
    if(side<.025) top+=W*.24;
  }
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
  // 楼的轮廓用屏幕导数做半像素宽的柔边（原来是硬 step，远处楼顶和楼缝走动时一闪一闪）
  float fwU = max(fwidth(fu), 1e-5), fwY = max(fwidth(p.y), 1e-5);
  float cov = clamp((fu - gap) / fwU + 0.5, 0.0, 1.0) * clamp((top - p.y) / fwY + 0.5, 0.0, 1.0);
  if(uRain<.5) cov*=smoothstep(.12,.28,abs(dot(rd,vT)+.32));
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
  if(uRain<.5){
    float wa=rd.y*740.+sin(dot(rd,vT)*62.);
    float wave=sin(wa+uTime*.68)*clamp(1.4-fwidth(wa)*0.6,0.,1.); // 海面波纹：离远了一个像素里有好几道波时淡掉，避免闪
    c=mix(c,vec3(.69,.31,.14)+vec3(1.,.53,.22)*(.46+.13*wave),1.-smoothstep(-.075,-.04,rd.y));
  }
  vec4 L;
  L = layer(vW, rd, 620.0, 64.0, -40.0, 210.0, 3.0, 0.0011 * uFogK); c = mix(c, L.rgb, L.a);
  L = layer(vW, rd, 240.0, 42.0, -110.0, 95.0, 1.0, 0.0022 * uFogK); c = mix(c, L.rgb, L.a);
  if (uRain > 0.5) {
    float dn = max(dot(rd, -vN), 1e-3);
    // 全息广告塔：远处城市里的青色光柱 + 楼体上的巨幅滚动广告屏
    { vec3 p = vW + rd * (430.0 / dn); float u = dot(p, vT);
      float du = abs(mod(u + 300.0, 900.0) - 450.0);
      float pill = (exp(-du / 3.5) * 1.3 + exp(-du / 28.0) * 0.22) * smoothstep(520.0, 60.0, p.y) * step(-60.0, p.y);
      c += uAcc * pill * (0.85 + 0.15 * sin(uTime * 2.3 + p.y * 0.05));
      float bu = mod(u + 700.0, 1300.0) - 650.0;
      float board = step(abs(bu), 26.0) * step(abs(p.y - 120.0), 30.0);
      vec3 ad = mix(vec3(1.6, 0.35, 0.9), uAcc, step(0.5, fract(uTime * 0.08))) * (0.55 + 0.45 * sin(p.y * 0.5 - uTime * 2.5)) * (0.7 + 0.3 * step(0.5, fract(bu * 0.12)));
      c = mix(c, ad * 0.5, board * 0.9); }
    // 飞行器：几条航道上的车灯（前白后红）+ 淡淡的尾迹
    { vec3 p = vW + rd * (170.0 / dn); float u = dot(p, vT);
      for (int i = 0; i < 6; i++) {
        float fi = float(i), ly = 25.0 + fi * 16.0 + h1(fi * 4.1) * 8.0, sp = (h1(fi * 2.7) - 0.5) * 90.0, dir = sign(sp);
        float x = mod(uTime * sp + h1(fi * 9.3) * 1600.0, 1600.0) - 800.0;
        float du = mod(u - x + 800.0, 1600.0) - 800.0, dy = p.y - ly;
        float head = exp(-(du * du + dy * dy * 4.0) * 0.6), tail = exp(-((du + dir * 2.4) * (du + dir * 2.4) + dy * dy * 4.0) * 0.8);
        float trail = exp(-dy * dy * 3.0) * smoothstep(0.0, -40.0, du * dir) * smoothstep(-60.0, -40.0, du * dir) * 0.05;
        c += vec3(2.2, 2.4, 2.5) * head + vec3(2.5, 0.2, 0.15) * tail + uAcc * trail;
      } }
  }
  bool hallWin = uRain < .5 && vW.z < 32.01 && vW.x > 33.99 && vW.x < 56.01 && (vW.z < 4.05 || vW.x < 34.24);
  if(hallWin){
    // 拍卖厅窗外近景：几栋带阶梯收分的装饰艺术高楼，暖色受光
    L = layer(vW, rd, 160.0, 62.0, -30.0, 175.0, 7.0, 0.0017 * uFogK);
    c = mix(c, L.rgb * vec3(2.3, 1.75, 1.45) + vec3(.1, .06, .04), L.a);
  }
  L = layer(vW, rd, 90.0, 30.0, -160.0, 15.0, 2.0, 0.004 * uFogK); c = mix(c, L.rgb, L.a);
  if(uRain<.5){
    vec2 p=vec2(dot(rd,vT),rd.y)/max(.15,dot(rd,-vN));
    p.x=mod(p.x-uTime*.012+1.,2.)-1.;
    p.y-=.113;
    if(vW.z<4.05&&vW.x>34.&&vW.x<56.){
      p.x=mod(dot(rd,vT)/max(.15,dot(rd,-vN))-uTime*.012+1.,2.)-1.;
      p*=1.53;
    }
    float d=length(p/vec2(.132,.033));
    float hull=1.-smoothstep(.97,1.04,d);
    float fins=step(abs(p.x+.112),.018)*step(abs(p.y),.04);
    float cabin=step(abs(p.x-.015),.042)*step(abs(p.y+.032),.008);
    c=mix(c,vec3(.57,.48,.42)*(.91+p.y*9.+.06*cos(p.x*190.)),max(hull,max(fins,cabin))*.92);
    // 停靠飞艇在窗外独立深度平面上投影，近窗移动时保持连续视差
    for(int i=0;i<2;i++){
      vec2 rel=vW.xz-docks[i];
      if(dot(rel,rel)>81.)continue;
      vec3 hit=vW+rd*(14./max(.05,-dot(rd,vN)));
      vec2 q=vec2(dot(hit.xz-docks[i],vT.xz)-1.9,hit.y-4.1);
      q.y-=q.x*.065;
      float radius=length(q/vec2(8.2,1.94));
      float skin=1.-smoothstep(.988,1.,radius);
      float ribs=step(.955,fract(q.x*.74));
      float shine=pow(max(0.,1.-abs(q.y-.58)*1.3),3.);
      vec3 silver=vec3(.47,.45,.43)*(.74+q.y*.29+.08*cos(q.y*13.)-.36*ribs)+vec3(.94,.73,.46)*shine;
      if(abs(q.x+6.6)<.75&&abs(q.y)<2.06)c=vec3(.26,.22,.21);
      c=mix(c,silver,skin);
      if(abs(q.x)<2.8&&abs(q.y+1.97)<.29)c=vec3(.13,.11,.08)+vec3(.99,.52,.18)*step(.38,fract(q.x*2.7))*step(abs(q.y+1.97),.095);
    }
  }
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
  if(uRain<.5 && vW.z<32.01 && vW.x>33.99 && vW.x<56.01 && (vW.z<4.05||vW.x<34.24)){
    // 曝光压缩保留落日云层与楼群的区别
    vec2 weather=rd.xz/max(rd.y+.18,.15)*vec2(3.4,6.2);
    float mist=.6*skyNoise(weather)+.28*skyNoise(weather*2.7)+.12*skyNoise(weather*6.1);
    float cloud=smoothstep(.04,.31,rd.y)*smoothstep(.41,.74,mist);
    c+=vec3(1.,.55,.4)*cloud*.4;
    // 黄昏调色：地平线橙金、高处偏玫瑰灰，整体压一点曝光，窗子不再一片白
    c*=mix(vec3(1.08,.86,.66),vec3(.92,.74,.78),smoothstep(.02,.35,rd.y));
    c=vec3(.95,.76,.6)*max(c,vec3(.0))/(vec3(1.)+max(c,vec3(0.))*.8);
  }
  c += uHaze * 0.04 * pow(clamp(1.0 - abs(dot(rd, vN)), 0.0, 1.0), 3.0);
  gl_FragColor = vec4(clamp(c, vec3(0.0), vec3(8.0)), 1.0);
  #include <colorspace_fragment>
}`;
const WINS = [];
export function windowMat(theme,extracts) {
  const p = PAL[theme] || PAL.solstice, v = a => new THREE.Vector3(...a);
  const m = new THREE.ShaderMaterial({
    uniforms: {
      docks:{value:extracts.filter(e=>e.active).map(e=>new THREE.Vector2(e.x*CELL,e.y*CELL))},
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
export function tickLook(dt) { LU.uTime.value += dt; for (const m of WINS) m.uniforms.uTime.value += dt; for (const f of ANIM) f(LU.uTime.value); }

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

// ---------- 动画回调（机械臂等）：每局重建场景时清空 ----------
export const ANIM = [];
const HIDE = [];
export const regHide = m => HIDE.push(m);           // 不进地面倒影的物体（贴地的玻璃冷却池）
export const takeHide = () => HIDE.splice(0);
export function resetLook() { ANIM.length = 0; HIDE.length = 0; }
export function tickAnim(t) { for (const f of ANIM) f(t); }

// 中庭全息，使用合并后的世界坐标同步所有部件
export function holoMat(){
  return new THREE.ShaderMaterial({
    uniforms:{time:LU.uTime},transparent:true,depthWrite:false,side:THREE.DoubleSide,
    blending:THREE.AdditiveBlending,
    vertexShader:`uniform float time;varying float edge,height;
    void main(){
      vec3 p=position;
      p.y+=sin(time*1.35)*.095;
      vec4 v=modelViewMatrix*vec4(p,1.);
      height=p.y;
      edge=1.-abs(dot(normalize(normalMatrix*normal),normalize(-v.xyz)));
      gl_Position=projectionMatrix*v;
    }`,
    fragmentShader:`uniform float time;varying float edge,height;
    void main(){
      float a=.26+1.26*edge*edge+.04*sin(height*170.-time*2.)+.035*sin(time*1.35);
      gl_FragColor=vec4(vec3(.86,.95,1.)*a,1.);
    }`
  });
}

// 仅在撤离坐标绘制色散光场，顶点动画不更新实例缓冲
export function rift(scene,x,z){
  const shards=new THREE.InstancedMesh(new THREE.BoxGeometry(),new THREE.ShaderMaterial({
    uniforms:{time:LU.uTime},
    vertexShader:`uniform float time;varying vec3 tint;
    void main(){
      float k=float(gl_InstanceID);
      vec3 v=(instanceMatrix*vec4(position,1.)).xyz;
      float burst=step(.92,fract(sin(k*4.4+floor(time*8.))*345.2));
      v.y+=.125*sin(k+time*.8);
      v.x+=.16*burst*sin(k*31.);
      tint=mix(vec3(.025,.056,.075),vec3(.39,.62,.75),abs(normal.y));
      if(mod(k,7.)<1.)tint=vec3(.62,.95,1.);
      tint+=burst*vec3(.73,.04,.48);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
    }`,
    fragmentShader:`varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}`
  }),156);
  const o=new THREE.Object3D();
  for(let i=0;i<shards.count;i++){
    const a=i*2.39996,r=.59+1.02*(i%23)/23;
    o.position.set(Math.sin(a)*r,.22+2.94*((i*17)%157)/157,Math.cos(a)*r);
    o.scale.setScalar(.025+.12*(i%13)/13);
    o.rotation.set(.34*Math.sin(a),a,.33*Math.cos(a));o.updateMatrix();shards.setMatrixAt(i,o.matrix);
  }
  shards.position.set(x,0,z);scene.add(shards);
  const field=new THREE.Mesh(new THREE.CylinderGeometry(1.48,1.48,WALL_H,36,1,true),new THREE.ShaderMaterial({
    uniforms:{time:LU.uTime},transparent:true,depthWrite:false,side:THREE.BackSide,blending:THREE.AdditiveBlending,
    vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform mat4 modelMatrix; varying vec3 v;uniform float time;
    void main(){
      vec2 eye=cameraPosition.xz-modelMatrix[3].xz;
      float d=(v.x*eye.y-v.z*eye.x)/max(.001,length(eye-v.xz));
      float seed=fract(sin(floor(v.y*34.)+floor(time*9.))*193.21);
      float jump=step(.84,seed);
      d+=jump*(seed-.92)*3.;
      float scan=.86+.14*sin(v.y*301.+time*7.);
      float offset=.018+jump*.21;
      vec3 bands=abs(vec3(d-offset,d+offset,d));
      vec3 rgb=exp(-bands*5.)*1.7+vec3(2.4*exp(-abs(d)*10.));
      rgb+=jump*vec3(.34,.55,.72)*(1.-smoothstep(.2,1.3,abs(d)));
      gl_FragColor=vec4(scan*rgb,1.);
    }`
  }));
  field.position.set(x,WALL_H/2,z);scene.add(field);
}

// ---------- 液冷舱里的冷却液：竖向渐变 + 上浮气泡 ----------
export function liquidMat() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: LU.uTime },
    vertexShader: `varying vec3 vL, vWP, vWN; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime; varying vec3 vL, vWP, vWN;
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  float ang = atan(vL.z, vL.x) / 6.2832 + 0.5;
  vec2 g = vec2(ang * 18.0, vL.y * 9.0 - uTime * (0.9 + 0.5 * h2(vec2(floor(ang * 18.0), 1.0)))), gi = floor(g), gf = fract(g) - 0.5;
  float r = h2(gi) * 0.2, b = smoothstep(r, r - 0.06, length(gf + (vec2(h2(gi + 2.3), h2(gi + 5.1)) - 0.5) * 0.4)) * step(0.55, h2(gi + 9.0));
  float y = clamp(vL.y / 1.6 + 0.5, 0.0, 1.0);
  vec3 c = mix(vec3(0.015, 0.2, 0.22), vec3(0.04, 0.5, 0.48), y) * (0.7 + 0.3 * sin(vL.y * 6.0 + uTime * 1.5));
  float fr = pow(clamp(1.0 - abs(dot(normalize(vWN), normalize(cameraPosition - vWP))), 0.0, 1.0), 2.0);
  c += vec3(0.5, 1.2, 1.1) * b * 0.9 + vec3(0.1, 0.6, 0.55) * fr * 0.4;
  gl_FragColor = vec4(c, 0.35 + b * 0.5 + fr * 0.3);
  #include <colorspace_fragment>
}`,
    transparent: true, depthWrite: false,
  });
}

// ---------- 玻璃地板下的冷却池：视差内部映射（射线打到池底的管道和发光液体），表面叠地面倒影 ----------
export function poolMat(depth = 0.9) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: LU.uTime, tRefl: LU.tRefl, uReflMat: LU.uReflMat, uReflOn: LU.uReflOn, uDepth: { value: depth } },
    vertexShader: `uniform mat4 uReflMat; varying vec3 vWP; varying vec4 vR; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vR = uReflMat * w; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime, uDepth, uReflOn; uniform sampler2D tRefl; varying vec3 vWP; varying vec4 vR;
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec3 V = normalize(vWP - cameraPosition);
  float wav = sin(vWP.x * 3.1 + uTime * 0.9) * sin(vWP.z * 2.7 - uTime * 0.7);
  vec3 rd = normalize(V + vec3(wav * 0.015, 0.0, wav * 0.015));
  float t = uDepth / max(-rd.y, 0.05);
  vec3 B = vWP + rd * t;
  // 池底：横向冷却管 + 网格地板 + 焦散光斑
  // 管道：截面当圆柱打光（顶部高光、两侧变暗），管道之间是发光的冷却液
  float pc = (fract(B.z * 0.9) - 0.5) / 0.9, pr = 0.16, pin = 1.0 - smoothstep(pr - 0.01, pr, abs(pc));
  float sh = sqrt(max(0.0, 1.0 - (pc / pr) * (pc / pr)));
  float band = step(0.93, fract(B.x * 0.8)) * pin;
  float ca = sin(B.x * 6.0 + uTime * 1.3 + sin(B.z * 5.0 - uTime)) * sin(B.z * 6.5 - uTime * 1.1 + sin(B.x * 4.0 + uTime * 0.7));
  vec3 liq = vec3(0.01, 0.06, 0.065) + vec3(0.02, 0.22, 0.2) * smoothstep(0.4, 1.0, ca) + vec3(0.03, 0.35, 0.32) * (1.0 - smoothstep(0.0, 0.06, abs(abs(pc) - pr - 0.02)));
  vec3 pipeC = vec3(0.03, 0.045, 0.05) * (0.3 + sh) + vec3(0.12, 0.2, 0.2) * pow(max(sh, 0.0), 12.0) + vec3(0.1, 0.9, 0.8) * band * 0.5;
  vec3 bot = mix(liq, pipeC, pin);
  vec3 c = bot * exp(-t * 0.5) + vec3(0.004, 0.02, 0.022) * (1.0 - exp(-t * 0.5));
  // 玻璃面板分格（1 米）
  vec2 sd = abs(fract(vWP.xz + 0.5) - 0.5); float seam = 1.0 - smoothstep(0.004, 0.012, min(sd.x, sd.y));
  float fr = 0.06 + 0.9 * pow(clamp(1.0 - max(-V.y, 0.0), 0.0, 1.0), 5.0);
  if (uReflOn > 0.5 && vR.w > 0.001) c = mix(c, min(texture2D(tRefl, clamp(vR.xy / max(vR.w, 1e-4) + wav * 0.004, vec2(0.002), vec2(0.998))).rgb, vec3(1.6)), fr);
  c = mix(c, vec3(0.01, 0.015, 0.016), seam * 0.85);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`,
  });
}
