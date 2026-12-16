// 格子背包界面：拖拽、旋转（拖动时按 R）、右键菜单、悬停说明
import { ITEMS, RARITY, WEAPONS } from '../data.js';
import { def, iw, ih, fits, place, removeItem, findEntry, itemValue, wstats, modSummary } from '../inventory.js';
import { bagGrid } from '../profile.js';
import { iconHtml } from './icons.js';

const targets = new Map(); // el -> target
let refresh = () => {}, menuProvider = () => [], toast = () => {}, install = null;
export function setGridHooks(h) { if (h.refresh) refresh = h.refresh; if (h.menu) menuProvider = h.menu; if (h.toast) toast = h.toast; if (h.install) install = h.install; }
const KIND_NAME = { muzzle: '枪口', grip: '握把', mag: '弹匣', stock: '枪托' };
const modVal = it => Object.values(it.mods || {}).reduce((a, m) => a + (m && ITEMS[m.key] ? itemValue(m) : 0), 0);
export function clearTargets() { targets.clear(); }

const fmt = n => '¥' + Math.round(n).toLocaleString('en-US');
export { fmt };

export function itemEl(item, cell) {
  const d = def(item), r = RARITY[d.rarity];
  const el = document.createElement('div');
  el.className = 'itm r' + d.rarity + (item.hidden ? ' hid' : '');
  el.style.width = `calc(${iw(item)} * var(--cell) - 2px)`; el.style.height = `calc(${ih(item)} * var(--cell) - 2px)`;
  el.style.setProperty('--rc', r.color);
  if (item.hidden) { el.innerHTML = `<span class="q">?</span>`; return el; }
  let sub = '';
  if (d.stack) sub = item.qty;
  else if (d.type === 'weapon') sub = `${item.mag}/${wstats(item).mag}`;
  else if (d.type === 'armor') sub = `${d.armor.cls}级 ${Math.ceil(item.dur)}/${Math.round(item.max || d.armor.dur)}`;
  else if ((d.type === 'backpack' || d.type === 'rig') && item.grid && item.grid.items.length) sub = item.grid.items.length + '件';
  const rotStyle = item.rot && d.w !== d.h ? ` style="left:50%;top:50%;right:auto;bottom:auto;width:calc(${d.w} * var(--cell) - .5rem);height:calc(${d.h} * var(--cell) - .5rem);transform:translate(-50%,-50%) rotate(90deg)"` : '';
  el.innerHTML = `<div class="ic"${rotStyle}>${iconHtml(item.key)}</div><b class="${item.rot ? 'rot' : ''}">${d.short}</b>${sub !== '' ? `<em>${sub}</em>` : ''}`;
  el.dataset.id = item.id;
  return el;
}

// 渲染一个格子区
export function renderGrid(host, grid, opts = {}) {
  host.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'grid' + (opts.cls ? ' ' + opts.cls : '');
  el.style.width = `calc(${grid.w} * var(--cell))`; el.style.height = `calc(${grid.h} * var(--cell))`;
  el.dataset.drop = '1';
  targets.set(el, { kind: 'grid', grid, owner: opts.owner, el, readonly: opts.readonly });
  for (const e of grid.items) {
    const ie = itemEl(e.item);
    ie.style.left = `calc(${e.x} * var(--cell) + 1px)`; ie.style.top = `calc(${e.y} * var(--cell) + 1px)`;
    if (!e.item.hidden) bindItem(ie, e.item, { kind: 'grid', grid, owner: opts.owner, readonly: opts.readonly });
    el.appendChild(ie);
  }
  host.appendChild(el);
  return el;
}

// 装备槽
export function renderSlot(host, label, getter, setter, accept, owner) {
  host.innerHTML = '';
  const el = document.createElement('div'); el.className = 'slot-box'; el.dataset.drop = '1';
  const it = getter();
  el.innerHTML = `<span class="sl-k">${label}</span>`;
  if (it) { const ie = itemEl(it); ie.classList.add('in-slot'); ie.style.width = ''; ie.style.height = ''; bindItem(ie, it, { kind: 'slot', get: getter, set: setter, owner }); el.appendChild(ie); }
  targets.set(el, { kind: 'slot', get: getter, set: setter, accept, owner, el });
  host.appendChild(el);
}

// 「吃掉」物品的放置区（例如出售）
export function registerEater(el, fn) { targets.set(el, { kind: 'eater', fn, el }); }

// ---------- 拖拽 ----------
let drag = null;
function bindItem(el, item, src) {
  el.addEventListener('pointerdown', e => {
    if (e.button !== 0 || src.readonly) return;
    e.preventDefault(); hideTip();
    const rect = el.getBoundingClientRect();
    const cellPx = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cellpx')) || rect.width / iw(item);
    drag = { item, src, el, ox: e.clientX - rect.left, oy: e.clientY - rect.top, rot0: item.rot, cellPx, moved: false, sx: e.clientX, sy: e.clientY };
  });
  el.addEventListener('contextmenu', e => { e.preventDefault(); e.stopPropagation(); hideTip(); openMenu(e.clientX, e.clientY, menuProvider(item, src)); });
  el.addEventListener('pointerenter', e => showTip(item, el));
  el.addEventListener('pointerleave', hideTip);
  el.addEventListener('dblclick', () => { hideTip(); const m = menuProvider(item, src); if (m[0]) { m[0].fn(); refresh(); } }); // 双击 = 菜单第一项（仓库里是「装备」或「放进背包」），做完要刷新界面
}

addEventListener('pointermove', e => {
  if (!drag) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 5) return;
  if (!drag.moved) {
    drag.moved = true;
    drag.ghost = itemEl(drag.item); drag.ghost.classList.add('drag-ghost'); document.body.appendChild(drag.ghost);
    drag.el.classList.add('dragging');
    const cs = drag.el.getBoundingClientRect(); drag.cellPx = cs.width / iw(drag.item);
  }
  drag.ghost.style.left = (e.clientX - drag.ox) + 'px'; drag.ghost.style.top = (e.clientY - drag.oy) + 'px';
  highlight(e);
});

addEventListener('keydown', e => {
  if (drag && drag.moved && e.code === 'KeyR') {
    const d = def(drag.item); if (d.w === d.h) return;
    drag.item.rot = !drag.item.rot;
    const g = itemEl(drag.item); g.classList.add('drag-ghost'); g.style.left = drag.ghost.style.left; g.style.top = drag.ghost.style.top; drag.ghost.replaceWith(g); drag.ghost = g;
    [drag.ox, drag.oy] = [drag.oy, drag.ox];
  }
});

function dropTarget(e, D = drag) {
  if (D.ghost) D.ghost.style.display = 'none';
  let el = document.elementFromPoint(e.clientX, e.clientY);
  if (D.ghost) D.ghost.style.display = '';
  while (el && !(el.dataset && el.dataset.drop)) el = el.parentElement;
  return el ? targets.get(el) : null;
}
function cellAt(t, e, D = drag) {
  const r = t.el.getBoundingClientRect(); const cp = r.width / t.grid.w;
  return [Math.round((e.clientX - D.ox - r.left) / cp), Math.round((e.clientY - D.oy - r.top) / cp)];
}
let hl = null;
function highlight(e) {
  if (hl) { hl.remove(); hl = null; }
  document.querySelectorAll('.sellzone.ok').forEach(s => s.classList.remove('ok'));
  const t = dropTarget(e); if (!t) return;
  if (t.kind === 'slot') { t.el.classList.toggle('ok', !!t.accept(drag.item)); return; }
  if (t.kind === 'eater') { t.el.classList.add('ok'); return; }
  const [x, y] = cellAt(t, e);
  const ok = !t.readonly && fits(t.grid, iw(drag.item), ih(drag.item), x, y, drag.item) && canEnterGrid(drag.item, t);
  hl = document.createElement('div'); hl.className = 'drop-hl ' + (ok ? 'ok' : 'no');
  hl.style.left = `calc(${x} * var(--cell))`; hl.style.top = `calc(${y} * var(--cell))`; hl.style.width = `calc(${iw(drag.item)} * var(--cell))`; hl.style.height = `calc(${ih(drag.item)} * var(--cell))`;
  t.el.appendChild(hl);
}

function canEnterGrid(item, t) {
  const d = def(item);
  if ((d.type === 'backpack' || d.type === 'rig') && item.grid && item.grid.items.length) return false; // 装了东西的背包/胸挂不能塞进格子
  if (item.grid === t.grid) return false;
  return true;
}

addEventListener('pointerup', e => {
  if (!drag) return;
  const D = drag; drag = null;
  if (hl) { hl.remove(); hl = null; }
  document.querySelectorAll('.slot-box.ok, .sellzone.ok').forEach(s => s.classList.remove('ok'));
  if (!D.moved) return;
  const t = dropTarget(e, D);
  D.ghost.remove(); D.el.classList.remove('dragging');
  const ok = t && tryMove(D.item, D.src, t, e, D);
  if (!ok) D.item.rot = D.rot0;
  refresh();
});

function detach(item, src) {
  if (src.kind === 'grid') { const en = findEntry(src.grid, item); removeItem(src.grid, item); return () => place(src.grid, item, en.x, en.y); }
  const prev = src.get(); src.set(null); return () => src.set(prev);
}

function tryMove(item, src, t, e, D) {
  if (t.readonly) return false;
  if (t.kind === 'eater') { if (t.fn(item)) { detach(item, src); return true; } return false; }
  // 配件拖到枪上：安装
  if (def(item).type === 'mod' && install) {
    let gun = null;
    if (t.kind === 'slot') gun = t.get();
    else { const [x, y] = cellAt(t, e, D); const en = t.grid.items.find(en => x >= en.x && y >= en.y && x < en.x + iw(en.item) && y < en.y + ih(en.item)); if (en) gun = en.item; }
    if (gun && def(gun).type === 'weapon') return install(item, gun, () => detach(item, src));
  }
  if (t.kind === 'slot') {
    if (!t.accept(item)) { toast('这个槽位放不下它'); return false; }
    const cur = t.get();
    if (cur === item) return false;
    if (t.guard && !t.guard(item)) return false;
    const undo = detach(item, src);
    if (cur) {
      // 交换：旧装备回到来源位置
      if (cur.grid && cur.grid.items.length) { undo(); toast('先清空当前背包/胸挂'); return false; }
      if (src.kind === 'grid') {
        const en = { x: 0, y: 0 }; const s = findFree(src.grid, cur);
        if (!s) { undo(); toast('没有空间交换装备'); return false; }
        cur.rot = s.rot; place(src.grid, cur, s.x, s.y);
      } else if (src.accept ? src.accept(cur) : def(cur).slot === def(item).slot) src.set(cur); else { undo(); return false; }
    }
    item.rot = false; t.set(item); return true;
  }
  // 进格子
  if (!canEnterGrid(item, t)) { toast('先清空里面的东西'); return false; }
  if (t.grid.only && !t.grid.only.includes(def(item).type)) { toast('胸挂只能放弹药和药品'); return false; }
  const [x, y] = cellAt(t, e, D);
  const d = def(item);
  // 同类弹药堆叠
  if (d.stack) {
    for (const en of t.grid.items) {
      if (en.item === item || en.item.key !== item.key) continue;
      if (x >= en.x && y >= en.y && x < en.x + iw(en.item) && y < en.y + ih(en.item)) {
        const room = d.stack - en.item.qty; if (room <= 0) return false;
        const n = Math.min(room, item.qty); en.item.qty += n; item.qty -= n;
        if (item.qty <= 0) detach(item, src);
        return true;
      }
    }
  }
  if (!fits(t.grid, iw(item), ih(item), x, y, item)) return false;
  detach(item, src); place(t.grid, item, x, y); return true;
}
function findFree(g, item) {
  for (const rot of [false, true]) { const d = def(item); const w = rot ? d.h : d.w, h = rot ? d.w : d.h; for (let y = 0; y <= g.h - h; y++) for (let x = 0; x <= g.w - w; x++) if (fits(g, w, h, x, y)) return { x, y, rot }; }
  return null;
}

// ---------- 右键菜单 ----------
let menuEl = null;
export function openMenu(x, y, items) {
  closeMenu(); if (!items.length) return;
  menuEl = document.createElement('div'); menuEl.className = 'ctx';
  for (const it of items) { const b = document.createElement('button'); b.innerHTML = it.label; if (it.danger) b.className = 'danger'; b.onclick = () => { closeMenu(); it.fn(); refresh(); }; menuEl.appendChild(b); }
  document.body.appendChild(menuEl);
  const r = menuEl.getBoundingClientRect();
  menuEl.style.left = Math.min(x, innerWidth - r.width - 8) + 'px'; menuEl.style.top = Math.min(y, innerHeight - r.height - 8) + 'px';
}
export function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }
addEventListener('pointerdown', e => { if (menuEl && !menuEl.contains(e.target)) closeMenu(); }, true);

// ---------- 悬停说明 ----------
let tip = null;
function showTip(item, el) {
  if (drag) return; hideTip();
  const d = def(item), r = RARITY[d.rarity];
  let lines = '';
  if (d.type === 'weapon') {
    const w = wstats(item), B = WEAPONS[d.weapon], am = ITEMS[item.ammo];
    const rc = Math.round((w.recoil / B.recoil - 1) * 100), ad = Math.round((w.adsTime / B.adsTime - 1) * 100);
    lines = `<div class="tl">伤害 <b>${Math.round(w.dmg)}${w.pellets > 1 ? '×' + w.pellets : ''}</b> · 穿透 <b>${w.pen}</b> 级</div><div class="tl">射速 <b>${w.rpm}</b> RPM · ${w.auto ? '全自动' : '半自动'}</div><div class="tl">弹匣 <b>${item.mag}/${w.mag}</b> · ${am ? am.name : ''}</div>`;
    if (rc || ad) lines += `<div class="tl">后坐 <b>${rc > 0 ? '+' : ''}${rc}%</b> · 开镜 <b>${ad > 0 ? '+' : ''}${ad}%</b></div>`;
    // 配件槽位：这把枪能装的每一类都列出来，装了显示名字，没装显示「空」
    const kinds = Object.keys(KIND_NAME).filter(k => Object.values(ITEMS).some(x => x.type === 'mod' && x.mod.kind === k && x.mod.fits.includes(item.key)));
    if (kinds.length) lines += `<div class="tmods">${kinds.map(k => { const m = item.mods && item.mods[k]; return `<span class="${m ? 'on' : ''}"><i>${KIND_NAME[k]}</i>${m ? ITEMS[m.key].short : '空'}</span>`; }).join('')}</div>`;
  }
  if (d.type === 'armor') lines = `<div class="tl">防护等级 <b>${d.armor.cls}</b> · ${d.slot === 'helmet' ? '只防头部' : '只防身体'}</div><div class="tl">耐久 <b>${Math.ceil(item.dur)}/${Math.round(item.max || d.armor.dur)}</b>${item.max && item.max < d.armor.dur ? ` <i>（出厂 ${d.armor.dur}）</i>` : ''}</div>`;
  if (d.type === 'backpack') lines = `<div class="tl">容量 <b>${d.grid[0]}×${d.grid[1]}</b></div>`;
  if (d.type === 'rig') lines = `<div class="tl">容量 <b>${d.grid[0]}×${d.grid[1]}</b> · 只放弹药和药品</div>`;
  if (d.type === 'mod') lines = `<div class="tl">${KIND_NAME[d.mod.kind]} · <b>${modSummary(d.mod)}</b></div><div class="tl">适用 ${d.mod.fits.map(k => ITEMS[k].short).join(' / ')}</div><div class="tl">在仓库里拖到枪上安装</div>`;
  if (d.type === 'ammo') lines = `<div class="tl">穿透等级 <b>${d.pen}</b>${d.slug ? ' · 独头弹' : ''}${d.dmgK ? ` · 伤害 ${Math.round(d.dmgK * 100)}%` : ''}</div>`;
  if (d.type === 'med') lines = `<div class="tl">恢复 <b>${d.heal}</b> 生命 · 用时 ${d.time}s</div>`;
  if (d.stack) lines += `<div class="tl">数量 <b>${item.qty}/${d.stack}</b></div>`;
  tip = document.createElement('div'); tip.className = 'tip';
  tip.innerHTML = `<div class="tk" style="color:${r.color}">${r.name}</div><div class="tn">${d.name}</div>${lines}<div class="tv">价值 <b>${fmt(itemValue(item))}</b>${modVal(item) ? ` <i>含配件 ${fmt(modVal(item))}</i>` : ''}</div><div class="th">右键：更多操作 · 拖动中按 R 旋转</div>`;
  document.body.appendChild(tip);
  const er = el.getBoundingClientRect(), tr = tip.getBoundingClientRect();
  let x = er.right + 8; if (x + tr.width > innerWidth - 8) x = er.left - tr.width - 8;
  tip.style.left = Math.max(8, x) + 'px'; tip.style.top = Math.max(8, Math.min(er.top, innerHeight - tr.height - 8)) + 'px';
}
export function hideTip() { if (tip) { tip.remove(); tip = null; } }
