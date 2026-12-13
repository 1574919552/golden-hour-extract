// 第一人称枪模的表现层：单独的场景和相机，弹簧后坐、鼠标惯性晃动、走路摆动、呼吸、冲刺姿势、
// 开镜、换弹、切枪、枪机往复，以及画中画瞄准镜。这里只管画面，弹道和数值都在 raid.js / data.js。
import * as THREE from 'three';
import { buildGun, disposeGun } from './guns.js';
import { getEnv } from './render.js';
import { WEAPONS } from '../data.js';

// 弹簧（半隐式欧拉，分 4 步积分保证稳定）
class Spr {
  constructor(k, d) { this.k = k; this.d = d; this.x = 0; this.v = 0; }
  step(dt, t = 0) { const h = dt / 4; for (let i = 0; i < 4; i++) { this.v += (-this.k * (this.x - t) - this.d * this.v) * h; this.x += this.v * h; } return this.x; }
}
const ease = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const ramp = (p, a, b) => ease((p - a) / (b - a));
const clamp = (v, a) => Math.max(-a, Math.min(a, v));

export class Viewmodel {
  constructor(renderer) {
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.scene.environment = getEnv(renderer); this.scene.environmentIntensity = 1.05;
    this.hemi = new THREE.HemisphereLight(0xffd2a6, 0x261e30, 0.85); this.scene.add(this.hemi);
    this.keyL = new THREE.DirectionalLight(0xffb470, 2.0); this.keyL.position.set(-0.8, 1.3, 0.35); this.scene.add(this.keyL);
    this.fillL = new THREE.DirectionalLight(0x8ea8ff, 0.65); this.fillL.position.set(1, 0.45, 0.9); this.scene.add(this.fillL);
    this.cam = new THREE.PerspectiveCamera(52, innerWidth / innerHeight, 0.01, 10);
    this.root = new THREE.Group(); this.scene.add(this.root);
    // 位置 / 旋转弹簧：后坐冲量和鼠标晃动都喂给它们
    this.sp = { px: new Spr(260, 30), py: new Spr(260, 30), pz: new Spr(420, 40), rx: new Spr(300, 24), ry: new Spr(220, 24), rz: new Spr(200, 20), spr: new Spr(90, 19) };
    this.gun = null; this.t = 0; this.drawT = 1; this.cycT = 1; this.pumpT = 1; this.flashT = 0; this.e = 0;
  }

  setTheme(theme) {
    this.theme=theme;
    this.scene.environment = getEnv(this.renderer, theme);
    if (theme === 'matrix') {
      // 矩阵图环境贴图很暗（为了地面倒影），金属枪身全靠环境反光，所以枪模这里单独提亮，并加一盏青色轮廓光
      this.scene.environmentIntensity = 2.6;
      this.hemi.color.setHex(0xc6d8dc); this.hemi.groundColor.setHex(0x1a2629); this.hemi.intensity = 0.9;
      this.keyL.color.setHex(0xdcebf0); this.keyL.intensity = 2.4;
      this.fillL.color.setHex(0x4fd8cc); this.fillL.intensity = 1.1;
    } else {
      this.scene.environmentIntensity = 1.05;
      this.hemi.color.setHex(0xffd2a6); this.hemi.groundColor.setHex(0x261e30); this.hemi.intensity = 0.85;
      this.keyL.color.setHex(0xffb470); this.keyL.intensity = 2.0;
      this.fillL.color.setHex(0x8ea8ff); this.fillL.intensity = 0.65;
    }
  }

  // 换枪（key 为 null 表示空手）
  // 造好的枪按「枪 + 配件」缓存：切枪时直接换上，不再每次重建几何体（原来切一次枪要卡 10～20 ms，首次还要再卡近百毫秒）
  set(key, mods = null) {
    if (this.gun) { this.root.remove(this.gun.group, this.flash, this.light); this.gun = null; this.flash = null; }
    this.key = key; this.W = key ? WEAPONS[key] : null;
    if (!key) return;
    if (!this.cache) this.cache = new Map();
    const sig = key + '|' + Object.entries(mods || {}).filter(([, m]) => m).map(([k, m]) => k + ':' + m.key).sort().join(',');
    let c = this.cache.get(sig);
    if (!c) {
      const g = buildGun(key, mods, this.theme);
      const rest = {}; for (const [k, p] of Object.entries(g.parts)) rest[k] = p.position.clone();
      const mz = -g.meta.muzzleU - 0.03;
      const flash = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd38a })); flash.position.set(0, 0, mz); flash.visible = false;
      const light = new THREE.DirectionalLight(0xffb060, 0); light.position.set(0, 0.02, mz);
      c = { g, rest, flash, light }; this.cache.set(sig, c);
    }
    const g = c.g; this.gun = g; this.meta = g.meta; this.rest = c.rest; this.flash = c.flash; this.light = c.light;
    for (const [k, p] of Object.entries(g.parts)) { p.position.copy(c.rest[k]); p.visible = true; }
    if (g.parts.lens && this.lensGlass && g.parts.lens.children[0].material === this.lensMat) g.parts.lens.children[0].material = this.lensGlass;
    this.flash.visible = false; this.light.intensity = 0;
    this.root.add(g.group, this.flash, this.light);
    this.drawT = 0; this.cycT = 1; this.pumpT = 1;
    // 画中画瞄准镜：后镜片换成实时渲染的镜内画面
    this.lens = null;
    if (this.W.scope && g.parts.lens) { this.lens = g.parts.lens.children[0]; this.lensGlass = this.lens.material; this.initScope(); }
  }

  initScope() {
    if (this.rt) return;
    this.rt = new THREE.WebGLRenderTarget(512, 512);
    this.scopeCam = new THREE.PerspectiveCamera(20, 1, 0.05, 140);
    this.lensMat = new THREE.MeshBasicMaterial({ map: this.rt.texture });
    // 分划板 + 镜内暗角：画在一张透明画布上，正交相机叠到镜内画面上
    const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
    x.strokeStyle = '#000'; x.lineWidth = 1.6;
    x.beginPath(); x.moveTo(0, 256); x.lineTo(512, 256); x.moveTo(256, 0); x.lineTo(256, 512); x.stroke();
    x.lineWidth = 7; x.beginPath(); x.moveTo(0, 256); x.lineTo(176, 256); x.moveTo(336, 256); x.lineTo(512, 256); x.moveTo(256, 336); x.lineTo(256, 512); x.stroke();
    x.fillStyle = '#000'; for (let i = 1; i <= 4; i++) for (const s of [-1, 1]) { x.beginPath(); x.arc(256 + s * i * 18, 256, 2.2, 0, 7); x.fill(); x.beginPath(); x.arc(256, 256 + s * i * 18, 2.2, 0, 7); x.fill(); }
    x.fillStyle = '#ff3020'; x.beginPath(); x.arc(256, 256, 2.4, 0, 7); x.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const v = document.createElement('canvas'); v.width = v.height = 256; const y = v.getContext('2d');
    const gr = y.createRadialGradient(128, 128, 70, 128, 128, 128); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.72, 'rgba(0,0,0,.25)'); gr.addColorStop(1, 'rgba(0,0,0,1)');
    y.fillStyle = gr; y.fillRect(0, 0, 256, 256);
    this.retScene = new THREE.Scene(); this.retCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 2);
    this.ret = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }));
    this.vig = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(v), transparent: true, toneMapped: false }));
    this.ret.position.z = this.vig.position.z = -1; this.vig.position.z = -0.9;
    this.retScene.add(this.ret, this.vig);
  }

  // 开火：弹簧冲量 + 枪机往复 + 枪口闪光
  fire(adsE) {
    const W = this.W; if (!W) return;
    const k = W.vmKick * (1 - adsE * 0.45);
    this.sp.pz.v += 0.55 * k; this.sp.rx.v += (1.1 - adsE * 0.75) * k;
    this.sp.ry.v += (Math.random() - 0.5) * 0.5 * k; this.sp.rz.v += (Math.random() - 0.5) * 0.9 * k;
    this.sp.py.v += 0.08 * k;
    this.cycT = 0; if (this.gun && this.gun.parts.pump) this.pumpT = -0.25;
    this.flashT = 0.045; if (this.flash) { this.flash.visible = true; this.flash.rotation.z = Math.random() * 6; this.flash.scale.setScalar(0.8 + Math.random() * 0.6); this.light.intensity = 1.5; }
  }

  // s：{ adsK, moving, sprinting, crouch, bob, mdx, mdy, reloadP（0~1 或 null）, reloadEmpty, healing, empty }
  update(dt, s) {
    if (!this.gun) return;
    const M = this.meta, sp = this.sp, W = this.W, parts = this.gun.parts;
    this.t += dt;
    const e = ease(s.adsK); this.e = e;
    const hipK = 1 - e;
    // 鼠标惯性晃动（枪落后于视角）
    const sw = 1 - e * 0.75;
    sp.ry.step(dt, clamp(s.mdx * 0.0011, 0.09) * sw); sp.rx.step(dt, clamp(s.mdy * 0.0008, 0.07) * sw);
    sp.rz.step(dt, (clamp(s.mdx * 0.0014, 0.12) + (s.crouch ? 0.05 : 0)) * sw * hipK + (s.crouch ? 0 : 0));
    sp.px.step(dt, clamp(-s.mdx * 0.00012, 0.012) * sw); sp.py.step(dt, clamp(s.mdy * 0.0001, 0.01) * sw); sp.pz.step(dt, 0);
    const spr = sp.spr.step(dt, s.sprinting ? 1 : 0);
    // 走路摆动（8 字形）+ 呼吸
    const amp = (s.moving ? (s.sprinting ? 0.014 : s.crouch ? 0.004 : 0.007) : 0) * (1 - e * 0.8);
    const bx = Math.cos(s.bob) * amp * 0.7, by = -Math.abs(Math.sin(s.bob)) * amp;
    const br = Math.sin(this.t * 1.6) * 0.0012 * (1 - e * 0.7);
    // 切枪举枪
    this.drawT = Math.min(1, this.drawT + dt / (W.draw || 0.45)); const dr = 1 - ease(this.drawT);
    // 换弹姿势
    const p = s.reloadP, rl = p == null ? 0 : ramp(p, 0.04, 0.16) - ramp(p, 0.84, 0.97);
    const heal = s.healing ? 1 : 0;
    const pistol = !M.fore;
    // 合成最终位置和旋转
    const hip = M.hip, ads = M.ads, R = this.root;
    R.position.set(
      hip[0] * hipK + ads[0] * e + bx + sp.px.x - 0.045 * spr - 0.02 * rl,
      hip[1] * hipK + ads[1] * e + by + br + sp.py.x - 0.012 * spr - 0.2 * dr + 0.012 * rl - 0.25 * heal,
      hip[2] * hipK + ads[2] * e + sp.pz.x - 0.015 * spr + 0.02 * rl);
    R.rotation.set(
      sp.rx.x - (pistol ? 0.18 : 0.08) * spr - 0.7 * dr + (pistol ? 0.3 : 0.1) * rl,
      sp.ry.x + (pistol ? 0.28 : 0.62) * spr + (pistol ? 0.22 : 0.045) * hipK,             // 腰射时枪口略朝画面中心
      sp.rz.x + (pistol ? 0.18 : 0.32) * spr + (pistol ? 0.25 : 0.42) * rl + (pistol ? 0.08 : 0.05) * hipK); // 腰射时枪身微微内倾（手枪多转一点，露出套筒侧面和双手）
    // 枪机 / 套筒往复（手枪打空后套筒停在后方）
    this.cycT = Math.min(1, this.cycT + dt / 0.07);
    const cyc = Math.sin(Math.PI * this.cycT);
    if (parts.slide) parts.slide.position.z = this.rest.slide.z + ((s.empty && (p == null || p < 0.86)) ? 0.026 : cyc * 0.028);
    if (parts.bolt) parts.bolt.position.z = this.rest.bolt.z + cyc * 0.03;
    // 霰弹枪：每发之后拉一次泵动护木；空仓换弹结尾也拉一次
    if (parts.pump) {
      this.pumpT = Math.min(1, this.pumpT + dt / 0.42);
      let pk = this.pumpT > 0 ? Math.sin(Math.PI * this.pumpT) : 0;
      if (p != null && s.reloadEmpty) pk = Math.max(pk, ramp(p, 0.8, 0.86) - ramp(p, 0.88, 0.95));
      parts.pump.position.z = this.rest.pump.z + pk * 0.075;
      if (parts.lh) parts.lh.position.z = this.rest.lh.z + pk * 0.075;
    }
    // 换弹：左手去弹匣井 → 拔弹匣 → 换新弹匣 → 插入 → 回到护木
    if (parts.mag || (parts.lh && M.magAt)) {
      let toMag = 0, down = 0;
      if (p != null) { toMag = ramp(p, 0.08, 0.22) - ramp(p, 0.74, 0.9); down = ramp(p, 0.22, 0.36) - ramp(p, 0.5, 0.68); }
      if (parts.mag) { parts.mag.position.y = this.rest.mag.y - 0.24 * down; parts.mag.visible = !(p != null && p > 0.36 && p < 0.44); parts.mag.rotation.x = -0.25 * down; }
      if (parts.lh && M.magAt && !parts.pump) {
        const du = M.magAt[0] - M.fore[0], dv = M.magAt[1] - M.fore[1];
        parts.lh.position.set(this.rest.lh.x, this.rest.lh.y + dv * toMag - 0.24 * down, this.rest.lh.z - du * toMag);
      } else if (parts.lh && pistol && p != null) {
        parts.lh.position.set(this.rest.lh.x, this.rest.lh.y - 0.22 * down, this.rest.lh.z + 0.03 * down);
      } else if (parts.lh && parts.pump && p != null) { // 霰弹枪：左手往装弹口塞弹
        const du = M.magAt[0] - M.fore[0], dv = M.magAt[1] - M.fore[1];
        const push = Math.max(0, Math.sin(p * Math.PI * 10)) * ramp(p, 0.2, 0.25) * (1 - ramp(p, 0.7, 0.74));
        parts.lh.position.set(this.rest.lh.x, this.rest.lh.y + dv * toMag - 0.03 * push, this.rest.lh.z - du * toMag - 0.02 * push);
      }
    }
    // 枪口闪光
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) { this.flash.visible = false; this.light.intensity = 0; } }
    // 开镜时枪模视野略收，瞄具更清楚
    const fov = 52 - 8 * e; if (Math.abs(this.cam.fov - fov) > 0.01) { this.cam.fov = fov; this.cam.updateProjectionMatrix(); }
  }

  // 先由调用方画世界，这里清深度后画枪；带瞄准镜时先把镜内画面渲染到贴图
  render(r, worldScene, worldCam, baseFov, target = null) {
    if (!this.gun) return;
    if (this.lens) {
      const scoped = this.e > 0.35;
      if (scoped) {
        const c = this.scopeCam;
        c.fov = baseFov / this.W.scope; c.updateProjectionMatrix();
        c.position.copy(worldCam.position);
        c.quaternion.copy(worldCam.quaternion).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(this.root.rotation.x * 0.6, this.root.rotation.y * 0.6, 0, 'YXZ')));
        // 眼睛偏离光轴时镜内暗角跟着偏
        const ox = (this.root.position.x - this.meta.ads[0]) * 18, oy = (this.root.position.y - this.meta.ads[1]) * 18;
        this.vig.position.set(clamp(ox, 0.6), clamp(oy, 0.6), -0.9);
        r.setRenderTarget(this.rt); r.render(worldScene, c);
        r.autoClear = false; r.render(this.retScene, this.retCam); r.autoClear = true;
        r.setRenderTarget(target);
      }
      this.lens.material = scoped ? this.lensMat : this.lensGlass;
    }
    r.autoClear = false; r.clearDepth(); r.render(this.scene, this.cam); r.autoClear = true;
  }

  resize() { this.cam.aspect = innerWidth / innerHeight; this.cam.updateProjectionMatrix(); }

  dispose() {
    this.set(null);
    if (this.cache) for (const c of this.cache.values()) { disposeGun(c.g.group); c.flash.geometry.dispose(); c.flash.material.dispose(); }
    this.cache = null;
    if (this.rt) { this.rt.dispose(); this.lensMat.dispose(); this.retScene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } }); }
  }
}
