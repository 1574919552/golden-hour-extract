// 入口：把局外、局内、存档串起来
import * as THREE from 'three';
import { initInput, lock, unlock, endFrame, mouse, keys, pressed, setKeyHandler } from './input.js';
import { loadProfile, saveProfile, newLoadout, bagGrid, carryGrids, GEAR_SLOTS } from './profile.js';
import { Hud } from './ui/hud.js';
import { Screens } from './ui/screens.js';
import { Raid } from './raid/raid.js';
import { generate, CELL, N } from './raid/map.js';
import { buildScene } from './raid/render.js';
import { gridValue, itemValue, autoAdd, removeItem } from './inventory.js';
import { ITEMS } from './data.js';
import * as SFX from './audio.js';
import * as Music from './music.js';
import { Post } from './raid/post.js';
import { qOf } from './quality.js';
import { lightPool } from './raid/render.js';
import { initIcons } from './ui/icons.js';

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
initIcons(renderer);
const post = new Post(renderer); // 局内画面后期（泛光、调色、暗角）

const SKEY = 'gh-extract-settings';
let settings = { sens: 1, vol: 0.6 };
try { Object.assign(settings, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch (e) { }

const app = {
  renderer, post, settings, profile: loadProfile(), raid: null, menu: null, selectedMap: 'matrix',
  applyQuality() { resize(); if (app.raid) app.raid.setLights(qOf(settings).lights); },
  saveSettings() { SFX.setVolume(settings.vol); Music.setVolume(settings.vol); try { localStorage.setItem(SKEY, JSON.stringify(settings)); } catch (e) { } },
};
SFX.setVolume(settings.vol);
Music.setVolume(settings.vol);
app.hud = new Hud(document.getElementById('hud'));
app.screens = new Screens(app);
initInput(canvas);

// ---------- 菜单背景：一层随机酒店，慢慢环绕 ----------
function buildMenuBackdrop() {
  const map = generate(20261213);
  const o = buildScene(map, renderer);
  lightPool(o.scene, o.anchors, 4).update(N * CELL / 2, N * CELL / 2);
  const cam = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 200);
  app.menu = { scene: o.scene, cam, map, t: 0, refl: o.refl }; resize();
}

function resize() {
  const q = qOf(settings); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, q.maxDpr || 1.5) * q.scale); post.setQuality(q);
  renderer.setSize(innerWidth, innerHeight, false); post.setSize(innerWidth, innerHeight);
  const pr = renderer.getPixelRatio();
  for (const R of [app.raid?.objs.refl, app.menu?.refl]) if (R) R.setSize(innerWidth * pr, innerHeight * pr, q.refl ?? 0.5);
  for (const c of [app.raid?.camera, app.raid?.vmCam, app.menu?.cam]) if (c) { c.aspect = innerWidth / innerHeight; c.updateProjectionMatrix(); }
}
addEventListener('resize', resize);

// ---------- 流程 ----------
const loading = document.getElementById('loading');
app.toHideout = () => {
  document.getElementById('hud').classList.add('hidden');
  if (!app.menu) buildMenuBackdrop();
  app.screens.tab = app.screens.tab || 'stash';
  app.screens.show('hideout');
  Music.setTheme(app.selectedMap || 'solstice');
  Music.setState('hideout');
  Music.setMuffled(false);
};

app.startRaid = () => {
  SFX.unlock();
  Music.start(app.selectedMap, 'calm');
  Music.setMuffled(false);
  saveProfile(app.profile);
  app.screens.hide();
  loading.classList.remove('hidden'); loading.style.opacity = 1;
  document.getElementById('ltxt').textContent = app.selectedMap === 'matrix' ? '正在接入幕网' : '正在潜入奥瑞莲酒店';
  setTimeout(() => {
    post.setTheme(app.selectedMap);
    app.raid = new Raid(app, app.selectedMap); resize();
    // 在加载遮罩下预编译相机背后和远处的材质，避免转身首次见到时编译。
    const raid=app.raid;
    const target=renderer.getRenderTarget();
    try {
      if(settings.post!==false) renderer.setRenderTarget(post.sceneRT);
      // 隐藏的物体（枪口焰、粒子、弹孔、血雾等）默认不参与预编译，第一次开枪会卡几十毫秒：临时全部显示再编译
      const compileAll=(scene,cam)=>{ const hid=[]; scene.traverse(o=>{ if(!o.visible){ hid.push(o); o.visible=true; } }); try { renderer.compile(scene,cam); } finally { for(const o of hid) o.visible=false; } };
      const unwarm=raid.warmFxMeshes(); compileAll(raid.scene,raid.camera);
      // 身上每把枪都先造好并编译，切枪时不再卡顿
      const cur=raid.curWeapon();
      for(const k of ['primary','primary2','sidearm']){ const it=raid.lo[k]; if(!it) continue; raid.vmx.set(ITEMS[it.key].weapon,it.mods); compileAll(raid.vmx.scene,raid.vmx.cam); }
      raid.vmx.set(cur?ITEMS[cur.item.key].weapon:null,cur?cur.item.mods:null);
      compileAll(raid.vmx.scene,raid.vmx.cam);
      if(settings.post!==false) post.warm(raid); // 后期各道着色器也先编译一遍
      unwarm();
    } finally { renderer.setRenderTarget(target); }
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
  Music.setMuffled(true);
  unlock();
};
app.closeLoot = () => {
  if (!app.raid) return;
  app.raid.closeLoot(); app.screens.hide(); Music.setMuffled(false); relock();
};
app.refreshLoot = () => { if (app.screens.mode === 'loot') app.screens.refresh(); };
app.lootProgress = f => { if (app.screens.mode === 'loot') app.screens.lootProgress(f); };
app.resume = () => { app.screens.hide(); Music.setMuffled(false); relock(); };
// 重新锁定鼠标；被浏览器拒绝时不弹暂停菜单，而是提示"点击画面继续"，点一下就回到游戏
const clickHint = document.createElement('div'); clickHint.id = 'click-hint'; clickHint.textContent = '点击画面继续'; clickHint.className = 'hidden'; document.body.appendChild(clickHint);
let needClick = false;
function relock() { lostT = -0.6; lock().then(ok => { if (!ok && app.raid && !app.screens.mode) { needClick = true; clickHint.classList.remove('hidden'); } }); }
canvas.addEventListener('mousedown', () => { if (needClick && app.raid && !app.screens.mode) relock(); });
document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement) { needClick = false; clickHint.classList.add('hidden'); } });

app.endRaid = res => {
  needClick = false; clickHint.classList.add('hidden');
  const p = app.profile, lo = p.loadout, st = p.stats;
  st.raids++; st.kills += res.kills;
  const grids = [...carryGrids(lo), lo.secure];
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
    res.lost = GEAR_SLOTS.map(k => lo[k]).filter(Boolean).reduce((a, i) => a + itemValue(i), 0) + carryGrids(lo).reduce((a, g) => a + gridValue(g), 0);
    res.saved = gridValue(lo.secure);
    res.items = lo.secure.items.map(e => e.item.key);
    const secure = lo.secure; p.loadout = newLoadout(); p.loadout.secure = secure;
  }
  // 清除「未搜索」标记
  for (const g of [...carryGrids(p.loadout), p.loadout.secure]) for (const e of g.items) delete e.item.hidden;
  saveProfile(p);
  unlock();
  setTimeout(() => {
    document.getElementById('hud').classList.add('hidden');
    app.screens.show('result', res);
    Music.setState('hideout');
    Music.setMuffled(res.result !== 'extract');
    if (app.raid) { app.raid.dispose(); app.raid = null; }
  }, res.result === 'dead' ? 1400 : 300);
};

setKeyHandler(e => {
  if (app.screens.mode === 'loot' && ['Tab', 'KeyF', 'Escape'].includes(e.code)) { e.preventDefault(); app.closeLoot(); }
});

// ---------- 主循环 ----------
let last = performance.now(), lostT = 0, lastMuf = false;
// 帧率显示（设置里打开）
const fpsEl = document.createElement('div'); fpsEl.id = 'fps'; document.body.appendChild(fpsEl); let fpsN = 0, fpsT = 0, fpsW = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000); fpsN++; fpsT += now - last; fpsW = Math.max(fpsW, now - last); last = now;
  if (fpsT > 500) { fpsEl.textContent = settings.fps ? `${Math.round(fpsN * 1000 / fpsT)} FPS · 最慢 ${fpsW.toFixed(0)} ms` : ''; fpsN = fpsT = fpsW = 0; }
  const raid = app.raid;
  if (raid && !raid.ended) {
    const mode = app.screens.mode;
    // 鼠标锁丢失（按了 Esc）→ 暂停
    if (!mouse.locked && !mode && !needClick) { lostT += dt; if (lostT > 0.3) app.screens.show('pause'); } else if (mouse.locked) lostT = 0;
    const paused = app.screens.mode === 'pause' || (!mouse.locked && !app.screens.mode);
    const muf = paused || app.screens.mode === 'loot';
    if (muf !== lastMuf) { lastMuf = muf; Music.setMuffled(muf); }
    if (!paused) raid.update(dt, mouse.locked && !app.screens.mode);
    post.render(raid, settings.post !== false);
  } else if (raid && raid.ended) {
    raid.player.pitch -= dt * 0.3; raid.updateCamera(dt); post.render(raid, settings.post !== false);
  } else if (app.menu) {
    const m = app.menu; m.t += dt * 0.04;
    const hall=m.map.rooms[0],cx=hall.cx*CELL,cz=hall.cy*CELL;
    m.cam.position.set(cx+Math.sin(m.t)*1.1,1.78,cz+10+Math.cos(m.t)*1.4);
    m.cam.lookAt(cx,3.8,cz-9);
    m.cam.updateMatrixWorld(); m.refl.render(renderer, m.scene, m.cam); renderer.render(m.scene, m.cam);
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
  addEventListener('pointerdown', () => { SFX.unlock(); Music.onUnlock(); Music.start(app.selectedMap || 'solstice', 'hideout'); }, { once: true });
}
requestAnimationFrame(frame);
window.__app = app; app.input = { mouse, keys, pressed }; app.music = Music;
