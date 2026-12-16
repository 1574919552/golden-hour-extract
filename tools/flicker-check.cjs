// 闪烁测量：固定机位缓慢平移镜头（每帧约 0.3 像素），逐帧算亮度的二阶时间差。
// 平滑移动的边缘亮度是线性变化，二阶差接近 0；锯齿和高光噪点会忽明忽暗，二阶差大。
// 输出每个机位的闪烁指数（越小越稳）、热力图（越亮越闪）和第一帧原图。用法同 art-check.cjs：
//   node tools/flicker-check.cjs <版本名> [--map matrix]
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const label = process.argv[2] || 'flicker';
if (!/^[a-z0-9_-]+$/i.test(label)) throw Error('请使用简短的英文版本名');
const mapId = process.argv.includes('--map') ? process.argv[process.argv.indexOf('--map') + 1] : 'solstice';
const out = path.join('shots', 'flicker-' + label);
fs.mkdirSync(out, { recursive: true });
// 机位：[名字, x, z, yaw, pitch]。酒店用 art-check 的四个机位，幕网另取三个
const POSES = {
  solstice: [['axis', 45, 29, 0, .08], ['gallery', 38.6, 26, -.46, .17], ['lots', 38.8, 11.3, .73, -.17], ['stage', 45, 11, 0, .04]],
};
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    const fail = e => { console.error(e); process.exitCode = 1; };
    page.on('pageerror', fail);
    page.on('console', m => { if (m.type() === 'error') fail(m.text()); });
    await page.addInitScript(() => { let seed = 719; Math.random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296); });
    await page.route('**/dist/game.js', route => {
      const js = fs.readFileSync('dist/game.js', 'utf8');
      return route.fulfill({ contentType: 'application/javascript', body: js.replace('this.seed=Math.random()*1e9|0', 'this.seed=830875091') });
    });
    await page.goto(pathToFileURL(path.resolve('index.html')).href);
    await page.waitForFunction(() => window.__app?.menu);
    await page.evaluate(m => { __app.selectedMap = m; __app.startRaid(); }, mapId);
    await page.waitForFunction(() => __app.raid);
    let poses = POSES[mapId];
    if (!poses) { // 没有预设机位的地图：取撤离点附近和地图中心
      poses = await page.evaluate(() => { const r = __app.raid, s = r.player; return [['spawn', s.x, s.z, s.yaw, .05], ['spawnL', s.x, s.z, s.yaw + 1.2, .1], ['spawnR', s.x, s.z, s.yaw - 1.2, .1]]; });
    }
    const results = {};
    for (const [name, ...pose] of poses) {
      const r = await page.evaluate(async ([x, z, yaw, pitch]) => {
        const a = __app, R = a.raid, C = a.renderer.domElement, W = C.width, H = C.height;
        a.screens.mode = 'pause';
        const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d', { willReadFrequently: true });
        const N = 24, STEP = 0.00028; // 1920 宽、约 100° 水平视角下约 0.3 像素
        let p0 = null, p1 = null; const acc = new Float32Array(W * H); let first = null;
        R.teleport(x, z, yaw); R.player.pitch = pitch; R.pool.update(x, z);
        for (let i = 0; i < 30; i++) R.updateCamera(1 / 60);
        for (let f = 0; f < N; f++) {
          R.player.yaw = yaw + f * STEP; R.updateCamera(0);
          a.post.render(R, true);
          cx.drawImage(C, 0, 0); const d = cx.getImageData(0, 0, W, H).data;
          if (!first) first = cv.toDataURL('image/jpeg', .92).split(',')[1];
          const L = new Float32Array(W * H);
          for (let k = 0, j = 0; k < L.length; k++, j += 4) L[k] = 0.2126 * d[j] + 0.7152 * d[j + 1] + 0.0722 * d[j + 2];
          if (p0) for (let k = 0; k < L.length; k++) acc[k] += Math.abs(L[k] - 2 * p1[k] + p0[k]);
          p0 = p1; p1 = L;
        }
        let sum = 0, hot = 0; const n = N - 2;
        const img = cx.createImageData(W, H);
        for (let k = 0; k < acc.length; k++) {
          const v = acc[k] / n; sum += v; if (v > 12) hot++;
          const g = Math.min(255, v * 8); img.data[k * 4] = g; img.data[k * 4 + 1] = g * 0.6; img.data[k * 4 + 2] = g * 0.2; img.data[k * 4 + 3] = 255;
        }
        cx.putImageData(img, 0, 0);
        return { index: +(sum / acc.length).toFixed(3), hotPct: +(hot / acc.length * 100).toFixed(3), heat: cv.toDataURL('image/png').split(',')[1], first };
      }, pose);
      fs.writeFileSync(path.join(out, name + '-heat.png'), Buffer.from(r.heat, 'base64'));
      fs.writeFileSync(path.join(out, name + '.jpg'), Buffer.from(r.first, 'base64'));
      results[name] = { index: r.index, hotPct: r.hotPct };
    }
    console.log(results);
    fs.writeFileSync(path.join(out, 'result.json'), JSON.stringify(results, null, 2));
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
