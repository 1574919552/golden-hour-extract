// 把关卡数据搭成 3D 场景。全部用代码生成，不依赖任何图片或模型文件。
import * as THREE from 'three';
import { CELL, N, WALL_H } from './map.js';

function canvasTex(w, h, draw, rep = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

const noise = (ctx, w, h, a) => { const d = ctx.getImageData(0, 0, w, h); for (let i = 0; i < d.data.length; i += 4) { const n = (Math.random() - 0.5) * a; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n; } ctx.putImageData(d, 0, 0); };

export function buildScene(map, renderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2a1810);
  scene.fog = new THREE.Fog(0x3a2214, 14, 62);

  const hemi = new THREE.HemisphereLight(0xffd6a8, 0x3b2618, 1.35); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffa860, 1.5); sun.position.set(-40, 18, -25); scene.add(sun);
  scene.add(new THREE.AmbientLight(0x6a4a3a, 0.5));

  const S = N * CELL;
  const objs = { scene, containers: [], extracts: [], dyn: [] };

  // ---------- 地面 ----------
  const floorTex = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,.10)'; c.lineWidth = 2; c.strokeRect(1, 1, w - 2, h - 2); c.strokeStyle = 'rgba(0,0,0,.05)'; for (let i = 16; i < w; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); } noise(c, w, h, 22); });
  const fGeo = new THREE.PlaneGeometry(CELL, CELL); fGeo.rotateX(-Math.PI / 2);
  let nf = 0; for (let i = 0; i < N * N; i++) if (map.g[i] !== 1) nf++;
  const floors = new THREE.InstancedMesh(fGeo, new THREE.MeshLambertMaterial({ map: floorTex }), nf);
  const m4 = new THREE.Matrix4(), col = new THREE.Color();
  let k = 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (map.g[y * N + x] === 1) continue;
    m4.makeTranslation((x + 0.5) * CELL, 0, (y + 0.5) * CELL); floors.setMatrixAt(k, m4);
    col.setHex(map.floorCol[y * N + x]).multiplyScalar(0.92 + ((x * 7 + y * 13) % 5) * 0.02); floors.setColorAt(k, col); k++;
  }
  scene.add(floors);

  // ---------- 天花板 ----------
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(S, S), new THREE.MeshLambertMaterial({ color: 0x5a4636, emissive: 0x1a120c }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(S / 2, WALL_H, S / 2); scene.add(ceil);

  // ---------- 墙 ----------
  const wallTex = canvasTex(128, 256, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#e9dcc6'); gr.addColorStop(.72, '#d9c7aa'); gr.addColorStop(.73, '#5a3a26'); gr.addColorStop(1, '#4a2e1e');
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(120,80,40,.08)'; for (let i = 0; i < w; i += 16) c.fillRect(i, 0, 6, h * .72);
    noise(c, w, h, 10);
  });
  const isFloor = (x, y) => map.at(x, y) !== 1;
  const wallCells = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (map.at(x, y) === 1 && (isFloor(x + 1, y) || isFloor(x - 1, y) || isFloor(x, y + 1) || isFloor(x, y - 1))) wallCells.push([x, y]);
  const wGeo = new THREE.BoxGeometry(CELL, WALL_H, CELL); wGeo.translate(0, WALL_H / 2, 0);
  const walls = new THREE.InstancedMesh(wGeo, new THREE.MeshLambertMaterial({ map: wallTex }), wallCells.length);
  wallCells.forEach(([x, y], i) => { m4.makeTranslation((x + 0.5) * CELL, 0, (y + 0.5) * CELL); walls.setMatrixAt(i, m4); });
  scene.add(walls);

  // ---------- 外墙落地窗（夕阳） ----------
  const winTex = canvasTex(128, 256, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ff9a4a'); gr.addColorStop(.45, '#ffcf86'); gr.addColorStop(.62, '#ffe7b8'); gr.addColorStop(.66, '#a8584a'); gr.addColorStop(1, '#3b2230');
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(40,20,20,.55)'; for (let i = 0; i < 9; i++) { const bx = Math.random() * w, bw = 8 + Math.random() * 20, bh = 20 + Math.random() * 70; c.fillRect(bx, h * .66 - bh, bw, bh + h); }
    c.fillStyle = '#2a1a12'; c.fillRect(0, 0, w, 6); c.fillRect(0, h - 6, w, 6); c.fillRect(0, 0, 5, h); c.fillRect(w - 5, 0, 5, h); c.fillRect(w / 2 - 2, 0, 4, h);
  });
  const winMat = new THREE.MeshBasicMaterial({ map: winTex, fog: false });
  const winGeo = new THREE.PlaneGeometry(CELL * 0.92, WALL_H * 0.8);
  const exterior = (x, y, dx, dy) => { let cx = x, cy = y; while (cx >= 0 && cy >= 0 && cx < N && cy < N) { if (map.at(cx, cy) !== 1) return false; cx += dx; cy += dy; } return true; };
  const winMats = [];
  for (const [x, y] of wallCells) {
    for (const [dx, dy, ry] of [[1, 0, Math.PI / 2], [-1, 0, -Math.PI / 2], [0, 1, 0], [0, -1, Math.PI]]) {
      if (!isFloor(x + dx, y + dy) || !exterior(x - dx, y - dy, -dx, -dy) || (x + y) % 2) continue;
      const m = new THREE.Mesh(winGeo, winMat);
      m.position.set((x + 0.5 + dx * 0.51) * CELL, WALL_H * 0.47, (y + 0.5 + dy * 0.51) * CELL); m.rotation.y = ry;
      scene.add(m); winMats.push(m);
      // 窗前一束暖光
      if ((x * 3 + y) % 5 === 0) { const pl = new THREE.PointLight(0xff9a50, 6, 9, 1.6); pl.position.set((x + 0.5 + dx * 1.2) * CELL, 2.2, (y + 0.5 + dy * 1.2) * CELL); scene.add(pl); }
    }
  }

  // ---------- 天花板灯 ----------
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffe2b0 });
  const lampGeo = new THREE.BoxGeometry(1.4, 0.06, 1.4);
  let lights = 0;
  for (const r of map.rooms) {
    const n = Math.max(1, Math.floor(r.w * r.h / 30));
    for (let i = 0; i < n; i++) {
      const x = (r.x + r.w * (i + 0.5) / n) * CELL, z = (r.y + r.h / 2) * CELL;
      const l = new THREE.Mesh(lampGeo, lampMat); l.position.set(x, WALL_H - 0.04, z); scene.add(l);
      if (lights < 14) { const pl = new THREE.PointLight(0xffc890, 9, 13, 1.5); pl.position.set(x, WALL_H - 0.5, z); scene.add(pl); lights++; }
    }
  }

  // ---------- 家具 ----------
  const mat = c => new THREE.MeshLambertMaterial({ color: c });
  const M = { wood: mat(0x6b4128), dark: mat(0x2e2420), fabric: mat(0x8a3d2c), cream: mat(0xe8dcc4), steel: mat(0x7c8186), brass: mat(0xc79a4a), green: mat(0x3f6b3a), marble: mat(0xd8d0c4), red: mat(0x9a2a22) };
  const box = (w, h, d, m, x = 0, y = 0, z = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y + h / 2, z); return b; };
  const PROPS = {
    bed: () => [box(1.8, 0.45, 1.9, M.cream), box(1.9, 0.9, 0.12, M.wood, 0, 0, -0.95), box(1.8, 0.1, 0.5, M.fabric, 0, 0.45, 0.6)],
    sofa: () => [box(1.8, 0.45, 0.8, M.fabric), box(1.8, 0.85, 0.2, M.fabric, 0, 0, -0.35)],
    table: () => [box(1.2, 0.05, 1.2, M.wood, 0, 0.7), box(0.12, 0.7, 0.12, M.dark)],
    stool: () => [box(0.4, 0.05, 0.4, M.fabric, 0, 0.75), box(0.08, 0.75, 0.08, M.brass)],
    planter: () => [box(0.8, 0.6, 0.8, M.dark), box(0.9, 1.2, 0.9, M.green, 0, 0.6)],
    pillar: () => [box(1.4, WALL_H, 1.4, M.marble), box(1.6, 0.2, 1.6, M.brass)],
    shelf: () => [box(1.8, 2.3, 0.6, M.wood, 0, 0, -0.6), box(1.7, 0.05, 0.5, M.dark, 0, 1.1, -0.6)],
    locker: () => [box(1.6, 2.1, 0.7, M.steel, 0, 0, -0.55)],
    counter: () => [box(1.9, 1.0, 1.0, M.dark, 0, 0, -0.4), box(2.0, 0.06, 1.1, M.marble, 0, 1.0, -0.4)],
    desk: () => [box(1.7, 0.75, 0.9, M.wood, 0, 0, -0.4), box(0.6, 0.4, 0.05, M.dark, 0, 0.75, -0.6)],
    plinth: () => [box(0.9, 1.1, 0.9, M.marble), box(0.4, 0.55, 0.4, M.brass, 0, 1.1)],
  };
  for (const p of map.props) {
    const grp = new THREE.Group(); (PROPS[p.kind] || PROPS.table)().forEach(m => grp.add(m));
    grp.position.set((p.x + 0.5) * CELL, 0, (p.y + 0.5) * CELL); grp.rotation.y = [0, -Math.PI / 2, Math.PI, Math.PI / 2][p.face] ?? 0;
    scene.add(grp);
  }

  // ---------- 容器 ----------
  const CBUILD = {
    drawer: () => [box(1.3, 0.9, 0.7, M.wood, 0, 0, -0.55), box(1.1, 0.04, 0.02, M.brass, 0, 0.6, -0.19)],
    suitcase: () => [box(0.9, 0.35, 0.6, M.red, 0, 0, -0.3), box(0.3, 0.06, 0.06, M.dark, 0, 0.35, -0.3)],
    minibar: () => [box(0.8, 1.0, 0.7, M.dark, 0, 0, -0.55), box(0.7, 0.85, 0.02, mat(0x4a5a5c), 0, 0.08, -0.19)],
    medbox: () => [box(0.9, 0.6, 0.5, M.cream, 0, 0.6, -0.7), box(0.3, 0.1, 0.02, M.red, 0, 0.85, -0.44)],
    weaponcase: () => [box(1.5, 0.45, 0.7, mat(0x3f4a3a), 0, 0, -0.45), box(1.5, 0.04, 0.72, M.steel, 0, 0.45, -0.45)],
    pc: () => [box(0.5, 0.9, 0.9, M.dark, 0, 0, -0.45), box(0.04, 0.5, 0.6, mat(0x2ab0ff), 0.26, 0.2, -0.45)],
    safe: () => [box(1.0, 1.1, 0.9, mat(0x3a3a3c), 0, 0, -0.45), box(0.18, 0.18, 0.04, M.brass, 0.15, 0.6, 0.0)],
    gallery: () => [box(1.0, 0.9, 1.0, M.marble, 0, 0, -0.3), box(0.9, 0.8, 0.9, new THREE.MeshLambertMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.35 }), 0, 0.9, -0.3)],
  };
  const markGeo = new THREE.OctahedronGeometry(0.16);
  for (const c of map.containers) {
    const grp = new THREE.Group(); (CBUILD[c.kind] || CBUILD.drawer)().forEach(m => grp.add(m));
    grp.position.set((c.x + 0.5) * CELL, 0, (c.y + 0.5) * CELL); grp.rotation.y = [0, -Math.PI / 2, Math.PI, Math.PI / 2][c.face] ?? 0;
    // 「face」是靠的那面墙：0 北 1 东 2 南 3 西 → 把模型背面贴墙
    grp.rotation.y = [Math.PI, Math.PI / 2, 0, -Math.PI / 2][c.face];
    scene.add(grp);
    const mk = new THREE.Mesh(markGeo, new THREE.MeshBasicMaterial({ color: 0xffb35c, fog: false }));
    mk.position.set((c.x + 0.5) * CELL, 1.9, (c.y + 0.5) * CELL); scene.add(mk);
    c.mesh = grp; c.marker = mk;
  }

  // ---------- 撤离点 ----------
  for (const e of map.extracts) {
    if (!e.active) continue;
    const x = e.x * CELL, z = e.y * CELL;
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.3, 2.6, 48), new THREE.MeshBasicMaterial({ color: 0x7fe08f, transparent: true, opacity: 0.8, side: THREE.DoubleSide, fog: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.03, z); scene.add(ring);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, WALL_H, 40, 1, true), new THREE.MeshBasicMaterial({ color: 0x7fe08f, transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false, fog: false }));
    col.position.set(x, WALL_H / 2, z); scene.add(col);
    const pl = new THREE.PointLight(0x7fe08f, 8, 8, 1.4); pl.position.set(x, 1.5, z); scene.add(pl);
    e.ring = ring; e.col = col;
  }

  return objs;
}

// ---------- 角色模型（敌人） ----------
export function buildSoldier(color, armored) {
  const g = new THREE.Group();
  const mk = (w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: c })); m.position.set(x, y, z); g.add(m); return m; };
  const legL = new THREE.Group(), legR = new THREE.Group(); legL.position.set(-0.13, 0.9, 0); legR.position.set(0.13, 0.9, 0); g.add(legL, legR);
  const lm = c => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.9, 0.22), new THREE.MeshLambertMaterial({ color: c })); m.position.y = -0.45; return m; };
  legL.add(lm(0x1e1b19)); legR.add(lm(0x1e1b19));
  const torso = mk(0.56, 0.66, 0.32, color, 0, 1.24, 0);
  if (armored) mk(0.6, 0.48, 0.38, 0x3a3a30, 0, 1.28, 0);
  const head = mk(0.28, 0.3, 0.3, 0xc8a080, 0, 1.75, 0);
  mk(0.32, 0.12, 0.34, armored ? 0x2a2a26 : 0x141414, 0, 1.92, 0);
  const arms = new THREE.Group(); arms.position.set(0, 1.42, 0); g.add(arms);
  const am = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.14, 0.5), new THREE.MeshLambertMaterial({ color })); am.position.set(0, -0.08, 0.24); arms.add(am);
  const gun = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.7), new THREE.MeshLambertMaterial({ color: 0x111111 })); gun.position.set(0.12, -0.02, 0.55); arms.add(gun);
  const flash = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffd080 })); flash.position.set(0.12, -0.02, 0.95); flash.visible = false; arms.add(flash);
  return { root: g, legL, legR, torso, head, arms, flash };
}
