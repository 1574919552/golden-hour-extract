// 画面后期：世界 → 枪模 → 1/4 分辨率 3-pass 泛光 → 合并调色/暗角/ACES/sRGB 输出
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const LOOK = { bloom: 0.48, threshold: 0.78, warm: 0.55, vignette: 0.38 };
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

const SAFE_FN = `
vec3 safeRGB(vec3 x) {
  return vec3(
    (x.r >= 0.0 && x.r <= 65000.0) ? min(x.r, 16.0) : 0.0,
    (x.g >= 0.0 && x.g <= 65000.0) ? min(x.g, 16.0) : 0.0,
    (x.b >= 0.0 && x.b <= 65000.0) ? min(x.b, 16.0) : 0.0
  );
}`;

const BRIGHT_FS = `
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThresh; varying vec2 vUv;
${SAFE_FN}
void main() {
  vec3 c = (
    safeRGB(texture2D(tSrc, vUv + vec2(-uTexel.x, -uTexel.y)).rgb) +
    safeRGB(texture2D(tSrc, vUv + vec2( uTexel.x, -uTexel.y)).rgb) +
    safeRGB(texture2D(tSrc, vUv + vec2(-uTexel.x,  uTexel.y)).rgb) +
    safeRGB(texture2D(tSrc, vUv + vec2( uTexel.x,  uTexel.y)).rgb)
  ) * 0.25;
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp((br - uThresh + 0.15) / 0.30, 0.0, 1.0);
  float w = max(br - uThresh, 0.0) * 2.2 + soft * soft * 0.18;
  gl_FragColor = vec4(c * (w / max(br, 1e-4)), 1.0);
}`;

const BLUR_FS = `
uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
${SAFE_FN}
void main() {
  vec3 c = safeRGB(texture2D(tSrc, vUv).rgb) * 0.227027;
  c += (safeRGB(texture2D(tSrc, vUv + uDir * 1.384615).rgb) + safeRGB(texture2D(tSrc, vUv - uDir * 1.384615).rgb)) * 0.316216;
  c += (safeRGB(texture2D(tSrc, vUv + uDir * 3.230769).rgb) + safeRGB(texture2D(tSrc, vUv - uDir * 3.230769).rgb)) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}`;

// 边缘抗锯齿（FXAA 思路的自写版）：按感知亮度找边缘方向，沿边缘两头搜到端点，
// 算出当前像素离边缘端点的位置，在垂直边缘的方向上偏移半个像素以内再采样一次，把台阶抹平。
// 另加一次 3×3 子像素混合，压住 1 像素宽的细线和高光点在移动时的闪烁。
const FXAA_FN = `
uniform vec2 uRcp; uniform float uAA;
float lumaAt(vec2 uv) { vec3 c = texture2D(tSrc, uv).rgb; return sqrt(dot(clamp(c, 0.0, 1.0), vec3(0.299, 0.587, 0.114))); }
vec3 fxaa(vec2 uv) {
  vec3 rgbM = texture2D(tSrc, uv).rgb;
  float lM = sqrt(dot(clamp(rgbM, 0.0, 1.0), vec3(0.299, 0.587, 0.114)));
  float lN = lumaAt(uv + vec2(0.0, uRcp.y)), lS = lumaAt(uv - vec2(0.0, uRcp.y));
  float lE = lumaAt(uv + vec2(uRcp.x, 0.0)), lW = lumaAt(uv - vec2(uRcp.x, 0.0));
  float lMax = max(lM, max(max(lN, lS), max(lE, lW))), lMin = min(lM, min(min(lN, lS), min(lE, lW)));
  float range = lMax - lMin;
  if (range < max(0.0312, lMax * 0.125)) return rgbM; // 对比度太低，不是边缘
  float lNE = lumaAt(uv + uRcp), lSW = lumaAt(uv - uRcp);
  float lNW = lumaAt(uv + vec2(-uRcp.x, uRcp.y)), lSE = lumaAt(uv + vec2(uRcp.x, -uRcp.y));
  // 子像素混合量：中心和周围平均差得越多（孤立的细线/亮点），混得越多
  float avg = (2.0 * (lN + lS + lE + lW) + lNE + lSW + lNW + lSE) / 12.0;
  float sub = clamp(abs(avg - lM) / range, 0.0, 1.0); sub = smoothstep(0.0, 1.0, sub); sub = sub * sub * 0.75;
  // 边缘方向：水平边还是竖直边
  float eH = abs(lNW + lNE - 2.0 * lN) + 2.0 * abs(lW + lE - 2.0 * lM) + abs(lSW + lSE - 2.0 * lS);
  float eV = abs(lNW + lSW - 2.0 * lW) + 2.0 * abs(lN + lS - 2.0 * lM) + abs(lNE + lSE - 2.0 * lE);
  bool hor = eH >= eV;
  float l1 = hor ? lS : lW, l2 = hor ? lN : lE;
  float g1 = abs(l1 - lM), g2 = abs(l2 - lM);
  float stp = hor ? uRcp.y : uRcp.x;
  float lLocal; float grad;
  if (g1 >= g2) { stp = -stp; lLocal = 0.5 * (l1 + lM); grad = g1; } else { lLocal = 0.5 * (l2 + lM); grad = g2; }
  vec2 cur = uv; if (hor) cur.y += stp * 0.5; else cur.x += stp * 0.5;
  vec2 off = hor ? vec2(uRcp.x, 0.0) : vec2(0.0, uRcp.y);
  vec2 p1 = cur - off, p2 = cur + off;
  float e1 = lumaAt(p1) - lLocal, e2 = lumaAt(p2) - lLocal;
  bool d1 = abs(e1) >= grad * 0.25, d2 = abs(e2) >= grad * 0.25;
  // 沿边缘两头最多各走 10 步，步长逐渐加大
  for (int i = 0; i < 10; i++) {
    if (d1 && d2) break;
    float q = i < 3 ? 1.0 : (i < 6 ? 2.0 : 4.0);
    if (!d1) { p1 -= off * q; e1 = lumaAt(p1) - lLocal; d1 = abs(e1) >= grad * 0.25; }
    if (!d2) { p2 += off * q; e2 = lumaAt(p2) - lLocal; d2 = abs(e2) >= grad * 0.25; }
  }
  float dist1 = hor ? uv.x - p1.x : uv.y - p1.y, dist2 = hor ? p2.x - uv.x : p2.y - uv.y;
  bool near1 = dist1 < dist2; float dMin = min(dist1, dist2), span = dist1 + dist2;
  bool mSmaller = lM < lLocal;
  bool ok = ((near1 ? e1 : e2) < 0.0) != mSmaller;
  float edgeOff = ok ? 0.5 - dMin / span : 0.0;
  float o = max(edgeOff, sub);
  vec2 fuv = uv; if (hor) fuv.y += o * stp; else fuv.x += o * stp;
  return texture2D(tSrc, fuv).rgb;
}`;

const FINAL_FS = `
uniform sampler2D tSrc, tBloom; uniform float uBloom, uWarm, uVig, uBlack; uniform vec3 uSh, uHi, uLift; varying vec2 vUv;
${SAFE_FN}
${FXAA_FN}
void main() {
  vec4 c = vec4(safeRGB(uAA > 0.5 ? fxaa(vUv) : texture2D(tSrc, vUv).rgb), 1.0);
  if (uBloom > 0.0) c.rgb += safeRGB(texture2D(tBloom, vUv).rgb) * uBloom;
  float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
  c.rgb *= mix(vec3(1.0), mix(uSh, uHi, smoothstep(0.05, 0.6, l)), uWarm);
  c.rgb = mix(vec3(l), c.rgb, 1.08);
  vec2 d = vUv - 0.5; d.x *= 1.25;
  c.rgb *= 1.0 - uVig * smoothstep(0.3, 0.85, length(d));
  c.rgb = max(vec3(0.0), (c.rgb - uBlack) * (1.0 + uBlack * 14.0)) + uLift; // 黑位：酒店图压黑提对比，矩阵图抬暗部
  gl_FragColor = c;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// 屏幕空间环境光遮蔽（高档）：半分辨率、只读深度、法线由深度求导；结果在画枪之前乘到世界画面上
const AO_FS = `
uniform sampler2D tDepth; uniform mat4 uPInv; uniform vec2 uRes; uniform float uRad, uPx; varying vec2 vUv;
vec3 vp(vec2 uv) { vec4 v = uPInv * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).x * 2.0 - 1.0, 1.0); return v.xyz / (abs(v.w) < 1e-5 ? 1e-5 : v.w); }
void main() {
  if (texture2D(tDepth, vUv).x >= 1.0) { gl_FragColor = vec4(1.0); return; }
  // 掠射角（远处地面、视平线附近）时两个导数几乎共线，叉积接近 0，直接 normalize 会得到 NaN，N 卡上会被泛光扩散成整条花屏
  vec3 P = vp(vUv), cr = cross(dFdx(P), dFdy(P));
  if (dot(cr, cr) < 1e-14 || -P.z < 0.05 || -P.z > 60.0) { gl_FragColor = vec4(1.0); return; }
  vec3 N = cr * inversesqrt(dot(cr, cr));
  float rp = clamp(uRad * uPx / -P.z, 3.0, 80.0), a0 = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.283, ao = 0.0;
  for (int i = 0; i < 6; i++) {
    float f = (float(i) + 0.5) / 6.0, a = a0 + float(i) * 2.39996;
    vec3 v = vp(vUv + vec2(cos(a), sin(a)) * rp * sqrt(f) / uRes) - P; float l = max(length(v), 1e-4);
    ao += max(dot(N, v / l) - 0.12, 0.0) * smoothstep(uRad * 2.2, uRad * 0.6, l);
  }
  float o = clamp(1.0 - ao * 0.32, 0.0, 1.0);
  gl_FragColor = vec4(vec3((o >= 0.0 && o <= 1.0) ? o : 1.0), 1.0);
}`;
const AOMUL_FS = `
uniform sampler2D tAO; uniform vec2 uT; uniform float uStr; varying vec2 vUv;
void main() {
  float a = (texture2D(tAO, vUv + vec2(-uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(uT.x, -uT.y)).r + texture2D(tAO, vUv + vec2(-uT.x, uT.y)).r + texture2D(tAO, vUv + uT).r) * 0.25;
  gl_FragColor = vec4(vec3(mix(1.0, a, uStr)), 1.0);
}`;

const mkMat = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, depthTest: false, depthWrite: false });

export class Post {
  constructor(renderer) {
    this.r = renderer;
    this.bloomOn = true;
    const pr = renderer.getPixelRatio(), w = Math.max(1, (innerWidth * pr) | 0), h = Math.max(1, (innerHeight * pr) | 0);
    const bw = Math.max(1, (w * 0.25) | 0), bh = Math.max(1, (h * 0.25) | 0);
    this.sceneRT = new THREE.WebGLRenderTarget(w, h, { type: THREE.UnsignedByteType, samples: 0 });
    this.sceneRT.depthTexture = new THREE.DepthTexture(w, h);
    this.aoRT = new THREE.WebGLRenderTarget(Math.max(1, w >> 1), Math.max(1, h >> 1), { depthBuffer: false });
    this.aoOn = false;
    this.aoMat = mkMat(AO_FS, { tDepth: { value: this.sceneRT.depthTexture }, uPInv: { value: new THREE.Matrix4() }, uRes: { value: new THREE.Vector2(w, h) }, uRad: { value: 0.55 }, uPx: { value: 1 } });
    this.aoMul = mkMat(AOMUL_FS, { tAO: { value: this.aoRT.texture }, uT: { value: new THREE.Vector2(1 / w, 1 / h) }, uStr: { value: 0.85 } });
    Object.assign(this.aoMul, { blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor });
    this.bloomA = new THREE.WebGLRenderTarget(bw, bh, { type: THREE.UnsignedByteType, depthBuffer: false });
    this.bloomB = new THREE.WebGLRenderTarget(bw, bh, { type: THREE.UnsignedByteType, depthBuffer: false });
    this.brightMat = mkMat(BRIGHT_FS, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2(1 / w, 1 / h) }, uThresh: { value: LOOK.threshold } });
    this.blurMat = mkMat(BLUR_FS, { tSrc: { value: null }, uDir: { value: new THREE.Vector2() } });
    this.finalMat = mkMat(FINAL_FS, {
      tSrc: { value: null }, tBloom: { value: null },
      uBloom: { value: LOOK.bloom }, uWarm: { value: LOOK.warm }, uVig: { value: LOOK.vignette },
      uSh: { value: new THREE.Vector3(0.92, 0.98, 1.06) }, uBlack: { value: 0.01 }, uLift: { value: new THREE.Vector3() },
      uHi: { value: new THREE.Vector3(1.08, 1.0, 0.86) },
      uRcp: { value: new THREE.Vector2(1 / w, 1 / h) }, uAA: { value: 1 },
    });
    this.quad = new FullScreenQuad(this.finalMat);
  }

  setTheme(theme) {
    const u = this.finalMat.uniforms;
    if (theme === 'matrix') {
      u.uSh.value.set(0.90, 0.99, 1.00);
      u.uHi.value.set(0.94, 1.02, 1.03); u.uBlack.value = 0; u.uLift.value.set(0.006, 0.0095, 0.0105);
      this.brightMat.uniforms.uThresh.value = 0.74;
    } else {
      u.uSh.value.set(0.92, 0.98, 1.06);
      u.uHi.value.set(1.08, 1.0, 0.86); u.uBlack.value = 0.01; u.uLift.value.set(0, 0, 0);
      this.brightMat.uniforms.uThresh.value = LOOK.threshold;
    }
  }

  setQuality(q) {
    const wantSamples = q.samples; // 多重采样的深度会在切换渲染目标时解析成普通深度纹理，环境光遮蔽照样能读
    if (this.sceneRT.samples !== wantSamples) { this.sceneRT.samples = wantSamples; this.sceneRT.dispose(); }
    this.bloomOn = q.bloom; this.aoOn = !!q.ssao;
    this.finalMat.uniforms.uBloom.value = q.bloom ? LOOK.bloom : 0;
    this.finalMat.uniforms.uAA.value = q.aa === false ? 0 : 1;
  }

  setSize(w, h) {
    const pr = this.r.getPixelRatio(), rw = Math.max(1, (w * pr) | 0), rh = Math.max(1, (h * pr) | 0);
    const bw = Math.max(1, (rw * 0.25) | 0), bh = Math.max(1, (rh * 0.25) | 0);
    this.sceneRT.setSize(rw, rh); this.aoRT.setSize(Math.max(1, rw >> 1), Math.max(1, rh >> 1));
    this.aoMat.uniforms.uRes.value.set(rw, rh); this.aoMul.uniforms.uT.value.set(1 / rw, 1 / rh);
    this.bloomA.setSize(bw, bh);
    this.bloomB.setSize(bw, bh);
    this.brightMat.uniforms.uTexel.value.set(1 / rw, 1 / rh);
    this.finalMat.uniforms.uRcp.value.set(1 / rw, 1 / rh);
  }

  // 开局在加载遮罩下完整画一帧：倒影、泛光、合成各道着色器和渲染目标都在这时建好，进局第一帧不再卡
  warm(raid) { this.render(raid, true); }

  render(raid, on = true) {
    const r = this.r;
    if (!on) {
      raid.objs.refl.render(r, raid.scene, raid.camera);
      r.setRenderTarget(null); r.render(raid.scene, raid.camera);
      if (raid.vm && !raid.player.dead) raid.vmx.render(r, raid.scene, raid.camera, raid.baseFov);
      return;
    }
    raid.objs.refl.render(r, raid.scene, raid.camera); // 地面倒影（先画，后面整帧要用）
    r.setRenderTarget(this.sceneRT);
    r.render(raid.scene, raid.camera);
    if (this.aoOn) {
      const c = raid.camera, u = this.aoMat.uniforms;
      u.uPInv.value.copy(c.projectionMatrixInverse); u.uPx.value = c.projectionMatrix.elements[5] * 0.5 * this.sceneRT.height;
      this.quad.material = this.aoMat; r.setRenderTarget(this.aoRT); this.quad.render(r);
      this.quad.material = this.aoMul; r.setRenderTarget(this.sceneRT); const ac = r.autoClear; r.autoClear = false; this.quad.render(r); r.autoClear = ac;
    }
    if (raid.vm && !raid.player.dead) raid.vmx.render(r, raid.scene, raid.camera, raid.baseFov, this.sceneRT);

    if (this.bloomOn) {
      const bw = this.bloomA.width, bh = this.bloomA.height;
      this.brightMat.uniforms.tSrc.value = this.sceneRT.texture;
      this.quad.material = this.brightMat;
      r.setRenderTarget(this.bloomA);
      this.quad.render(r);

      this.quad.material = this.blurMat;
      this.blurMat.uniforms.tSrc.value = this.bloomA.texture;
      this.blurMat.uniforms.uDir.value.set(1.2 / bw, 0);
      r.setRenderTarget(this.bloomB);
      this.quad.render(r);

      this.blurMat.uniforms.tSrc.value = this.bloomB.texture;
      this.blurMat.uniforms.uDir.value.set(0, 1.2 / bh);
      r.setRenderTarget(this.bloomA);
      this.quad.render(r);
    }

    this.finalMat.uniforms.tSrc.value = this.sceneRT.texture;
    this.finalMat.uniforms.tBloom.value = this.bloomA.texture;
    this.quad.material = this.finalMat;
    r.setRenderTarget(null);
    this.quad.render(r);
  }
}
