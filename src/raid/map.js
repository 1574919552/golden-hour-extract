// 关卡生成：每局随机生成一层「至日酒店」。
// 网格：0 地面 / 1 墙 / 2 高障碍（挡子弹挡视线）/ 3 低障碍（只挡走路）
export const CELL = 2;      // 每格 2 米
export const N = 46;        // 46×46 格
export const WALL_H = 3.4;

export function mulberry(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

const ROOM_TYPES = {
  lobby: { name: '空中大堂', floor: 0xcfc3ae },
  suite: { name: '总统套房', floor: 0x8a6a52 },
  room: { name: '客房', floor: 0x9c8468 },
  bar: { name: '日落酒廊', floor: 0x4f3a2c },
  kitchen: { name: '后厨', floor: 0xb9bcb8 },
  gallery: { name: '艺术长廊', floor: 0xd8d2c6 },
  office: { name: '经理办公室', floor: 0x6c6a64 },
  security: { name: '安保室', floor: 0x5d6268 },
  clinic: { name: '医务室', floor: 0xc9d3d2 },
  vault: { name: '贵宾金库', floor: 0x56504a },
};

export function generate(seed) {
  const rng = mulberry(seed);
  const ri = (a, b) => a + Math.floor(rng() * (b - a + 1));
  const g = new Uint8Array(N * N).fill(1);
  const at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? 1 : g[y * N + x]);
  const set = (x, y, v) => { if (x > 0 && y > 0 && x < N - 1 && y < N - 1) g[y * N + x] = v; };
  const floorCol = new Uint32Array(N * N).fill(0x7a2b22);

  // --- BSP 切分 ---
  const leaves = [];
  (function split(x, y, w, h, d) {
    const canH = w >= 14, canV = h >= 14;
    if (d > 4 || (!canH && !canV) || (d > 2 && rng() < 0.18)) { leaves.push({ x, y, w, h }); return; }
    const horiz = canH && (!canV || w > h ? true : rng() < 0.5);
    if (horiz) { const s = ri(6, w - 7); split(x, y, s, h, d + 1); split(x + s, y, w - s, h, d + 1); }
    else { const s = ri(6, h - 7); split(x, y, w, s, d + 1); split(x, y + s, w, h - s, d + 1); }
  })(1, 1, N - 2, N - 2, 0);

  const rooms = leaves.map((l, i) => {
    const w = Math.max(4, l.w - ri(2, 3)), h = Math.max(4, l.h - ri(2, 3));
    const x = l.x + 1 + Math.floor(rng() * Math.max(1, l.w - w - 1)), y = l.y + 1 + Math.floor(rng() * Math.max(1, l.h - h - 1));
    return { id: i, x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
  });
  for (const r of rooms) for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) set(x, y, 0);

  // --- 走廊：按房间中心串起来，再加几条环路 ---
  const corridor = (a, b) => {
    let x = Math.floor(a.cx), y = Math.floor(a.cy); const tx = Math.floor(b.cx), ty = Math.floor(b.cy);
    const horizFirst = rng() < 0.5;
    const carve = (cx, cy) => { for (let oy = 0; oy < 2; oy++) for (let ox = 0; ox < 2; ox++) if (at(cx + ox, cy + oy) === 1) { set(cx + ox, cy + oy, 0); floorCol[(cy + oy) * N + cx + ox] = 0x7a2b22; } };
    if (horizFirst) { while (x !== tx) { carve(x, y); x += Math.sign(tx - x); } while (y !== ty) { carve(x, y); y += Math.sign(ty - y); } }
    else { while (y !== ty) { carve(x, y); y += Math.sign(ty - y); } while (x !== tx) { carve(x, y); x += Math.sign(tx - x); } }
    carve(x, y);
  };
  const order = [...rooms].sort((a, b) => (a.cx + a.cy * 0.7) - (b.cx + b.cy * 0.7));
  for (let i = 1; i < order.length; i++) corridor(order[i - 1], order[i]);
  for (let k = 0; k < 3; k++) { const a = rooms[ri(0, rooms.length - 1)], b = rooms[ri(0, rooms.length - 1)]; if (a !== b) corridor(a, b); }

  // --- 房间类型 ---
  const bySize = [...rooms].sort((a, b) => b.w * b.h - a.w * a.h);
  bySize[0].type = 'lobby';
  const pool = ['suite', 'bar', 'kitchen', 'gallery', 'office', 'security', 'clinic', 'vault'];
  const rest = bySize.slice(1);
  // 金库放最小的房间
  rest.sort((a, b) => a.w * a.h - b.w * b.h); rest[0].type = 'vault';
  for (const r of rest.slice(1)) r.type = pool.length > 1 && rng() < 0.62 ? pool.splice(ri(0, pool.length - 2), 1)[0] : 'room';
  for (const r of rooms) {
    if (!r.type) r.type = 'room'; if (r.type === 'vault' && r !== rest[0]) r.type = 'room';
    r.name = ROOM_TYPES[r.type].name;
    for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) floorCol[y * N + x] = ROOM_TYPES[r.type].floor;
  }

  // --- 家具与容器 ---
  const props = [];        // {x,y,kind,tall}
  const containers = [];   // {x,y,kind,room}
  const freeEdge = r => { // 房间内靠墙且不挡门的格子
    const c = [];
    for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) {
      if (at(x, y) !== 0) continue;
      const wallN = at(x, y - 1) === 1, wallS = at(x, y + 1) === 1, wallW = at(x - 1, y) === 1, wallE = at(x + 1, y) === 1;
      if (!(wallN || wallS || wallW || wallE)) continue;
      // 门口判定：相邻的墙外侧如果是地面（走廊）就别放
      let nearDoor = false;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) { const xx = x + ox, yy = y + oy; if ((xx < r.x || yy < r.y || xx >= r.x + r.w || yy >= r.y + r.h) && at(xx, yy) === 0) nearDoor = true; }
      if (!nearDoor) c.push({ x, y, face: wallN ? 0 : wallS ? 2 : wallW ? 3 : 1 });
    }
    return c;
  };
  const take = (arr) => arr.length ? arr.splice(ri(0, arr.length - 1), 1)[0] : null;
  const CONT = { lobby: ['suitcase', 'suitcase', 'drawer'], suite: ['safe', 'suitcase', 'minibar', 'drawer'], room: ['suitcase', 'drawer', 'minibar'], bar: ['minibar', 'minibar', 'drawer'], kitchen: ['drawer', 'medbox', 'minibar'], gallery: ['gallery', 'gallery', 'drawer'], office: ['pc', 'safe', 'drawer'], security: ['weaponcase', 'weaponcase', 'pc', 'medbox'], clinic: ['medbox', 'medbox', 'drawer'], vault: ['safe', 'safe', 'gallery'] };
  const PROP = { lobby: ['sofa', 'planter', 'pillar', 'table'], suite: ['bed', 'sofa', 'shelf'], room: ['bed', 'table'], bar: ['counter', 'stool', 'table'], kitchen: ['counter', 'counter', 'shelf'], gallery: ['plinth', 'plinth'], office: ['desk', 'shelf'], security: ['desk', 'locker'], clinic: ['bed', 'locker'], vault: ['shelf'] };
  for (const r of rooms) {
    const edge = freeEdge(r);
    const nC = Math.min(CONT[r.type].length, 1 + Math.floor(r.w * r.h / 22));
    for (let i = 0; i < nC; i++) { const c = take(edge); if (!c) break; set(c.x, c.y, 3); containers.push({ x: c.x, y: c.y, face: c.face, kind: CONT[r.type][i % CONT[r.type].length], room: r.id }); }
    const nP = Math.floor(r.w * r.h / 16);
    for (let i = 0; i < nP; i++) {
      const kind = PROP[r.type][ri(0, PROP[r.type].length - 1)];
      const tall = kind === 'pillar' || kind === 'shelf' || kind === 'locker';
      let c;
      if (kind === 'pillar' || kind === 'plinth' || kind === 'table' || kind === 'sofa' || kind === 'stool' || kind === 'planter') {
        // 房间中部
        const x = ri(r.x + 1, r.x + r.w - 2), y = ri(r.y + 1, r.y + r.h - 2);
        if (at(x, y) !== 0) continue;
        c = { x, y, face: ri(0, 3) };
      } else c = take(edge);
      if (!c) continue;
      set(c.x, c.y, tall ? 2 : 3); props.push({ x: c.x, y: c.y, face: c.face, kind, tall });
    }
  }
  // 连通性保护：如果家具堵死了路，拆掉
  fixConnectivity(g, props, containers, at);

  // --- 撤离点：选离外墙近、彼此远的几个地面格 ---
  const EX_NAMES = ['西侧消防梯', '货运电梯', '屋顶直升机坪', '后厨垃圾通道', '观景台绳降点'];
  const floorCells = []; for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) if (at(x, y) === 0) floorCells.push({ x, y });
  const edgeScore = c => Math.min(c.x, c.y, N - 1 - c.x, N - 1 - c.y);
  const cand = floorCells.filter(c => edgeScore(c) < 7 && at(c.x + 1, c.y) === 0 && at(c.x, c.y + 1) === 0 && at(c.x + 1, c.y + 1) === 0);
  const extracts = [];
  for (let k = 0; k < 4 && cand.length; k++) {
    let best = null, bs = -1;
    for (let t = 0; t < 60; t++) { const c = cand[ri(0, cand.length - 1)]; let s = 99; for (const e of extracts) s = Math.min(s, Math.hypot(e.x - c.x, e.y - c.y)); if (s > bs) { bs = s; best = c; } }
    extracts.push({ x: best.x + 1, y: best.y + 1, name: EX_NAMES[k], active: true });
  }
  // 只开放其中 2 个（另 2 个本局关闭）
  const offs = [...extracts].sort(() => rng() - 0.5).slice(0, Math.max(0, extracts.length - 2));
  for (const e of offs) e.active = false;

  // --- 出生点：离开放撤离点尽量远 ---
  const act = extracts.filter(e => e.active);
  let spawn = null, sb = -1;
  for (let t = 0; t < 200; t++) { const c = floorCells[ri(0, floorCells.length - 1)]; let s = 99; for (const e of act) s = Math.min(s, Math.hypot(e.x - c.x, e.y - c.y)); if (s > sb && at(c.x, c.y) === 0) { sb = s; spawn = c; } }

  return { seed, g, at, floorCol, rooms, props, containers, extracts, spawn, floorCells, rng };
}

function fixConnectivity(g, props, containers, at) {
  const seen = new Uint8Array(N * N); let start = -1;
  for (let i = 0; i < N * N; i++) if (g[i] === 0) { start = i; break; }
  const total = () => { let n = 0; for (let i = 0; i < N * N; i++) if (g[i] === 0) n++; return n; };
  for (let pass = 0; pass < 6; pass++) {
    seen.fill(0); const q = [start]; seen[start] = 1; let n = 1;
    while (q.length) { const i = q.pop(); const x = i % N, y = (i / N) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = (y + dy) * N + x + dx; if (!seen[j] && g[j] === 0) { seen[j] = 1; n++; q.push(j); } } }
    if (n === total()) return;
    // 找到与已连通区域相邻的家具，拆掉
    let removed = false;
    for (let k = props.length - 1; k >= 0; k--) {
      const p = props[k]; const i = p.y * N + p.x;
      let touchSeen = false, touchUnseen = false;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = (p.y + dy) * N + p.x + dx; if (g[j] === 0) { if (seen[j]) touchSeen = true; else touchUnseen = true; } }
      if (touchSeen && touchUnseen) { g[i] = 0; props.splice(k, 1); removed = true; }
    }
    if (!removed) for (let k = containers.length - 1; k >= 0; k--) {
      const p = containers[k]; const i = p.y * N + p.x; let a = false, b = false;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = (p.y + dy) * N + p.x + dx; if (g[j] === 0) { if (seen[j]) a = true; else b = true; } }
      if (a && b) { g[i] = 0; containers.splice(k, 1); removed = true; }
    }
    if (!removed) return;
  }
}

// --- 查询工具 ---
export const blocksMove = v => v !== 0;
export const blocksSight = v => v === 1 || v === 2;

// 网格射线（DDA），返回碰到阻挡前的距离（米）
export function rayGrid(map, ox, oz, dx, dz, maxD) {
  let cx = Math.floor(ox / CELL), cy = Math.floor(oz / CELL);
  const stepX = dx > 0 ? 1 : -1, stepY = dz > 0 ? 1 : -1;
  const tdx = Math.abs(CELL / (dx || 1e-9)), tdy = Math.abs(CELL / (dz || 1e-9));
  let tx = ((dx > 0 ? (cx + 1) * CELL - ox : ox - cx * CELL)) / Math.abs(dx || 1e-9);
  let ty = ((dz > 0 ? (cy + 1) * CELL - oz : oz - cy * CELL)) / Math.abs(dz || 1e-9);
  let t = 0;
  while (t < maxD) {
    if (tx < ty) { t = tx; tx += tdx; cx += stepX; } else { t = ty; ty += tdy; cy += stepY; }
    if (blocksSight(map.at(cx, cy))) return Math.min(t, maxD);
  }
  return maxD;
}

export function hasLOS(map, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, d = Math.hypot(dx, dz);
  if (d < 0.01) return true;
  return rayGrid(map, ax, az, dx / d, dz / d, d) >= d - 0.05;
}

// A* 寻路（8 方向，不切角）
export function findPath(map, sx, sy, tx, ty) {
  if (blocksMove(map.at(tx, ty))) {
    let best = null, bd = 1e9;
    for (let oy = -2; oy <= 2; oy++) for (let ox = -2; ox <= 2; ox++) if (!blocksMove(map.at(tx + ox, ty + oy))) { const d = ox * ox + oy * oy; if (d < bd) { bd = d; best = [tx + ox, ty + oy]; } }
    if (!best) return null; [tx, ty] = best;
  }
  const open = [], gS = new Float32Array(N * N).fill(1e9), came = new Int32Array(N * N).fill(-1), closed = new Uint8Array(N * N);
  const s = sy * N + sx, t = ty * N + tx; gS[s] = 0;
  const h = i => { const x = i % N, y = (i / N) | 0; const dx = Math.abs(x - tx), dy = Math.abs(y - ty); return Math.max(dx, dy) + 0.41 * Math.min(dx, dy); };
  open.push([h(s), s]);
  let it = 0;
  while (open.length && it++ < 4000) {
    let bi = 0; for (let k = 1; k < open.length; k++) if (open[k][0] < open[bi][0]) bi = k;
    const [, cur] = open.splice(bi, 1)[0];
    if (cur === t) break;
    if (closed[cur]) continue; closed[cur] = 1;
    const cx = cur % N, cy = (cur / N) | 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const nx = cx + dx, ny = cy + dy; if (blocksMove(map.at(nx, ny))) continue;
      if (dx && dy && (blocksMove(map.at(cx + dx, cy)) || blocksMove(map.at(cx, cy + dy)))) continue;
      const j = ny * N + nx, ng = gS[cur] + (dx && dy ? 1.414 : 1);
      if (ng < gS[j]) { gS[j] = ng; came[j] = cur; open.push([ng + h(j), j]); }
    }
  }
  if (came[t] < 0 && s !== t) return null;
  const path = []; let c = t; while (c !== s && c >= 0) { path.push([(c % N + 0.5) * CELL, (((c / N) | 0) + 0.5) * CELL]); c = came[c]; }
  return path.reverse();
}

export function roomAt(map, x, z) {
  const cx = Math.floor(x / CELL), cy = Math.floor(z / CELL);
  for (const r of map.rooms) if (cx >= r.x && cy >= r.y && cx < r.x + r.w && cy < r.y + r.h) return r;
  return null;
}
