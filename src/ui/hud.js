// 局内 HUD（沿用原版的橙色战术风格）
import { CELL, N } from '../raid/map.js';
import { fmt } from './grid-ui.js';

const $ = (s, r = document) => r.querySelector(s);

export class Hud {
  constructor(root) {
    this.root = root;
    root.innerHTML = `
      <div id="h-vign"></div><div id="h-dmg"></div>
      <div id="h-cross"><i class="t"></i><i class="b"></i><i class="l"></i><i class="r"></i><u></u></div>
      <div id="h-hm"><i></i><i></i><i></i><i></i></div>
      <div id="h-top"><div id="h-timer">15:00</div><div id="h-zone">—</div><div id="h-compass"><div id="h-tape"></div></div></div>
      <div id="h-mm"><canvas></canvas><div class="mm-k">M 大地图</div></div>
      <div id="h-feed"></div>
      <div id="h-prompt"></div>
      <div id="h-prog"><b></b><u><i></i></u></div>
      <div id="h-extract"><span class="ek">正在撤离</span><b id="h-ext-name"></b><div class="ec" id="h-ext-c">8.0</div><u><i id="h-ext-bar"></i></u></div>
      <div id="h-banner"></div>
      <div id="h-vitals"><div class="hrow"><span id="h-hp">100</span><span class="hk">生命</span><span id="h-armor"></span></div><div id="h-hbar"><i id="h-hghost"></i><i id="h-hfill"></i></div><div id="h-sbar"><i id="h-sfill"></i></div><div id="h-stance"></div></div>
      <div id="h-weapon"><div class="wn" id="h-wname"></div><div class="wa"><span id="h-mag">0</span><span id="h-res">0</span></div><div id="h-wrule"><i id="h-wrel"></i></div><div class="wk"><kbd>1</kbd> 主武器 <kbd>2</kbd> 手枪 <kbd>4</kbd> 治疗 <kbd>Tab</kbd> 背包</div></div>
      <div id="h-loot">背包价值 <b id="h-lootv">¥0</b></div>
      <div id="h-bigmap" class="hidden"><canvas></canvas><div class="bm-legend"><span><i class="ex"></i>开放撤离点</span><span><i class="exo"></i>已关闭</span><span><i class="ct"></i>未搜索容器</span><span><i class="me"></i>你</span></div></div>
    `;
    this.el = {}; for (const id of ['h-timer', 'h-zone', 'h-tape', 'h-feed', 'h-prompt', 'h-prog', 'h-extract', 'h-ext-name', 'h-ext-c', 'h-ext-bar', 'h-banner', 'h-hp', 'h-armor', 'h-hghost', 'h-hfill', 'h-sfill', 'h-stance', 'h-wname', 'h-mag', 'h-res', 'h-wrel', 'h-lootv', 'h-cross', 'h-hm', 'h-dmg', 'h-vign', 'h-bigmap']) this.el[id] = $('#' + id, root);
    let tape = ''; const dirs = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
    for (let a = -360; a <= 720; a += 15) { const n = ((a % 360) + 360) % 360; tape += `<i style="left:${(a + 360) * 0.4}rem" class="${dirs[n] ? 'c' : ''}">${dirs[n] ? `<span>${dirs[n]}</span>` : ''}</i>`; }
    this.el['h-tape'].innerHTML = tape;
    this.mm = $('#h-mm canvas', root); this.big = $('#h-bigmap canvas', root);
    this.ghost = 1; this.bannerT = 0;
  }

  bakeMap(map) {
    const c = document.createElement('canvas'); c.width = c.height = N * 4; const x = c.getContext('2d');
    x.fillStyle = '#100c0a'; x.fillRect(0, 0, c.width, c.height);
    for (let y = 0; y < N; y++) for (let i = 0; i < N; i++) {
      const v = map.at(i, y);
      if (v === 0) x.fillStyle = 'rgba(200,180,150,.42)'; else if (v === 3) x.fillStyle = 'rgba(200,180,150,.26)'; else if (v === 2) x.fillStyle = 'rgba(80,60,50,.8)'; else continue;
      x.fillRect(i * 4, y * 4, 4, 4);
    }
    x.font = 'bold 9px sans-serif'; x.fillStyle = 'rgba(255,220,170,.55)'; x.textAlign = 'center';
    for (const r of map.rooms) x.fillText(r.name, (r.x + r.w / 2) * 4, (r.y + r.h / 2) * 4 + 3);
    this.base = c;
  }

  drawMaps(raid) {
    const P = raid.player, map = raid.map;
    const draw = (cv, size, follow) => {
      const dpr = Math.min(2, devicePixelRatio || 1); const W = cv.clientWidth * dpr, H = cv.clientHeight * dpr;
      if (!W) return;
      if (cv.width !== W) { cv.width = W; cv.height = H; }
      const x = cv.getContext('2d'); x.clearRect(0, 0, W, H); x.save();
      const scale = follow ? W / (24 * 4) : Math.min(W, H) / (N * 4);
      if (follow) { x.translate(W / 2, H / 2); x.rotate(P.yaw); x.scale(scale, scale); x.translate(-P.x / CELL * 4, -P.z / CELL * 4); }
      else { x.translate((W - N * 4 * scale) / 2, (H - N * 4 * scale) / 2); x.scale(scale, scale); }
      x.drawImage(this.base, 0, 0);
      for (const c of raid.containers) if (!c.opened) { x.fillStyle = '#ffb35c'; x.fillRect(c.x * 4 + 1, c.y * 4 + 1, 2, 2); }
      for (const e of map.extracts) { x.beginPath(); x.arc(e.x * 4, e.y * 4, follow ? 5 : 6, 0, 7); x.strokeStyle = e.active ? '#7fe08f' : 'rgba(255,90,60,.7)'; x.lineWidth = 2; x.stroke(); if (!follow) { x.fillStyle = e.active ? '#7fe08f' : 'rgba(255,120,90,.8)'; x.font = 'bold 8px sans-serif'; x.textAlign = 'center'; x.fillText(e.name + (e.active ? '' : '（关闭）'), e.x * 4, e.y * 4 - 9); } }
      for (const en of raid.enemies) if (!en.dead && en.spotted > 0) { x.fillStyle = `rgba(255,67,38,${Math.min(1, en.spotted)})`; x.beginPath(); x.arc(en.x / CELL * 4, en.z / CELL * 4, 2.2, 0, 7); x.fill(); }
      x.restore();
      // 玩家箭头
      x.save();
      if (follow) x.translate(W / 2, H / 2); else { x.translate((W - N * 4 * scale) / 2 + P.x / CELL * 4 * scale, (H - N * 4 * scale) / 2 + P.z / CELL * 4 * scale); x.rotate(-P.yaw); }
      const s = follow ? 7 * dpr : 8 * dpr; x.fillStyle = '#fff'; x.strokeStyle = '#000'; x.lineWidth = 1.5;
      x.beginPath(); x.moveTo(0, -s); x.lineTo(s * 0.7, s * 0.8); x.lineTo(0, s * 0.35); x.lineTo(-s * 0.7, s * 0.8); x.closePath(); x.fill(); x.stroke(); x.restore();
    };
    draw(this.mm, 0, true);
    if (!this.el['h-bigmap'].classList.contains('hidden')) draw(this.big, 0, false);
  }

  update(raid, dt) {
    const P = raid.player, E = this.el;
    const t = Math.max(0, raid.timeLeft); E['h-timer'].textContent = `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    E['h-timer'].classList.toggle('low', t < 120);
    const room = raid.zoneName(); E['h-zone'].textContent = room;
    const hdg = ((-P.yaw * 180 / Math.PI) % 360 + 360) % 360;
    E['h-tape'].style.transform = `translateX(${-(hdg + 360) * 0.4}rem)`;
    // 生命
    const hp = Math.max(0, P.hp) / 100; this.ghost = Math.max(hp, this.ghost - dt * 0.4);
    E['h-hp'].textContent = Math.ceil(Math.max(0, P.hp)); E['h-hfill'].style.transform = `scaleX(${hp})`; E['h-hghost'].style.transform = `scaleX(${this.ghost})`;
    E['h-hfill'].parentElement.parentElement.classList.toggle('crit', hp < 0.3);
    E['h-sfill'].style.transform = `scaleX(${P.stamina / 100})`;
    const ar = raid.lo.armor; E['h-armor'].innerHTML = ar ? `⛨ ${Math.ceil(ar.dur)}` : '';
    E['h-stance'].textContent = P.crouch ? '蹲' : P.sprinting ? '跑' : '';
    // 武器
    const w = raid.curWeapon();
    if (w) { E['h-wname'].textContent = raid.itemName(w.item); E['h-mag'].textContent = w.item.mag; E['h-res'].textContent = raid.reserve(); E['h-mag'].className = w.item.mag === 0 ? 'empty' : w.item.mag <= w.W.mag * 0.25 ? 'low' : ''; }
    else { E['h-wname'].textContent = '空手'; E['h-mag'].textContent = '—'; E['h-res'].textContent = ''; }
    E['h-wrel'].style.transform = `scaleX(${raid.reloadT > 0 ? 1 - raid.reloadT / raid.reloadDur : raid.healT > 0 ? 1 - raid.healT / raid.healDur : 0})`;
    // 准星扩散
    const sp = raid.spreadNow() * 900 + 6; E['h-cross'].style.setProperty('--gap', Math.min(60, sp) + 'px'); E['h-cross'].style.opacity = raid.ads ? 0.15 : 1;
    E['h-lootv'].textContent = fmt(raid.carriedValue());
    // 受伤红边
    E['h-vign'].style.opacity = Math.max(0, (0.45 - hp) * 1.8);
    if (this.bannerT > 0) { this.bannerT -= dt; if (this.bannerT <= 0) E['h-banner'].classList.remove('on'); }
    this.drawMaps(raid);
  }

  prompt(html) { this.el['h-prompt'].innerHTML = html || ''; this.el['h-prompt'].classList.toggle('on', !!html); }
  progress(label, f) { const e = this.el['h-prog']; if (label == null) { e.classList.remove('on'); return; } e.classList.add('on'); e.querySelector('b').textContent = label; e.querySelector('i').style.transform = `scaleX(${f})`; }
  extract(name, left, total) { const e = this.el['h-extract']; if (name == null) { e.classList.remove('on'); return; } e.classList.add('on'); this.el['h-ext-name'].textContent = name; this.el['h-ext-c'].textContent = left.toFixed(1); this.el['h-ext-bar'].style.transform = `scaleX(${1 - left / total})`; }
  banner(html, cls = '', t = 2.6) { const e = this.el['h-banner']; e.className = 'on ' + cls; e.innerHTML = html; this.bannerT = t; }
  feed(html, cls = '') { const f = document.createElement('div'); f.className = 'f ' + cls; f.innerHTML = html; this.el['h-feed'].prepend(f); setTimeout(() => f.classList.add('out'), 4200); setTimeout(() => f.remove(), 4800); while (this.el['h-feed'].children.length > 5) this.el['h-feed'].lastChild.remove(); }
  hitmark(kind) { const e = this.el['h-hm']; e.className = 'on ' + kind; e.getAnimations().forEach(a => a.cancel()); e.animate([{ opacity: 1, transform: 'scale(1.3)' }, { opacity: 1, transform: 'scale(1)', offset: .3 }, { opacity: 0, transform: 'scale(1)' }], { duration: kind === 'kill' ? 520 : 260 }); }
  damageFrom(angle) { const d = document.createElement('i'); d.style.transform = `rotate(${angle}rad)`; this.el['h-dmg'].appendChild(d); d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1400 }).onfinish = () => d.remove(); }
  toggleBig(on) { this.el['h-bigmap'].classList.toggle('hidden', !on); }
}
