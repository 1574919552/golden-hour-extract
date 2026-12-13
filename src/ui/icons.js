// 物品图标系统：5 把枪械用离屏 3D 棚拍渲染，其余 29 种物品用多层渐变高精 SVG 绘制。全部纯代码生成并缓存。
import * as THREE from 'three';
import { ITEMS } from '../data.js';
import { buildGunModel, disposeGun } from '../raid/guns.js';
import { getEnv } from '../raid/render.js';

const WEAPON_ICONS = {};

// 256 级 sRGB 伽马查表（离屏渲染目标输出线性值，拷入 2D 画布前做伽马校正）
const GAMMA_LUT = new Uint8Array(256);
for (let i = 0; i < 256; i++) GAMMA_LUT[i] = Math.min(255, Math.round(Math.pow(i / 255, 1 / 2.2) * 255));

export function initIcons(renderer) {
  if (WEAPON_ICONS.halcyon) return;
  const keys = ['p9', 'vesper', 'halcyon', 'breaker', 'marrow'];
  const sc = new THREE.Scene();
  sc.environment = getEnv(renderer);
  sc.environmentIntensity = 1.3;
  sc.add(new THREE.HemisphereLight(0xffe8cc, 0x262a36, 1.0));
  const keyL = new THREE.DirectionalLight(0xffd29a, 2.3); keyL.position.set(2.4, 3.0, 2.8); sc.add(keyL);
  const rimL = new THREE.DirectionalLight(0x88b4ff, 1.2); rimL.position.set(-2.5, 1.4, -2.0); sc.add(rimL);

  const prevRT = renderer.getRenderTarget();
  const prevClear = renderer.getClearColor(new THREE.Color());
  const prevAlpha = renderer.getClearAlpha();
  const prevShadow = renderer.shadowMap.enabled;
  renderer.shadowMap.enabled = false;
  renderer.setClearColor(0x000000, 0);

  try {
    for (const key of keys) {
      const d = ITEMS[key];
      const rw = d.w * 112, rh = d.h * 112;
      const g = buildGunModel(key);
      // 枪口朝右、微斜透视展示轮廓与瞄具
      g.rotation.set(0.08, Math.PI / 2 - 0.14, -0.04);
      g.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(g);
      const c = box.getCenter(new THREE.Vector3());
      const sz = box.getSize(new THREE.Vector3());
      g.position.sub(c);
      sc.add(g);

      const asp = rw / rh;
      const halfH = Math.max(sz.y * 0.5, (sz.x * 0.5) / asp) * 1.14;
      const halfW = halfH * asp;
      const cam = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 0.05, 10);
      cam.position.set(0, 0, 3);
      cam.lookAt(0, 0, 0);

      const rt = new THREE.WebGLRenderTarget(rw, rh, { format: THREE.RGBAFormat, type: THREE.UnsignedByteType, depthBuffer: true });
      renderer.setRenderTarget(rt);
      renderer.clear(true, true, true);
      renderer.render(sc, cam);

      const buf = new Uint8Array(rw * rh * 4);
      renderer.readRenderTargetPixels(rt, 0, 0, rw, rh, buf);

      const cv = document.createElement('canvas'); cv.width = rw; cv.height = rh;
      const ctx = cv.getContext('2d'), img = ctx.createImageData(rw, rh), dst = img.data;
      for (let y = 0; y < rh; y++) {
        const sy = rh - 1 - y;
        for (let x = 0; x < rw; x++) {
          const si = (sy * rw + x) * 4, di = (y * rw + x) * 4;
          dst[di] = GAMMA_LUT[buf[si]];
          dst[di + 1] = GAMMA_LUT[buf[si + 1]];
          dst[di + 2] = GAMMA_LUT[buf[si + 2]];
          dst[di + 3] = buf[si + 3];
        }
      }
      ctx.putImageData(img, 0, 0);
      WEAPON_ICONS[key] = cv.toDataURL('image/png');

      sc.remove(g);
      disposeGun(g);
      rt.dispose();
    }
  } finally {
    renderer.setRenderTarget(prevRT);
    renderer.setClearColor(prevClear, prevAlpha);
    renderer.shadowMap.enabled = prevShadow;
  }
}

// 辅助：生成带唯一渐变 ID 的高精 SVG
const svg = (vb, defs, body) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${body}</svg>`;
const lg = (id, x1, y1, x2, y2, stops) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const rg = (id, cx, cy, r, stops) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;

const SVG_ICONS = {
  // ---------- 弹药 ----------
  a9: svg('0 0 64 64',
    lg('a9b', '0', '0', '1', '0', [['0%', '#8b6324'], ['40%', '#f2ca74'], ['75%', '#c7923a'], ['100%', '#6d4a18']]) +
    lg('a9t', '0', '0', '1', '0', [['0%', '#783c1a'], ['45%', '#e0894a'], ['100%', '#5c2c12']]),
    `<g transform="translate(8,8)">
      ${[0, 14, 28].map(x => `<g transform="translate(${x},0)">
        <path d="M6 16 Q10 4 14 16 Z" fill="url(#a9t)"/>
        <rect x="5" y="16" width="10" height="26" rx="1" fill="url(#a9b)"/>
        <rect x="4" y="42" width="12" height="4" rx="1" fill="#5e4116"/>
        <rect x="7" y="17" width="1.8" height="24" fill="rgba(255,255,255,0.28)"/>
      </g>`).join('')}
    </g>`
  ),
  a556: svg('0 0 64 64',
    lg('a5b', '0', '0', '1', '0', [['0%', '#7d5b20'], ['35%', '#e6be6a'], ['70%', '#b58432'], ['100%', '#5e4214']]) +
    lg('a5t', '0', '0', '1', '0', [['0%', '#683416'], ['45%', '#d47e42'], ['100%', '#4d240d']]),
    `<g transform="translate(8,4)">
      ${[0, 15, 30].map(x => `<g transform="translate(${x},0)">
        <path d="M6 16 L8 4 L11 4 L13 16 Z" fill="url(#a5t)"/>
        <path d="M7.5 4 L9.5 1 L11.5 4 Z" fill="#4aa854"/>
        <path d="M5 20 L6 16 L13 16 L14 20 L14 48 L5 48 Z" fill="url(#a5b)"/>
        <rect x="4" y="48" width="11" height="4" rx="1" fill="#4f3710"/>
        <rect x="7" y="20" width="1.6" height="27" fill="rgba(255,255,255,0.25)"/>
      </g>`).join('')}
    </g>`
  ),
  a12: svg('0 0 64 64',
    lg('a12r', '0', '0', '1', '0', [['0%', '#6e1612'], ['35%', '#c9332b'], ['75%', '#9e211b'], ['100%', '#520f0c']]) +
    lg('a12b', '0', '0', '1', '0', [['0%', '#826023'], ['45%', '#ecc56f'], ['100%', '#5e4314']]),
    `<g transform="translate(10,6)">
      ${[0, 22].map(x => `<g transform="translate(${x},0)">
        <rect x="4" y="4" width="16" height="32" rx="2" fill="url(#a12r)"/>
        <rect x="4" y="34" width="16" height="14" rx="1" fill="url(#a12b)"/>
        <rect x="3" y="47" width="18" height="4" rx="1" fill="#5b4114"/>
        <rect x="7" y="6" width="2.5" height="26" fill="rgba(255,255,255,0.22)"/>
        <line x1="5" y1="12" x2="19" y2="12" stroke="#420b09" stroke-width="1.5"/>
      </g>`).join('')}
    </g>`
  ),
  a762: svg('0 0 64 64',
    lg('a7b', '0', '0', '1', '0', [['0%', '#70521c'], ['40%', '#e0b862'], ['75%', '#aa7c2c'], ['100%', '#563c10']]) +
    lg('a7t', '0', '0', '1', '0', [['0%', '#623014'], ['45%', '#cc7438'], ['100%', '#4a210c']]),
    `<g transform="translate(8,3)">
      ${[0, 16, 32].map(x => `<g transform="translate(${x},0)">
        <path d="M5 17 L7 3 L10 3 L12 17 Z" fill="url(#a7t)"/>
        <path d="M7 3 L8.5 0.5 L10 3 Z" fill="#222"/>
        <path d="M3.5 22 L5 17 L12 17 L13.5 22 L13.5 52 L3.5 52 Z" fill="url(#a7b)"/>
        <rect x="2.5" y="52" width="12" height="4" rx="1" fill="#4b3510"/>
        <rect x="5.5" y="22" width="1.8" height="29" fill="rgba(255,255,255,0.24)"/>
      </g>`).join('')}
    </g>`
  ),

  // ---------- 护甲 ----------
  vest1: svg('0 0 64 64',
    lg('v1', '0', '0', '0', '1', [['0%', '#3d4d63'], ['100%', '#222b38']]),
    `<path d="M16 8 L24 8 L26 16 L38 16 L40 8 L48 8 L50 22 L54 28 L52 54 L12 54 L10 28 L14 22 Z" fill="url(#v1)" stroke="#5c7291" stroke-width="1.5"/>
     <rect x="18" y="24" width="28" height="24" rx="2" fill="#2b3647" stroke="#475870" stroke-width="1"/>
     <line x1="18" y1="31" x2="46" y2="31" stroke="#181f29" stroke-width="2"/>
     <line x1="18" y1="38" x2="46" y2="38" stroke="#181f29" stroke-width="2"/>
     <rect x="22" y="18" width="20" height="4" rx="1" fill="#181f29"/>`
  ),
  vest2: svg('0 0 64 64',
    lg('v2', '0', '0', '0', '1', [['0%', '#4d5742'], ['100%', '#2b3224']]),
    `<path d="M14 7 L23 7 L25 15 L39 15 L41 7 L50 7 L53 22 L56 30 L54 56 L10 56 L8 30 L11 22 Z" fill="url(#v2)" stroke="#728062" stroke-width="1.5"/>
     <rect x="16" y="21" width="32" height="29" rx="2" fill="#37402f" stroke="#5b694f" stroke-width="1"/>
     ${[26, 32, 38].map(y => `<line x1="17" y1="${y}" x2="47" y2="${y}" stroke="#20261b" stroke-width="2"/>`).join('')}
     ${[18, 28, 38].map(x => `<rect x="${x}" y="40" width="8" height="12" rx="1" fill="#283022" stroke="#5b694f" stroke-width="0.8"/>`).join('')}
     <rect x="24" y="16" width="16" height="4" rx="1" fill="#1b2016"/>`
  ),
  vest3: svg('0 0 64 64',
    lg('v3', '0', '0', '0', '1', [['0%', '#383a42'], ['100%', '#1a1b20']]) +
    lg('v3p', '0', '0', '1', '1', [['0%', '#555863'], ['100%', '#23252b']]),
    `<path d="M12 6 L23 6 L25 14 L39 14 L41 6 L52 6 L56 22 L58 34 L55 57 L9 57 L6 34 L8 22 Z" fill="url(#v3)" stroke="#6c7080" stroke-width="1.5"/>
     <path d="M8 14 L18 14 L18 26 L6 26 Z M46 14 L56 14 L58 26 L46 26 Z" fill="#292b32" stroke="#525663" stroke-width="1"/>
     <rect x="16" y="19" width="32" height="32" rx="3" fill="url(#v3p)" stroke="#787d8f" stroke-width="1.2"/>
     ${[25, 31, 37].map(y => `<line x1="17" y1="${y}" x2="47" y2="${y}" stroke="#15161a" stroke-width="2"/>`).join('')}
     ${[18, 28, 38].map(x => `<rect x="${x}" y="40" width="8" height="12" rx="1" fill="#1e2026" stroke="#646878" stroke-width="0.9"/>`).join('')}
     <rect x="19" y="21" width="10" height="3" rx="0.5" fill="#c94030"/>`
  ),

  // ---------- 背包 ----------
  bag1: svg('0 0 64 64',
    lg('b1', '0', '0', '1', '1', [['0%', '#615446'], ['100%', '#362d24']]),
    `<rect x="14" y="14" width="36" height="40" rx="8" fill="url(#b1)" stroke="#827260" stroke-width="1.5"/>
     <path d="M24 14 Q32 6 40 14" fill="none" stroke="#827260" stroke-width="3"/>
     <rect x="18" y="30" width="28" height="18" rx="4" fill="#463c32" stroke="#706252" stroke-width="1"/>
     <rect x="26" y="28" width="12" height="4" rx="1" fill="#1e1a16"/>`
  ),
  bag2: svg('0 0 64 64',
    lg('b2', '0', '0', '1', '1', [['0%', '#4d5846'], ['100%', '#283024']]),
    `<rect x="12" y="12" width="40" height="44" rx="7" fill="url(#b2)" stroke="#6e7d64" stroke-width="1.5"/>
     <path d="M22 12 Q32 5 42 12" fill="none" stroke="#6e7d64" stroke-width="3.5"/>
     <rect x="16" y="18" width="32" height="14" rx="3" fill="#3a4234" stroke="#606e56" stroke-width="1"/>
     <rect x="16" y="35" width="32" height="16" rx="3" fill="#32392d" stroke="#606e56" stroke-width="1"/>
     <line x1="18" y1="41" x2="46" y2="41" stroke="#1d2219" stroke-width="2"/>
     <line x1="18" y1="46" x2="46" y2="46" stroke="#1d2219" stroke-width="2"/>`
  ),
  bag3: svg('0 0 64 84',
    lg('b3', '0', '0', '1', '1', [['0%', '#3b4a5e'], ['100%', '#1d2530']]),
    `<rect x="10" y="10" width="44" height="66" rx="8" fill="url(#b3)" stroke="#5b718f" stroke-width="1.6"/>
     <rect x="12" y="8" width="40" height="16" rx="5" fill="#485a73" stroke="#7089ab" stroke-width="1.2"/>
     <rect x="16" y="30" width="32" height="20" rx="3" fill="#2c3847" stroke="#5b718f" stroke-width="1"/>
     <rect x="16" y="54" width="32" height="16" rx="3" fill="#252f3d" stroke="#5b718f" stroke-width="1"/>
     <rect x="20" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <rect x="39" y="21" width="5" height="9" rx="1" fill="#181c22"/>
     <line x1="18" y1="62" x2="46" y2="62" stroke="#141a22" stroke-width="2.5"/>`
  ),

  // ---------- 医疗 ----------
  band: svg('0 0 64 64',
    lg('bnd', '0', '0', '1', '1', [['0%', '#f2ece1'], ['100%', '#bfb5a4']]),
    `<ellipse cx="32" cy="34" rx="20" ry="18" fill="url(#bnd)" stroke="#9e9484" stroke-width="1.5"/>
     <ellipse cx="32" cy="28" rx="18" ry="14" fill="#f7f2e8" stroke="#cfc6b6" stroke-width="1"/>
     <ellipse cx="32" cy="28" rx="7" ry="5" fill="#70685c"/>
     <path d="M46 34 L54 44 L44 48 L38 40 Z" fill="#e6dfd1" stroke="#9e9484" stroke-width="1"/>`
  ),
  medkit: svg('0 0 64 112',
    lg('mk', '0', '0', '1', '1', [['0%', '#d9382e'], ['100%', '#871c16']]),
    `<rect x="20" y="6" width="24" height="10" rx="3" fill="none" stroke="#c4c8cc" stroke-width="4"/>
     <rect x="8" y="14" width="48" height="88" rx="8" fill="url(#mk)" stroke="#f27a72" stroke-width="1.5"/>
     <rect x="14" y="22" width="36" height="72" rx="4" fill="rgba(0,0,0,0.16)"/>
     <rect x="27" y="42" width="10" height="32" rx="2" fill="#fff"/>
     <rect x="16" y="53" width="32" height="10" rx="2" fill="#fff"/>`
  ),
  stim: svg('0 0 64 64',
    lg('st1', '0', '0', '1', '1', [['0%', '#ffd86b'], ['100%', '#c9881a']]),
    `<g transform="translate(32,32) rotate(-45) translate(-32,-32)">
      <rect x="26" y="10" width="12" height="34" rx="2" fill="url(#st1)" stroke="#ffe9a3" stroke-width="1.2"/>
      <rect x="24" y="8" width="16" height="5" rx="1" fill="#3a424d"/>
      <rect x="28" y="44" width="8" height="8" fill="#c4ccd4"/>
      <line x1="32" y1="52" x2="32" y2="60" stroke="#e6edf5" stroke-width="2"/>
      <rect x="28" y="18" width="8" height="16" rx="1" fill="#2c8c4a"/>
    </g>`
  ),

  // ---------- 战利品 / 奢侈品 ----------
  keycard: svg('0 0 64 64',
    lg('kc', '0', '0', '1', '1', [['0%', '#4a4e57'], ['100%', '#23262b']]),
    `<rect x="6" y="16" width="52" height="34" rx="4" fill="url(#kc)" stroke="#8890a0" stroke-width="1.4"/>
     <rect x="6" y="22" width="52" height="7" fill="#141518"/>
     <rect x="12" y="34" width="11" height="9" rx="1.5" fill="#e5b85c"/>
     <line x1="28" y1="36" x2="50" y2="36" stroke="#c8ced9" stroke-width="2"/>
     <line x1="28" y1="42" x2="42" y2="42" stroke="#8b929e" stroke-width="2"/>`
  ),
  lighter: svg('0 0 64 64',
    lg('lt', '0', '0', '1', '1', [['0%', '#ffe082'], ['50%', '#d99e32'], ['100%', '#875c14']]),
    `<path d="M29 14 Q32 4 36 12 Q39 18 32 22 Q26 18 29 14 Z" fill="#ff9e38"/>
     <path d="M30 16 Q32 9 34 14 Q35 18 32 20 Q29 18 30 16 Z" fill="#fff2a6"/>
     <rect x="18" y="24" width="28" height="32" rx="3" fill="url(#lt)" stroke="#fff0b8" stroke-width="1.2"/>
     <path d="M18 24 L12 14 L34 10 L38 24 Z" fill="url(#lt)" stroke="#fff0b8" stroke-width="1"/>
     <rect x="22" y="28" width="4" height="24" fill="rgba(255,255,255,0.28)"/>`
  ),
  towel: svg('0 0 64 64',
    lg('tw', '0', '0', '1', '1', [['0%', '#ffffff'], ['100%', '#cfc7ba']]),
    `<path d="M20 10 L44 10 L54 22 L48 30 L44 26 L44 54 L20 54 L20 26 L16 30 L10 22 Z" fill="url(#tw)" stroke="#a39a8c" stroke-width="1.4"/>
     <path d="M26 10 L32 28 L38 10" fill="none" stroke="#9e9587" stroke-width="2"/>
     <rect x="19" y="32" width="26" height="4" rx="1" fill="#d9b268"/>`
  ),
  wine: svg('0 0 64 112',
    lg('wn', '0', '0', '1', '0', [['0%', '#243018'], ['40%', '#4d6134'], ['100%', '#182110']]),
    `<rect x="26" y="8" width="12" height="10" rx="1" fill="#9e2028"/>
     <path d="M26 18 L38 18 L38 36 L48 48 L48 102 Q48 106 44 106 L20 106 Q16 106 16 102 L16 48 L26 36 Z" fill="url(#wn)" stroke="#6d874d" stroke-width="1.2"/>
     <rect x="20" y="54" width="24" height="30" rx="1" fill="#efe6d5" stroke="#c89e52" stroke-width="1"/>
     <rect x="24" y="64" width="16" height="4" fill="#8c1d18"/>
     <rect x="22" y="48" width="3" height="52" fill="rgba(255,255,255,0.2)"/>`
  ),
  champagne: svg('0 0 64 112',
    lg('ch', '0', '0', '1', '0', [['0%', '#38451e'], ['45%', '#6e823c'], ['100%', '#252e12']]) +
    lg('chf', '0', '0', '1', '0', [['0%', '#b58428'], ['50%', '#ffe082'], ['100%', '#8f6318']]),
    `<path d="M26 8 L38 8 L40 36 L50 50 L50 102 Q50 106 46 106 L18 106 Q14 106 14 102 L14 50 L24 36 Z" fill="url(#ch)" stroke="#8fa654" stroke-width="1.2"/>
     <path d="M26 8 L38 8 L39.5 34 L24.5 34 Z" fill="url(#chf)"/>
     <rect x="20" y="56" width="24" height="24" rx="1" fill="#f7f0e2" stroke="#d4a654" stroke-width="1.2"/>
     <circle cx="32" cy="68" r="5" fill="#d4a654"/>
     <rect x="21" y="48" width="3" height="52" fill="rgba(255,255,255,0.22)"/>`
  ),
  cigar: svg('0 0 112 64',
    lg('cg', '0', '0', '1', '1', [['0%', '#754120'], ['100%', '#3d1f0d']]),
    `<rect x="8" y="10" width="96" height="44" rx="4" fill="url(#cg)" stroke="#c8964e" stroke-width="2"/>
     <rect x="14" y="16" width="84" height="32" rx="2" fill="#2a1408"/>
     ${[20, 30, 40].map(y => `<rect x="18" y="${y}" width="76" height="7" rx="3" fill="#8f5329" stroke="#5c3214" stroke-width="0.8"/><rect x="64" y="${y}" width="8" height="7" fill="#d9a441"/>`).join('')}`
  ),
  phone: svg('0 0 64 64',
    lg('ph', '0', '0', '1', '1', [['0%', '#38465e'], ['100%', '#151b24']]),
    `<rect x="16" y="6" width="32" height="52" rx="5" fill="#181a1f" stroke="#727a88" stroke-width="1.5"/>
     <rect x="19" y="11" width="26" height="42" rx="2" fill="url(#ph)"/>
     <path d="M19 11 L45 11 L19 42 Z" fill="rgba(255,255,255,0.12)"/>
     <rect x="27" y="8" width="10" height="1.8" rx="1" fill="#444"/>`
  ),
  cash: svg('0 0 64 64',
    lg('cs', '0', '0', '1', '1', [['0%', '#5aa366'], ['100%', '#2c5c34']]),
    `<rect x="10" y="22" width="44" height="26" rx="2" fill="#234a29" stroke="#7bc486" stroke-width="1"/>
     <rect x="8" y="18" width="44" height="26" rx="2" fill="#32693b" stroke="#7bc486" stroke-width="1"/>
     <rect x="6" y="14" width="44" height="26" rx="2" fill="url(#cs)" stroke="#9ae0a5" stroke-width="1.2"/>
     <rect x="23" y="14" width="10" height="26" fill="#e8d6a0"/>
     <circle cx="28" cy="27" r="4" fill="#32693b"/>`
  ),
  ssd: svg('0 0 64 64',
    lg('ss', '0', '0', '1', '1', [['0%', '#4a5568'], ['100%', '#1e242e']]),
    `<rect x="12" y="8" width="40" height="48" rx="4" fill="url(#ss)" stroke="#8fa0b8" stroke-width="1.5"/>
     <rect x="17" y="14" width="30" height="24" rx="2" fill="#181c24" stroke="#4a90d9" stroke-width="1"/>
     <circle cx="42" cy="48" r="2.5" fill="#4ce07a"/>
     <line x1="18" y1="48" x2="34" y2="48" stroke="#8fa0b8" stroke-width="2"/>`
  ),
  laptop: svg('0 0 64 64',
    lg('lp', '0', '0', '1', '1', [['0%', '#62b0ff'], ['100%', '#1d3c66']]),
    `<rect x="10" y="10" width="44" height="30" rx="2" fill="#1e2229" stroke="#8e96a3" stroke-width="1.5"/>
     <rect x="13" y="13" width="38" height="24" rx="1" fill="url(#lp)"/>
     <polygon points="10,40 54,40 60,54 4,54" fill="#9da5b3" stroke="#cfd6e0" stroke-width="1"/>
     <polygon points="14,43 50,43 53,49 11,49" fill="#2a2f38"/>`
  ),
  gpu: svg('0 0 112 64',
    lg('gp', '0', '0', '1', '1', [['0%', '#3b404a'], ['100%', '#1a1c21']]),
    `<rect x="8" y="12" width="96" height="40" rx="4" fill="url(#gp)" stroke="#8b94a3" stroke-width="1.6"/>
     <rect x="4" y="10" width="5" height="46" rx="1" fill="#b8c0cc"/>
     <circle cx="38" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="76" cy="32" r="14" fill="#121418" stroke="#5b6270" stroke-width="1.5"/>
     <circle cx="38" cy="32" r="4" fill="#c89e52"/>
     <circle cx="76" cy="32" r="4" fill="#c89e52"/>
     <rect x="24" y="52" width="44" height="5" fill="#d4a654"/>`
  ),
  watch: svg('0 0 64 64',
    lg('wt', '0', '0', '1', '1', [['0%', '#ffe48a'], ['50%', '#d49b35'], ['100%', '#785112']]) +
    rg('wtf', '0.5', '0.5', '0.5', [['0%', '#2b241c'], ['100%', '#0f0c09']]),
    `<rect x="22" y="4" width="20" height="56" rx="3" fill="url(#wt)" stroke="#fff0b8" stroke-width="1"/>
     <circle cx="32" cy="32" r="18" fill="url(#wt)" stroke="#fff0b8" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="13.5" fill="url(#wtf)" stroke="#a87924" stroke-width="1"/>
     <line x1="32" y1="32" x2="32" y2="23" stroke="#ffe082" stroke-width="2" stroke-linecap="round"/>
     <line x1="32" y1="32" x2="40" y2="34" stroke="#ffe082" stroke-width="1.6" stroke-linecap="round"/>
     <circle cx="32" cy="32" r="2" fill="#ffe082"/>`
  ),
  jewel: svg('0 0 64 64',
    lg('jw', '0', '0', '1', '1', [['0%', '#6b222e'], ['100%', '#2e0d12']]),
    `<rect x="8" y="28" width="48" height="26" rx="4" fill="url(#jw)" stroke="#e0b458" stroke-width="1.6"/>
     <path d="M8 28 L14 12 L50 12 L56 28 Z" fill="#822938" stroke="#e0b458" stroke-width="1.4"/>
     <rect x="28" y="26" width="8" height="6" rx="1" fill="#ffe082"/>
     <circle cx="24" cy="24" r="4" fill="#6ce6ff"/>
     <circle cx="36" cy="23" r="5" fill="#ffe082"/>
     <circle cx="44" cy="25" r="3.5" fill="#ff5470"/>`
  ),
  painting: svg('0 0 64 168',
    lg('pt', '0', '0', '0', '1', [['0%', '#241814'], ['50%', '#a85528'], ['100%', '#f2b866']]),
    `<rect x="8" y="8" width="48" height="152" rx="3" fill="#4a2815" stroke="#d4a654" stroke-width="3"/>
     <rect x="14" y="14" width="36" height="140" fill="url(#pt)" stroke="#f0c878" stroke-width="1.2"/>
     <circle cx="34" cy="64" r="12" fill="rgba(255,235,175,0.85)"/>
     <path d="M14 112 Q28 96 50 116 L50 154 L14 154 Z" fill="#1a100c"/>`
  ),
  vase: svg('0 0 64 96',
    lg('vs', '0', '0', '1', '0', [['0%', '#b8cad6'], ['35%', '#ffffff'], ['75%', '#a2b8c7'], ['100%', '#6e8391']]),
    `<path d="M24 8 L40 8 L38 22 C52 34 52 62 42 86 L22 86 C12 62 12 34 26 22 Z" fill="url(#vs)" stroke="#4c6b8a" stroke-width="1.5"/>
     <ellipse cx="32" cy="8" rx="8" ry="2.5" fill="#2c435c"/>
     <path d="M18 46 Q32 38 46 46 Q46 56 32 62 Q18 56 18 46 Z" fill="none" stroke="#2c5888" stroke-width="2.5"/>
     <circle cx="32" cy="50" r="5" fill="none" stroke="#2c5888" stroke-width="2"/>
     <rect x="22" y="82" width="20" height="4" rx="1" fill="#d4a654"/>`
  ),
  goldbar: svg('0 0 64 64',
    lg('gb1', '0', '0', '1', '1', [['0%', '#fff4b8'], ['45%', '#ffca42'], ['100%', '#a86b0c']]) +
    lg('gb2', '0', '0', '0', '1', [['0%', '#ffd866'], ['100%', '#9c6008']]),
    `<polygon points="10,42 20,20 44,20 54,42" fill="url(#gb2)" stroke="#fff2b0" stroke-width="1.2"/>
     <polygon points="16,38 22,22 42,22 48,38" fill="url(#gb1)"/>
     <polygon points="10,42 54,42 50,48 14,48" fill="#8c5406"/>
     <text x="32" y="34" text-anchor="middle" font-size="8" font-weight="bold" fill="#784604" font-family="sans-serif">999.9</text>`
  ),
  heart: svg('0 0 64 64',
    rg('ht', '0.4', '0.35', '0.65', [['0%', '#fff0a8'], ['30%', '#ff4a38'], ['75%', '#b81018'], ['100%', '#5c0408']]),
    `<polygon points="32,6 54,22 46,52 18,52 10,22" fill="url(#ht)" stroke="#ffd699" stroke-width="1.5"/>
     <polygon points="32,6 44,24 32,48 20,24" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,6 54,22 44,24" fill="rgba(255,210,130,0.35)"/>
     <polygon points="10,22 20,24 18,52" fill="rgba(0,0,0,0.22)"/>
     <circle cx="25" cy="18" r="2.5" fill="#fff"/>`
  ),

  // ---------- B1 矩阵数据穹顶专属科技藏品 ----------
  neurochip: svg('0 0 64 64',
    lg('nc1', '0', '0', '1', '1', [['0%', '#284a45'], ['100%', '#0e1c1a']]) +
    lg('nc2', '0', '0', '1', '1', [['0%', '#80fff0'], ['100%', '#1ab8a0']]),
    `<rect x="12" y="12" width="40" height="40" rx="4" fill="url(#nc1)" stroke="#4ae8d0" stroke-width="1.5"/>
     ${[20, 28, 36, 44].map(p => `<line x1="${p}" y1="6" x2="${p}" y2="12" stroke="#d4a654" stroke-width="2"/><line x1="${p}" y1="52" x2="${p}" y2="58" stroke="#d4a654" stroke-width="2"/><line x1="6" y1="${p}" x2="12" y2="${p}" stroke="#d4a654" stroke-width="2"/><line x1="52" y1="${p}" x2="58" y2="${p}" stroke="#d4a654" stroke-width="2"/>`).join('')}
     <rect x="21" y="21" width="22" height="22" rx="2" fill="#091211" stroke="url(#nc2)" stroke-width="1.8"/>
     <circle cx="32" cy="32" r="5" fill="#5cf7e0"/>`
  ),
  matrixkey: svg('0 0 64 64',
    lg('mk1', '0', '0', '1', '1', [['0%', '#3b484c'], ['100%', '#151c1e']]) +
    lg('mk2', '0', '0', '1', '0', [['0%', '#62ffe8'], ['100%', '#18b098']]),
    `<path d="M10 20 L42 20 L54 28 L54 42 L42 48 L10 48 Z" fill="url(#mk1)" stroke="#6cf5df" stroke-width="1.5"/>
     <rect x="15" y="26" width="24" height="16" rx="2" fill="#0b1416" stroke="#368075" stroke-width="1"/>
     <rect x="18" y="30" width="18" height="3" fill="url(#mk2)"/>
     <rect x="18" y="36" width="12" height="2.5" fill="#4ad4be"/>
     <circle cx="46" cy="34" r="3.5" fill="#ff3b2f"/>`
  ),
  aibox: svg('0 0 64 64',
    lg('ab1', '0', '0', '1', '1', [['0%', '#2a3338'], ['100%', '#0f1417']]) +
    rg('ab2', '0.5', '0.5', '0.5', [['0%', '#9afff0'], ['45%', '#26d4bc'], ['100%', '#092420']]),
    `<rect x="10" y="10" width="44" height="44" rx="5" fill="url(#ab1)" stroke="#5ae6d0" stroke-width="1.6"/>
     <path d="M10 20 L20 10 M44 10 L54 20 M10 44 L20 54 M44 54 L54 44" stroke="#428c82" stroke-width="2"/>
     <circle cx="32" cy="32" r="12" fill="url(#ab2)" stroke="#a8fff2" stroke-width="1.4"/>
     <circle cx="32" cy="32" r="4" fill="#fff"/>`
  ),
  qcore: svg('0 0 64 64',
    rg('qc1', '0.5', '0.45', '0.55', [['0%', '#ffffff'], ['30%', '#7affea'], ['75%', '#109c88'], ['100%', '#042622']]),
    `<polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="url(#qc1)" stroke="#b8fff4" stroke-width="1.6"/>
     <polygon points="32,6 54,19 32,32 10,19" fill="rgba(255,255,255,0.22)"/>
     <polygon points="32,32 54,19 54,45 32,58" fill="rgba(0,0,0,0.22)"/>
     <circle cx="32" cy="32" r="7" fill="none" stroke="#fff" stroke-width="1.5"/>
     <circle cx="32" cy="32" r="3" fill="#fff"/>`
  ),
};

// ---------- 头盔 / 重甲 / 胸挂 / 配件 ----------
const helm = (id, c1, c2, st, extra) => svg('0 0 64 64', lg(id, '0', '0', '0', '1', [['0%', c1], ['100%', c2]]),
  `<path d="M10 40 Q10 12 32 11 Q54 12 54 40 L54 46 L44 46 L42 40 L22 40 L20 46 L10 46 Z" fill="url(#${id})" stroke="${st}" stroke-width="1.5"/>
   <path d="M14 30 Q32 22 50 30" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>${extra}`);
Object.assign(SVG_ICONS, {
  helm1: helm('h1', '#4a5366', '#262b36', '#6f7a92', `<rect x="16" y="40" width="32" height="12" rx="2" fill="rgba(160,200,255,0.25)" stroke="#8ea2c4" stroke-width="1"/>`),
  helm2: helm('h2', '#5c6448', '#30361f', '#7e8a62', `<rect x="27" y="11" width="10" height="7" rx="1" fill="#1d2115" stroke="#5c6745"/><rect x="7" y="30" width="5" height="12" rx="1" fill="#1d2115"/><rect x="52" y="30" width="5" height="12" rx="1" fill="#1d2115"/>`),
  helm3: helm('h3', '#3c3f48', '#18191e', '#707482', `<rect x="14" y="36" width="36" height="16" rx="3" fill="#24262d" stroke="#5c606e" stroke-width="1.2"/>${[19, 25, 31, 37, 43].map(x => `<rect x="${x}" y="40" width="3" height="8" fill="#0e0f12"/>`).join('')}`),
  vest4: svg('0 0 64 64', lg('v4', '0', '0', '0', '1', [['0%', '#2f3a33'], ['100%', '#141a16']]) + lg('v4p', '0', '0', '1', '1', [['0%', '#5d6b60'], ['100%', '#222a24']]),
    `<path d="M11 6 L23 6 L25 13 L39 13 L41 6 L53 6 L57 22 L59 34 L56 58 L8 58 L5 34 L7 22 Z" fill="url(#v4)" stroke="#71806f" stroke-width="1.5"/>
     <path d="M5 14 L17 14 L17 30 L3 30 Z M47 14 L59 14 L61 30 L47 30 Z" fill="#1c231e" stroke="#56645a" stroke-width="1"/>
     <rect x="15" y="17" width="34" height="36" rx="3" fill="url(#v4p)" stroke="#8a9a8a" stroke-width="1.3"/>
     <rect x="18" y="45" width="28" height="10" rx="1" fill="#2a332c" stroke="#56645a" stroke-width="0.8"/>
     <rect x="19" y="20" width="12" height="3" rx="0.5" fill="#e0a030"/><rect x="33" y="20" width="12" height="3" rx="0.5" fill="#e0a030"/>`),
});
const rig = (id, c1, c2, n, rows) => svg('0 0 64 64', lg(id, '0', '0', '0', '1', [['0%', c1], ['100%', c2]]),
  `<path d="M18 6 L24 6 L26 18 L38 18 L40 6 L46 6 L48 20 L48 28 L16 28 L16 20 Z" fill="none" stroke="${c1}" stroke-width="3"/>
   <rect x="8" y="26" width="48" height="${rows * 13 + 6}" rx="3" fill="url(#${id})" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
   ${Array.from({ length: rows }, (_, r) => Array.from({ length: n }, (_, i) => { const w = 44 / n; return `<rect x="${10 + i * w}" y="${29 + r * 13}" width="${w - 2}" height="11" rx="1.5" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.14)" stroke-width="0.8"/><rect x="${11 + i * w}" y="${30 + r * 13}" width="${w - 4}" height="3" fill="rgba(255,255,255,0.12)"/>`; }).join('')).join('')}`);
Object.assign(SVG_ICONS, { rig1: rig('r1', '#6d6350', '#3e3729', 3, 1), rig2: rig('r2', '#56604a', '#2e3426', 4, 2), rig3: rig('r3', '#4a4e57', '#24262c', 5, 2) });
const steel = id => lg(id, '0', '0', '0', '1', [['0%', '#6a707a'], ['45%', '#2c3036'], ['100%', '#15171a']]);
const can = (id, x0, x1, r) => svg('0 0 64 64', steel(id), `<g transform="rotate(-30 32 32)"><rect x="${x0}" y="${32 - r}" width="${x1 - x0}" height="${r * 2}" rx="3" fill="url(#${id})" stroke="#7a808c" stroke-width="1"/>${Array.from({ length: Math.floor((x1 - x0 - 12) / 3) }, (_, i) => `<line x1="${x0 + 6 + i * 3}" y1="${32 - r + 1}" x2="${x0 + 6 + i * 3}" y2="${32 + r - 1}" stroke="rgba(0,0,0,0.35)" stroke-width="1"/>`).join('')}<rect x="${x0 - 3}" y="${32 - r * 0.45}" width="3" height="${r * 0.9}" fill="#3a3e45"/></g>`);
Object.assign(SVG_ICONS, {
  sup9: can('s9', 10, 54, 7), supR: can('sR', 6, 58, 9),
  comp: svg('0 0 64 64', steel('cp'), `<g transform="rotate(-30 32 32)"><rect x="16" y="24" width="32" height="16" rx="2" fill="url(#cp)" stroke="#7a808c"/>${[22, 30, 38].map(x => `<rect x="${x}" y="27" width="4" height="10" rx="1" fill="#0b0c0e"/>`).join('')}<rect x="12" y="28" width="4" height="8" fill="#3a3e45"/></g>`),
  vgrip: svg('0 0 64 64', lg('vg', '0', '0', '1', '0', [['0%', '#1a1c20'], ['50%', '#3c4048'], ['100%', '#16171a']]), `<rect x="14" y="10" width="36" height="8" rx="1.5" fill="#2b2e34" stroke="#5c616c"/><rect x="24" y="16" width="16" height="40" rx="4" fill="url(#vg)" stroke="#5c616c"/>${[24, 30, 36, 42, 48].map(y => `<line x1="25" y1="${y}" x2="39" y2="${y}" stroke="#0d0e10" stroke-width="1.5"/>`).join('')}`),
  agrip: svg('0 0 64 64', lg('ag', '0', '0', '1', '1', [['0%', '#3c4048'], ['100%', '#16171a']]), `<path d="M8 22 L56 22 L56 28 L50 30 L18 44 L12 40 Z" fill="url(#ag)" stroke="#5c616c" stroke-width="1.2"/><rect x="8" y="18" width="48" height="6" rx="1" fill="#2b2e34"/>`),
  stockT: svg('0 0 64 64', lg('st', '0', '0', '0', '1', [['0%', '#40444c'], ['100%', '#18191d']]), `<path d="M4 26 L40 22 L58 20 L60 46 L48 46 L42 36 L4 34 Z" fill="url(#st)" stroke="#646a76" stroke-width="1.2"/><rect x="56" y="18" width="5" height="30" rx="1.5" fill="#0e0f11"/><rect x="26" y="18" width="16" height="5" rx="1" fill="#2a2d33"/>`),
  stockL: svg('0 0 64 64', lg('sl', '0', '0', '0', '1', [['0%', '#5b616b'], ['100%', '#25282d']]), `<path d="M4 28 L56 22 L58 44 L50 44 L50 32 L4 34 Z" fill="none" stroke="url(#sl)" stroke-width="4" stroke-linejoin="round"/><rect x="54" y="20" width="5" height="26" rx="1.5" fill="#121315"/>`),
});
const mag = (id, h, w, curve, drum) => svg('0 0 64 64', lg(id, '0', '0', '1', '0', [['0%', '#16171a'], ['50%', '#3a3d44'], ['100%', '#121315']]),
  drum ? `<rect x="22" y="6" width="14" height="16" rx="1" fill="url(#${id})" stroke="#5c616c"/><circle cx="29" cy="38" r="20" fill="url(#${id})" stroke="#5c616c" stroke-width="1.3"/><circle cx="29" cy="38" r="7" fill="#24262b" stroke="#707582"/><text x="29" y="41" font-size="7" fill="#e0a030" text-anchor="middle" font-family="sans-serif" font-weight="700">60</text>`
    : `<path d="M${32 - w / 2} 6 L${32 + w / 2} 6 L${32 + w / 2 + curve} ${6 + h} L${32 - w / 2 + curve} ${6 + h} Z" fill="url(#${id})" stroke="#5c616c" stroke-width="1.2"/>${Array.from({ length: 5 }, (_, i) => `<circle cx="${32 + curve * (0.2 + i * 0.15)}" cy="${14 + i * (h - 14) / 5}" r="1.4" fill="#0b0c0e"/>`).join('')}<rect x="${32 - w / 2 + curve - 1}" y="${4 + h}" width="${w + 2}" height="5" rx="1" fill="#25272c"/>`);
Object.assign(SVG_ICONS, { mag9x: mag('m9', 50, 10, 0, false), drum556: mag('md', 54, 16, 6, false), mag762x: mag('m7', 48, 14, 8, false) });

// 穿甲弹/独头弹：沿用普通弹图标，弹头涂色 + 角标
const AP_OF = { a9ap: ['a9', '#3a8a4a', 'AP'], a556ap: ['a556', '#2f6fbf', 'AP'], a762ap: ['a762', '#b02a24', 'AP'], a12slug: ['a12', '#e0a030', 'SLUG'] };
for (const [k, [base, col, tag]] of Object.entries(AP_OF)) {
  SVG_ICONS[k] = SVG_ICONS[base].replace('</svg>', `<rect x="4" y="2" width="56" height="5" rx="1" fill="${col}"/><rect x="${tag.length > 2 ? 30 : 40}" y="50" width="${tag.length > 2 ? 32 : 22}" height="12" rx="2" fill="${col}"/><text x="${tag.length > 2 ? 46 : 51}" y="59.5" font-size="9" fill="#fff" text-anchor="middle" font-family="sans-serif" font-weight="800">${tag}</text></svg>`);
}

export function iconHtml(key) {
  if (WEAPON_ICONS[key]) return `<img src="${WEAPON_ICONS[key]}" alt="" draggable="false">`;
  return SVG_ICONS[key] || '';
}
