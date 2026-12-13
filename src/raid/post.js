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

const FINAL_FS = `
uniform sampler2D tSrc, tBloom; uniform float uBloom, uWarm, uVig, uBlack; uniform vec3 uSh, uHi, uLift; varying vec2 vUv;
${SAFE_FN}
void main() {
  vec4 c = vec4(safeRGB(texture2D(tSrc, vUv).rgb), 1.0);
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
  for (int i = 0; i < 10; i++) {
    float f = (float(i) + 0.5) / 10.0, a = a0 + float(i) * 2.39996;
    vec3 v = vp(vUv + vec2(cos(a), sin(a)) * rp * sqrt(f) / uRes) - P; float l = max(length(v), 1e-4);
    ao += max(dot(N, v / l) - 0.12, 0.0) * smoothstep(uRad * 2.2, uRad * 0.6, l);
  }
  float o = clamp(1.0 - ao * 0.2, 0.0, 1.0);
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
    const wantSamples = q.ssao ? 0 : q.samples;
    if (this.sceneRT.samples !== wantSamples) { this.sceneRT.samples = wantSamples; this.sceneRT.dispose(); }
    this.bloomOn = q.bloom; this.aoOn = !!q.ssao;
    this.finalMat.uniforms.uBloom.value = q.bloom ? LOOK.bloom : 0;
  }

  setSize(w, h) {
    const pr = this.r.getPixelRatio(), rw = Math.max(1, (w * pr) | 0), rh = Math.max(1, (h * pr) | 0);
    const bw = Math.max(1, (rw * 0.25) | 0), bh = Math.max(1, (rh * 0.25) | 0);
    this.sceneRT.setSize(rw, rh); this.aoRT.setSize(Math.max(1, rw >> 1), Math.max(1, rh >> 1));
    this.aoMat.uniforms.uRes.value.set(rw, rh); this.aoMul.uniforms.uT.value.set(1 / rw, 1 / rh);
    this.bloomA.setSize(bw, bh);
    this.bloomB.setSize(bw, bh);
    this.brightMat.uniforms.uTexel.value.set(1 / rw, 1 / rh);
  }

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
