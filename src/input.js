// 键鼠输入
export const keys = new Set();
export const mouse = { dx: 0, dy: 0, down: false, right: false, pressed: false, locked: false };
export const pressed = new Set(); // 本帧刚按下的键

let canvas = null;
let onKey = () => {};
export function setKeyHandler(f) { onKey = f; }

export function initInput(c) {
  canvas = c;
  addEventListener('keydown', e => {
    if (e.target && (e.target.tagName === 'INPUT')) return;
    if (['Tab', 'Space'].includes(e.code)) e.preventDefault();
    if (!keys.has(e.code)) pressed.add(e.code);
    keys.add(e.code); onKey(e);
  });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => { keys.clear(); mouse.down = mouse.right = false; });
  addEventListener('mousemove', e => { if (mouse.locked) { mouse.dx += e.movementX; mouse.dy += e.movementY; } });
  addEventListener('mousedown', e => { if (!mouse.locked) return; if (e.button === 0) { mouse.down = true; mouse.pressed = true; } if (e.button === 2) mouse.right = true; });
  addEventListener('mouseup', e => { if (e.button === 0) mouse.down = false; if (e.button === 2) mouse.right = false; });
  addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('pointerlockchange', () => { mouse.locked = document.pointerLockElement === canvas; if (!mouse.locked) { mouse.down = mouse.right = false; } });
}
// 返回是否成功锁定鼠标（浏览器在刚按过 Esc 等情况下会拒绝，需要玩家再点一下画面）
export function lock() { try { const p = canvas.requestPointerLock(); if (p && p.then) return p.then(() => true, () => false); } catch (e) { return Promise.resolve(false); } return Promise.resolve(true); }
export function unlock() { if (document.pointerLockElement) document.exitPointerLock(); }
export function endFrame() { mouse.dx = mouse.dy = 0; mouse.pressed = false; pressed.clear(); }
