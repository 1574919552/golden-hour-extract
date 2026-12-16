// 圆形角色与墙体 / 精确物体碰撞盒的平滑碰撞
import { CELL, N, blocksMove } from './map.js';

export function moveCircle(map, p, dx, dz, r) {
  p.x += dx; p.z += dz;
  for (let pass = 0; pass < 2; pass++) {
    const minX = Math.floor((p.x - r) / CELL), maxX = Math.floor((p.x + r) / CELL);
    const minY = Math.floor((p.z - r) / CELL), maxY = Math.floor((p.z + r) / CELL);
    const boxes = [], seen = new Set();
    for (let cy = minY; cy <= maxY; cy++) for (let cx = minX; cx <= maxX; cx++) {
      const v = map.at(cx, cy);
      if (v === 1 || (!map.colGrid && blocksMove(v))) {
        const bx0 = cx * CELL, bz0 = cy * CELL;
        boxes.push([bx0, bz0, bx0 + CELL, bz0 + CELL]);
      }
      if (map.colGrid && cx >= 0 && cy >= 0 && cx < N && cy < N) {
        const list = map.colGrid[cy * N + cx];
        if (list) for (const b of list) if (!seen.has(b)) { seen.add(b); boxes.push([b.x0, b.z0, b.x1, b.z1]); }
      }
    }
    // 先处理面接触（消除相邻墙缝勾挂），再处理角点圆滑推开（消除墙角卡视角抖动）
    for (const [bx0, bz0, bx1, bz1] of boxes) {
      if ((p.x >= bx0 && p.x <= bx1) || (p.z >= bz0 && p.z <= bz1)) pushCircleBox(p, r, bx0, bz0, bx1, bz1);
    }
    for (const [bx0, bz0, bx1, bz1] of boxes) {
      if (!((p.x >= bx0 && p.x <= bx1) || (p.z >= bz0 && p.z <= bz1))) pushCircleBox(p, r, bx0, bz0, bx1, bz1);
    }
  }
}

function pushCircleBox(p, r, bx0, bz0, bx1, bz1) {
  const nx = Math.max(bx0, Math.min(p.x, bx1)), nz = Math.max(bz0, Math.min(p.z, bz1));
  const ddx = p.x - nx, ddz = p.z - nz, d2 = ddx * ddx + ddz * ddz;
  if (d2 >= r * r) return;
  if (d2 > 1e-8) {
    const d = Math.sqrt(d2), push = (r - d) / d;
    p.x += ddx * push; p.z += ddz * push;
  } else {
    const dl = p.x - bx0, dr = bx1 - p.x, dt = p.z - bz0, db = bz1 - p.z;
    const m = Math.min(dl, dr, dt, db);
    if (m === dl) p.x = bx0 - r;
    else if (m === dr) p.x = bx1 + r;
    else if (m === dt) p.z = bz0 - r;
    else p.z = bz1 + r;
  }
}

// 射线与轴对齐盒相交，返回距离或 -1
export function rayBox(ox, oy, oz, dx, dy, dz, x0, y0, z0, x1, y1, z1) {
  let tmin = -Infinity, tmax = Infinity;
  for (const [o, d, a, b] of [[ox, dx, x0, x1], [oy, dy, y0, y1], [oz, dz, z0, z1]]) {
    if (Math.abs(d) < 1e-9) { if (o < a || o > b) return -1; continue; }
    let t1 = (a - o) / d, t2 = (b - o) / d; if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2); if (tmin > tmax) return -1;
  }
  return tmax < 0 ? -1 : Math.max(0, tmin);
}
