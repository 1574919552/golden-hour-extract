// 格子背包核心逻辑（与界面无关）
import { ITEMS, WEAPONS, LOOT_TABLES, ARMOR, SLUG } from './data.js';

let uidN = Date.now() % 1e6;
export const uid = () => 'i' + (uidN++).toString(36);

export function makeItem(key, extra = {}) {
  const d = ITEMS[key];
  if (!d) throw new Error('unknown item ' + key);
  const it = { id: uid(), key, rot: false };
  if (d.stack) it.qty = d.stack;
  if (d.type === 'weapon') { it.mods = {}; it.ammo = baseAmmo(WEAPONS[d.weapon].caliber); it.mag = WEAPONS[d.weapon].mag; }
  if (d.type === 'armor') { it.dur = d.armor.dur; it.max = d.armor.dur; }
  return Object.assign(it, extra);
}

export const def = it => ITEMS[it.key];
export const iw = it => (it.rot ? def(it).h : def(it).w);
export const ih = it => (it.rot ? def(it).w : def(it).h);

export function itemValue(it) {
  const d = def(it);
  let v = d.value;
  if (d.stack) v = d.value * (it.qty || 1);
  if (d.type === 'armor') v = Math.round(d.value * (0.35 + 0.65 * (it.dur / d.armor.dur)));
  if (d.type === 'weapon' && it.mods) for (const m of Object.values(it.mods)) if (m && ITEMS[m.key]) v += ITEMS[m.key].value; // 卖枪连配件一起算钱
  return Math.round(v);
}

export function makeGrid(w, h) { return { w, h, items: [] }; }

// ---------- 弹种 ----------
const AMMO_KEYS = {};
export function ammoKeys(caliber) { return AMMO_KEYS[caliber] || (AMMO_KEYS[caliber] = Object.keys(ITEMS).filter(k => ITEMS[k].type === 'ammo' && ITEMS[k].caliber === caliber)); }
export function baseAmmo(caliber) { return ammoKeys(caliber).reduce((a, k) => (!a || ITEMS[k].pen < ITEMS[a].pen ? k : a), null); }
export function countAmmoKey(grids, key) { let n = 0; for (const g of grids) for (const e of g.items) if (e.item.key === key) n += e.item.qty; return n; }
// 换弹时用哪种子弹：优先枪里现在装的那种，没有就用穿透最高的
export function pickAmmo(grids, wItem) {
  const cal = WEAPONS[ITEMS[wItem.key].weapon].caliber;
  if (wItem.ammo && ITEMS[wItem.ammo] && countAmmoKey(grids, wItem.ammo) > 0) return wItem.ammo;
  let best = null; for (const k of ammoKeys(cal)) if (countAmmoKey(grids, k) > 0 && (!best || ITEMS[k].pen > ITEMS[best].pen)) best = k;
  return best;
}
export function takeAmmoKey(grids, key, want) {
  let got = 0;
  for (const g of grids) for (const e of [...g.items]) {
    if (e.item.key !== key) continue;
    const n = Math.min(want - got, e.item.qty); e.item.qty -= n; got += n;
    if (e.item.qty <= 0) removeItem(g, e.item);
    if (got >= want) return got;
  }
  return got;
}

// ---------- 枪的实际参数：基础参数 × 配件 × 弹种 ----------
export function wstats(it) {
  const d = ITEMS[it.key], B = WEAPONS[d.weapon], W = { ...B, noise: 1, pen: 1 };
  for (const m of Object.values(it.mods || {})) {
    if (!m || !ITEMS[m.key]) continue;
    const M = ITEMS[m.key].mod;
    if (M.recoil) W.recoil *= M.recoil;
    if (M.ads) W.adsTime *= M.ads;
    if (M.noise) W.noise *= M.noise;
    if (M.reload) { W.reload *= M.reload; W.reloadEmpty *= M.reload; }
    if (M.magK) W.mag = Math.round(B.mag * M.magK);
  }
  const A = ITEMS[it.ammo] || ITEMS[baseAmmo(B.caliber)];
  if (A) {
    W.pen = A.pen; W.dmg = B.dmg * (A.dmgK || 1); W.ammoName = A.short;
    if (A.slug) { W.dmg = B.dmg * SLUG.dmgK; W.pellets = 1; W.spread = B.spread * SLUG.spreadK; }
  }
  return W;
}

// 配件效果的一行中文说明
export function modSummary(M) {
  const o = [], pc = (k, n) => `${n}${k < 1 ? '-' : '+'}${Math.round(Math.abs(1 - k) * 100)}%`;
  if (M.recoil && M.recoil !== 1) o.push(pc(M.recoil, '后坐'));
  if (M.ads && M.ads !== 1) o.push(pc(M.ads, '开镜时间'));
  if (M.magK) o.push(`弹匣×${M.magK}`);
  if (M.noise && M.noise !== 1) o.push(M.noise < 1 ? '消音' : '枪声更响');
  return o.join(' · ');
}

// ---------- 护甲结算：返回实际伤害，并扣耐久 ----------
export function armorHit(item, dmg, pen) {
  if (!item || item.dur <= 0) return dmg;
  const A = ITEMS[item.key].armor, max = item.max || A.dur;
  const pass = pen >= A.cls || Math.random() < (1 - item.dur / max) * ARMOR.worn;
  const out = pass ? dmg * ARMOR.passKeep : dmg * Math.max(ARMOR.bluntMin, ARMOR.blunt - (A.cls - pen - 1) * ARMOR.bluntStep);
  item.dur = Math.max(0, item.dur - dmg * (pass ? ARMOR.durPass : ARMOR.durBlock));
  return out;
}
// 维修：返回 { cost, newMax }；耐久满了返回 null
export function repairQuote(item) {
  const d = ITEMS[item.key], max = item.max || d.armor.dur;
  if (item.dur >= max - 0.5) return null;
  const lost = max - item.dur;
  return { cost: Math.max(100, Math.round(d.value * (lost / d.armor.dur) * ARMOR.repairCost)), newMax: Math.max(1, Math.round(max - lost * ARMOR.repairLoss)) };
}

export function fits(g, w, h, x, y, ignore) {
  if (x < 0 || y < 0 || x + w > g.w || y + h > g.h) return false;
  for (const e of g.items) {
    if (e.item === ignore) continue;
    const ew = iw(e.item), eh = ih(e.item);
    if (x < e.x + ew && x + w > e.x && y < e.y + eh && y + h > e.y) return false;
  }
  return true;
}

export function place(g, item, x, y) { g.items.push({ item, x, y }); }
export function removeItem(g, item) { const i = g.items.findIndex(e => e.item === item); if (i >= 0) g.items.splice(i, 1); return i >= 0; }
export function findEntry(g, item) { return g.items.find(e => e.item === item); }

// 找空位（会尝试旋转）
export function findSpot(g, item) {
  for (const rot of [item.rot, !item.rot]) {
    const d = def(item); const w = rot ? d.h : d.w, h = rot ? d.w : d.h;
    for (let y = 0; y <= g.h - h; y++) for (let x = 0; x <= g.w - w; x++) if (fits(g, w, h, x, y)) return { x, y, rot };
  }
  return null;
}

// 放入：先尝试叠加到同类，再找空位
export function autoAdd(g, item) {
  const d = def(item);
  if (g.only && !g.only.includes(d.type)) return false;
  if (d.stack) {
    for (const e of g.items) {
      if (e.item.key !== item.key) continue;
      const room = d.stack - e.item.qty;
      if (room <= 0) continue;
      const n = Math.min(room, item.qty);
      e.item.qty += n; item.qty -= n;
      if (item.qty <= 0) return true;
    }
  }
  const s = findSpot(g, item);
  if (!s) return false;
  item.rot = s.rot; place(g, item, s.x, s.y); return true;
}

export function gridValue(g) { return g.items.reduce((a, e) => a + itemValue(e.item), 0); }

// 从多个格子里取弹药
export function countAmmo(grids, caliber) {
  let n = 0;
  for (const g of grids) for (const e of g.items) { const d = def(e.item); if (d.type === 'ammo' && d.caliber === caliber) n += e.item.qty; }
  return n;
}
export function takeAmmo(grids, caliber, want) {
  let got = 0;
  for (const g of grids) for (const e of [...g.items]) {
    const d = def(e.item);
    if (d.type !== 'ammo' || d.caliber !== caliber) continue;
    const n = Math.min(want - got, e.item.qty);
    e.item.qty -= n; got += n;
    if (e.item.qty <= 0) removeItem(g, e.item);
    if (got >= want) return got;
  }
  return got;
}

function pickWeighted(table, rng) {
  const ks = Object.keys(table); let tot = 0; for (const k of ks) tot += table[k];
  let r = rng() * tot; for (const k of ks) { r -= table[k]; if (r <= 0) return k; } return ks[ks.length - 1];
}

export function rollLoot(kind, rng = Math.random, bonus = 0) {
  const t = LOOT_TABLES[kind];
  const g = makeGrid(t.grid[0], t.grid[1]);
  const n = t.rolls[0] + Math.floor(rng() * (t.rolls[1] - t.rolls[0] + 1 + bonus));
  for (let i = 0; i < n; i++) {
    const k = pickWeighted(t.table, rng);
    const it = makeItem(k);
    if (ITEMS[k].stack) it.qty = Math.max(1, Math.round(ITEMS[k].stack * (0.25 + rng() * 0.5)));
    if (ITEMS[k].type === 'weapon') it.mag = Math.floor(rng() * it.mag);
    if (ITEMS[k].type === 'armor') it.max = it.dur;
    if (ITEMS[k].type === 'armor') it.dur = Math.round(it.dur * (0.4 + rng() * 0.6));
    autoAdd(g, it);
  }
  return g;
}

export function rollTable(table, n, rng = Math.random) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const k = pickWeighted(table, rng); const it = makeItem(k);
    if (ITEMS[k].stack) it.qty = Math.max(1, Math.round(ITEMS[k].stack * (0.2 + rng() * 0.5)));
    out.push(it);
  }
  return out;
}
