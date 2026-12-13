// 一局游戏：移动、射击、搜刮、撤离
import * as THREE from 'three';
import { ITEMS, WEAPONS, LOOT_TABLES, RAID_TIME, RARITY } from '../data.js';
import { generate, CELL, N, WALL_H, rayGrid, hasLOS, roomAt } from './map.js';
import { buildScene } from './render.js';
import { moveCircle, rayBox } from './physics.js';
import { Enemy } from './enemy.js';
import { keys, mouse, pressed } from '../input.js';
import { makeGrid, rollLoot, countAmmo, takeAmmo, def, itemValue, gridValue, removeItem, autoAdd, makeItem } from '../inventory.js';
import { bagGrid } from '../profile.js';
import * as SFX from '../audio.js';

const EYE = 1.62, EYE_C = 1.08, R = 0.34;

export class Raid {
  constructor(app) {
    this.app = app; this.hud = app.hud; this.lo = app.profile.loadout;
    this.seed = (Math.random() * 1e9) | 0;
    this.map = generate(this.seed);
    this.objs = buildScene(this.map, app.renderer); this.scene = this.objs.scene;
    this.camera = new THREE.PerspectiveCamera(74, innerWidth / innerHeight, 0.05, 120);
    this.scene.add(this.camera);
    this.baseFov = 74;

    const sp = this.map.spawn;
    this.player = { x: (sp.x + 0.5) * CELL, z: (sp.y + 0.5) * CELL, yaw: Math.random() * 6.28, pitch: 0, hp: 100, stamina: 100, crouch: false, sprinting: false, moving: false, dead: false, bob: 0, eye: EYE };
    this.timeLeft = RAID_TIME; this.elapsed = 0;
    this.kills = 0; this.dmgDealt = 0; this.shots = 0; this.hits = 0; this.killList = [];
    this.active = this.lo.primary ? 'primary' : 'sidearm';
    this.fireT = 0; this.reloadT = 0; this.reloadDur = 1; this.healT = 0; this.healDur = 1; this.healItem = null;
    this.recoil = 0; this.recoilYaw = 0; this.bloom = 0; this.ads = false; this.adsK = 0; this.kick = 0;
    this.extractT = 0; this.effects = []; this.loot = null; this.searchT = 0; this.ended = false;

    // 容器
    this.containers = this.map.containers.map(c => ({ ...c, wx: (c.x + 0.5) * CELL, wz: (c.y + 0.5) * CELL, name: LOOT_TABLES[c.kind].name, grid: null, opened: false }));
    this.bodies = []; this.piles = [];

    // 敌人
    this.enemies = [];
    const far = this.map.floorCells.filter(c => this.map.at(c.x, c.y) === 0 && Math.hypot((c.x + 0.5) * CELL - this.player.x, (c.y + 0.5) * CELL - this.player.z) > 26);
    const count = 11;
    for (let i = 0; i < count && far.length; i++) {
      const c = far.splice(Math.floor(Math.random() * far.length), 1)[0];
      const room = roomAt(this.map, (c.x + 0.5) * CELL, (c.y + 0.5) * CELL);
      let type = Math.random() < 0.55 ? 'guard' : 'merc';
      if (room && (room.type === 'vault' || room.type === 'security' || room.type === 'suite') && Math.random() < 0.7) type = 'elite';
      this.enemies.push(new Enemy(this, type, (c.x + 0.5) * CELL, (c.y + 0.5) * CELL));
    }

    this.buildViewmodel();
    this.hud.bakeMap(this.map);
    const act = this.map.extracts.filter(e => e.active).map(e => e.name).join(' / ');
    this.hud.banner(`<span>至日酒店 · 47F · 本局开放撤离点</span><b>${act}</b>`, 'big', 5);
    this.spotT = 0;
  }

  // ---------- 工具 ----------
  itemName(it) { return ITEMS[it.key].name; }
  grids() { const g = [this.lo.pockets]; const b = bagGrid(this.lo.backpack); if (b) g.push(b); return g; }
  curWeapon() { const it = this.lo[this.active]; return it ? { item: it, W: WEAPONS[ITEMS[it.key].weapon], slot: this.active } : null; }
  reserve() { const w = this.curWeapon(); return w ? countAmmo(this.grids(), w.W.caliber) : 0; }
  carriedValue() { let v = 0; for (const g of [...this.grids(), this.lo.secure]) v += gridValue(g); return v; }
  zoneName() { const r = roomAt(this.map, this.player.x, this.player.z); return r ? r.name : '走廊'; }
  spreadNow() {
    const w = this.curWeapon(); if (!w) return 0;
    const P = this.player;
    let s = w.W.spread * (1 - this.adsK * 0.7) + this.bloom;
    if (P.moving) s *= this.ads ? 1.4 : 1.9; if (P.sprinting) s *= 2.6; if (P.crouch) s *= 0.75;
    return s;
  }
  noise(x, z, radius, loud) {
    for (const e of this.enemies) { if (e.dead) continue; const d = Math.hypot(e.x - x, e.z - z); if (d < radius && (d < radius * 0.55 || hasLOS(this.map, e.x, e.z, x, z))) e.hearNoise(x, z, loud); }
  }
  alert(src) { this.noise(src.x, src.z, 14, false); }

  // ---------- 第一人称枪模 ----------
  buildViewmodel() {
    if (this.vm) this.camera.remove(this.vm);
    const w = this.curWeapon(); const g = new THREE.Group(); this.vm = g;
    if (!w) { this.camera.add(g); return; }
    const k = ITEMS[w.item.key].weapon;
    const len = { p9: 0.26, vesper: 0.48, halcyon: 0.7, breaker: 0.72, marrow: 0.86 }[k];
    const m = c => new THREE.MeshLambertMaterial({ color: c });
    const add = (w_, h, d, c, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w_, h, d), m(c)); b.position.set(x, y, z); g.add(b); return b; };
    add(0.06, 0.09, len, 0x1d1c1b, 0, 0, -len / 2);
    add(0.05, 0.13, 0.07, 0x262422, 0, -0.1, -0.04);
    if (k !== 'p9') { add(0.05, 0.07, 0.22, 0x2b2622, 0, -0.01, 0.12); add(0.045, 0.14, 0.06, 0x111, 0, -0.11, -len * 0.42); }
    if (k === 'halcyon' || k === 'marrow') add(0.04, 0.05, 0.16, 0x0d0d0d, 0, 0.075, -len * 0.45);
    if (k === 'marrow') add(0.05, 0.05, 0.05, 0x55a0ff, 0, 0.075, -len * 0.37);
    add(0.02, 0.02, 0.06, 0xc79a4a, 0, 0.055, -len + 0.03);
    // 手
    add(0.07, 0.07, 0.2, 0xb88a6a, 0.02, -0.11, 0.05);
    if (k !== 'p9') add(0.07, 0.06, 0.18, 0xb88a6a, -0.02, -0.07, -len * 0.62);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffd38a })); fl.position.set(0, 0, -len - 0.05); fl.visible = false; g.add(fl);
    const pl = new THREE.PointLight(0xffb060, 0, 6); pl.position.copy(fl.position); g.add(pl);
    this.vmFlash = fl; this.vmLight = pl; this.vmLen = len;
    this.camera.add(g);
    this.fireT = 0.25;
  }

  onGearChanged() {
    if (!this.lo[this.active]) this.active = this.lo.primary ? 'primary' : 'sidearm';
    this.reloadT = 0; this.buildViewmodel();
  }

  switchTo(slot) {
    if (slot === this.active || !this.lo[slot]) return;
    this.active = slot; this.reloadT = 0; this.cancelHeal(); this.buildViewmodel(); SFX.click();
  }

  // ---------- 主循环 ----------
  update(dt, inputOn) {
    if (this.ended) return;
    const P = this.player;
    this.elapsed += dt; this.timeLeft -= dt;
    if (this.timeLeft <= 0) { this.finish('mia'); return; }

    if (inputOn && !P.dead) this.controls(dt); else { P.moving = false; P.sprinting = false; this.ads = false; }
    this.adsK += ((this.ads ? 1 : 0) - this.adsK) * Math.min(1, dt * 12);
    this.bloom = Math.max(0, this.bloom - dt * 0.09);
    const rr = Math.min(1, dt * 7); const back = this.recoil * rr; this.recoil -= back; P.pitch -= back * 0.55; // 后坐力部分回正
    this.kick *= Math.max(0, 1 - dt * 14);

    for (const e of this.enemies) e.update(dt);
    this.updateSpotting(dt);
    this.updateInteract(inputOn);
    this.updateSearch(dt);
    this.updateHeal(dt);
    this.updateExtract(dt);
    this.updateEffects(dt);
    this.updateCamera(dt);
    this.hud.update(this, dt);
  }

  controls(dt) {
    const P = this.player;
    const sens = 0.0022 * (this.app.settings.sens || 1) * (1 - this.adsK * 0.45) / (this.adsK > 0.5 && this.curWeapon()?.W.zoom > 2 ? 2.2 : 1);
    P.yaw -= mouse.dx * sens; P.pitch -= mouse.dy * sens; P.pitch = Math.max(-1.45, Math.min(1.45, P.pitch));

    if (pressed.has('KeyC') || pressed.has('ControlLeft')) P.crouch = !P.crouch;
    if (pressed.has('Digit1')) this.switchTo('primary');
    if (pressed.has('Digit2')) this.switchTo('sidearm');
    if (pressed.has('KeyR')) this.startReload();
    if (pressed.has('Digit4')) this.startHeal();

    let fx = 0, fz = 0;
    if (keys.has('KeyW')) fz -= 1; if (keys.has('KeyS')) fz += 1; if (keys.has('KeyA')) fx -= 1; if (keys.has('KeyD')) fx += 1;
    const len = Math.hypot(fx, fz);
    P.moving = len > 0;
    const wantSprint = keys.has('ShiftLeft') && fz < 0 && P.stamina > 3 && !this.ads && this.healT <= 0;
    P.sprinting = wantSprint && P.moving; if (P.sprinting) P.crouch = false;
    P.stamina = Math.max(0, Math.min(100, P.stamina + (P.sprinting ? -17 : 11) * dt));
    let speed = P.sprinting ? 6.1 : P.crouch ? 1.9 : 3.7; if (this.ads) speed *= 0.62; if (this.healT > 0) speed *= 0.5;
    if (len) {
      fx /= len; fz /= len;
      const s = Math.sin(P.yaw), c = Math.cos(P.yaw);
      const wx = fx * c + fz * s, wz = -fx * s + fz * c;
      moveCircle(this.map, P, wx * speed * dt, wz * speed * dt, R);
      const prevB = P.bob; P.bob += speed * dt * 1.9;
      if (Math.floor(prevB / Math.PI) !== Math.floor(P.bob / Math.PI)) { SFX.step(0, 0); if (P.sprinting) this.noise(P.x, P.z, 10); else if (!P.crouch) this.noise(P.x, P.z, 4.5); }
    }
    P.eye += ((P.crouch ? EYE_C : EYE) - P.eye) * Math.min(1, dt * 10);

    this.ads = mouse.right && !P.sprinting && this.reloadT <= 0;
    const w = this.curWeapon();
    if (w) {
      this.fireT -= dt;
      if (this.reloadT > 0) { this.reloadT -= dt; if (this.reloadT <= 0) this.finishReload(); }
      const trig = w.W.auto ? mouse.down : mouse.pressed;
      if (trig && this.fireT <= 0 && this.reloadT <= 0 && !P.sprinting) {
        if (this.healT > 0) this.cancelHeal();
        if (w.item.mag > 0) this.fire(w);
        else if (mouse.pressed) { SFX.click(); this.fireT = 0.25; if (this.reserve() > 0) this.startReload(); else this.hud.banner('<b>没有子弹了</b>', 'warn', 1.4); }
      }
    }
    if (pressed.has('KeyM')) { this.bigMap = !this.bigMap; this.hud.toggleBig(this.bigMap); }
  }

  startReload() {
    const w = this.curWeapon(); if (!w || this.reloadT > 0) return;
    if (w.item.mag >= w.W.mag) return;
    if (this.reserve() <= 0) { this.hud.banner('<b>背包里没有对应弹药</b>', 'warn', 1.4); return; }
    this.cancelHeal(); this.reloadDur = this.reloadT = w.W.reload; SFX.reload();
  }
  finishReload() {
    const w = this.curWeapon(); if (!w) return;
    const n = takeAmmo(this.grids(), w.W.caliber, w.W.mag - w.item.mag); w.item.mag += n; this.app.refreshLoot();
  }

  fire(w) {
    const P = this.player, W = w.W;
    this.fireT = 60 / W.rpm; w.item.mag--; this.shots++;
    SFX.shot(W.sound); this.noise(P.x, P.z, 52, true);
    this.vmFlash.visible = true; this.vmLight.intensity = 14; this.flashT = 0.045;
    this.kick = 1;
    const kickA = W.recoil * (1 - this.adsK * 0.35) * (P.crouch ? 0.8 : 1);
    P.pitch += kickA; this.recoil += kickA * 0.75; P.yaw += (Math.random() - 0.5) * kickA * 0.6;
    this.bloom = Math.min(0.05, this.bloom + W.spread * 0.35);

    const cam = this.camera; cam.updateMatrixWorld();
    const o = new THREE.Vector3(); cam.getWorldPosition(o);
    const spread = this.spreadNow();
    let anyHit = null;
    for (let p = 0; p < W.pellets; p++) {
      const dir = new THREE.Vector3((Math.random() - 0.5) * 2 * spread, (Math.random() - 0.5) * 2 * spread, -1).normalize().applyQuaternion(cam.quaternion);
      const res = this.trace(o, dir, W.range * 1.6);
      if (res.enemy) {
        const fall = Math.max(0.45, 1 - Math.max(0, res.t - W.range * 0.6) / W.range);
        const r = res.enemy.damage(W.dmg * fall * (0.92 + Math.random() * 0.16), res.head, P.x, P.z);
        this.dmgDealt += r.dmg; this.hits++;
        SFX.hit(res.head); this.spark(res.point, res.head ? 0xffc247 : 0xff5533);
        if (r.killed) { anyHit = 'kill'; this.onKill(res.enemy, res.head, w); } else if (anyHit !== 'kill') anyHit = res.head ? 'head' : 'body';
      } else this.spark(res.point, 0xffd9a0, true);
      if (p === 0) this.tracer(o.clone().add(new THREE.Vector3(0, -0.06, 0)), res.point, 0xffd9a0);
    }
    if (anyHit) this.hud.hitmark(anyHit);
  }

  trace(o, d, maxD) {
    let t = maxD;
    const hl = Math.hypot(d.x, d.z);
    if (hl > 1e-4) t = Math.min(t, rayGrid(this.map, o.x, o.z, d.x / hl, d.z / hl, maxD * hl) / hl);
    if (d.y < 0) t = Math.min(t, o.y / -d.y); else if (d.y > 0) t = Math.min(t, (WALL_H - o.y) / d.y);
    let enemy = null, head = false;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const tb = rayBox(o.x, o.y, o.z, d.x, d.y, d.z, e.x - 0.3, 0, e.z - 0.3, e.x + 0.3, 1.58, e.z + 0.3);
      const th = rayBox(o.x, o.y, o.z, d.x, d.y, d.z, e.x - 0.17, 1.58, e.z - 0.17, e.x + 0.17, 1.98, e.z + 0.17);
      if (th >= 0 && th < t) { t = th; enemy = e; head = true; }
      if (tb >= 0 && tb < t) { t = tb; enemy = e; head = false; }
    }
    return { t, enemy, head, point: o.clone().addScaledVector(d, t) };
  }

  onKill(e, head, w) {
    this.kills++; this.killList.push(e.T.name);
    this.hud.feed(`<span class="you">你</span> <i>${ITEMS[w.item.key].short}</i> ${head ? '<b class="hs">爆头</b>' : ''} <span class="foe">${e.T.name}</span>`, 'me');
  }

  enemyFire(e, hit, dist) {
    const P = this.player;
    const ang = Math.atan2(e.x - P.x, e.z - P.z) - P.yaw; // 相对朝向
    SFX.shot(e.W.sound, Math.sin(-ang) * -0.9, dist);
    this.noise(e.x, e.z, 20, false);
    const from = new THREE.Vector3(e.x + Math.sin(e.yaw) * 0.9, 1.4, e.z + Math.cos(e.yaw) * 0.9);
    const to = new THREE.Vector3(P.x, P.eye - 0.3, P.z);
    if (!hit) { to.x += (Math.random() - 0.5) * 2.4; to.y += (Math.random() - 0.4) * 1.2; to.z += (Math.random() - 0.5) * 2.4; }
    this.tracer(from, to, 0xff8855);
    if (!hit || P.dead) return;
    let dmg = e.W.dmg * (0.85 + Math.random() * 0.25) * (e.W.pellets > 1 ? 3 : 1);
    const head = Math.random() < 0.1;
    if (head) dmg *= 1.8;
    const ar = this.lo.armor;
    if (ar && !head && ar.dur > 0) { const A = ITEMS[ar.key].armor; const cut = dmg * A.cut * Math.min(1, 0.4 + ar.dur / A.dur); dmg -= cut; ar.dur = Math.max(0, ar.dur - cut * 0.4); }
    P.hp -= dmg; SFX.hurt(); this.cancelHeal();
    this.hud.damageFrom(-Math.atan2(e.x - P.x, e.z - P.z) + P.yaw + Math.PI);
    P.pitch += 0.02; P.yaw += (Math.random() - 0.5) * 0.03;
    if (P.hp <= 0) { P.dead = true; this.killer = e; this.finish('dead'); }
  }

  enemyStep(e) { const P = this.player; const d = Math.hypot(e.x - P.x, e.z - P.z); if (d < 16) SFX.step(d * 2.2, Math.sin(-(Math.atan2(e.x - P.x, e.z - P.z) - P.yaw)) * -0.8); }

  updateSpotting(dt) {
    this.spotT -= dt;
    for (const e of this.enemies) if (e.spotted > 0) e.spotted -= dt;
    if (this.spotT > 0) return; this.spotT = 0.2;
    const P = this.player;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const dx = e.x - P.x, dz = e.z - P.z, d = Math.hypot(dx, dz);
      if (d > 45) continue;
      const fwd = Math.atan2(-Math.sin(P.yaw), -Math.cos(P.yaw)), a = Math.atan2(dx, dz);
      const da = Math.abs(((a - fwd + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      if (da < 0.9 && hasLOS(this.map, P.x, P.z, e.x, e.z)) e.spotted = 2.5;
    }
  }

  // ---------- 交互 ----------
  interactables() { return [...this.containers.map(c => ({ c, x: c.wx, z: c.wz })), ...this.bodies.map(c => ({ c, x: c.wx, z: c.wz })), ...this.piles.map(c => ({ c, x: c.wx, z: c.wz }))]; }
  updateInteract(inputOn) {
    const P = this.player;
    if (this.loot) { this.hud.prompt(''); return; }
    let best = null, bs = 1e9;
    const fwd = Math.atan2(-Math.sin(P.yaw), -Math.cos(P.yaw));
    for (const it of this.interactables()) {
      const dx = it.x - P.x, dz = it.z - P.z, d = Math.hypot(dx, dz);
      if (d > 2.5) continue;
      const da = Math.abs(((Math.atan2(dx, dz) - fwd + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      if (da > 0.95 && d > 1.2) continue;
      const s = d + da * 1.5; if (s < bs) { bs = s; best = it.c; }
    }
    this.focus = best;
    if (best && !P.dead) {
      const verb = best.kind === 'body' ? '搜索尸体' : best.kind === 'pile' ? '查看' : best.opened ? '打开' : '搜索';
      this.hud.prompt(`<kbd>F</kbd> ${verb} <b>${best.name}</b>`);
      if (inputOn && pressed.has('KeyF')) this.openContainer(best);
    } else this.hud.prompt('');
    if (inputOn && pressed.has('Tab')) this.app.openLoot(null);
  }

  openContainer(c) {
    if (!c.grid) {
      c.grid = rollLoot(c.kind);
      for (const e of c.grid.items) e.item.hidden = true;
    }
    if (!c.opened) { c.opened = true; if (c.marker) c.marker.material.color.setHex(0x6a6058); }
    this.cancelHeal(); this.ads = false;
    this.loot = c; this.searchT = 0; SFX.rustle();
    this.app.openLoot(c);
  }
  closeLoot() { this.loot = null; }

  updateSearch(dt) {
    const c = this.loot; if (!c || !c.grid) { this.app.lootProgress(null); return; }
    const hid = c.grid.items.find(e => e.item.hidden);
    if (!hid) { this.app.lootProgress(null); return; }
    const base = c.kind === 'body' ? 0.55 : c.kind === 'pile' ? 0.1 : LOOT_TABLES[c.kind].search;
    const need = base * (0.55 + ITEMS[hid.item.key].rarity * 0.38);
    this.searchT += dt;
    this.app.lootProgress(this.searchT / need);
    if (this.searchT >= need) {
      hid.item.hidden = false; this.searchT = 0; SFX.found(ITEMS[hid.item.key].rarity);
      if (ITEMS[hid.item.key].rarity >= 3) this.hud.banner(`<span>${RARITY[ITEMS[hid.item.key].rarity].name}物品</span><b style="color:${RARITY[ITEMS[hid.item.key].rarity].color}">${ITEMS[hid.item.key].name}</b>`, 'loot', 2.2);
      this.app.refreshLoot();
    }
  }

  addBody(e, grid) {
    for (const en of grid.items) en.item.hidden = true;
    this.bodies.push({ kind: 'body', name: e.T.name, wx: e.x, wz: e.z, grid, opened: false });
  }
  dropItem(item) {
    const P = this.player;
    let pile = this.piles.find(p => Math.hypot(p.wx - P.x, p.wz - P.z) < 1.5);
    if (!pile) {
      pile = { kind: 'pile', name: '地上的物品', wx: P.x + -Math.sin(P.yaw) * 0.8, wz: P.z + -Math.cos(P.yaw) * 0.8, grid: makeGrid(8, 6), opened: true };
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.2, 0.4), new THREE.MeshLambertMaterial({ color: 0x5a4a3a })); m.position.set(pile.wx, 0.1, pile.wz); this.scene.add(m);
      this.piles.push(pile);
    }
    if (!autoAdd(pile.grid, item)) { pile.grid.w += 2; autoAdd(pile.grid, item); }
    return pile;
  }

  // ---------- 治疗 ----------
  findMed() {
    const P = this.player; let best = null;
    for (const g of this.grids()) for (const e of g.items) { const d = ITEMS[e.item.key]; if (d.type !== 'med') continue; const score = (100 - P.hp > 45 ? d.heal : -Math.abs(d.heal - (100 - P.hp))) ; if (!best || score > best.s) best = { s: score, item: e.item, grid: g }; }
    return best;
  }
  startHeal(item, grid) {
    if (this.healT > 0) return;
    if (this.player.hp >= 100) { this.hud.banner('<b>生命值已满</b>', 'warn', 1.2); return; }
    if (!item) { const m = this.findMed(); if (!m) { this.hud.banner('<b>没有医疗物品</b>', 'warn', 1.4); return; } item = m.item; grid = m.grid; }
    this.reloadT = 0; this.healItem = { item, grid }; this.healDur = this.healT = ITEMS[item.key].time;
    this.hud.banner(`<span>正在使用</span><b>${ITEMS[item.key].name}</b>`, '', this.healDur);
  }
  cancelHeal() { if (this.healT > 0) { this.healT = 0; this.healItem = null; } }
  updateHeal(dt) {
    if (this.healT <= 0) return;
    this.healT -= dt;
    if (this.healT <= 0 && this.healItem) {
      const d = ITEMS[this.healItem.item.key];
      this.player.hp = Math.min(100, this.player.hp + d.heal); if (d.stamina) this.player.stamina = 100;
      removeItem(this.healItem.grid, this.healItem.item); this.healItem = null; this.app.refreshLoot(); SFX.beep(660, 0.12);
    }
  }

  // ---------- 撤离 ----------
  updateExtract(dt) {
    const P = this.player; let inZone = null;
    for (const e of this.map.extracts) { if (!e.active) continue; if (Math.hypot(e.x * CELL - P.x, e.y * CELL - P.z) < 2.5) inZone = e; }
    const T = 8;
    if (inZone && !P.dead) {
      const before = Math.ceil(T - this.extractT); this.extractT += dt; const after = Math.ceil(T - this.extractT);
      if (after !== before) SFX.beep(after <= 3 ? 1100 : 880, 0.07);
      this.hud.extract(inZone.name, Math.max(0, T - this.extractT), T);
      if (this.extractT >= T) { this.extractName = inZone.name; this.finish('extract'); }
    } else { if (this.extractT > 0) this.hud.extract(null); this.extractT = 0; }
    for (const e of this.map.extracts) if (e.ring) { e.ring.material.opacity = 0.55 + Math.sin(this.elapsed * 3) * 0.3; }
  }

  finish(result) {
    if (this.ended) return; this.ended = true;
    this.hud.extract(null); this.hud.prompt('');
    this.app.endRaid({ result, kills: this.kills, killList: this.killList, killer: this.killer ? this.killer.T.name : null, time: this.elapsed, value: this.carriedValue(), dmg: Math.round(this.dmgDealt), acc: this.shots ? this.hits / this.shots : 0, extractName: this.extractName });
  }

  // ---------- 特效 ----------
  tracer(a, b, color) {
    const d = b.clone().sub(a), len = d.length(); if (len < 0.5) return;
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, Math.min(len, 6)), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.position.copy(a).addScaledVector(d, 0.5 * Math.min(1, 6 / len) + (len > 6 ? (len - 6) / len * 0.5 : 0)); m.lookAt(b);
    m.position.copy(a.clone().lerp(b, 0.55));
    this.scene.add(m); this.effects.push({ m, life: 0.06, t: 0.06 });
  }
  spark(p, color, wall) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(wall ? 0.05 : 0.08, 5, 4), new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.position.copy(p); this.scene.add(m); this.effects.push({ m, life: 0.12, t: 0.12, grow: true });
    if (wall) { const dec = new THREE.Mesh(new THREE.SphereGeometry(0.035, 4, 3), new THREE.MeshBasicMaterial({ color: 0x140c08 })); dec.position.copy(p); this.scene.add(dec); this.effects.push({ m: dec, life: 8, t: 8 }); }
  }
  updateEffects(dt) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const f = this.effects[i]; f.t -= dt;
      if (f.grow) f.m.scale.setScalar(1 + (1 - f.t / f.life) * 2);
      if (f.m.material.transparent) f.m.material.opacity = Math.max(0, f.t / f.life);
      if (f.t <= 0) { this.scene.remove(f.m); f.m.geometry.dispose(); f.m.material.dispose(); this.effects.splice(i, 1); }
    }
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) { this.vmFlash.visible = false; this.vmLight.intensity = 0; } }
    for (const c of this.containers) if (c.marker) c.marker.rotation.y += dt * 2;
  }

  updateCamera(dt) {
    const P = this.player, cam = this.camera;
    const bobA = P.moving ? (P.sprinting ? 0.06 : 0.03) : 0;
    cam.position.set(P.x, P.eye + Math.abs(Math.sin(P.bob)) * bobA, P.z);
    cam.rotation.order = 'YXZ'; cam.rotation.set(P.pitch, P.yaw, 0);
    const w = this.curWeapon();
    const zoom = w ? w.W.zoom : 1;
    const fov = this.baseFov / (1 + (zoom - 1) * this.adsK);
    if (Math.abs(cam.fov - fov) > 0.01) { cam.fov = fov; cam.updateProjectionMatrix(); }
    if (this.vm) {
      const sway = P.moving ? Math.sin(P.bob) * 0.012 : 0;
      const hip = [0.17, -0.19, -0.38], ads = [0, -0.075, -0.3];
      const k = this.adsK;
      let y = hip[1] * (1 - k) + ads[1] * k + Math.abs(sway) * 0.6 - (this.reloadT > 0 ? 0.12 : 0) - (this.healT > 0 ? 0.3 : 0) - (P.sprinting ? 0.05 : 0);
      this.vm.position.set(hip[0] * (1 - k) + ads[0] * k + sway, y, hip[2] * (1 - k) + ads[2] * k + this.kick * 0.05);
      this.vm.rotation.set(this.kick * 0.08 + (this.reloadT > 0 ? -0.4 : 0), P.sprinting ? 0.5 : 0, P.sprinting ? 0.25 : 0);
      this.vm.visible = !(k > 0.9 && zoom > 2);
    }
  }

  // 调试用：把玩家传送到某处
  teleport(x, z, yaw) { this.player.x = x; this.player.z = z; if (yaw != null) this.player.yaw = yaw; }

  dispose() {
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); } });
  }
}
