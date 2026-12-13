// 入口：把局外、局内、存档串起来
import * as THREE from 'three';
import { initInput, lock, unlock, endFrame, mouse, keys, pressed, setKeyHandler } from './input.js';
import { loadProfile, saveProfile, newLoadout, bagGrid } from './profile.js';
import { Hud } from './ui/hud.js';
import { Screens } from './ui/screens.js';
import { Raid } from './raid/raid.js';
import { generate, CELL, N } from './raid/map.js';
import { buildScene } from './raid/render.js';
import { gridValue, itemValue, autoAdd, removeItem } from './inventory.js';
import { ITEMS } from './data.js';
import * as SFX from './audio.js';

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const SKEY = 'gh-extract-settings';
let settings = { sens: 1, vol: 0.6 };
try { Object.assign(settings, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch (e) { }

const app = {
  renderer, settings, profile: loadProfile(), raid: null, menu: null,
  saveSettings() { SFX.setVolume(settings.vol); try { localStorage.setItem(SKEY, JSON.stringify(settings)); } catch (e) { } },
};
SFX.setVolume(settings.vol);
app.hud = new Hud(document.getElementById('hud'));
app.screens = new Screens(app);
initInput(canvas);

// ---------- 菜单背景：一层随机酒店，慢慢环绕 ----------
function buildMenuBackdrop() {
  const map = generate(20261213);
  const o = buildScene(map, renderer);
  const cam = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 200);
  app.menu = { scene: o.scene, cam, map, t: 0 };
}

function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  for (const c of [app.raid?.camera, app.menu?.cam]) if (c) { c.aspect = innerWidth / innerHeight; c.updateProjectionMatrix(); }
}
addEventListener('resize', resize);

// ---------- 流程 ----------
const loading = document.getElementById('loading');
app.toHideout = () => {
  document.getElementById('hud').classList.add('hidden');
  if (!app.menu) buildMenuBackdrop();
  app.screens.tab = app.screens.tab || 'stash';
  app.screens.show('hideout');
};

app.startRaid = () => {
  SFX.unlock();
  saveProfile(app.profile);
  app.screens.hide();
  loading.classList.remove('hidden'); loading.style.opacity = 1;
  document.getElementById('ltxt').textContent = '正在潜入酒店';
  setTimeout(() => {
    app.raid = new Raid(app); resize();
    loading.style.opacity = 0; setTimeout(() => loading.classList.add('hidden'), 350);
    document.getElementById('hud').classList.remove('hidden');
    app.screens.mode = null;
    lock();
    lostT = 0;
  }, 60);
};

app.openLoot = c => {
  if (!app.raid || app.raid.ended) return;
  app.raid.loot = c;
  app.screens.show('loot', c);
  unlock();
};
app.closeLoot = () => {
  if (!app.raid) return;
  app.raid.closeLoot(); app.screens.hide(); lostT = -0.6; lock();
};
app.refreshLoot = () => { if (app.screens.mode === 'loot') app.screens.refresh(); };
app.lootProgress = f => { if (app.screens.mode === 'loot') app.screens.lootProgress(f); };
app.resume = () => { app.screens.hide(); lostT = -0.6; lock(); };

app.endRaid = res => {
  const p = app.profile, lo = p.loadout, st = p.stats;
  st.raids++; st.kills += res.kills;
  const grids = [lo.pockets, bagGrid(lo.backpack), lo.secure].filter(Boolean);
  res.items = []; for (const g of grids) for (const e of g.items) if (e.item.key && !e.item.hidden) res.items.push(e.item.key);
  res.items.sort((a, b) => 0);
  if (res.result === 'extract') {
    // 战利品自动卸到仓库（装备、弹药、药品留在身上）
    res.unloaded = 0;
    for (const g of [lo.pockets, bagGrid(lo.backpack), lo.secure].filter(Boolean)) for (const e of [...g.items]) {
      if (ITEMS[e.item.key].type !== 'loot') continue;
      delete e.item.hidden;
      if (autoAdd(p.stash, e.item)) { removeItem(g, e.item); res.unloaded++; }
    }
    st.extracts++; st.best = Math.max(st.best, res.value); st.earned += res.value;
  } else {
    st.deaths++;
    res.lost = [lo.primary, lo.sidearm, lo.armor, lo.backpack].filter(Boolean).reduce((a, i) => a + itemValue(i), 0) + gridValue(lo.pockets) + (bagGrid(lo.backpack) ? gridValue(bagGrid(lo.backpack)) : 0);
    res.saved = gridValue(lo.secure);
    res.items = lo.secure.items.map(e => e.item.key);
    const secure = lo.secure; p.loadout = newLoadout(); p.loadout.secure = secure;
  }
  // 清除「未搜索」标记
  for (const g of [p.loadout.pockets, bagGrid(p.loadout.backpack), p.loadout.secure].filter(Boolean)) for (const e of g.items) delete e.item.hidden;
  saveProfile(p);
  unlock();
  setTimeout(() => {
    document.getElementById('hud').classList.add('hidden');
    app.screens.show('result', res);
    if (app.raid) { app.raid.dispose(); app.raid = null; }
  }, res.result === 'dead' ? 1400 : 300);
};

setKeyHandler(e => {
  if (app.screens.mode === 'loot' && ['Tab', 'KeyF', 'Escape'].includes(e.code)) { e.preventDefault(); app.closeLoot(); }
});

// ---------- 主循环 ----------
let last = performance.now(), lostT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const raid = app.raid;
  if (raid && !raid.ended) {
    const mode = app.screens.mode;
    // 鼠标锁丢失（按了 Esc）→ 暂停
    if (!mouse.locked && !mode) { lostT += dt; if (lostT > 0.3) app.screens.show('pause'); } else if (mouse.locked) lostT = 0;
    const paused = app.screens.mode === 'pause' || (!mouse.locked && !app.screens.mode);
    if (!paused) raid.update(dt, mouse.locked && !app.screens.mode);
    renderer.render(raid.scene, raid.camera);
  } else if (raid && raid.ended) {
    raid.player.pitch -= dt * 0.3; raid.updateCamera(dt); renderer.render(raid.scene, raid.camera);
  } else if (app.menu) {
    const m = app.menu; m.t += dt * 0.04;
    const cx = N * CELL / 2, cz = N * CELL / 2, r = N * CELL * 0.18;
    m.cam.position.set(cx + Math.cos(m.t) * r, 2.2, cz + Math.sin(m.t) * r);
    m.cam.lookAt(cx + Math.cos(m.t + 1.2) * r * 1.6, 1.6, cz + Math.sin(m.t + 1.2) * r * 1.6);
    renderer.render(m.scene, m.cam);
  }
  endFrame();
}

// 启动
const tips = ['<b>安全箱</b>里的东西阵亡也不会丢，把最值钱的小物件放进去。', '每局只有<b>两个</b>撤离点开放，按 <b>M</b> 查看大地图。', '搜索容器时游戏<b>不会暂停</b>，注意身后的脚步声。', '<b>冲刺</b>的脚步声会把附近的敌人引过来，<b>蹲下</b>移动更安静。', '<b>保险箱</b>和<b>展柜</b>里有机会出现金条和「至日之心」。'];
document.getElementById('ltipp').innerHTML = tips[Math.floor(Math.random() * tips.length)];
let lp = 0; const lbar = document.querySelector('#lbar b'), lpct = document.getElementById('lpct');
const tick = setInterval(() => { lp = Math.min(100, lp + 9 + Math.random() * 14); lbar.style.transform = `scaleX(${lp / 100})`; lpct.textContent = Math.round(lp) + '%'; if (lp >= 100) { clearInterval(tick); boot(); } }, 70);
function boot() {
  resize(); buildMenuBackdrop();
  loading.style.opacity = 0; setTimeout(() => loading.classList.add('hidden'), 350);
  app.toHideout();
  addEventListener('pointerdown', () => SFX.unlock(), { once: true });
}
requestAnimationFrame(frame);
window.__app = app; app.input = { mouse, keys, pressed };
