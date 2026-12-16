// 把关卡数据搭成 3D 场景。全部用代码生成，不依赖任何图片或模型文件。
import * as THREE from 'three';
import { CELL, N, WALL_H } from './map.js';
import { heightField, normalTex, roughTex } from './proctex.js';
import { floorMats, wallMat, ceilMat, propMats, PROPS, decorate, bakeWorld } from './decor.js';
import { FloorReflection, floorLook, wallLook, bakeFloorAO, windowMat, beamLook, resetLook, takeHide } from './look.js';

const BEAM_TILT = -0.62;
// ---------- 环境反射：按主题生成并缓存 PMREM 环境贴图 ----------
const ENV = {};
export function getEnv(renderer, theme = 'solstice') {
  if (ENV[theme]) return ENV[theme];
  const isM = theme === 'matrix';
  const s = new THREE.Scene();
  const bm = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.BackSide });
  const room = new THREE.Mesh(new THREE.BoxGeometry(20, 8, 20), bm(isM ? 0x0c1113 : 0x4a3020)); room.position.y = 3; s.add(room);
  const panel = (w, h, c, k, x, y, z, ry = 0, rx = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); s.add(m); };
  if (isM) {
    for (const x of [-6, -2, 2, 6]) panel(3.4, 4.4, 0x5e7a80, 1.2, x, 3.2, -9.9);
    panel(18, 0.25, 0x9cc4c8, 1.6, 0, 1.2, -9.85);
    panel(16, 4.5, 0x283a3d, 1.1, 9.9, 3, 0, -Math.PI / 2);
    for (const z of [-4, 4]) panel(0.35, 6, 0x4de8dc, 2.8, 9.85, 3, z, -Math.PI / 2);
    for (const x of [-5, 0, 5]) panel(1.0, 1.0, 0xcce0e2, 2.2, x, 6.9, 2, 0, Math.PI / 2);
    panel(20, 20, 0x0b1012, 1, 0, -0.95, 0, 0, Math.PI / 2);
  } else {
    panel(18, 4, 0xffc478, 4.2, 0, 3, -9.9);
    panel(18, 1.2, 0xffe6b8, 6, 0, 1.2, -9.85);
    panel(6, 3, 0xffaa58, 2.0, 9.9, 3, 0, -Math.PI / 2);
    for (const x of [-5, 0, 5]) panel(2.4, 2.4, 0xffebd0, 4.5, x, 6.9, 2, 0, Math.PI / 2);
    panel(20, 20, 0x422d1e, 1, 0, -0.95, 0, 0, Math.PI / 2);
  }
  const pm = new THREE.PMREMGenerator(renderer);
  ENV[theme] = pm.fromScene(s, 0.03).texture; pm.dispose();
  s.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  return ENV[theme];
}

// 世界材质用的程序化细节贴图（共享）
let WT = null;
function worldTex() {
  if (WT) return WT;
  const n = 128, fine = heightField(n, { blur: 2 }), fib = heightField(n, { blur: 0 });
  WT = { nFine: normalTex(fine, n, 1.2, 2), rHard: roughTex(fine, n, 0.38, 0.3, 2), nFib: normalTex(fib, n, 2.5, 3), rWall: roughTex(fine, n, 0.82, 0.2, 2) };
  return WT;
}

function canvasTex(w, h, draw, rep = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

const noise = (ctx, w, h, a) => { const d = ctx.getImageData(0, 0, w, h); for (let i = 0; i < d.data.length; i += 4) { const n = (Math.random() - 0.5) * a; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n; } ctx.putImageData(d, 0, 0); };

export function buildScene(map, renderer) {
  resetLook();
  const theme = map.theme || 'solstice', isM = theme === 'matrix';
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(isM ? 0x0d1517 : 0x281a12);
  // 矩阵图：指数雾（青灰色大气），远处发灰、暗部不死黑，模拟效果图的通透空气感
  scene.fog = isM ? new THREE.FogExp2(0x3c5256, 0.03) : new THREE.Fog(0x3a2518, 18, 74);

  const S = N * CELL;
  scene.environment = getEnv(renderer, theme); scene.environmentIntensity = isM ? 1.1 : 0.9;
  const hemi = new THREE.HemisphereLight(isM ? 0xa4bcc0 : 0xffe0b2, isM ? 0x34484c : 0x1a110c, isM ? 1.05 : 0.65); scene.add(hemi);
  const sun = new THREE.DirectionalLight(isM ? 0xb2ced2 : 0xffae58, isM ? 1.55 : 1.75);
  sun.position.set(S / 2 - 58, 12, S / 2 - 34);
  sun.target.position.set(S / 2, 0, S / 2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.04;
  Object.assign(sun.shadow.camera, { left: -54, right: 54, top: 54, bottom: -54, near: 2, far: 145 });
  scene.add(sun, sun.target);
  scene.add(new THREE.AmbientLight(isM ? 0x2c4044 : 0x4a3224, isM ? 0.65 : 0.16));
  const T = worldTex();
  const anchors = []; // 灯位：只有离玩家最近的几盏真正点亮（见 lightPool）
  const refl = new FloorReflection();
  const objs = { scene, containers: [], extracts: [], dyn: [], anchors, hemi, hemiBase: hemi.intensity, refl };
  map.colliders = [];
  map.barriers = [];
  map.colGrid = Array.from({ length: N * N }, () => null);
  const aoMats = [];
  const addCol = (x0, z0, x1, z1, y1, tall, mat = 'hard') => {
    const box = { x0, z0, x1, z1, y1, tall, mat };
    map.colliders.push(box);
    const cx0 = Math.max(0, Math.floor(x0 / CELL)), cx1 = Math.min(N - 1, Math.floor(x1 / CELL));
    const cy0 = Math.max(0, Math.floor(z0 / CELL)), cy1 = Math.min(N - 1, Math.floor(z1 / CELL));
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) {
      const idx = cy * N + cx;
      if (!map.colGrid[idx]) map.colGrid[idx] = [];
      map.colGrid[idx].push(box);
    }
    const sm = new THREE.Matrix4();
    sm.compose(
      new THREE.Vector3((x0 + x1) * 0.5, 0.006, (z0 + z1) * 0.5),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)),
      new THREE.Vector3(Math.max(0.4, (x1 - x0) * 1.28), Math.max(0.4, (z1 - z0) * 1.28), 1),
    );
    aoMats.push(sm);
  };

  // ---------- 地面：地毯 / 人字拼木地板 / 大理石 / 瓷砖 ----------
  const fGeo = new THREE.PlaneGeometry(CELL, CELL); fGeo.rotateX(-Math.PI / 2);
  const m4 = new THREE.Matrix4(), col = new THREE.Color(), white = new THREE.Color(1, 1, 1), FMS = floorMats(theme);
  for (let kind = 0; kind < 4; kind++) {
    const kindAt = i => (map.floorHard ? map.floorHard[i] : 0);
    let nf = 0; for (let i = 0; i < N * N; i++) if (map.g[i] !== 1 && kindAt(i) === kind) nf++;
    if (!nf) continue;
    // 倒影强度 / 湿润度：矩阵穹顶的黑曜石地面像刚下过雨一样反光
    const LK = isM ? [[0, 0], [0.3, 0], [1.0, 0.6], [0.65, 0.35]] : [[0, 0], [0.3, 0.1], [0.75, 0.25], [0.5, 0.15]];
    floorLook(FMS[kind], LK[kind][0], LK[kind][1], isM && kind === 2 ? 1.0 : 0);
    const floors = new THREE.InstancedMesh(fGeo, FMS[kind], nf); refl.hide.push(floors);
    floors.receiveShadow = true;
    let k = 0;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x; if (map.g[i] === 1 || kindAt(i) !== kind) continue;
      m4.makeTranslation((x + 0.5) * CELL, 0, (y + 0.5) * CELL); floors.setMatrixAt(k, m4);
      col.setHex(map.floorCol[i]);
      if (kind === 0) col.multiplyScalar(1.15); else if (kind === 1 || (isM && kind === 2)) col.copy(white); else if (isM && kind === 3) col.setHex(0xd8e0e2); else col.lerp(white, 0.3).multiplyScalar(0.85); // 地毯按房间染色；石材瓷砖只轻微染色
      col.multiplyScalar(0.95 + ((x * 7 + y * 13) % 5) * 0.012);
      // 拍卖厅：黑白大理石棋盘格
      const hl = map.rooms[0]; if (!isM && kind === 2 && x >= hl.x && x < hl.x + hl.w && y >= hl.y && y < hl.y + hl.h) col.setScalar((x + y) & 1 ? 0.07 : 1.02);
      floors.setColorAt(k, col); k++;
    }
    scene.add(floors);
  }

  // ---------- 天花板（投射阴影，让夕阳只从落地窗斜射进室内） ----------
  const hall=map.rooms.find(r=>r.ceiling);
  const x0=hall.x*CELL,x1=x0+hall.w*CELL,z0=hall.y*CELL,z1=z0+hall.h*CELL;
  // 分片封顶，UV 延续原始世界尺度
  function roof(x,z,w,d,h=WALL_H){
    const geo=new THREE.PlaneGeometry(w,d),uv=geo.attributes.uv;
    for(let i=0;i<uv.count;i++) uv.setXY(i,(x+uv.getX(i)*w)/S,(z+uv.getY(i)*d)/S);
    const ceil=new THREE.Mesh(geo,ceilMat(theme));
    ceil.rotation.x=Math.PI/2;ceil.position.set(x+w/2,h,z+d/2);
    ceil.receiveShadow=ceil.castShadow=true;scene.add(ceil);
  }
  roof(0,0,S,z0);roof(0,z1,S,S-z1);
  roof(0,z0,x0,z1-z0);roof(x1,z0,S-x1,z1-z0);
  roof(x0,z0,x1-x0,z1-z0,hall.ceiling);

  // ---------- 墙与外墙落地窗（夕阳 / 矩阵暗夜） ----------
  const isFloor = (x, y) => map.at(x, y) !== 1;
  const wallCells = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (map.at(x, y) === 1 && (isFloor(x + 1, y) || isFloor(x - 1, y) || isFloor(x, y + 1) || isFloor(x, y - 1))) wallCells.push([x, y]);
  const exterior = (x, y, dx, dy) => { let cx = x, cy = y; while (cx >= 0 && cy >= 0 && cx < N && cy < N) { if (map.at(cx, cy) !== 1) return false; cx += dx; cy += dy; } return true; };

  const winMat = windowMat(theme,map.extracts);
  const winGeo = new THREE.PlaneGeometry(CELL, WALL_H - 0.75);
  const wins = [], beams = [], mullions = [], extWinSet = new Set();
  // 西翼内院，门洞上方只做高窗，保留原有通路
  if(!isM)for(let y=hall.y;y<hall.y+hall.h;y++){
    const sill=map.at(hall.x-1,y)===1?.71:WALL_H+.28;
    const window=new THREE.Object3D();
    window.position.set(x0+.21,(7.98+sill)/2,(y+.5)*CELL);
    window.rotation.y=Math.PI/2;window.scale.y=(7.98-sill)/(WALL_H-.75);
    window.updateMatrix();wins.push(window.matrix);
    if((y-hall.y)%2===1){
      // 西窗斜射进来的长光束：从窗顶斜落到中轴附近，正对中轴视线
      const shaft=new THREE.Object3D();
      shaft.position.set(x0+6.4,3.5,(y+.5)*CELL);
      shaft.rotation.set(0,(y%3-1)*.08,1.03);shaft.scale.set(1.45,4.1,1);
      shaft.updateMatrix();beams.push(shaft.matrix);
    }
  }
  for (const [x, y] of wallCells) {
    for (const [dx, dy, ry] of [[1, 0, Math.PI / 2], [-1, 0, -Math.PI / 2], [0, 1, 0], [0, -1, Math.PI]]) {
      if (!isFloor(x + dx, y + dy) || !exterior(x - dx, y - dy, -dx, -dy)) continue;
      if(!isM&&x===hall.x-1&&dx===1&&y>=hall.y&&y<hall.y+hall.h)continue;
      extWinSet.add(y * N + x);
      const o = new THREE.Object3D(); o.position.set((x + 0.5 + dx * 0.502) * CELL, 0.4 + (WALL_H - 0.75) / 2, (y + 0.5 + dy * 0.502) * CELL); o.rotation.y = ry;
      if(y===hall.y-1&&dy===1&&x>=hall.x&&x<hall.x+hall.w){
        const h=hall.ceiling-1;
        o.scale.y=h/(WALL_H-.75);o.position.y=.4+h/2;
      }
      o.updateMatrix(); wins.push(o.matrix);
      // 细黑窗框立柱（投射真实夕阳格栅阴影）
      const mp = new THREE.Object3D();
      mp.position.set((x + 0.5 + dx * 0.505 - dy * 0.5) * CELL, (WALL_H - 0.35) / 2 + 0.2, (y + 0.5 + dy * 0.505 + dx * 0.5) * CELL);
      mp.updateMatrix();
      mullions.push(mp.matrix);
      // 窗前一束光 + 斜射光柱（InstancedMesh 一次绘制）
      if ((x * 3 + y) % 5 === 0) { anchors.push({ x: (x + 0.5 + dx * 1.2) * CELL, y: 2.2, z: (y + 0.5 + dy * 1.2) * CELL, c: isM ? 0xa4c6ca : 0xffa85c, i: isM ? 2.3 : 3.8, d: isM ? 15 : 10, k: isM ? 1.35 : 1.2 }); }
      const behindCurtain=!isM&&y===hall.y-1&&dy===1&&x>=hall.x&&x<hall.x+hall.w&&Math.abs(x+.5-hall.cx)>2;
      if (!behindCurtain&&(x + y) % 2 === 0) {
        const b = new THREE.Object3D();
        b.position.set((x + 0.5 + dx * 1.45) * CELL, 1.55, (y + 0.5 + dy * 1.45) * CELL);
        b.rotation.set(0, ry, 0);
        b.rotateX(-0.62);
        b.updateMatrix();
        beams.push(b.matrix);
        // 再加一片与墙垂直的斜光片：沿走廊看时也能看到光柱（单片平行于墙时侧看会消失）
        if (isM) {
          const c = new THREE.Object3D();
          c.position.set((x + 0.5 + dx * 1.2) * CELL, 1.6, (y + 0.5 + dy * 1.2) * CELL);
          c.rotation.set(0, ry + Math.PI / 2, 0); c.rotateZ(BEAM_TILT);
          c.updateMatrix(); beams.push(c.matrix);
        }
      }
    }
  }

  const intWalls = wallCells.filter(([x, y]) => !extWinSet.has(y * N + x));
  const extWalls = wallCells.filter(([x, y]) => extWinSet.has(y * N + x));
  const wGeo = new THREE.BoxGeometry(CELL, WALL_H, CELL); wGeo.translate(0, WALL_H / 2, 0);
  const wmMat = wallLook(wallMat(theme), isM);
  if (intWalls.length) {
    const walls = new THREE.InstancedMesh(wGeo, wmMat, intWalls.length);
    walls.castShadow = true; walls.receiveShadow = true;
    intWalls.forEach(([x, y], i) => { m4.makeTranslation((x + 0.5) * CELL, 0, (y + 0.5) * CELL); walls.setMatrixAt(i, m4); });
    scene.add(walls);
  }
  if (extWalls.length) {
    const eWalls = new THREE.InstancedMesh(wGeo, wmMat, extWalls.length);
    eWalls.castShadow = false; eWalls.receiveShadow = true;
    extWalls.forEach(([x, y], i) => { m4.makeTranslation((x + 0.5) * CELL, 0, (y + 0.5) * CELL); eWalls.setMatrixAt(i, m4); });
    scene.add(eWalls);
  }
  if (mullions.length) {
    const mm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, WALL_H - 0.35, 0.14), new THREE.MeshStandardMaterial({ color: 0x161210, roughness: 0.4, metalness: 0.65 }), mullions.length);
    mm.castShadow = true; mm.receiveShadow = true;
    mullions.forEach((m, i) => mm.setMatrixAt(i, m));
    scene.add(mm);
  }
  if (wins.length) { const wm = new THREE.InstancedMesh(winGeo, winMat, wins.length); wins.forEach((m, i) => wm.setMatrixAt(i, m)); scene.add(wm); }
  if (beams.length) {
    const beamTex = canvasTex(64, 128, (ctx, w, h) => {
      const vg = ctx.createLinearGradient(0, 0, 0, h);
      if (isM) {
        vg.addColorStop(0, 'rgba(175,212,216,0)'); vg.addColorStop(0.22, 'rgba(175,212,216,0.82)');
        vg.addColorStop(0.7, 'rgba(120,168,174,0.32)'); vg.addColorStop(1, 'rgba(80,125,130,0)');
      } else {
        vg.addColorStop(0, 'rgba(255,214,138,0)'); vg.addColorStop(0.22, 'rgba(255,214,138,0.85)');
        vg.addColorStop(0.7, 'rgba(255,196,112,0.35)'); vg.addColorStop(1, 'rgba(255,180,96,0)');
      }
      ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'destination-in';
      const hg = ctx.createLinearGradient(0, 0, w, 0);
      hg.addColorStop(0, 'rgba(0,0,0,0)'); hg.addColorStop(0.3, 'rgba(0,0,0,1)');
      hg.addColorStop(0.7, 'rgba(0,0,0,1)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = hg; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
    });
    const bm = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1.75, 3.8),
      beamLook(new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, opacity: isM ? 0.16 : 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })),
      beams.length,
    );
    beams.forEach((m, i) => bm.setMatrixAt(i, m));
    scene.add(bm);
  }

  if(!isM){
    // 在大厅内平滑过渡到暖雾，离开后恢复楼层原有的雾距
    const base=scene.fog.color.clone(),sunlit=new THREE.Color(0x997356);
    scene.onBeforeRender=(_renderer,_scene,camera)=>{
      const p=camera.position;
      const weight=THREE.MathUtils.smoothstep(Math.min(p.x-x0,x1-p.x,p.z-z0,z1-p.z),0,3);
      scene.fog.color.copy(base).lerp(sunlit,weight);
      scene.fog.near=18-10*weight;scene.fog.far=74-4*weight;
    };
  }
  // ---------- 天花板灯 ----------
  for (const r of map.rooms) {
    if(r.type==='lobby'){
      for(const z of [7,15,23,29])anchors.push({x:r.cx*CELL,y:4.3,z,c:0xffddaa,i:6,d:14,k:1.55});
      continue;
    }
    const n = Math.max(1, Math.floor(r.w * r.h / 30));
    for (let i = 0; i < n; i++) {
      const x = (r.x + r.w * (i + 0.5) / n) * CELL, z = (r.y + r.h / 2) * CELL;
      anchors.push({ x, y: 3.0, z, c: isM ? 0xc2d8dc : 0xffc890, i: isM ? (r.type==='dome'?3.4:r.type==='bridge'?1.5:2.1) : ['suite','vault','office'].includes(r.type) ? 1.65 : 3.2, d: isM ? 17 : 14, k: isM ? 1.4 : 1.15 });
    }
  }

  // ---------- 家具 ----------
  decorate(scene, map, wallCells, isFloor);
  for (const m of takeHide()) refl.hide.push(m);
  const M = propMats(), mat = (c, r = 0.8, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const box = (w, h, d, m, x = 0, y = 0, z = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y + h / 2, z); return b; };
  const propRoot = new THREE.Group();
  const SOFT_PROPS = new Set(['barrier', 'desk', 'table', 'sofa', 'bed', 'velvet', 'bookshelf', 'crates', 'counter', 'planter', 'shelf', 'stool']);
  for (const p of map.props) {
    const grp = new THREE.Group(); (PROPS[p.kind] || PROPS.table)(grp, M, theme,p);
    const px = (p.x + 0.5) * CELL, pz = (p.y + 0.5) * CELL;
    grp.position.set(px, 0, pz); grp.rotation.y = [0, -Math.PI / 2, Math.PI, Math.PI / 2][p.face] ?? 0;
    grp.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(grp);
    const pMat = SOFT_PROPS.has(p.kind) ? 'soft' : 'hard';
    if (p.kind === 'holo') {
      addCol(px-.84,pz-.84,px+.84,pz+.84,.42,false,'hard');
      for(const s of [-1,1]) addCol(px+s*1.67-.05,pz-2,px+s*1.67+.05,pz+2,1,false,'hard');
    }
    else if (p.kind === 'planter') {
      addCol(px - 0.36, pz - 0.36, px + 0.36, pz + 0.36, b.max.y, !!p.tall, pMat);
    } else {
      const ix = (b.max.x - b.min.x) > 0.4 ? 0.02 : 0;
      const iz = (b.max.z - b.min.z) > 0.4 ? 0.02 : 0;
      addCol(b.min.x + ix, b.min.z + iz, b.max.x - ix, b.max.z - iz, b.max.y, !!p.tall, pMat);
    }
    if(p.kind==='barrier') map.barriers.push(map.colliders.at(-1));
    propRoot.add(grp);
  }
  bakeWorld(propRoot, scene, true); // 全图家具按材质合并并投射静态夕阳阴影

  // ---------- 容器 ----------
  const CBUILD = {
    drawer: () => [box(1.3, 0.9, 0.7, M.wood, 0, 0, -0.55), box(1.1, 0.04, 0.02, M.brass, 0, 0.6, -0.19)],
    suitcase: () => [box(0.9, 0.35, 0.6, M.red, 0, 0, -0.3), box(0.3, 0.06, 0.06, M.dark, 0, 0.35, -0.3)],
    minibar: () => [box(0.8, 1.0, 0.7, M.dark, 0, 0, -0.55), box(0.7, 0.85, 0.02, mat(0x4a5a5c), 0, 0.08, -0.19)],
    medbox: () => [box(0.9, 0.6, 0.5, M.cream, 0, 0.6, -0.7), box(0.3, 0.1, 0.02, M.red, 0, 0.85, -0.44)],
    weaponcase: () => [box(1.5, 0.45, 0.7, mat(0x3f4a3a), 0, 0, -0.45), box(1.5, 0.04, 0.72, M.steel, 0, 0.45, -0.45)],
    pc: () => [box(0.5, 0.9, 0.9, M.dark, 0, 0, -0.45), box(0.04, 0.5, 0.6, mat(0x2ab0ff), 0.26, 0.2, -0.45)],
    safe: () => [box(1.0, 1.1, 0.9, mat(0x3a3a3c), 0, 0, -0.45), box(0.18, 0.18, 0.04, M.brass, 0.15, 0.6, 0.0)],
    gallery: () => [box(1.0, 0.9, 1.0, M.marble, 0, 0, -0.3), box(0.9, 0.8, 0.9, M.glass, 0, 0.9, -0.3)],
    serverrack: () => [
      box(1.25, 2.25, 0.72, M.darkMetal, 0, 0, -0.46),
      box(1.08, 2.02, 0.03, M.rackFace, 0, 0.11, -0.095),
      box(1.12, 2.08, 0.025, M.glass, 0, 0.1, -0.075),
      box(0.025, 0.42, 0.03, M.black, -0.5, 0.95, -0.055),
      box(0.025, 0.42, 0.03, M.black, 0.5, 0.95, -0.055),
    ],
    cybercase: () => [
      box(0.96, 0.88, 0.96, M.darkMarble, 0, 0, -0.32),
      box(0.86, 0.9, 0.86, M.glass, 0, 0.88, -0.32),
      box(0.9, 0.06, 0.9, M.darkMetal, 0, 1.78, -0.32),
      box(0.78, 0.02, 0.78, M.whiteLed, 0, 1.75, -0.32),
      box(0.32, 0.24, 0.32, M.steel, 0, 1.18, -0.32),
      box(0.14, 0.14, 0.14, M.cyanLed, 0, 1.23, -0.32),
    ],
    terminal: () => [
      box(0.68, 1.05, 0.56, M.darkMetal, 0, 0, -0.42),
      box(0.56, 0.4, 0.03, M.termScreen, 0, 1.05, -0.3),
    ],
  };
  const markGeo = new THREE.OctahedronGeometry(0.16);
  for (const c of map.containers) {
    const grp = new THREE.Group(); (CBUILD[c.kind] || CBUILD.drawer)().forEach(m => grp.add(m));
    // 「face」是靠的那面墙：0 北 1 东 2 南 3 西 → 与 PROPS 一致让背面 (-Z) 贴墙
    grp.position.set((c.x + 0.5) * CELL, 0, (c.y + 0.5) * CELL); grp.rotation.y = [0, -Math.PI / 2, Math.PI, Math.PI / 2][c.face] ?? 0;
    grp.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    scene.add(grp);
    grp.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(grp);
    const tall = c.kind === 'serverrack' || c.kind === 'cybercase';
    if (tall) map.g[c.y * N + c.x] = 2;
    const cMat = (c.kind === 'drawer' || c.kind === 'suitcase') ? 'soft' : 'hard';
    addCol(b.min.x, b.min.z, b.max.x, b.max.z, b.max.y, tall, cMat);
    const mk = new THREE.Mesh(markGeo, new THREE.MeshBasicMaterial({ color: isM ? 0x5cf7e0 : 0xffb35c, fog: false }));
    mk.position.set((c.x + 0.5) * CELL, tall ? 2.45 : 1.9, (c.y + 0.5) * CELL); scene.add(mk);
    c.mesh = grp; c.marker = mk;
  }

  // ---------- 家具与容器底部烘焙接触阴影（InstancedMesh 一次绘制） ----------
  if (aoMats.length) {
    const aoTex = canvasTex(64, 64, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.12, w / 2, h / 2, w * 0.5);
      g.addColorStop(0, 'rgba(14,8,4,0.52)'); g.addColorStop(0.55, 'rgba(14,8,4,0.24)'); g.addColorStop(1, 'rgba(14,8,4,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    });
    const am = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, depthWrite: false }),
      aoMats.length,
    );
    aoMats.forEach((m, i) => am.setMatrixAt(i, m));
    scene.add(am);
  }

  // ---------- 撤离点 ----------
  for (const e of map.extracts) {
    if (!e.active) continue;
    const x = e.x * CELL, z = e.y * CELL;
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.3, 2.6, 48), new THREE.MeshBasicMaterial({ color: isM ? 0xbaffff : 0xffc267, transparent: true, opacity: 0.8, side: THREE.DoubleSide, fog: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.03, z); scene.add(ring);
    anchors.push({x,y:1.55,z,c:isM?0xc2ffff:0xffae51,i:5,d:7,k:1.5});
    e.ring = ring;
  }

  bakeFloorAO(map);
  renderer.shadowMap.needsUpdate = true;
  // 斜着看的墙面、地面纹理（大理石纹、护墙板金线）缩小时会闪：统一开 8 倍各向异性过滤，并确保有多级纹理
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  scene.traverse(o => {
    if (!o.material) return;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'bumpMap', 'aoMap']) {
      const t = m[k]; if (!t || t.isRenderTargetTexture || t.isCubeTexture) continue;
      if (t.anisotropy < aniso) { t.anisotropy = aniso; t.needsUpdate = true; }
    }
  });
  return objs;
}

// ---------- 灯光池：固定 n 盏点光源，每帧挪到离玩家最近的灯位上 ----------
// 第 n 近和第 n+1 近的灯位距离接近时按差值淡入淡出，换灯时不会突然跳亮跳暗；灯数固定，不会触发着色器重编译
export function lightPool(scene, anchors, n) {
  const pool = [];
  for (let i = 0; i < n; i++) { const l = new THREE.PointLight(0xffc890, 0, 10, 1.2); scene.add(l); pool.push(l); }
  const ds = anchors.map(() => 0), idx = anchors.map((_, i) => i);
  return {
    pool,
    update(px, pz) {
      for (let i = 0; i < anchors.length; i++) ds[i] = Math.hypot(anchors[i].x - px, anchors[i].z - pz);
      idx.sort((a, b) => ds[a] - ds[b]);
      const edge = anchors.length > n ? ds[idx[n]] : 1e9;
      pool.forEach((l, j) => {
        const a = anchors[idx[j]]; if (!a) { l.intensity = 0; return; }
        l.position.set(a.x, a.y, a.z); l.color.setHex(a.c); l.distance = a.d; l.decay = a.k;
        l.intensity = a.i * Math.min(1, (edge - ds[idx[j]]) / 3);
      });
    },
    dispose() { pool.forEach(l => scene.remove(l)); },
  };
}

