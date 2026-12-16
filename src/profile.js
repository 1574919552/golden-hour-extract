// 存档：局外仓库、资金、当前配装。存在浏览器 localStorage 里。
import { makeGrid, makeItem, autoAdd, def, baseAmmo } from './inventory.js';
import { ITEMS, WEAPONS, POCKET_GRID, SECURE_GRID } from './data.js';

const KEY = 'gh-extract-save-v1';
const STASH_W = 10, STASH_H = 30;

export function newLoadout() {
  return { primary: null, primary2: null, sidearm: null, helmet: null, armor: null, rig: null, backpack: null, pockets: makeGrid(...POCKET_GRID), secure: makeGrid(...SECURE_GRID) };
}
export const GEAR_SLOTS = ['primary', 'primary2', 'sidearm', 'helmet', 'armor', 'rig', 'backpack'];

// 背包和胸挂共用：带格子的装备
export function bagGrid(bag) {
  if (!bag) return null;
  const d = ITEMS[bag.key];
  if (!bag.grid) bag.grid = makeGrid(...d.grid);
  if (d.only) bag.grid.only = d.only;
  return bag.grid;
}
// 身上能装东西的格子，按取用顺序：胸挂、口袋、背包
export function carryGrids(lo) { return [bagGrid(lo.rig), lo.pockets, bagGrid(lo.backpack)].filter(Boolean); }

function freshProfile() {
  const p = { money: 25000, stash: makeGrid(STASH_W, STASH_H), loadout: newLoadout(), stats: { raids: 0, extracts: 0, deaths: 0, kills: 0, earned: 0, best: 0 } };
  // 新手礼包
  p.loadout.sidearm = makeItem('p9');
  p.loadout.backpack = makeItem('bag1');
  p.loadout.rig = makeItem('rig1');
  const a = makeItem('a9'); a.qty = 45; autoAdd(bagGrid(p.loadout.rig), a);
  autoAdd(bagGrid(p.loadout.rig), makeItem('band'));
  autoAdd(p.stash, makeItem('vesper'));
  const b = makeItem('a9'); autoAdd(p.stash, b);
  autoAdd(p.stash, makeItem('medkit'));
  return p;
}

let mem = null;
export function loadProfile() {
  try { const s = localStorage.getItem(KEY); if (s) { mem = JSON.parse(s); sanitize(mem); return mem; } } catch (e) { /* 存储不可用时退回内存 */ }
  if (!mem) mem = freshProfile();
  return mem;
}
export function saveProfile(p) { mem = p; try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { } }
export function resetProfile() { mem = freshProfile(); saveProfile(mem); return mem; }

function sanitize(p) {
  // 删掉数据表里已不存在的物品，防止改版后读档崩溃
  const clean = g => { if (g) g.items = g.items.filter(e => ITEMS[e.item.key]); };
  const lo = p.loadout;
  clean(p.stash); clean(lo.pockets); clean(lo.secure);
  for (const s of GEAR_SLOTS) { if (lo[s] === undefined) lo[s] = null; if (lo[s] && !ITEMS[lo[s].key]) lo[s] = null; }
  for (const s of ['backpack', 'rig']) if (lo[s]) clean(bagGrid(lo[s]));
  if (p.stash.h < STASH_H) p.stash.h = STASH_H;
  // 物品字段补全：枪的配件和弹种、护甲的耐久上限（旧存档没有这些字段）
  const fix = it => {
    const d = ITEMS[it.key];
    if (d.type === 'weapon') {
      const cal = WEAPONS[d.weapon].caliber;
      if (!it.mods || typeof it.mods !== 'object') it.mods = {};
      for (const k of Object.keys(it.mods)) { const m = it.mods[k]; if (!m || !ITEMS[m.key] || ITEMS[m.key].type !== 'mod' || !ITEMS[m.key].mod.fits.includes(it.key)) delete it.mods[k]; }
      if (!it.ammo || !ITEMS[it.ammo] || ITEMS[it.ammo].caliber !== cal) it.ammo = baseAmmo(cal);
    }
    if (d.type === 'armor') { if (!(it.max > 0)) it.max = d.armor.dur; it.dur = Math.min(it.dur, it.max); }
  };
  const all = [p.stash, lo.pockets, lo.secure, bagGrid(lo.backpack), bagGrid(lo.rig)].filter(Boolean);
  for (const g of all) for (const e of g.items) { fix(e.item); if (e.item.grid) for (const e2 of e.item.grid.items) fix(e2.item); }
  for (const s of GEAR_SLOTS) if (lo[s]) fix(lo[s]);
  // 口袋从 4 格缩到 2 格：放不下的东西挪进胸挂、背包或仓库
  if (lo.pockets.w !== POCKET_GRID[0] || lo.pockets.h !== POCKET_GRID[1]) {
    const old = lo.pockets.items.map(e => e.item); lo.pockets = makeGrid(...POCKET_GRID);
    for (const it of old) if (!autoAdd(lo.pockets, it) && !(lo.rig && autoAdd(bagGrid(lo.rig), it)) && !(lo.backpack && autoAdd(bagGrid(lo.backpack), it))) autoAdd(p.stash, it);
  }
}

// 免费保底装备：没枪时可以领
export function freeKit(p) {
  const lo = p.loadout;
  if (!lo.sidearm) lo.sidearm = makeItem('p9');
  if (!lo.rig) lo.rig = makeItem('rig1');
  const a = makeItem('a9'); a.qty = 30; if (!autoAdd(bagGrid(lo.rig), a)) autoAdd(lo.pockets, a);
  const b = makeItem('band'); if (!autoAdd(bagGrid(lo.rig), b)) autoAdd(lo.pockets, b);
}

export const slotAccepts = (slot, item) => def(item).slot === (slot === 'primary2' ? 'primary' : slot);
