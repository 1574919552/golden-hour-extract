// 局内特效：粒子（火花、硝烟、尘土、血雾）、弹孔贴花、抛壳。全部用代码画贴图，没有图片文件。
import * as THREE from 'three';
import { CELL, blocksMove } from './map.js';

function canvas(n, draw) { const c = document.createElement('canvas'); c.width = c.height = n; draw(c.getContext('2d'), n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

let TEX = null;
export function fxTex() {
  if (TEX) return TEX;
  TEX = {
    soft: canvas(64, (x, n) => { const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); }),
    // 枪口火焰：正面的星形
    star: canvas(128, (x, n) => {
      const c = n / 2; x.translate(c, c);
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + Math.random() * 0.4, l = c * (0.55 + Math.random() * 0.45); x.save(); x.rotate(a); const g = x.createLinearGradient(0, 0, l, 0); g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(1, 'rgba(255,140,40,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(0, -c * 0.09); x.lineTo(l, 0); x.lineTo(0, c * 0.09); x.fill(); x.restore(); }
      const g = x.createRadialGradient(0, 0, 0, 0, 0, c * 0.45); g.addColorStop(0, 'rgba(255,255,235,1)'); g.addColorStop(0.5, 'rgba(255,190,90,.8)'); g.addColorStop(1, 'rgba(255,120,30,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, c * 0.45, 0, 7); x.fill();
    }),
    // 枪口火焰：侧面的火舌
    flame: canvas(128, (x, n) => {
      const g = x.createRadialGradient(n * 0.2, n / 2, 0, n * 0.2, n / 2, n * 0.8); g.addColorStop(0, 'rgba(255,245,210,1)'); g.addColorStop(0.3, 'rgba(255,170,70,.85)'); g.addColorStop(1, 'rgba(255,90,20,0)');
      x.fillStyle = g; x.beginPath(); x.moveTo(0, n / 2); x.quadraticCurveTo(n * 0.35, n * 0.18, n, n / 2); x.quadraticCurveTo(n * 0.35, n * 0.82, 0, n / 2); x.fill();
    }),
    // 弹孔：黑色孔洞 + 碎裂纹 + 一圈浅色擦痕
    hole: canvas(64, (x, n) => {
      const c = n / 2; const g = x.createRadialGradient(c, c, 0, c, c, c); g.addColorStop(0, 'rgba(10,8,6,1)'); g.addColorStop(0.18, 'rgba(15,10,8,.95)'); g.addColorStop(0.3, 'rgba(60,45,35,.6)'); g.addColorStop(0.55, 'rgba(200,180,150,.18)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(0, 0, n, n);
      x.strokeStyle = 'rgba(20,14,10,.7)'; x.lineWidth = 1; for (let i = 0; i < 7; i++) { const a = Math.random() * 7; x.beginPath(); x.moveTo(c + Math.cos(a) * 5, c + Math.sin(a) * 5); x.lineTo(c + Math.cos(a) * (10 + Math.random() * 14), c + Math.sin(a) * (10 + Math.random() * 14)); x.stroke(); }
    }),
  };
  return TEX;
}

// ---------- 粒子：每个粒子单独的颜色、透明度、大小 ----------
const VS = `attribute float alpha; attribute float size; attribute vec3 tint; varying vec3 vC; varying float vA; uniform float uH;
void main(){ vC = tint; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * projectionMatrix[1][1] * 0.5 * uH / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`;
const FS = `uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }`;

export class Particles {
  constructor(scene, max, additive) {
    this.max = max; this.i = 0;
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3); this.al = new Float32Array(max); this.sz = new Float32Array(max);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('tint', new THREE.BufferAttribute(this.col, 3));
    g.setAttribute('alpha', new THREE.BufferAttribute(this.al, 1)); g.setAttribute('size', new THREE.BufferAttribute(this.sz, 1));
    this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.age = new Float32Array(max); this.s0 = new Float32Array(max); this.s1 = new Float32Array(max); this.a0 = new Float32Array(max); this.grav = new Float32Array(max); this.drag = new Float32Array(max);
    this.mat = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { map: { value: fxTex().soft }, uH: { value: 800 } }, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
    this.pts = new THREE.Points(g, this.mat); this.pts.frustumCulled = false; scene.add(this.pts);
  }
  emit(p, v, { life = 0.5, s0 = 0.1, s1 = 0.2, c = [1, 1, 1], a = 1, grav = 0, drag = 0 } = {}) {
    const i = this.i; this.i = (this.i + 1) % this.max;
    this.pos.set([p.x, p.y, p.z], i * 3); this.vel.set([v.x, v.y, v.z], i * 3); this.col.set(c, i * 3);
    this.life[i] = life; this.age[i] = 0; this.s0[i] = s0; this.s1[i] = s1; this.a0[i] = a; this.grav[i] = grav; this.drag[i] = drag;
  }
  update(dt, h) {
    this.mat.uniforms.uH.value = h;
    for (let i = 0; i < this.max; i++) {
      if (this.age[i] >= this.life[i]) { this.al[i] = 0; this.sz[i] = 0; continue; }
      this.age[i] += dt; const k = Math.min(1, this.age[i] / this.life[i]), j = i * 3;
      const d = Math.max(0, 1 - this.drag[i] * dt);
      this.vel[j] *= d; this.vel[j + 1] = this.vel[j + 1] * d - this.grav[i] * dt; this.vel[j + 2] *= d;
      this.pos[j] += this.vel[j] * dt; this.pos[j + 1] += this.vel[j + 1] * dt; this.pos[j + 2] += this.vel[j + 2] * dt;
      if (this.pos[j + 1] < 0.01) { this.pos[j + 1] = 0.01; this.vel[j + 1] *= -0.3; }
      this.al[i] = this.a0[i] * (1 - k) * (1 - k); this.sz[i] = this.s0[i] + (this.s1[i] - this.s0[i]) * k;
    }
    const a = this.pts.geometry.attributes; a.position.needsUpdate = a.alpha.needsUpdate = a.size.needsUpdate = a.tint.needsUpdate = true;
  }
  dispose() { this.pts.geometry.dispose(); this.mat.dispose(); }
}

// ---------- 弹孔贴花 ----------
export class Decals {
  constructor(scene, max = 70) {
    this.scene = scene; this.max = max; this.list = [];
    this.geo = new THREE.PlaneGeometry(1, 1);
    this.mat = new THREE.MeshBasicMaterial({ map: fxTex().hole, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
  }
  add(p, n, size = 0.07) {
    const m = new THREE.Mesh(this.geo, this.mat);
    m.position.copy(p).addScaledVector(n, 0.004); m.lookAt(p.x + n.x, p.y + n.y, p.z + n.z); m.rotateZ(Math.random() * 6.28);
    m.scale.setScalar(size * (0.8 + Math.random() * 0.4)); this.scene.add(m); this.list.push(m);
    if (this.list.length > this.max) this.scene.remove(this.list.shift());
  }
  dispose() { this.geo.dispose(); this.mat.dispose(); }
}

// ---------- 抛壳：会弹跳、会撞墙，落地有声音 ----------
const SHELL = { '9mm': [0.0049, 0.019], '556': [0.0048, 0.045], '762': [0.006, 0.051], '12g': [0.0105, 0.068] };
export class Shells {
  constructor(scene, map, onBounce) {
    this.scene = scene; this.map = map; this.onBounce = onBounce; this.list = [];
    this.brass = new THREE.MeshStandardMaterial({ color: 0xc8963e, metalness: 1, roughness: 0.3 });
    this.hull = new THREE.MeshStandardMaterial({ color: 0x8c1d18, roughness: 0.45 });
    this.geo = {}; for (const [k, [r, l]] of Object.entries(SHELL)) { const g = new THREE.CylinderGeometry(r, r, l, 8); g.rotateZ(Math.PI / 2); this.geo[k] = g; }
  }
  spawn(cal, p, v) {
    const m = new THREE.Mesh(this.geo[cal] || this.geo['9mm'], cal === '12g' ? this.hull : this.brass);
    m.position.copy(p); m.rotation.set(Math.random() * 3, Math.random() * 3, 0); this.scene.add(m);
    this.list.push({ m, v: v.clone(), spin: new THREE.Vector3((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30), cal, bounces: 0, rest: false, r: SHELL[cal] ? SHELL[cal][0] : 0.005 });
    if (this.list.length > 40) { const o = this.list.shift(); this.scene.remove(o.m); }
  }
  update(dt) {
    for (const s of this.list) {
      if (s.rest) continue;
      const m = s.m, p = m.position;
      s.v.y -= 9.8 * dt;
      const nx = p.x + s.v.x * dt, nz = p.z + s.v.z * dt;
      if (blocksMove(this.map.at(Math.floor(nx / CELL), Math.floor(p.z / CELL))) && p.y < 1.2) s.v.x *= -0.4; else p.x = nx;
      if (blocksMove(this.map.at(Math.floor(p.x / CELL), Math.floor(nz / CELL))) && p.y < 1.2) s.v.z *= -0.4; else p.z = nz;
      p.y += s.v.y * dt;
      m.rotation.x += s.spin.x * dt; m.rotation.y += s.spin.y * dt; m.rotation.z += s.spin.z * dt;
      if (p.y < s.r) {
        p.y = s.r;
        if (Math.abs(s.v.y) > 0.6 && s.bounces < 3) { this.onBounce(s.cal, p); s.bounces++; }
        s.v.y *= -0.35; s.v.x *= 0.55; s.v.z *= 0.55; s.spin.multiplyScalar(0.5);
        if (Math.abs(s.v.y) < 0.25 && Math.hypot(s.v.x, s.v.z) < 0.15) { s.rest = true; m.rotation.x = 0; m.rotation.z = 0; }
      }
    }
  }
  dispose() { for (const g of Object.values(this.geo)) g.dispose(); this.brass.dispose(); this.hull.dispose(); }
}
