// 敌人 AI：巡逻 → 起疑 → 交火 → 追击 → 搜索
import { ENEMY_TYPES, WEAPONS, ITEMS, FLINCH, ENEMY_AIM } from '../data.js';
import { CELL, findPath, hasLOS, roomAt } from './map.js';
import { moveCircle } from './physics.js';
import { Soldier } from './soldier.js';
import { makeItem, makeGrid, autoAdd, rollTable, armorHit } from '../inventory.js';

const R = 0.36;
let EID = 0;

export class Enemy {
  constructor(raid, type, x, z, theme = 'solstice', squadId = 0) {
    this.id = ++EID; this.raid = raid; this.type = type; this.T = ENEMY_TYPES[type];
    this.squadId = squadId;
    this.name = (theme === 'matrix' && this.T.matrixName) || this.T.name;
    this.x = x; this.z = z; this.yaw = Math.random() * Math.PI * 2;
    this.hp = this.T.hp; this.maxHp = this.T.hp;
    this.W = WEAPONS[this.T.weapon]; this.mag = this.W.mag;
    this.armor = this.T.armor ? makeItem(this.T.armor) : null;
    this.helmet = this.T.helmet && Math.random() < (this.T.helmetChance ?? 1) ? makeItem(this.T.helmet) : null;
    this.state = 'patrol'; this.path = null; this.wait = Math.random() * 3;
    this.aware = 0; this.react = 0; this.fireT = 0; this.burst = 0; this.reloadT = 0;
    this.lastSeen = null; this.searchT = 0; this.strafe = 0; this.strafeT = 0; this.walk = 0; this.dead = false; this.hitFlash = 0; this.stagger = 0;
    this.m = new Soldier(type, this.T.weapon, theme, raid.soldierGeometry); this.crouch = false; this.px = x; this.pz = z; this.hitDir = [0, 0];
    this.home = { x, z }; this.homeRoom = roomAt(raid.map, x, z);
    this.m.root.position.set(x, 0, z); this.m.root.rotation.y = this.yaw;
    raid.scene.add(this.m.root);
  }

  get eyeY() { return 1.68; }

  alertSquad(x, z) {
    if (!this.squadId) return;
    for (const mate of this.raid.enemies) {
      if (mate !== this && !mate.dead && mate.squadId === this.squadId && mate.state !== 'engage') {
        mate.hearNoise(x, z, true, false);
      }
    }
  }

  hearNoise(x, z, loud, throughWall = false) {
    if (this.dead || this.state === 'engage') return;
    if (throughWall && Math.hypot(x - this.home.x, z - this.home.z) > 24) return;
    const tx = throughWall ? x + (Math.random() - 0.5) * 3.6 : x;
    const tz = throughWall ? z + (Math.random() - 0.5) * 3.6 : z;
    this.state = 'investigate'; this.lastSeen = { x: tx, z: tz }; this.path = null;
    this.aware = Math.max(this.aware, throughWall ? 0.25 : (loud ? 0.5 : 0.3));
  }

  damage(dmg, head, fromX, fromZ, pen = 1) {
    if (this.dead) return { killed: false, dmg: 0 };
    let d = armorHit(head ? this.helmet : this.armor, dmg * (head ? 2.2 : 1), pen);
    this.hp -= d; this.hitFlash = 0.12;
    // 子弹方向（从射手指向自己），换到敌人局部坐标交给受击动画
    const hx = this.x - fromX, hz = this.z - fromZ, hl = Math.hypot(hx, hz) || 1, c = Math.cos(this.yaw), s = Math.sin(this.yaw);
    this.hitDir = [hx / hl, hz / hl]; this.m.hit((hx * c - hz * s) / hl, (hx * s + hz * c) / hl, head);
    // 被打立刻进入交火
    this.state = 'engage'; this.aware = 1; this.react = Math.min(this.react, 0.25); this.lastSeen = { x: fromX, z: fromZ };
    this.alertSquad(fromX, fromZ);
    if (this.hp <= 0) { this.die(); return { killed: true, dmg: d }; }
    return { killed: false, dmg: d };
  }

  die() {
    this.dead = true;
    this.m.die(this.hitDir[0], this.hitDir[1], this.raid.map); // 布娃娃倒地
    // 尸体变成可搜索的容器
    const g = makeGrid(6, 5);
    const w = makeItem(this.T.weapon); w.mag = this.mag; autoAdd(g, w);
    if (this.armor) autoAdd(g, this.armor);
    if (this.helmet) autoAdd(g, this.helmet);
    for (const it of rollTable(this.T.loot, 1 + Math.floor(Math.random() * 3))) autoAdd(g, it);
    this.raid.addBody(this, g);
  }

  canSee(p) {
    const dx = p.x - this.x, dz = p.z - this.z, d = Math.hypot(dx, dz);
    if (d > 34) return 0;
    const ang = Math.atan2(dx, dz); let da = Math.abs(((ang - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
    if (da > 1.15 && d > 4) return 0;
    if (!hasLOS(this.raid.map, this.x, this.z, p.x, p.z)) return 0;
    let v = d < 6 ? 3 : d < 15 ? 1.4 : d < 28 ? 0.75 : 0.4;
    if (p.crouch) v *= 0.6; if (p.sprinting) v *= 1.3;
    return v;
  }

  goTo(x, z) {
    const p = findPath(this.raid.map, Math.floor(this.x / CELL), Math.floor(this.z / CELL), Math.floor(x / CELL), Math.floor(z / CELL));
    this.path = p && p.length ? p : null;
  }

  followPath(dt, speed) {
    if (!this.path || !this.path.length) return true;
    const [tx, tz] = this.path[0];
    const dx = tx - this.x, dz = tz - this.z, d = Math.hypot(dx, dz);
    if (d < 0.35) { this.path.shift(); return !this.path.length; }
    const s = Math.min(d, speed * dt);
    const ox = this.x, oz = this.z;
    moveCircle(this.raid.map, this, dx / d * s, dz / d * s, R);
    this.turnTo(Math.atan2(dx, dz), dt * 6);
    this.walk += Math.hypot(this.x - ox, this.z - oz) * 3.2;
    if (Math.hypot(this.x - ox, this.z - oz) < s * 0.2) { this.stuck = (this.stuck || 0) + dt; if (this.stuck > 0.8) { this.path = null; this.stuck = 0; return true; } } else this.stuck = 0;
    return false;
  }

  turnTo(a, k) { let d = ((a - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI; this.yaw += d * Math.min(1, k); }

  update(dt) {
    if (this.dead) { this.m.update(dt, null); return; }
    const raid = this.raid, P = raid.player;
    const vis = P.dead ? 0 : this.canSee(P);
    if (vis) { this.aware = Math.min(1.2, this.aware + vis * dt * (this.state === 'engage' ? 3 : 1)); }
    else this.aware = Math.max(0, this.aware - dt * 0.12);

    if (vis && this.aware >= 1) {
      if (this.state !== 'engage') { this.react = this.T.react * (0.8 + Math.random() * 0.5); raid.alert(this); this.alertSquad(P.x, P.z); }
      this.state = 'engage'; this.lastSeen = { x: P.x, z: P.z }; this.searchT = 0;
    } else if (this.state === 'engage' && !vis) { this.state = 'chase'; this.path = null; }
    else if (vis && this.aware > 0.35 && (this.state === 'patrol')) { this.state = 'investigate'; this.lastSeen = { x: P.x, z: P.z }; this.path = null; }

    let moving = false;
    switch (this.state) {
      case 'patrol': {
        if (this.wait > 0) { this.wait -= dt; break; }
        if (!this.path) {
          const rooms = raid.map.rooms;
          const near = rooms.filter(rm => Math.hypot((rm.x + rm.w / 2) * CELL - this.home.x, (rm.y + rm.h / 2) * CELL - this.home.z) < 22);
          const r = (this.homeRoom && (Math.random() < 0.75 || !near.length)) ? this.homeRoom : (near.length ? near[Math.floor(Math.random() * near.length)] : rooms[0]);
          if (r) this.goTo((r.x + 1 + Math.random() * Math.max(1, r.w - 2)) * CELL, (r.y + 1 + Math.random() * Math.max(1, r.h - 2)) * CELL);
          if (!this.path) this.wait = 1;
        }
        if (this.followPath(dt, 1.5)) { this.path = null; this.wait = 2 + Math.random() * 4; }
        moving = true; break;
      }
      case 'investigate': case 'chase': {
        if (!this.path && this.lastSeen) this.goTo(this.lastSeen.x, this.lastSeen.z);
        const done = this.followPath(dt, this.state === 'chase' ? 3.4 : 2.2);
        moving = true;
        if (done) {
          this.searchT += dt; this.yaw += dt * 1.6;
          if (this.searchT > 5) { this.state = 'patrol'; this.path = null; this.searchT = 0; this.lastSeen = null; }
        }
        break;
      }
      case 'engage': {
        const dx = P.x - this.x, dz = P.z - this.z, d = Math.hypot(dx, dz);
        this.turnTo(Math.atan2(dx, dz), dt * 10);
        // 侧移：边打边走
        this.strafeT -= dt; if (this.strafeT <= 0) { this.strafeT = 0.8 + Math.random() * 1.6; this.strafe = Math.random() < 0.35 ? 0 : (Math.random() < 0.5 ? -1 : 1); }
        const want = this.W.range * 0.5;
        let fx = 0, fz = 0;
        if (d > want) { fx += dx / d; fz += dz / d; } else if (d < 4) { fx -= dx / d; fz -= dz / d; }
        fx += -dz / d * this.strafe * 0.8; fz += dx / d * this.strafe * 0.8;
        if (fx || fz) { const ox = this.x, oz = this.z; moveCircle(raid.map, this, fx * 1.9 * dt, fz * 1.9 * dt, R); this.walk += Math.hypot(this.x - ox, this.z - oz) * 3.2; moving = true; }
        this.shoot(dt, d);
        break;
      }
    }

    // 动画（程序动画见 soldier.js）
    if (this.stagger > 0) { this.stagger -= dt; this.react = Math.max(this.react, FLINCH.pause); }
    // 远距离交火且站定时有时蹲下
    if (this.state === 'engage') { this.crouchT = (this.crouchT || 0) - dt; if (this.crouchT <= 0) { this.crouchT = 2 + Math.random() * 3; this.crouch = !moving && Math.hypot(P.x - this.x, P.z - this.z) > 12 && Math.random() < 0.5; } } else this.crouch = false;
    if (moving) this.crouch = false;
    const vx = dt > 0 ? (this.x - this.px) / dt : 0, vz = dt > 0 ? (this.z - this.pz) / dt : 0; this.px = this.x; this.pz = this.z;
    this.m.root.position.set(this.x, 0, this.z); this.m.root.rotation.y = this.yaw;
    const ed = Math.hypot(this.x - P.x, this.z - P.z);
    const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw);
    const visMesh = ed < 44 && (ed < 5 || (this.x - P.x) * fx + (this.z - P.z) * fz > -2.5);
    this.m.root.visible = visMesh;
    if (visMesh) {
      const pitch = this.state === 'engage' ? Math.atan2(P.eye - 0.2 - (1.45 - 0.3 * this.m.ck), ed) : 0;
      this.m.update(dt, { vx, vz, yaw: this.yaw, aim: this.state === 'engage' || this.state === 'chase', crouch: this.crouch, pitch, reloadP: this.reloadT > 0 ? 1 - this.reloadT / (this.W.reload * 1.2) : null });
    }
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) this.m.flash.visible = false; }

    // 脚步声
    if (moving && Math.floor(this.walk / Math.PI) !== this.lastStep) { this.lastStep = Math.floor(this.walk / Math.PI); raid.enemyStep(this); }
  }

  shoot(dt, dist) {
    const P = this.raid.player, A = ENEMY_AIM, now = this.raid.elapsed;
    if (now - (this.aimSeen || -9) > 0.5) this.aimT = 0; // 视线断开过：重新瞄准
    this.aimSeen = now; this.aimT = (this.aimT || 0) + dt;
    if (this.reloadT > 0) { this.reloadT -= dt; if (this.reloadT <= 0) this.mag = this.W.mag; return; }
    if (this.react > 0) { this.react -= dt; return; }
    this.fireT -= dt; if (this.fireT > 0) return;
    if (dist > this.W.range * 1.4) return;
    if (this.mag <= 0) { this.reloadT = this.W.reload * 1.2; return; }
    // 点射节奏
    const interval = 60 / this.W.rpm;
    if (this.burst <= 0) { this.burst = this.W.auto ? 3 + Math.floor(Math.random() * 4) : 1; this.burstI = 0; }
    this.burst--; this.mag--;
    this.fireT = this.burst > 0 ? interval * 1.15 : interval + 0.35 + Math.random() * 0.5;
    this.m.flash.visible = true; this.flashT = 0.05;
    const rf = dist < A.near ? A.nearBonus : Math.max(A.minFar, Math.pow(Math.max(0, 1 - dist / this.W.range), A.falloff));
    const settle = A.start + (1 - A.start) * Math.min(1, this.aimT / A.settle);
    let p = this.T.acc * rf * settle * Math.pow(A.burstDecay, this.burstI++ || 0);
    if (P.sprinting) p *= A.sprint; else if (P.moving) p *= A.moving; if (P.crouch) p *= A.crouch;
    const hit = Math.random() < Math.min(A.cap, p);
    this.raid.enemyFire(this, hit, dist);
  }
}
