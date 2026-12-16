// 一局游戏：移动、射击、搜刮、撤离
import * as THREE from 'three';
import { ITEMS, WEAPONS, LOOT_TABLES, RAID_TIME, RARITY, RECOIL_PATTERN, RECOIL_RECOVER, FLINCH, MAPS, ARMOR } from '../data.js';
import { generate, CELL, N, WALL_H, rayGrid, rayWalls, hasLOS, roomAt } from './map.js';
import { buildScene, lightPool } from './render.js';
import { tickLook } from './look.js';
import { qOf } from '../quality.js';
import { Viewmodel } from './viewmodel.js';
import { Particles, Decals, Shells } from './fx.js';
import { moveCircle, rayBox } from './physics.js';
import { Enemy } from './enemy.js';
import { keys, mouse, pressed } from '../input.js';
import { makeGrid, rollLoot, def, itemValue, gridValue, removeItem, autoAdd, makeItem, wstats, armorHit, pickAmmo, takeAmmoKey, countAmmoKey, ammoKeys } from '../inventory.js';
import { bagGrid, carryGrids } from '../profile.js';
import * as SFX from '../audio.js';
import * as Music from '../music.js';

const EYE = 1.62, EYE_C = 1.08, R = 0.34;

export class Raid {
  constructor(app, mapId = 'solstice') {
    this.app = app; this.hud = app.hud; this.lo = app.profile.loadout; this.mapId = mapId;
    const MDEF = MAPS[mapId] || MAPS.solstice;
    this.seed = (Math.random() * 1e9) | 0;
    this.map = generate(this.seed, mapId);
    this.objs = buildScene(this.map, app.renderer); this.scene = this.objs.scene;
    this.setLights(qOf(app.settings).lights);
    this.camera = new THREE.PerspectiveCamera(74, innerWidth / innerHeight, 0.05, 120);
    this.scene.add(this.camera);
    this.baseFov = 74;
    // 枪模单独一层（见 viewmodel.js）：先画世界再清深度画枪，枪不会插进墙里
    this.vmx = new Viewmodel(app.renderer); this.vmx.setTheme(mapId); this.vmCam = this.vmx.cam;
    // 特效：硝烟/尘土/血雾（普通混合）、火花（叠加发光）、弹孔、抛壳
    this.puffs = new Particles(this.scene, 360, false); this.glow = new Particles(this.scene, 220, true);
    this.decals = new Decals(this.scene);
    this.shells = new Shells(this.scene, this.map, (cal, p) => { const r = this.rel(p.x, p.z); SFX.tinkle(cal, r.dist, r.pan); });
    this.mLight = new THREE.PointLight(0xffb060, 0, 9, 2); this.scene.add(this.mLight); // 枪口火光照亮周围（常驻、平时亮度为 0，避免着色器重编译）
    this.shake = 0; this.sched = []; this.relPrev = 0;

    const sp = this.map.spawn;
    this.player = { x: (sp.x + 0.5) * CELL, z: (sp.y + 0.5) * CELL, yaw: Math.random() * 6.28, pitch: 0, hp: 100, stamina: 100, crouch: false, sprinting: false, moving: false, dead: false, bob: 0, eye: EYE };
    this.timeLeft = RAID_TIME; this.elapsed = 0;
    this.kills = 0; this.dmgDealt = 0; this.shots = 0; this.hits = 0; this.killList = [];
    this.active = this.firstSlot();
    this.fireT = 0; this.reloadT = 0; this.reloadDur = 1; this.healT = 0; this.healDur = 1; this.healItem = null;
    this.recAcc = 0; this.sprayN = 0; this.lastShot = -9; this.bloom = 0; this.ads = false; this.adsK = 0; this.mdx = 0; this.mdy = 0; this.reloadEmpty = false;
    this.combatHoldT = 0; this.musicState = 'calm';
    this.extractT = 0; this.effects = []; this.loot = null; this.searchT = 0; this.ended = false;

    // 容器
    this.containers = this.map.containers.map(c => ({ ...c, wx: (c.x + 0.5) * CELL, wz: (c.y + 0.5) * CELL, name: LOOT_TABLES[c.kind].name, grid: null, opened: false }));
    this.bodies = []; this.piles = [];

    // 敌人：16m 无直视视线安全半径；50% 核心区交叉枪线 + 2 撤离守卫 + 3人保安协同小队 + 外围巡逻
    this.soldierGeometry=new Map();
    this.enemies = [];
    const far = this.map.floorCells.filter(c => {
      if (this.map.at(c.x, c.y) !== 0) return false;
      const wx = (c.x + 0.5) * CELL, wz = (c.y + 0.5) * CELL;
      return Math.hypot(wx - this.player.x, wz - this.player.z) > 16 && !hasLOS(this.map, this.player.x, this.player.z, wx, wz);
    });
    const actEx = this.map.extracts.filter(e => e.active);
    const coreCells = [], extractCells = [], otherCells = [];
    for (const c of far) {
      const wx = (c.x + 0.5) * CELL, wz = (c.y + 0.5) * CELL;
      const room = roomAt(this.map, wx, wz);
      if (room && room.tier === 'core') coreCells.push({ c, wx, wz, room });
      else if (actEx.some(e => { const d = Math.hypot(e.x * CELL - wx, e.y * CELL - wz); return d >= 6 && d <= 13; })) extractCells.push({ c, wx, wz, room });
      else otherCells.push({ c, wx, wz, room });
    }
    const count = MDEF.enemies || 14;
    const spawnEnemy = (item, { forceElite = false, forceType = null, squadId = 0 } = {}) => {
      const { wx, wz, room } = item;
      let type = forceType || (Math.random() < (mapId === 'matrix' ? 0.35 : 0.55) ? 'guard' : 'merc');
      if (!forceType && (forceElite || (room && ((room.type === 'vault' && Math.random() < 0.65) || (room.tier === 'core' && Math.random() < 0.45) || (['security', 'suite'].includes(room.type) && Math.random() < 0.35))))) type = 'elite';
      this.enemies.push(new Enemy(this, type, wx, wz, mapId, squadId));
    };
    const pickSpaced = (pool, minPref = 5) => {
      let bestIdx = Math.floor(Math.random() * pool.length), bestScore = -1;
      for (let t = 0; t < Math.min(14, pool.length); t++) {
        const idx = Math.floor(Math.random() * pool.length), cand = pool[idx];
        let minD = 99; for (const e of this.enemies) minD = Math.min(minD, Math.hypot(e.x - cand.wx, e.z - cand.wz));
        const score = minD >= minPref ? minPref + minD * 0.1 : minD;
        if (score > bestScore) { bestScore = score; bestIdx = idx; }
      }
      return pool.splice(bestIdx, 1)[0];
    };
    const coreTarget = Math.min(coreCells.length, Math.round(count * 0.5));
    for (let i = 0; i < coreTarget && coreCells.length; i++) {
      spawnEnemy(pickSpaced(coreCells, 7), { forceElite: i === 0 });
    }
    for (const ex of actEx) {
      if (this.enemies.length >= count) break;
      const nearEx = extractCells.filter(it => Math.hypot(ex.x * CELL - it.wx, ex.y * CELL - it.wz) <= 13);
      if (nearEx.length) {
        const pick = nearEx[Math.floor(Math.random() * nearEx.length)];
        extractCells.splice(extractCells.indexOf(pick), 1);
        spawnEnemy(pick);
      }
    }
    // 3 人保安协同小队：找一处有 2 个邻近站位（2.5..6.5m）的外围/中区格子
    if (this.enemies.length + 3 <= count && otherCells.length >= 3) {
      let anchorIdx = -1, mates = null;
      for (let t = 0; t < Math.min(30, otherCells.length); t++) {
        const idx = Math.floor(Math.random() * otherCells.length), a = otherCells[idx];
        const near = otherCells.filter((b, j) => j !== idx && Math.hypot(b.wx - a.wx, b.wz - a.wz) >= 2.4 && Math.hypot(b.wx - a.wx, b.wz - a.wz) <= 6.5);
        if (near.length >= 2) { anchorIdx = idx; mates = near.slice(0, 2); break; }
      }
      if (anchorIdx >= 0) {
        const anchor = otherCells[anchorIdx];
        for (const it of [anchor, ...mates]) {
          const i = otherCells.indexOf(it);
          if (i >= 0) otherCells.splice(i, 1);
          spawnEnemy(it, { forceType: 'guard', squadId: 1 });
        }
      }
    }
    const restPool = [...otherCells, ...extractCells, ...coreCells];
    while (this.enemies.length < count && restPool.length) {
      spawnEnemy(pickSpaced(restPool, 5));
    }

    this.buildViewmodel();
    this.hud.bakeMap(this.map);
    const act = this.map.extracts.filter(e => e.active).map(e => e.name).join(' / ');
    this.hud.banner(`<span>${MDEF.name} · 本局开放撤离点</span><b>${act}</b>`, 'big', 5);
    this.spotT = 0;
  }

  // ---------- 工具 ----------
  // 同时点亮的灯数（画质档位）；灯少时用天光补一点亮度
  setLights(n) {
    if (this.pool) this.pool.dispose();
    this.pool = lightPool(this.scene, this.objs.anchors, n); this.objs.hemi.intensity = this.objs.hemiBase * (1 + Math.max(0, 6 - n) * 0.04); // 灯少时环境光略补一点
    if (this.player) this.pool.update(this.player.x, this.player.z);
  }
  // 某点相对玩家的距离和左右声像
  rel(x, z) { const P = this.player, ang = Math.atan2(x - P.x, z - P.z) - P.yaw; return { dist: Math.hypot(x - P.x, z - P.z), pan: Math.sin(-ang) * -0.9 }; }
  later(t, fn) { this.sched.push({ t, fn }); }
  itemName(it) { return ITEMS[it.key].name; }
  grids() { return carryGrids(this.lo); }
  firstSlot() { return ['primary', 'primary2', 'sidearm'].find(s => this.lo[s]) || 'sidearm'; }
  curWeapon() { const it = this.lo[this.active]; return it ? { item: it, W: wstats(it), slot: this.active } : null; }
  // 备弹：下次换弹会装的那种子弹还剩多少
  reserve() { const w = this.curWeapon(); if (!w) return 0; const k = w.item.ammoNext || pickAmmo(this.grids(), w.item); return k ? countAmmoKey(this.grids(), k) : 0; }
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
    for (const e of this.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.x - x, e.z - z);
      if (d >= radius) continue;
      if (hasLOS(this.map, e.x, e.z, x, z)) e.hearNoise(x, z, loud, false);
      else if (radius > 5 && d < Math.min(radius * 0.38, loud ? 14 : 8)) e.hearNoise(x, z, loud, true);
    }
  }
  alert(src) { this.noise(src.x, src.z, 10, false); }

  // ---------- 第一人称枪模 ----------
  buildViewmodel() {
    const w = this.curWeapon();
    this.vmx.set(w ? ITEMS[w.item.key].weapon : null, w ? w.item.mods : null);
    this.vm = this.vmx.gun ? this.vmx.root : null;
    this.fireT = w ? w.W.draw : 0.25; // 举枪过程中不能开火
    if (w) SFX.foley('draw');
  }

  // 先画世界，再画枪模（带瞄准镜时先渲染镜内画面）

  onGearChanged() {
    if (!this.lo[this.active]) this.active = this.firstSlot();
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

    this.mdx = this.mdy = 0;
    if (inputOn && !P.dead) this.controls(dt); else { P.moving = false; P.sprinting = false; this.ads = false; }
    const cw = this.curWeapon();
    this.adsK = Math.max(0, Math.min(1, this.adsK + (this.ads ? 1 : -1) * dt / (cw ? cw.W.adsTime : 0.25)));
    this.bloom = Math.max(0, this.bloom - dt * 0.09);
    // 混合式后坐力：停火后把一部分上跳自动拉回来
    if (this.elapsed - this.lastShot > 0.09 && this.recAcc > 0) { const back = this.recAcc * Math.min(1, dt * RECOIL_RECOVER); this.recAcc -= back; P.pitch -= back; }

    for (const e of this.enemies) e.update(dt);
    this.updateSpotting(dt);
    this.updateInteract(inputOn);
    this.updateSearch(dt);
    this.updateHeal(dt);
    this.updateExtract(dt);
    this.updateEffects(dt);
    this.updateCamera(dt);
    this.hud.update(this, dt);
    Music.setRaidTime(this.elapsed);
    if (this.combatHoldT > 0) this.combatHoldT = Math.max(0, this.combatHoldT - dt);
    let mState = 'calm';
    if (this.extractT > 0) mState = 'extract';
    else if (this.elapsed - this.lastShot < 4.5 || this.combatHoldT > 0 || this.enemies.some(e => !e.dead && e.state === 'engage')) mState = 'combat';
    else if (this.enemies.some(e => !e.dead && (e.state === 'investigate' || e.aware > 0.2))) mState = 'alert';
    if (mState !== this.musicState) { this.musicState = mState; Music.setState(mState); }
  }

  controls(dt) {
    const P = this.player;
    const sens = 0.0022 * (this.app.settings.sens || 1) * (1 - this.adsK * 0.45) / (this.adsK > 0.5 && this.curWeapon()?.W.scope ? this.curWeapon().W.scope * 0.55 : 1);
    P.yaw -= mouse.dx * sens; P.pitch -= mouse.dy * sens; P.pitch = Math.max(-1.45, Math.min(1.45, P.pitch));
    if (mouse.dy > 0) this.recAcc = Math.max(0, this.recAcc - mouse.dy * sens); // 玩家自己压枪时不再重复回正
    this.mdx = mouse.dx; this.mdy = mouse.dy;

    if (pressed.has('KeyC') || pressed.has('ControlLeft')) P.crouch = !P.crouch;
    if (pressed.has('Digit1')) this.switchTo('primary');
    if (pressed.has('Digit2')) this.switchTo('primary2');
    if (pressed.has('Digit3')) this.switchTo('sidearm');
    if (pressed.has('KeyR')) this.startReload();
    if (pressed.has('KeyT')) this.cycleAmmo();
    if (pressed.has('Digit4')) this.startHeal();

    let fx = 0, fz = 0;
    if (keys.has('KeyW')) fz -= 1; if (keys.has('KeyS')) fz += 1; if (keys.has('KeyA')) fx -= 1; if (keys.has('KeyD')) fx += 1;
    const len = Math.hypot(fx, fz);
    P.moving = len > 0;
    const shift = keys.has('ShiftLeft') || keys.has('ShiftRight');
    const wantSprint = shift && fz < 0 && !P.exhausted && P.stamina > 0.5 && !this.ads && this.healT <= 0;
    P.sprinting = wantSprint && P.moving;
    if (P.sprinting) {
      P.crouch = false;
      P.stamina = Math.max(0, P.stamina - 17 * dt);
      P.staminaDelay = 0.65;
      if (P.stamina <= 0.5) P.exhausted = true;
    } else {
      if ((P.staminaDelay || 0) > 0) P.staminaDelay -= dt;
      else P.stamina = Math.min(100, P.stamina + 14 * dt);
      if (P.exhausted && P.stamina >= 22) P.exhausted = false;
    }
    let speed = P.sprinting ? 6.1 : P.crouch ? 1.9 : 3.7; if (this.ads) speed *= 0.62; if (this.healT > 0) speed *= 0.5;
    if (len) {
      fx /= len; fz /= len;
      const s = Math.sin(P.yaw), c = Math.cos(P.yaw);
      const wx = fx * c + fz * s, wz = -fx * s + fz * c;
      moveCircle(this.map, P, wx * speed * dt, wz * speed * dt, R);
      const prevB = P.bob; P.bob += speed * dt * 1.9;
      if (Math.floor(prevB / Math.PI) !== Math.floor(P.bob / Math.PI)) { SFX.step(0, 0); if (P.sprinting) this.noise(P.x, P.z, 9, false); else if (!P.crouch) this.noise(P.x, P.z, 4, false); }
    }
    P.eye += ((P.crouch ? EYE_C : EYE) - P.eye) * Math.min(1, dt * 10);

    this.ads = mouse.right && !P.sprinting && this.reloadT <= 0;
    const w = this.curWeapon();
    if (w) {
      this.fireT -= dt;
      if (this.reloadT > 0) { this.reloadT -= dt; this.reloadFoley(); if (this.reloadT <= 0) this.finishReload(); }
      const trig = w.W.auto ? mouse.down : mouse.pressed;
      if (trig && this.fireT <= 0 && this.reloadT <= 0 && !P.sprinting) {
        if (this.healT > 0) this.cancelHeal();
        if (w.item.mag > 0) this.fire(w);
        else if (mouse.pressed) { SFX.click(); this.fireT = 0.25; if (this.reserve() > 0) this.startReload(); else this.hud.banner('<b>没有子弹了</b>', 'warn', 1.4); }
      }
    }
    if (pressed.has('KeyM')) { this.bigMap = !this.bigMap; this.hud.toggleBig(this.bigMap); }
  }

  // T：换弹种（身上有的同口径子弹之间轮换），然后换弹
  cycleAmmo() {
    const w = this.curWeapon(); if (!w || this.reloadT > 0) return;
    const have = ammoKeys(w.W.caliber).filter(k => countAmmoKey(this.grids(), k) > 0);
    const cur = w.item.ammoNext || w.item.ammo, others = have.filter(k => k !== cur);
    if (!others.length) { this.hud.banner('<b>没有其他弹种</b>', 'warn', 1.2); return; }
    const next = have[(have.indexOf(cur) + 1) % have.length] || others[0];
    w.item.ammoNext = next === w.item.ammo ? null : next;
    this.hud.banner(`<span>切换弹种</span><b>${ITEMS[next].name}</b>`, '', 1.2);
    this.startReload(true);
  }
  startReload(force = false) {
    const w = this.curWeapon(); if (!w || this.reloadT > 0) return;
    if (w.item.mag >= w.W.mag && !(force && w.item.ammoNext)) return;
    if (this.reserve() <= 0) { this.hud.banner('<b>背包里没有对应弹药</b>', 'warn', 1.4); return; }
    this.reloadEmpty = w.item.mag === 0;
    this.cancelHeal(); this.reloadDur = this.reloadT = this.reloadEmpty ? w.W.reloadEmpty : w.W.reload; this.relPrev = 0; SFX.reload();
  }
  // 换弹各个时间点的机械声，时间点和 viewmodel.js 里的换弹动作对齐
  reloadFoley() {
    const w = this.curWeapon(); if (!w) return;
    const p = 1 - this.reloadT / this.reloadDur, a = this.relPrev; this.relPrev = p;
    const at = (x, k) => { if (a < x && p >= x) SFX.foley(k); };
    if (w.W.caliber === '12g') { for (let i = 0; i < 4; i++) at(0.2 + i * 0.17, 'shellIn'); if (this.reloadEmpty) { at(0.86, 'pumpBack'); at(0.93, 'pumpFwd'); } return; }
    at(0.22, 'magOut'); at(0.58, 'magIn'); at(0.64, 'slap');
    if (this.reloadEmpty) { at(0.82, 'bolt'); }
  }
  finishReload() {
    const w = this.curWeapon(); if (!w) return;
    const gs = this.grids(), key = w.item.ammoNext || pickAmmo(gs, w.item); w.item.ammoNext = null;
    if (!key) return;
    if (key !== w.item.ammo) {
      // 换了弹种：枪里剩下的子弹退回身上
      if (w.item.mag > 0) { const r = makeItem(w.item.ammo); r.qty = w.item.mag; if (!gs.some(g => autoAdd(g, r))) this.dropItem(r); }
      w.item.mag = 0; w.item.ammo = key;
    }
    const n = takeAmmoKey(gs, key, w.W.mag - w.item.mag); w.item.mag += n; this.app.refreshLoot();
  }

  fire(w) {
    const P = this.player, W = w.W;
    this.fireT = 60 / W.rpm; w.item.mag--; this.shots++;
    SFX.shot(W.sound, 0, W.noise < 0.7 ? 16 : 0); this.noise(P.x, P.z, 30 * W.noise, W.noise >= 0.7);
    // 混合式后坐力：连射前 8 发按固定规律上跳（可以练习压枪），之后加随机左右偏移；一部分上跳停火后自动回正
    if (this.elapsed - this.lastShot > 60 / W.rpm * 1.6 + 0.12) this.sprayN = 0;
    const i = this.sprayN++, PAT = RECOIL_PATTERN, n = PAT.v.length;
    const kickA = W.recoil * (1 - this.adsK * 0.3) * (P.crouch ? 0.8 : 1) * (i < n ? PAT.v[i] : PAT.v[n - 1]) * (0.93 + Math.random() * 0.14);
    const side = i < n ? PAT.h[i] : (Math.random() - 0.5) * 2 * W.recoilH;
    P.pitch += kickA; P.yaw -= kickA * side; this.recAcc += kickA * W.ret; this.lastShot = this.elapsed;
    this.vmx.fire(this.adsK);
    this.muzzleFx(W);
    this.bloom = Math.min(0.05, this.bloom + W.spread * 0.35);

    const cam = this.camera; cam.updateMatrixWorld();
    const o = new THREE.Vector3(); cam.getWorldPosition(o);
    const spread = this.spreadNow();
    const pen = W.pen || (W.caliber === '556' || W.caliber === '762' ? 2 : 1);
    let anyHit = null;
    for (let p = 0; p < W.pellets; p++) {
      const dir = new THREE.Vector3((Math.random() - 0.5) * 2 * spread, (Math.random() - 0.5) * 2 * spread, -1).normalize().applyQuaternion(cam.quaternion);
      const res = this.trace(o, dir, W.range * 1.6, pen);
      if (res.penPoint) {
        this.puffs.burst(res.penPoint, res.penNormal, 4, 0.08, 0.25);
        if (p === 0) SFX.woodHit(Math.hypot(res.penPoint.x - P.x, res.penPoint.z - P.z), 0);
      }
      if (res.enemy) {
        const fall = Math.max(0.45, 1 - Math.max(0, res.t - W.range * 0.6) / W.range) * (res.penMul || 1);
        const r = res.enemy.damage(W.dmg * fall * (0.92 + Math.random() * 0.16), res.head, P.x, P.z, W.pen);
        this.dmgDealt += r.dmg; this.hits++;
        if (p === 0 || Math.random() < 0.3) { SFX.hit(res.head); SFX.impact('flesh'); }
        this.blood(res.point, dir, res.head); res.enemy.stagger = res.head ? FLINCH.head : FLINCH.body;
        if (r.killed) { anyHit = 'kill'; this.onKill(res.enemy, res.head, w); } else if (anyHit !== 'kill') anyHit = res.head ? 'head' : 'body';
      } else {
        this.impactFx(res.point, res.normal, p === 0 || Math.random() < 0.35);
        if (p === 0) {
          const dHit = Math.hypot(res.point.x - P.x, res.point.z - P.z);
          if (res.cover === 'hard') { this.glow.burst(res.point, res.normal, 4, 0.12, 0.18, 0xffcc66); SFX.ricochet(dHit, 0); }
          else if (res.cover === 'soft') SFX.woodHit(dHit, 0);
        }
      }
      if (p === 0) this.tracer(o.clone().add(new THREE.Vector3(0, -0.06, 0)), res.point, 0xffd9a0);
    }
    if (anyHit) this.hud.hitmark(anyHit);
  }

  coverTrace(o, d, maxD, minT = 0) {
    let best = maxD, hitBox = null;
    for (const b of this.map.colliders) {
      const t = rayBox(o.x, o.y, o.z, d.x, d.y, d.z, b.x0, 0, b.z0, b.x1, b.y1, b.z1);
      if (t >= minT && t < best) { best = t; hitBox = b; }
    }
    if (!hitBox) return null;
    const p = o.clone().addScaledVector(d, best);
    const dx0 = Math.abs(p.x - hitBox.x0), dx1 = Math.abs(p.x - hitBox.x1);
    const dz0 = Math.abs(p.z - hitBox.z0), dz1 = Math.abs(p.z - hitBox.z1);
    const dy1 = Math.abs(p.y - hitBox.y1);
    const m = Math.min(dx0, dx1, dz0, dz1, dy1);
    const normal = m === dy1 ? new THREE.Vector3(0, 1, 0) : m === dx0 ? new THREE.Vector3(-1, 0, 0) : m === dx1 ? new THREE.Vector3(1, 0, 0) : m === dz0 ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 0, 1);
    return { t: best, box: hitBox, point: p, normal };
  }

  trace(o, d, maxD, pen = 1) {
    let t = maxD;
    const hl = Math.hypot(d.x, d.z);
    if (hl > 1e-4) t = Math.min(t, rayWalls(this.map, o.x, o.z, d.x / hl, d.z / hl, maxD * hl) / hl);
    if (d.y < 0) t = Math.min(t, o.y / -d.y); else if (d.y > 0) {
      const hall = this.map.rooms[0], base = (WALL_H - o.y) / d.y;
      if (roomAt(this.map, o.x + d.x * base, o.z + d.z * base) === hall) {
        const edge = (coord, dir, start, size) => Math.abs(dir) < 1e-8 ? Infinity : ((start + (dir > 0 ? size : 0)) * CELL - coord) / dir;
        t = Math.min(t, (hall.ceiling - o.y) / d.y, edge(o.x, d.x, hall.x, hall.w), edge(o.z, d.z, hall.y, hall.h));
      } else t = Math.min(t, base);
    }
    let cover = null, covNormal = null, penMul = 1, penPoint = null, penNormal = null;
    const cov = this.coverTrace(o, d, t, 0);
    if (cov) {
      if (cov.box.mat === 'soft' && pen >= 2) {
        penMul = 0.4; penPoint = cov.point; penNormal = cov.normal;
        const cov2 = this.coverTrace(o, d, t, cov.t + 0.04);
        if (cov2 && cov2.box !== cov.box) { t = cov2.t; cover = cov2.box.mat; covNormal = cov2.normal; }
      } else {
        t = cov.t; cover = cov.box.mat; covNormal = cov.normal;
      }
    }
    let enemy = null, head = false;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const cy = 0.3 * e.m.ck; // 蹲下时命中框变矮
      const tb = rayBox(o.x, o.y, o.z, d.x, d.y, d.z, e.x - 0.3, 0, e.z - 0.3, e.x + 0.3, 1.58 - cy, e.z + 0.3);
      const th = rayBox(o.x, o.y, o.z, d.x, d.y, d.z, e.x - 0.17, 1.58 - cy, e.z - 0.17, e.x + 0.17, 1.98 - cy, e.z + 0.17);
      if (th >= 0 && th < t) { t = th; enemy = e; head = true; }
      if (tb >= 0 && tb < t) { t = tb; enemy = e; head = false; }
    }
    const point = o.clone().addScaledVector(d, t);
    let normal = covNormal;
    if (!normal) {
      if (point.y < 0.02) normal = new THREE.Vector3(0, 1, 0);
      else if (point.y > WALL_H - 0.02) normal = new THREE.Vector3(0, -1, 0);
      else {
        const fx = point.x / CELL - Math.round(point.x / CELL), fz = point.z / CELL - Math.round(point.z / CELL);
        normal = Math.abs(fx) < Math.abs(fz) ? new THREE.Vector3(-Math.sign(d.x), 0, 0) : new THREE.Vector3(0, 0, -Math.sign(d.z));
      }
    }
    return { t, enemy, head, point, normal, cover: enemy ? null : cover, penMul, penPoint, penNormal };
  }

  onKill(e, head, w) {
    SFX.kill(head);
    this.kills++; this.killList.push(e.name);
    this.hud.feed(`<span class="you">你</span> <i>${ITEMS[w.item.key].short}</i> ${head ? '<b class="hs">爆头</b>' : ''} <span class="foe">${e.name}</span>`, 'me');
  }

  enemyFire(e, hit, dist) {
    const P = this.player;
    const ang = Math.atan2(e.x - P.x, e.z - P.z) - P.yaw; // 相对朝向
    SFX.shot(e.W.sound, Math.sin(-ang) * -0.9, dist);
    this.noise(e.x, e.z, 11, false);
    const from = new THREE.Vector3(e.x + Math.sin(e.yaw) * 0.9, 1.4, e.z + Math.cos(e.yaw) * 0.9);
    const to = new THREE.Vector3(P.x, P.eye - 0.3, P.z);
    if (!hit) { to.x += (Math.random() - 0.5) * 2.4; to.y += (Math.random() - 0.4) * 1.2; to.z += (Math.random() - 0.5) * 2.4; }
    const path = to.clone().sub(from), len = path.length();
    const dir = path.clone().divideScalar(Math.max(len, 1e-4));
    const hl = Math.hypot(dir.x, dir.z);
    let stop = len;
    if (hl > 1e-4) stop = Math.min(stop, rayWalls(this.map, from.x, from.z, dir.x / hl, dir.z / hl, len * hl) / hl);
    const cov = this.coverTrace(from, dir, stop, 0);
    let dmgScale = 1;
    if (cov) {
      const dCov = Math.hypot(cov.point.x - P.x, cov.point.z - P.z);
      const panCov = Math.sin(-(Math.atan2(cov.point.x - P.x, cov.point.z - P.z) - P.yaw)) * -0.9;
      if (cov.box.mat === 'soft' && (e.T.pen || 1) >= 2) {
        dmgScale = 0.4;
        this.puffs.burst(cov.point, cov.normal, 4, 0.08, 0.25);
        SFX.woodHit(dCov, panCov);
      } else {
        hit = false;
        to.copy(cov.point);
        if (cov.box.mat === 'hard') { this.glow.burst(cov.point, cov.normal, 4, 0.12, 0.18, 0xffcc66); SFX.ricochet(dCov, panCov); }
        else { this.puffs.burst(cov.point, cov.normal, 4, 0.08, 0.25); SFX.woodHit(dCov, panCov); }
      }
    } else if (stop < len) {
      hit = false;
      to.copy(from).addScaledVector(dir, stop);
    }
    this.tracer(from, to, 0xff8855);
    this.flashAt(from, 0.5);
    if (!hit && dist > 4 && Math.random() < 0.55) SFX.whiz(Math.sin(-(Math.atan2(e.x - P.x, e.z - P.z) - P.yaw)) * -0.9);
    if (!hit || P.dead) return;
    let dmg = e.W.dmg * (0.85 + Math.random() * 0.25) * (e.W.pellets > 1 ? 3 : 1) * dmgScale;
    const head = Math.random() < ARMOR.headChance;
    if (head) dmg *= 1.8;
    dmg = armorHit(head ? this.lo.helmet : this.lo.armor, dmg, e.T.pen || 1);
    P.hp -= dmg; SFX.hurt(); this.cancelHeal(); this.combatHoldT = 5.0;
    this.shake = Math.min(1.2, this.shake + dmg / 30); if (dmg > 28) SFX.ring(Math.min(1, dmg / 50));
    this.hud.damageFrom(e.x, e.z, dmg);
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
    if (!c.opened) {
      c.opened = true;
      if (c.marker) c.marker.material.color.setHex(0x6a6058);
      if (c.alarm) this.triggerCoreAlarm(c);
    }
    this.cancelHeal(); this.ads = false;
    this.loot = c; this.searchT = 0; SFX.rustle();
    this.app.openLoot(c);
  }
  triggerCoreAlarm(c) {
    SFX.alarm(this.mapId);
    this.hud.alarmFlash();
    this.hud.banner('<span>安全警报触发</span><b>核心区警戒升级 · 附近守卫正在合围</b>', 'warn', 3.5);
    this.combatHoldT = Math.max(this.combatHoldT, 12.0);
    const near = this.enemies
      .filter(e => !e.dead && Math.hypot(e.x - c.wx, e.z - c.wz) < 26)
      .sort((a, b) => Math.hypot(a.x - c.wx, a.z - c.wz) - Math.hypot(b.x - c.wx, b.z - c.wz))
      .slice(0, 3);
    for (const e of near) e.hearNoise(c.wx, c.wz, true, true);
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
    this.bodies.push({ kind: 'body', name: e.name, wx: e.x, wz: e.z, grid, opened: false });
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
      if (after !== before) {
        SFX.beep(after <= 3 ? 1100 : 880, 0.07);
        if (after % 3 === 0) this.noise(P.x, P.z, 22, false);
      }
      this.hud.extract(inZone.name, Math.max(0, T - this.extractT), T);
      if (this.extractT >= T) { this.extractName = inZone.name; this.finish('extract'); }
    } else { if (this.extractT > 0) this.hud.extract(null); this.extractT = 0; }
    for (const e of this.map.extracts) if (e.ring) { e.ring.material.opacity = 0.55 + Math.sin(this.elapsed * 3) * 0.3; }
  }

  finish(result) {
    if (this.ended) return; this.ended = true;
    this.hud.extract(null); this.hud.prompt('');
    this.app.endRaid({ result, kills: this.kills, killList: this.killList, killer: this.killer ? this.killer.name : null, time: this.elapsed, value: this.carriedValue(), dmg: Math.round(this.dmgDealt), acc: this.shots ? this.hits / this.shots : 0, extractName: this.extractName });
  }

  // ---------- 特效 ----------
  // 开局预编译用：把弹孔、弹壳、曳光这些「开枪后才出现」的材质各放一个到场景里，编译完再拿走
  warmFxMeshes() {
    const ms = [new THREE.Mesh(this.decals.geo, this.decals.mat), new THREE.Mesh(this.shells.geo['9mm'], this.shells.brass), new THREE.Mesh(this.shells.geo['12g'], this.shells.hull),
      new THREE.Mesh(this.tracerGeo(), this.tracerKeep = new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }))];
    const p = this.camera.position; for (const m of ms) { m.position.set(p.x, p.y, p.z - 2); this.scene.add(m); }
    // 曳光材质留一份不释放：three 在同类材质全部释放时会删掉着色器程序，下一发又要重新编译（每次停火后第一枪卡顿）
    return () => { for (const m of ms) this.scene.remove(m); };
  }
  tracerGeo() { return this._trGeo || (this._trGeo = new THREE.BoxGeometry(0.018, 0.018, 1)); } // 共用一份几何体，长度用缩放
  tracer(a, b, color) {
    const d = b.clone().sub(a), len = d.length(); if (len < 0.5) return;
    const m = new THREE.Mesh(this.tracerGeo(), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.scale.z = Math.min(len, 6);
    m.position.copy(a).addScaledVector(d, 0.5 * Math.min(1, 6 / len) + (len > 6 ? (len - 6) / len * 0.5 : 0)); m.lookAt(b);
    m.position.copy(a.clone().lerp(b, 0.55));
    this.scene.add(m); this.effects.push({ m, life: 0.06, t: 0.06 });
  }
  // 枪口：火光、硝烟、抛壳
  muzzleFx(W) {
    const cam = this.camera, q = cam.quaternion, o = cam.getWorldPosition(new THREE.Vector3());
    const f = new THREE.Vector3(0, 0, -1).applyQuaternion(q), r = new THREE.Vector3(1, 0, 0).applyQuaternion(q), u = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
    const hip = 1 - this.adsK, len = W.caliber === '9mm' ? 0.45 : 0.75;
    const m = o.clone().addScaledVector(f, len).addScaledVector(r, 0.1 * hip).addScaledVector(u, -0.07 - 0.04 * hip);
    this.flashAt(m, 1);
    const n = W.pellets > 1 ? 6 : 3;
    for (let i = 0; i < n; i++) this.puffs.emit(m, f.clone().multiplyScalar(0.4 + Math.random() * 0.9).add(new THREE.Vector3((Math.random() - 0.5) * 0.3, 0.15 + Math.random() * 0.2, (Math.random() - 0.5) * 0.3)),
      { life: 1 + Math.random() * 0.8, s0: 0.05, s1: 0.35 + Math.random() * 0.35, c: [0.62, 0.6, 0.58], a: 0.22, grav: -0.12, drag: 1.6 });
    const eject = () => {
      const e = o.clone().addScaledVector(f, 0.3).addScaledVector(r, 0.08 + 0.05 * hip).addScaledVector(u, -0.06);
      const v = r.clone().multiplyScalar(1.6 + Math.random() * 0.8).addScaledVector(u, 1.4 + Math.random() * 0.6).addScaledVector(f, -0.3 + Math.random() * 0.4);
      this.shells.spawn(W.caliber, e, v);
    };
    if (W.caliber === '12g') { this.later(0.12, () => SFX.foley('pumpBack')); this.later(0.2, eject); this.later(0.33, () => SFX.foley('pumpFwd')); } else eject();
  }
  flashAt(p, k) { this.mLight.position.copy(p); this.mLight.intensity = 6 * k; this.mFlashT = 0.05; }
  // 子弹打在墙上：弹孔、火花、碎屑
  impactFx(p, n, sound) {
    this.decals.add(p, n, 0.06 + Math.random() * 0.03);
    const rnd = () => new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
    for (let i = 0; i < 5; i++) this.glow.emit(p, n.clone().multiplyScalar(2 + Math.random() * 2).add(rnd().multiplyScalar(3)), { life: 0.18 + Math.random() * 0.15, s0: 0.025, s1: 0.01, c: [1, 0.7, 0.35], grav: 9.8 });
    for (let i = 0; i < 3; i++) this.puffs.emit(p, n.clone().multiplyScalar(0.5 + Math.random() * 0.6).add(rnd().multiplyScalar(0.4)), { life: 0.7 + Math.random() * 0.5, s0: 0.06, s1: 0.4, c: [0.55, 0.49, 0.42], a: 0.45, grav: 0.4, drag: 2.5 });
    if (sound) { const r = this.rel(p.x, p.z); SFX.impact('wall', r.dist, r.pan); }
  }
  // 打中人：血雾
  blood(p, dir, head) {
    for (let i = 0; i < (head ? 9 : 6); i++) this.puffs.emit(p, dir.clone().multiplyScalar(0.8 + Math.random() * 1.6).add(new THREE.Vector3(Math.random() - 0.5, Math.random() * 0.6, Math.random() - 0.5)),
      { life: 0.35 + Math.random() * 0.3, s0: 0.04, s1: head ? 0.3 : 0.22, c: [0.42, 0.03, 0.02], a: 0.85, grav: 3, drag: 3 });
  }
  updateEffects(dt) {
    tickLook(dt);
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const f = this.effects[i]; f.t -= dt;
      if (f.grow) f.m.scale.setScalar(1 + (1 - f.t / f.life) * 2);
      if (f.m.material.transparent) f.m.material.opacity = Math.max(0, f.t / f.life);
      if (f.t <= 0) { this.scene.remove(f.m); if (f.m.geometry !== this._trGeo) f.m.geometry.dispose(); f.m.material.dispose(); this.effects.splice(i, 1); }
    }
    for (const c of this.containers) if (c.marker) c.marker.rotation.y += dt * 2;
    const h = this.app.renderer.domElement.height;
    this.pool.update(this.player.x, this.player.z);
    this.puffs.update(dt, h); this.glow.update(dt, h); this.shells.update(dt);
    if (this.mFlashT > 0) { this.mFlashT -= dt; if (this.mFlashT <= 0) this.mLight.intensity = 0; }
    for (let i = this.sched.length - 1; i >= 0; i--) { const s = this.sched[i]; s.t -= dt; if (s.t <= 0) { this.sched.splice(i, 1); s.fn(); } }
  }

  updateCamera(dt) {
    const P = this.player, cam = this.camera;
    const targetBobA = P.moving ? (P.sprinting ? 0.055 : 0.028) : 0;
    P.bobA = (P.bobA || 0) + (targetBobA - (P.bobA || 0)) * Math.min(1, dt * 10);
    cam.position.set(P.x, P.eye + Math.abs(Math.sin(P.bob)) * P.bobA, P.z);
    cam.rotation.order = 'YXZ'; cam.rotation.set(P.pitch, P.yaw, 0);
    if (this.shake > 0) { // 被击中时镜头抖动
      const k = this.shake * this.shake * 0.02, t = this.elapsed * 38;
      cam.rotation.x += Math.sin(t) * k; cam.rotation.y += Math.sin(t * 1.3 + 1) * k; cam.rotation.z = Math.sin(t * 0.9 + 2) * k * 1.5;
      this.shake = Math.max(0, this.shake - dt * 2.2);
    }
    const w = this.curWeapon();
    const zoom = w ? w.W.zoom : 1;
    const e = this.adsK * this.adsK * (3 - 2 * this.adsK);
    const fov = this.baseFov / (1 + (zoom - 1) * e);
    if (Math.abs(cam.fov - fov) > 0.01) { cam.fov = fov; cam.updateProjectionMatrix(); }
    if (this.vm) this.vmx.update(dt, { adsK: this.adsK, moving: P.moving, sprinting: P.sprinting, crouch: P.crouch, bob: P.bob, mdx: this.mdx, mdy: this.mdy,
      reloadP: this.reloadT > 0 ? 1 - this.reloadT / this.reloadDur : null, reloadEmpty: this.reloadEmpty, healing: this.healT > 0, empty: w && w.item.mag === 0 });
  }

  // 调试用：把玩家传送到某处
  teleport(x, z, yaw) { this.player.x = x; this.player.z = z; if (yaw != null) this.player.yaw = yaw; }

  dispose() {
    for(const enemy of this.enemies)enemy.m.skel.dispose();
    this.soldierGeometry.clear();
    this._trGeo?.dispose(); this.tracerKeep?.dispose();
    this.objs.refl.dispose(); this.vmx.dispose(); this.puffs.dispose(); this.glow.dispose(); this.decals.dispose(); this.shells.dispose();
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); } });
  }
}
