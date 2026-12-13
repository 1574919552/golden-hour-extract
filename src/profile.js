// 存档：局外仓库、资金、当前配装。存在浏览器 localStorage 里。
import { makeGrid, makeItem, autoAdd, def } from './inventory.js';
import { ITEMS, POCKET_GRID, SECURE_GRID } from './data.js';

const KEY = 'gh-extract-save-v1';
const STASH_W = 10, STASH_H = 30;

export function newLoadout() {
  return { primary: null, sidearm: null, armor: null, backpack: null, pockets: makeGrid(...POCKET_GRID), secure: makeGrid(...SECURE_GRID) };
}

export function bagGrid(bag) {
  if (!bag) return null;
  if (!bag.grid) bag.grid = makeGrid(...ITEMS[bag.key].grid);
  return bag.grid;
}

function freshProfile() {
  const p = { money: 25000, stash: makeGrid(STASH_W, STASH_H), loadout: newLoadout(), stats: { raids: 0, extracts: 0, deaths: 0, kills: 0, earned: 0, best: 0 } };
  // 新手礼包
  p.loadout.sidearm = makeItem('p9');
  p.loadout.backpack = makeItem('bag1');
  const a = makeItem('a9'); a.qty = 45; autoAdd(p.loadout.pockets, a);
  autoAdd(p.loadout.pockets, makeItem('band'));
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
  clean(p.stash); clean(p.loadout.pockets); clean(p.loadout.secure);
  for (const s of ['primary', 'sidearm', 'armor', 'backpack']) if (p.loadout[s] && !ITEMS[p.loadout[s].key]) p.loadout[s] = null;
  if (p.loadout.backpack) clean(bagGrid(p.loadout.backpack));
  if (p.stash.h < STASH_H) p.stash.h = STASH_H;
}

// 免费保底装备：没枪时可以领
export function freeKit(p) {
  const lo = p.loadout;
  if (!lo.sidearm) lo.sidearm = makeItem('p9');
  const a = makeItem('a9'); a.qty = 30; autoAdd(lo.pockets, a);
  autoAdd(lo.pockets, makeItem('band'));
}

export const slotAccepts = (slot, item) => def(item).slot === slot;
