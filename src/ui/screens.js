// 局外（仓库 / 商人 / 出发）与局内菜单（搜刮界面、暂停、结算）
import { ITEMS, TRADER_STOCK, SELL_RATE, RARITY, WEAPONS, MAPS } from '../data.js';
import { makeItem, autoAdd, removeItem, findEntry, def, itemValue, gridValue, findSpot, place, countAmmo, wstats, repairQuote, modSummary } from '../inventory.js';
import { bagGrid, carryGrids, freeKit, saveProfile, resetProfile, slotAccepts, GEAR_SLOTS } from '../profile.js';
import { renderGrid, renderSlot, setGridHooks, clearTargets, fmt, itemEl, hideTip, closeMenu, registerEater } from './grid-ui.js';
import { QUALITY, QORDER } from '../quality.js';

const $ = (s, r = document) => r.querySelector(s);
const SLOTS = [['primary', '主武器'], ['primary2', '副武器'], ['sidearm', '手枪'], ['helmet', '头盔'], ['armor', '护甲'], ['rig', '胸挂'], ['backpack', '背包']];
const hasGrid = d => d.type === 'backpack' || d.type === 'rig';
const KIND_NAME = { muzzle: '枪口', grip: '握把', mag: '弹匣', stock: '枪托' };

export class Screens {
  constructor(app) {
    this.app = app; this.root = $('#ui'); this.mode = null; this.tab = 'stash';
    setGridHooks({ refresh: () => this.refresh(), menu: (it, src) => this.menuFor(it, src), toast: m => this.toast(m), install: (m, w, take) => this.installMod(m, w, take) });
  }
  get p() { return this.app.profile; }
  get lo() { return this.app.profile.loadout; }

  show(mode, data) { this.mode = mode; this.data = data; this.root.classList.remove('hidden'); this.root.dataset.mode = mode; hideTip(); closeMenu(); this.refresh(); }
  hide() { this.mode = null; this.root.classList.add('hidden'); clearTargets(); hideTip(); closeMenu(); }

  toast(msg) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => t.classList.add('out'), 1600); setTimeout(() => t.remove(), 2000);
  }

  refresh() {
    clearTargets();
    // 整页重画会丢掉滚动位置（买东西、卖东西、装备后跳回顶部）：按「类名 + 序号」记下再恢复
    const key = el => el.className + '#' + [...this.root.getElementsByClassName(el.className)].indexOf(el);
    const keep = new Map();
    const view = this.mode + '/' + this.tab, ok = el => typeof el.className === 'string' && el.className;
    if (view === this.lastView) for (const el of this.root.querySelectorAll('*')) if (el.scrollTop > 0 && ok(el)) keep.set(key(el), el.scrollTop);
    this.lastView = view;
    if (this.mode === 'hideout') this.drawHideout();
    else if (this.mode === 'loot') this.drawLoot();
    else if (this.mode === 'pause') this.drawPause();
    else if (this.mode === 'result') this.drawResult();
    if (keep.size) for (const el of this.root.querySelectorAll('*')) { const t = ok(el) && keep.get(key(el)); if (t) el.scrollTop = t; }
  }

  // ---------- 装备面板（局外局内共用） ----------
  gearPanel(host, owner) {
    // 两组：左边装备槽 + 安全箱，右边胸挂/口袋/背包。局内搜刮界面并排两列一屏放下，局外仓库里依旧上下排
    host.className += ' gp';
    host.innerHTML = `<div class="gp-a"><div class="gp-slots"></div><div class="gp-sec gp-secure"><div class="sech">安全箱 <i>死亡不掉落</i></div><div class="g-secure"></div></div></div>
      <div class="gp-b"><div class="gp-sec"><div class="sech">胸挂 <i>只放弹药和药品</i></div><div class="g-rig"></div></div><div class="gp-sec"><div class="sech">口袋</div><div class="g-pockets"></div></div><div class="gp-sec"><div class="sech">背包 <i class="bagv"></i></div><div class="g-bag"></div></div></div>`;
    const sl = $('.gp-slots', host);
    for (const [k, label] of SLOTS) {
      const d = document.createElement('div'); d.className = 'gp-slot s-' + k; sl.appendChild(d);
      renderSlot(d, label, () => this.lo[k], v => { this.lo[k] = v; if (owner === 'raid' && (k === 'primary' || k === 'primary2' || k === 'sidearm')) this.app.raid?.onGearChanged(); }, it => slotAccepts(k, it), owner);
    }
    const rg = bagGrid(this.lo.rig);
    if (rg) renderGrid($('.g-rig', host), rg, { owner }); else $('.g-rig', host).innerHTML = '<div class="empty">未装备胸挂</div>';
    renderGrid($('.g-pockets', host), this.lo.pockets, { owner });
    const bg = bagGrid(this.lo.backpack);
    if (bg) { renderGrid($('.g-bag', host), bg, { owner }); $('.bagv', host).textContent = fmt(gridValue(bg)); }
    else $('.g-bag', host).innerHTML = '<div class="empty">未装备背包</div>';
    renderGrid($('.g-secure', host), this.lo.secure, { owner, cls: 'secure' });
  }

  // ---------- 局外 ----------
  drawHideout() {
    const p = this.p, st = p.stats;
    this.root.innerHTML = `
      <div class="ho">
        <div class="topbar">
          <div class="brand"><span class="kicker">奥瑞莲 · 幕网</span><b>GOLDEN<em>HOUR</em></b><span class="mode">撤 离 行 动</span></div>
          <div class="tabs">${[['stash', '仓库与配装'], ['trader', '商人'], ['deploy', '出发']].map(([k, n]) => `<button class="tab ${this.tab === k ? 'on' : ''}" data-t="${k}">${n}</button>`).join('')}</div>
          <div class="money"><span>资金</span><b>${fmt(p.money)}</b></div>
        </div>
        <div class="ho-body"></div>
      </div>`;
    this.root.querySelectorAll('.tab').forEach(b => b.onclick = () => { this.tab = b.dataset.t; this.refresh(); });
    const body = $('.ho-body', this.root);
    if (this.tab === 'stash' || this.tab === 'trader') {
      const lootEntries = p.stash.items.filter(e => def(e.item).type === 'loot');
      const lootVal = lootEntries.reduce((s, e) => s + Math.round(itemValue(e.item) * SELL_RATE), 0);
      body.innerHTML = `<div class="col gear"><div class="colh">当前配装 <i>拖拽装备 · 右键更多操作</i></div><div class="gear-host"></div></div>
        <div class="col mid"></div>
        <div class="col stash"><div class="colh">仓库 <i>${fmt(gridValue(p.stash))}</i><button class="btn xs" id="sell-loot" ${lootEntries.length ? '' : 'disabled'}>一键卖出奢侈品${lootEntries.length ? ` ${fmt(lootVal)}` : ''}</button></div><div class="stash-scroll"><div class="stash-host"></div></div></div>`;
      $('#sell-loot', body).onclick = () => this.sellAllLoot();
      this.gearPanel($('.gear-host', body), 'hideout');
      renderGrid($('.stash-host', body), p.stash, { owner: 'stash' });
      const mid = $('.mid', body);
      if (this.tab === 'trader') this.drawTrader(mid);
      else this.drawSummary(mid);
    } else this.drawDeploy(body);
  }

  drawSummary(mid) {
    const p = this.p, st = p.stats, lo = this.lo;
    const warn = this.deployWarnings();
    mid.innerHTML = `<div class="colh">行动档案</div>
      <div class="stats">${[['出击', st.raids], ['成功撤离', st.extracts], ['阵亡', st.deaths], ['击杀', st.kills], ['撤离率', st.raids ? Math.round(st.extracts / st.raids * 100) + '%' : '—'], ['最高带出', fmt(st.best)]].map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join('')}</div>
      <div class="colh" style="margin-top:2.4rem">出发检查</div>
      <div class="checks">${warn.length ? warn.map(w => `<div class="ck warn">⚠ ${w}</div>`).join('') : '<div class="ck ok">✓ 装备齐全，可以出发</div>'}</div>
      <div class="how"><div class="colh">玩法</div>
        <p>进入酒店顶层，<b>搜刮</b>容器和尸体里的值钱物品，然后赶到本局开放的<b>撤离点</b>站满 8 秒撤离。</p>
        <p>成功撤离，身上所有东西都会带回仓库；<b>阵亡</b>或超时则丢失全部装备，只有<b>安全箱</b>里的东西能保住。</p>
        <p class="keys"><kbd>WASD</kbd> 移动 <kbd>Shift</kbd> 冲刺 <kbd>C</kbd> 蹲下 <kbd>右键</kbd> 瞄准 <kbd>R</kbd> 换弹 <kbd>T</kbd> 换弹种 <kbd>1</kbd><kbd>2</kbd><kbd>3</kbd> 切枪 <kbd>F</kbd> 搜索 <kbd>Tab</kbd> 背包 <kbd>4</kbd> 治疗 <kbd>M</kbd> 地图</p>
        <p>配件拖到枪上即可安装，右键枪可以拆下。护甲按<b>防护等级</b>挡子弹，穿透等级不够的子弹只造成钝伤；损坏的护甲右键维修。</p>
      </div>
      <div class="colh" style="margin-top:1.8rem">目标区域</div>
      <div class="map-pick">${Object.values(MAPS).map(m => `<button class="mp-btn ${this.app.selectedMap === m.id ? 'on' : ''}" data-map="${m.id}"><b>${m.name}</b><span>${m.tag} · ${m.diff}</span></button>`).join('')}</div>
      <button class="btn go" id="go">开始行动</button>
      ${lo.primary || lo.primary2 || lo.sidearm ? '' : '<button class="btn ghost" id="kit">领取免费保底装备</button>'}`;
    mid.querySelectorAll('.mp-btn').forEach(b => b.onclick = () => { this.app.selectedMap = b.dataset.map; this.app.music?.setTheme(this.app.selectedMap); this.refresh(); });
    $('#go', mid).onclick = () => this.tryDeploy();
    if ($('#kit', mid)) $('#kit', mid).onclick = () => { freeKit(this.p); saveProfile(this.p); this.toast('已领取：P9 手枪 + 9mm 子弹 + 绷带'); this.refresh(); };
  }

  deployWarnings() {
    const lo = this.lo, w = [];
    if (!lo.primary && !lo.primary2 && !lo.sidearm) w.push('没有装备任何武器');
    for (const s of ['primary', 'primary2', 'sidearm']) if (lo[s]) { const W = wstats(lo[s]); const n = countAmmo(carryGrids(lo), W.caliber); if (n + lo[s].mag < W.mag) w.push(`${ITEMS[lo[s].key].short} 的备弹不足`); }
    if (!lo.armor) w.push('没有护甲');
    if (!lo.helmet) w.push('没有头盔，爆头没有防护');
    if (!lo.rig) w.push('没有胸挂，弹药药品只能放口袋和背包');
    if (!lo.backpack) w.push('没有背包，只能用口袋装东西');
    for (const s of ['helmet', 'armor']) if (lo[s] && lo[s].dur < (lo[s].max || ITEMS[lo[s].key].armor.dur) * 0.5) w.push(`${ITEMS[lo[s].key].short} 耐久不足一半，建议维修`);
    const meds = carryGrids(lo).some(g => g.items.some(e => ITEMS[e.item.key].type === 'med'));
    if (!meds) w.push('没带医疗物品');
    return w;
  }
  tryDeploy() {
    if (!this.lo.primary && !this.lo.primary2 && !this.lo.sidearm) { this.toast('至少要装备一把武器'); return; }
    this.app.startRaid();
  }

  drawTrader(mid) {
    mid.innerHTML = `<div class="colh">军需商人「老陈」 <i>拖物品到下方出售</i></div><div class="shop"></div><div class="sellzone" data-drop="1">⇣ 拖到这里出售 ⇣</div>`;
    const shop = $('.shop', mid);
    for (const k of TRADER_STOCK) {
      const d = ITEMS[k]; const can = this.p.money >= d.price;
      const row = document.createElement('div'); row.className = 'sh-row' + (can ? '' : ' poor');
      const ie = itemEl(makeItem(k)); ie.classList.add('in-slot'); ie.style.width = ie.style.height = ''; ie.style.padding = '.4rem .5rem';
      row.innerHTML = `<div class="sh-ic"></div><div class="sh-t"><b style="color:${RARITY[d.rarity].color}">${d.name}</b><span>${d.stack ? `一组 ${d.stack} 发 · 穿透 ${d.pen} 级` : d.type === 'weapon' ? `${WEAPONS[d.weapon].dmg} 伤害 · ${WEAPONS[d.weapon].rpm} RPM` : d.type === 'armor' ? `防护 ${d.armor.cls} 级 · 耐久 ${d.armor.dur}` : d.type === 'backpack' ? `容量 ${d.grid[0]}×${d.grid[1]}` : d.type === 'rig' ? `容量 ${d.grid[0]}×${d.grid[1]} · 弹药药品` : d.type === 'mod' ? `${KIND_NAME[d.mod.kind]} · ${modSummary(d.mod)}` : d.type === 'med' ? `恢复 ${d.heal}` : ''}</span></div><button class="btn sm">${fmt(d.price)}</button>`;
      $('.sh-ic', row).appendChild(ie);
      $('button', row).onclick = () => this.buy(k);
      shop.appendChild(row);
    }
    // 出售区：作为一个特殊的放置目标
    const sz = $('.sellzone', mid);
    this.registerSellZone(sz);
  }
  registerSellZone(el) {
    // 复用装备槽机制：接受任何物品，放入即卖出
    renderSellSlot(el, it => this.sell(it));
  }
  buy(k) {
    const d = ITEMS[k]; if (this.p.money < d.price) { this.toast('资金不足'); return; }
    const it = makeItem(k);
    if (!autoAdd(this.p.stash, it)) { this.toast('仓库放不下了'); return; }
    this.p.money -= d.price; saveProfile(this.p); this.refresh();
  }
  sell(it) {
    const v = Math.round(itemValue(it) * SELL_RATE);
    if (hasGrid(def(it)) && it.grid && it.grid.items.length) { this.toast('先清空里面的东西'); return false; }
    this.p.money += v; saveProfile(this.p); this.toast(`卖出 ${def(it).name}  +${fmt(v)}`); return true;
  }
  sellAllLoot() {
    let n = 0, total = 0;
    for (const e of [...this.p.stash.items]) {
      if (def(e.item).type !== 'loot') continue;
      total += Math.round(itemValue(e.item) * SELL_RATE);
      removeItem(this.p.stash, e.item);
      n++;
    }
    if (!n) { this.toast('仓库里没有可卖出的奢侈品'); return; }
    this.p.money += total; saveProfile(this.p);
    this.toast(`已一键卖出 ${n} 件奢侈品  +${fmt(total)}`);
    this.refresh();
  }

  drawDeploy(body) {
    const lo = this.lo; const warn = this.deployWarnings();
    const cur = MAPS[this.app.selectedMap] || MAPS.solstice;
    const gearVal = GEAR_SLOTS.map(k => lo[k]).filter(Boolean).reduce((a, i) => a + itemValue(i), 0) + carryGrids(lo).reduce((a, g) => a + gridValue(g), 0);
    body.innerHTML = `<div class="deploy">
      <div class="dp-cards">${Object.values(MAPS).map(m => `<button class="dp-card ${m.id === cur.id ? 'on' : ''}" data-map="${m.id}"><span class="kicker">${m.tag} · ${m.diff}</span><b>${m.name}</b><p>${m.desc}</p><em>专属高价物：${m.highlights}</em></button>`).join('')}</div>
      <div class="dp-map"><div class="dp-row"><div><b>15:00</b><span>行动时限</span></div><div><b>${cur.enemies}</b><span>敌人数量</span></div><div><b>2 / 4</b><span>开放撤离点</span></div><div><b>${fmt(gearVal)}</b><span>携带装备价值</span></div></div></div>
      <div class="checks">${warn.length ? warn.map(w => `<div class="ck warn">⚠ ${w}</div>`).join('') : '<div class="ck ok">✓ 装备齐全，可以出发</div>'}</div>
      <div class="dp-risk">阵亡将失去身上全部装备（安全箱除外）</div>
      <button class="btn go big" id="go">进入行动区域</button></div>`;
    body.querySelectorAll('.dp-card').forEach(b => b.onclick = () => { this.app.selectedMap = b.dataset.map; this.app.music?.setTheme(this.app.selectedMap); this.refresh(); });
    $('#go', body).onclick = () => this.tryDeploy();
  }

  // ---------- 局内：搜刮 / 背包 ----------
  drawLoot() {
    const c = this.data;
    this.root.innerHTML = `<div class="lootv">
      <div class="col gear"><div class="colh">你的装备 <i>背包价值 ${fmt(this.app.raid.carriedValue())}</i></div><div class="gear-host"></div></div>
      <div class="col cont">${c ? `<div class="colh">${c.name} <i class="lp"></i></div><div class="lp-bar"><i></i></div><div class="cont-host"></div>` : '<div class="colh">背包</div><div class="hint">靠近容器按 <kbd>F</kbd> 搜索。右键物品可以使用、装备或丢弃。</div>'}</div>
      <div class="lk">右键：快速转移 · 拖动中按 <kbd>R</kbd> 旋转 · <kbd>Tab</kbd>/<kbd>F</kbd>/<kbd>Esc</kbd> 关闭（搜索时游戏不会暂停）</div></div>`;
    this.gearPanel($('.gear-host', this.root), 'raid');
    if (c) renderGrid($('.cont-host', this.root), c.grid, { owner: 'cont' });
    this.lootProgress(this._lp);
  }
  lootProgress(f) {
    this._lp = f; const bar = $('.lp-bar i', this.root), lab = $('.lp', this.root); if (!bar) return;
    bar.parentElement.classList.toggle('on', f != null); bar.style.transform = `scaleX(${f == null ? 0 : Math.min(1, f)})`;
    lab.textContent = f != null ? '搜索中…' : this.data && this.data.grid.items.length ? '' : '空的';
  }

  // ---------- 右键菜单 ----------
  menuFor(item, src) {
    const d = def(item), out = [];
    const raid = this.mode === 'loot' ? this.app.raid : null;
    const lo = this.lo;
    const fromGrid = src.kind === 'grid' ? src.grid : null;
    const take = () => { if (fromGrid) removeItem(fromGrid, item); else src.set(null); };
    const putBack = () => { if (fromGrid) autoAdd(fromGrid, item); else src.set(item); };
    const toGrids = gs => { take(); for (const g of gs) if (g && autoAdd(g, item)) return true; putBack(); this.toast('放不下了'); return false; };
    const playerGrids = carryGrids(lo);

    if (!raid && d.type === 'mod') {
      // 配件：列出能装的枪，身上的在前
      const ws = [...['primary', 'primary2', 'sidearm'].map(k => lo[k]), ...this.p.stash.items.map(e => e.item)].filter(w => w && def(w).type === 'weapon' && d.mod.fits.includes(w.key));
      for (const w of ws.slice(0, 4)) out.push({ label: `安装到 ${def(w).short}${w.mods && w.mods[d.mod.kind] ? '（替换）' : ''}`, fn: () => this.installMod(item, w, take) });
    }
    if (d.slot && src.kind === 'grid') out.push({ label: '装备', fn: () => this.equip(item, fromGrid) });
    if (!raid && d.type === 'weapon' && item.mods) for (const [k, m] of Object.entries(item.mods)) if (m) out.push({ label: `拆下${def(m).short}`, fn: () => this.detachMod(item, k) });
    if (!raid && d.type === 'armor') { const q = repairQuote(item); if (q) out.push({ label: `维修 <i>${fmt(q.cost)}</i>`, fn: () => this.repair(item, q) }); }
    if (raid) {
      if (src.owner === 'cont') out.push({ label: '拿取', fn: () => toGrids(playerGrids) });
      if (src.owner === 'raid' && this.data) out.push({ label: '放入' + this.data.name, fn: () => toGrids([this.data.grid]) });
      if (src.owner === 'raid' && src.kind === 'grid' && src.grid !== lo.secure && lo.secure) out.push({ label: '放进安全箱', fn: () => toGrids([lo.secure]) });
      if (d.type === 'med' && src.owner === 'raid' && fromGrid) out.push({ label: '使用', fn: () => { raid.startHeal(item, fromGrid); this.app.closeLoot(); } });
      if (src.kind === 'slot') out.push({ label: '卸下到背包', fn: () => { if (hasGrid(d)) { this.toast('背包和胸挂不能卸下到身上'); return; } toGrids([lo.pockets, bagGrid(lo.backpack)].filter(Boolean)); raid.onGearChanged(); } });
      if (src.owner !== 'cont') out.push({ label: '丢在地上', danger: true, fn: () => { if (hasGrid(d) && item.grid && item.grid.items.length) { this.toast('先清空里面的东西'); return; } take(); raid.dropItem(item); raid.onGearChanged(); } });
    } else {
      if (src.owner !== 'stash') out.push({ label: '放回仓库', fn: () => { if (hasGrid(d) && src.kind === 'slot' && item.grid && item.grid.items.length) { this.unequipBag(d.slot); return; } toGrids([this.p.stash]); } });
      if (src.owner === 'stash') out.push({ label: '放进背包', fn: () => toGrids(playerGrids) });
      out.push({ label: `出售 <i>${fmt(itemValue(item) * SELL_RATE)}</i>`, fn: () => { if (this.sell(item)) take(); } });
    }
    return out;
  }
  equip(item, grid) {
    const d = def(item); let slot = d.slot;
    if (slot === 'primary' && this.lo.primary && !this.lo.primary2) slot = 'primary2'; // 主武器槽有枪了就放副武器槽
    const cur = this.lo[slot];
    removeItem(grid, item);
    if (cur) {
      if (hasGrid(d) && cur.grid && cur.grid.items.length) {
        // 换背包：东西搬到新背包里，放不下的留在原处
        const ng = bagGrid(item); const left = [];
        for (const e of [...cur.grid.items]) { removeItem(cur.grid, e.item); if (!autoAdd(ng, e.item)) left.push(e.item); }
        for (const it of left) if (!autoAdd(grid, it)) { autoAdd(cur.grid, it); }
      }
      if (!autoAdd(grid, cur)) { autoAdd(grid, item); this.toast('没有空间交换'); return; }
    }
    item.rot = false; this.lo[slot] = item;
    if (this.mode === 'loot') this.app.raid.onGearChanged();
    this.refresh();
  }
  unequipBag(slot = 'backpack') {
    const b = this.lo[slot]; if (!b) return;
    for (const e of [...b.grid.items]) { if (autoAdd(this.p.stash, e.item)) removeItem(b.grid, e.item); }
    if (b.grid.items.length) { this.toast('仓库放不下里面的东西'); return; }
    if (autoAdd(this.p.stash, b)) this.lo[slot] = null; else this.toast('仓库满了');
  }

  // ---------- 改装与维修（只在局外） ----------
  installMod(mod, w, take) {
    if (this.mode !== 'hideout') { this.toast('只能在局外改装'); return false; }
    const M = def(mod).mod;
    if (!M.fits.includes(w.key)) { this.toast(`${def(mod).short} 装不上 ${def(w).short}`); return false; }
    if (!w.mods) w.mods = {};
    const old = w.mods[M.kind];
    take(); w.mods[M.kind] = mod; mod.rot = false;
    if (old && !autoAdd(this.p.stash, old)) { w.mods[M.kind] = old; autoAdd(this.p.stash, mod); this.toast('仓库满了，换下的配件放不下'); return false; }
    this.clampMag(w); saveProfile(this.p); this.toast(`${def(w).short} 已安装 ${def(mod).name}`); this.refresh(); return true;
  }
  detachMod(w, kind) {
    const m = w.mods[kind]; if (!m) return;
    if (!autoAdd(this.p.stash, m)) { this.toast('仓库满了'); return; }
    delete w.mods[kind]; this.clampMag(w); saveProfile(this.p); this.refresh();
  }
  // 拆掉扩容弹匣后，多出来的子弹退回仓库
  clampMag(w) {
    const cap = wstats(w).mag; if (w.mag <= cap) return;
    const r = makeItem(w.ammo); r.qty = w.mag - cap; w.mag = cap; autoAdd(this.p.stash, r);
  }
  repair(item, q) {
    if (this.p.money < q.cost) { this.toast('资金不足'); return; }
    this.p.money -= q.cost; item.max = q.newMax; item.dur = q.newMax;
    saveProfile(this.p); this.toast(`已维修，耐久上限 ${q.newMax}`); this.refresh();
  }

  // ---------- 暂停 ----------
  drawPause() {
    const s = this.app.settings;
    this.root.innerHTML = `<div class="pause"><span class="kicker">行动进行中</span><h1>已暂停</h1>
      <div class="pz-set"><label>鼠标灵敏度 <output>${s.sens.toFixed(2)}</output></label><input type="range" id="sens" min="0.2" max="3" step="0.05" value="${s.sens}">
      <label>音量 <output>${Math.round(s.vol * 100)}%</output></label><input type="range" id="vol" min="0" max="1" step="0.05" value="${s.vol}">
      <label>画质（低 / 中 / 高）</label><button class="tog on" id="t-q">${(QUALITY[s.quality] || QUALITY.mid).name}</button>
      <label>画面后期（泛光、调色）</label><button class="tog${s.post !== false ? ' on' : ''}" id="t-post">${s.post !== false ? '开' : '关'}</button>
      <label>显示帧率</label><button class="tog${s.fps ? ' on' : ''}" id="t-fps">${s.fps ? '开' : '关'}</button></div>
      <button class="btn go" id="resume">继续</button><button class="btn ghost" id="quit">放弃行动（视为阵亡）</button></div>`;
    const sens = $('#sens', this.root), vol = $('#vol', this.root);
    sens.oninput = () => { s.sens = +sens.value; sens.previousElementSibling.querySelector('output').textContent = s.sens.toFixed(2); this.app.saveSettings(); };
    vol.oninput = () => { s.vol = +vol.value; vol.previousElementSibling.querySelector('output').textContent = Math.round(s.vol * 100) + '%'; this.app.saveSettings(); };
    $('#resume', this.root).onclick = () => this.app.resume();
    const tq = $('#t-q', this.root); tq.onclick = () => { const i = QORDER.indexOf(s.quality || 'mid'); s.quality = QORDER[(i + 1) % 3]; tq.textContent = QUALITY[s.quality].name; this.app.saveSettings(); this.app.applyQuality(); };
    for (const [id, k, def] of [['t-post', 'post', true], ['t-fps', 'fps', false]]) {
      const b = $('#' + id, this.root); b.onclick = () => { const v = !(s[k] ?? def); s[k] = v; b.classList.toggle('on', v); b.textContent = v ? '开' : '关'; this.app.saveSettings(); };
    }
    const q = $('#quit', this.root); q.onclick = () => { if (q.dataset.armed) this.app.raid.finish('dead'); else { q.dataset.armed = 1; q.textContent = '再点一次确认放弃'; q.classList.add('armed'); } };
  }

  // ---------- 结算 ----------
  drawResult() {
    const r = this.data;
    const T = { extract: ['撤离成功', 'win', `从「${r.extractName}」安全撤离`], dead: ['阵亡', 'lose', r.killer ? `被「${r.killer}」击倒` : '行动失败'], mia: ['失踪', 'lose', '超过行动时限，未能撤离'] }[r.result];
    const mm = Math.floor(r.time / 60), ss = String(Math.floor(r.time % 60)).padStart(2, '0');
    this.root.innerHTML = `<div class="result"><span class="kicker">行动结束 · ${MAPS[this.app.selectedMap].name}</span><div class="e-t ${T[1]}">${T[0]}</div><div class="e-sub">${T[2]}</div>
      <div class="e-row"><div><b>${r.result === 'extract' ? fmt(r.value) : fmt(r.saved)}</b><span>${r.result === 'extract' ? '带出物资价值' : '安全箱保住'}</span></div><div><b>${r.kills}</b><span>击杀</span></div><div><b>${r.dmg}</b><span>造成伤害</span></div><div><b>${Math.round(r.acc * 100)}%</b><span>命中率</span></div><div><b>${mm}:${ss}</b><span>存活时间</span></div></div>
      ${r.result !== 'extract' && r.lost ? `<div class="e-lost">损失装备与物资 <b>${fmt(r.lost)}</b></div>` : ''}
      ${r.unloaded ? `<div class="e-sub" style="margin:0">${r.unloaded} 件战利品已自动存入仓库</div>` : ''}
      ${r.items && r.items.length ? `<div class="e-items">${r.items.map(i => `<span style="color:${RARITY[ITEMS[i].rarity].color}">${ITEMS[i].name}</span>`).join('')}</div>` : ''}
      <button class="btn go" id="back">返回仓库</button></div>`;
    $('#back', this.root).onclick = () => { this.tab = 'stash'; this.app.toHideout(); };
  }
}

// 出售区：一个「吃掉」物品的槽位
function renderSellSlot(el, onSell) { registerEater(el, onSell); }
