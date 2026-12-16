// 程序化贴图：高度噪声 → 法线贴图 / 粗糙度贴图 / 颜色贴图。全部现场生成，没有图片文件。
import * as THREE from 'three';

// 生成 n×n 的高度场（0~1）。blur：模糊次数；dots：只撒点（做颗粒/麻点）；fn：自定义图案 (x,y)=>值
export function heightField(n, { blur = 1, dots = 0, fn = null, mix = 1 } = {}) {
  let h = new Float32Array(n * n);
  if (dots) for (let k = 0; k < dots; k++) h[(Math.random() * n | 0) * n + (Math.random() * n | 0)] = 1;
  else for (let i = 0; i < h.length; i++) h[i] = Math.random();
  for (let p = 0; p < blur; p++) {
    const o = new Float32Array(h.length);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let s = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += h[((y + dy + n) % n) * n + (x + dx + n) % n];
      o[y * n + x] = s / 9;
    }
    h = o;
  }
  if (fn) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) h[y * n + x] = h[y * n + x] * (1 - mix) + fn(x, y) * mix + h[y * n + x] * 0.25;
  let mn = 1e9, mx = -1e9; for (const v of h) { if (v < mn) mn = v; if (v > mx) mx = v; }
  for (let i = 0; i < h.length; i++) h[i] = (h[i] - mn) / (mx - mn || 1);
  return h;
}

function pixTex(n, fill, rep, srgb) {
  const c = document.createElement('canvas'); c.width = c.height = n;
  const x = c.getContext('2d'), d = x.createImageData(n, n);
  for (let i = 0; i < n * n; i++) { const p = fill(i); d.data[i * 4] = p[0]; d.data[i * 4 + 1] = p[1]; d.data[i * 4 + 2] = p[2]; d.data[i * 4 + 3] = 255; }
  x.putImageData(d, 0, 0);
  return wrapTex(c, rep, srgb);
}

export function wrapTex(canvas, rep = 1, srgb = false) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// 高度场 → 切线空间法线贴图
export function normalTex(h, n, k = 2, rep = 1) {
  return pixTex(n, i => {
    const x = i % n, y = (i / n) | 0;
    const dx = h[y * n + (x + 1) % n] - h[y * n + (x - 1 + n) % n], dy = h[((y + 1) % n) * n + x] - h[((y - 1 + n) % n) * n + x];
    const nx = -dx * k, ny = -dy * k, l = Math.hypot(nx, ny, 1);
    return [(nx / l * 0.5 + 0.5) * 255, (ny / l * 0.5 + 0.5) * 255, (1 / l * 0.5 + 0.5) * 255];
  }, rep);
}

// 高度场 → 粗糙度贴图（three.js 读绿色通道）
export function roughTex(h, n, base, amp, rep = 1) {
  return pixTex(n, i => { const v = Math.max(0.02, Math.min(1, base + (h[i] - 0.5) * amp)) * 255; return [v, v, v]; }, rep);
}

// 用 2D 画布画颜色贴图
export function drawTex(w, h, draw, rep = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  return wrapTex(c, rep, true);
}
