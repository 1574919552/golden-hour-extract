// 圆形角色与网格墙体的碰撞
import { CELL, blocksMove } from './map.js';

export function moveCircle(map, p, dx, dz, r) {
  p.x += dx; resolve(map, p, r, true);
  p.z += dz; resolve(map, p, r, false);
}
function resolve(map, p, r, alongX) {
  const minX = Math.floor((p.x - r) / CELL), maxX = Math.floor((p.x + r) / CELL);
  const minY = Math.floor((p.z - r) / CELL), maxY = Math.floor((p.z + r) / CELL);
  for (let cy = minY; cy <= maxY; cy++) for (let cx = minX; cx <= maxX; cx++) {
    if (!blocksMove(map.at(cx, cy))) continue;
    const bx0 = cx * CELL, bx1 = bx0 + CELL, bz0 = cy * CELL, bz1 = bz0 + CELL;
    const nx = Math.max(bx0, Math.min(p.x, bx1)), nz = Math.max(bz0, Math.min(p.z, bz1));
    const ddx = p.x - nx, ddz = p.z - nz, d2 = ddx * ddx + ddz * ddz;
    if (d2 >= r * r) continue;
    if (alongX) { if (p.x < (bx0 + bx1) / 2) p.x = bx0 - r; else p.x = bx1 + r; }
    else { if (p.z < (bz0 + bz1) / 2) p.z = bz0 - r; else p.z = bz1 + r; }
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
