// 画面后期：世界 → 枪模 → 1/4 分辨率 3-pass 泛光 → 合并调色/暗角/ACES/sRGB 输出
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const LOOK = { bloom: 0.42, threshold: 1.12, warm: 0.55, vignette: 0.38 };
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

const BRIGHT_FS = `
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThresh; varying vec2 vUv;
void main() {
  vec3 c = (
    texture2D(tSrc, vUv + vec2(-uTexel.x, -uTexel.y)).rgb +
    texture2D(tSrc, vUv + vec2( uTexel.x, -uTexel.y)).rgb +
    texture2D(tSrc, vUv + vec2(-uTexel.x,  uTexel.y)).rgb +
    texture2D(tSrc, vUv + vec2( uTexel.x,  uTexel.y)).rgb
  ) * 0.25;
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp((br - uThresh + 0.35) / 0.7, 0.0, 1.0);
  float w = max(br - uThresh, 0.0) + soft * soft * 0.25;
  gl_FragColor = vec4(c * (w / max(br, 1e-4)), 1.0);
}`;

const BLUR_FS = `
uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 0.227027;
  c += (texture2D(tSrc, vUv + uDir * 1.384615).rgb + texture2D(tSrc, vUv - uDir * 1.384615).rgb) * 0.316216;
  c += (texture2D(tSrc, vUv + uDir * 3.230769).rgb + texture2D(tSrc, vUv - uDir * 3.230769).rgb) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}`;

const FINAL_FS = `
uniform sampler2D tSrc, tBloom; uniform float uBloom, uWarm, uVig; uniform vec3 uSh, uHi; varying vec2 vUv;
void main() {
  vec4 c = texture2D(tSrc, vUv);
  if (uBloom > 0.0) c.rgb += texture2D(tBloom, vUv).rgb * uBloom;
  float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
  c.rgb *= mix(vec3(1.0), mix(uSh, uHi, smoothstep(0.05, 0.6, l)), uWarm);
  c.rgb = mix(vec3(l), c.rgb, 1.08);
  vec2 d = vUv - 0.5; d.x *= 1.25;
  c.rgb *= 1.0 - uVig * smoothstep(0.3, 0.85, length(d));
  c.rgb = max(vec3(0.0), (c.rgb - 0.01) * 1.14);
  gl_FragColor = c;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const mkMat = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, depthTest: false, depthWrite: false });

export class Post {
  constructor(renderer) {
    this.r = renderer;
    this.bloomOn = true;
    const pr = renderer.getPixelRatio(), w = Math.max(1, (innerWidth * pr) | 0), h = Math.max(1, (innerHeight * pr) | 0);
    const bw = Math.max(1, (w * 0.25) | 0), bh = Math.max(1, (h * 0.25) | 0);
    this.sceneRT = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 0 });
    this.bloomA = new THREE.WebGLRenderTarget(bw, bh, { type: THREE.HalfFloatType, depthBuffer: false });
    this.bloomB = new THREE.WebGLRenderTarget(bw, bh, { type: THREE.HalfFloatType, depthBuffer: false });
    this.brightMat = mkMat(BRIGHT_FS, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2(1 / w, 1 / h) }, uThresh: { value: LOOK.threshold } });
    this.blurMat = mkMat(BLUR_FS, { tSrc: { value: null }, uDir: { value: new THREE.Vector2() } });
    this.finalMat = mkMat(FINAL_FS, {
      tSrc: { value: null }, tBloom: { value: null },
      uBloom: { value: LOOK.bloom }, uWarm: { value: LOOK.warm }, uVig: { value: LOOK.vignette },
      uSh: { value: new THREE.Vector3(0.92, 0.98, 1.06) },
      uHi: { value: new THREE.Vector3(1.08, 1.0, 0.86) },
    });
    this.quad = new FullScreenQuad(this.finalMat);
  }

  setTheme(theme) {
    const u = this.finalMat.uniforms;
    if (theme === 'matrix') {
      u.uSh.value.set(0.90, 0.99, 1.00);
      u.uHi.value.set(0.94, 1.02, 1.03);
      this.brightMat.uniforms.uThresh.value = 1.18;
    } else {
      u.uSh.value.set(0.92, 0.98, 1.06);
      u.uHi.value.set(1.08, 1.0, 0.86);
      this.brightMat.uniforms.uThresh.value = LOOK.threshold;
    }
  }

  setQuality(q) {
    if (this.sceneRT.samples !== q.samples) { this.sceneRT.samples = q.samples; this.sceneRT.dispose(); }
    this.bloomOn = q.bloom;
    this.finalMat.uniforms.uBloom.value = q.bloom ? LOOK.bloom : 0;
  }

  setSize(w, h) {
    const pr = this.r.getPixelRatio(), rw = Math.max(1, (w * pr) | 0), rh = Math.max(1, (h * pr) | 0);
    const bw = Math.max(1, (rw * 0.25) | 0), bh = Math.max(1, (rh * 0.25) | 0);
    this.sceneRT.setSize(rw, rh);
    this.bloomA.setSize(bw, bh);
    this.bloomB.setSize(bw, bh);
    this.brightMat.uniforms.uTexel.value.set(1 / rw, 1 / rh);
  }

  render(raid, on = true) {
    const r = this.r;
    if (!on) {
      r.setRenderTarget(null); r.render(raid.scene, raid.camera);
      if (raid.vm && !raid.player.dead) raid.vmx.render(r, raid.scene, raid.camera, raid.baseFov);
      return;
    }
    r.setRenderTarget(this.sceneRT);
    r.render(raid.scene, raid.camera);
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
