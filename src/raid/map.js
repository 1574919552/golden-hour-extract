// 关卡生成：主厅固定，外围街区随机生成。
// 网格：0 地面 / 1 墙 / 2 高障碍（挡子弹挡视线）/ 3 低障碍（路障另做高度检测）
export const CELL = 2;      // 每格 2 米
export const N = 46;        // 46×46 格
export const WALL_H = 3.4;

export function mulberry(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

const ROOM_TYPES = {
  lobby: { name: '拍卖大厅', floor: 0xcfc3ae, hard: 2 },
  suite: { name: '总统套房', floor: 0x8a6a52 },
  room: { name: '客房', floor: 0x9c8468 },
  bar: { name: '日落酒廊', floor: 0x4f3a2c, hard: 1 },
  kitchen: { name: '后厨', floor: 0xb9bcb8, hard: 3 },
  gallery: { name: '艺术长廊', floor: 0xd8d2c6, hard: 2 },
  office: { name: '经理办公室', floor: 0x6c6a64 },
  security: { name: '安保室', floor: 0x5d6268 },
  clinic: { name: '医务室', floor: 0xc9d3d2, hard: 3 },
  vault: { name: '贵宾金库', floor: 0x8a8078, hard: 2 },
  dome: { name: '摇篮中庭', floor: 0x1e2b2b, hard: 2 },
  server: { name: '量子机房', floor: 0x1a2224, hard: 3 },
  bridge: { name: '静默长廊', floor: 0x222c2c, hard: 2 },
  lab: { name: '神经实验室', floor: 0x263232, hard: 3 },
};

export function generate(seed,theme='solstice'){
  // 清障有时会拆掉主景。只重排轻量网格，验收后才创建 Three.js 对象。
  for(let i=0;i<12;i++){
    const layout=plan((seed+Math.imul(i,0x9e3779b9))|0,theme);
    if(layout){layout.seed=seed;return layout;}
  }
  // 已验证的保底布局，避免异常随机序列导致无法进局
  return plan(1,theme);
}

function plan(seed,theme){
  const isM = theme === 'matrix';
  const rng = mulberry(seed);
  const ri = (a, b) => a + Math.floor(rng() * (b - a + 1));
  const g = new Uint8Array(N * N).fill(1);
  const at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? 1 : g[y * N + x]);
  const set = (x, y, v) => { if (x > 0 && y > 0 && x < N - 1 && y < N - 1) g[y * N + x] = v; };
  const floorCol = new Uint32Array(N * N).fill(isM ? 0x1a2426 : 0xbba68c);
  const floorHard = new Uint8Array(N * N).fill(isM ? 2 : 0); // 地面种类：0 地毯 1 木地板 2 大理石 3 瓷砖

  // --- BSP 切分 ---
  const leaves = [];
  function split(x, y, w, h, d) {
    const canH = w >= 14, canV = h >= 14;
    if (d > 4 || (!canH && !canV) || (d > 2 && rng() < 0.18)) { leaves.push({ x, y, w, h }); return; }
    const horiz = canH && (!canV || w > h ? true : rng() < 0.5);
    if (horiz) { const s = ri(6, w - 7); split(x, y, s, h, d + 1); split(x + s, y, w - s, h, d + 1); }
    else { const s = ri(6, h - 7); split(x, y, w, s, d + 1); split(x, y + s, w, h - s, d + 1); }
  }
  // 北侧预留 22 × 28 米主厅，三面街区独立生成
  leaves.push({hall:true});
  split(1,1,15,16,1);
  split(29,1,16,16,1);
  split(1,17,44,28,0);

  const rooms = leaves.map((l, i) => {
    if(l.hall)return {id:i,x:17,y:2,w:11,h:14,cx:22.5,cy:9,ceiling:isM?6:9};
    const w = Math.max(4, l.w - ri(2, 3)), h = Math.max(4, l.h - ri(2, 3));
    const x = l.x + 1 + Math.floor(rng() * Math.max(1, l.w - w - 1)), y = l.y + 1 + Math.floor(rng() * Math.max(1, l.h - h - 1));
    return { id: i, x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
  });
  for (const r of rooms) for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) set(x, y, 0);

  // --- 走廊：按房间中心串起来，再加几条环路 ---
  const corridor = (a, b) => {
    let x = Math.floor(a.cx), y = Math.floor(a.cy); const tx = Math.floor(b.cx), ty = Math.floor(b.cy);
    const horizFirst = rng() < 0.5;
    const carve = (cx, cy) => { for (let oy = 0; oy < 2; oy++) for (let ox = 0; ox < 2; ox++) if (at(cx + ox, cy + oy) === 1) { set(cx + ox, cy + oy, 0); floorCol[(cy + oy) * N + cx + ox] = isM ? 0x1a2426 : 0xbba68c; floorHard[(cy + oy) * N + cx + ox] = 2; } };
    if (horizFirst) { while (x !== tx) { carve(x, y); x += Math.sign(tx - x); } while (y !== ty) { carve(x, y); y += Math.sign(ty - y); } }
    else { while (y !== ty) { carve(x, y); y += Math.sign(ty - y); } while (x !== tx) { carve(x, y); x += Math.sign(tx - x); } }
    carve(x, y);
  };
  corridor(rooms[0],{cx:22,cy:20});
  const order = [...rooms].sort((a, b) => (a.cx + a.cy * 0.7) - (b.cx + b.cy * 0.7));
  for (let i = 1; i < order.length; i++) corridor(order[i - 1], order[i]);
  for (let k = 0; k < 3; k++) { const a = rooms[ri(0, rooms.length - 1)], b = rooms[ri(0, rooms.length - 1)]; if (a !== b) corridor(a, b); }

  // --- 房间类型 ---
  const bySize = [...rooms];
  bySize[0].type = isM ? 'dome' : 'lobby';
  const pool = isM ? ['server', 'bridge', 'lab', 'gallery', 'office', 'security', 'vault'] : ['suite', 'bar', 'kitchen', 'gallery', 'office', 'security', 'clinic', 'vault'];
  const rest = bySize.slice(1);
  // 金库放最小的房间
  rest.sort((a, b) => a.w * a.h - b.w * b.h); rest[0].type = 'vault';
  for (const r of rest.slice(1)) r.type = pool.length > 1 && rng() < 0.7 ? pool.splice(ri(0, pool.length - 2), 1)[0] : (isM ? 'bridge' : 'room');
  if(isM){
    for(const t of ['server','lab']) if(!rooms.some(r=>r.type===t)){
      const r=rest.slice().reverse().find(r=>!['server','lab','vault'].includes(r.type));
      if(r)r.type=t;
    }
  }
  const M_NAMES = { gallery: '赛博展厅', office: '架构师暗室', security: '矩阵安保室', vault: '核心金库' };
  const CORE = isM ? ['dome', 'vault', 'server'] : ['lobby', 'vault', 'gallery'];
  const MID = ['security', 'office', 'suite', 'lab'];
  for (const r of rooms) {
    if (!r.type) r.type = isM ? 'bridge' : 'room';
    if (r.type === 'vault' && r !== rest[0]) r.type = isM ? 'server' : 'room';
    r.tier = CORE.includes(r.type) ? 'core' : MID.includes(r.type) ? 'mid' : 'outer';
    r.name = (isM && M_NAMES[r.type]) || ROOM_TYPES[r.type].name;
    for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) { floorCol[y * N + x] = ROOM_TYPES[r.type].floor; floorHard[y * N + x] = ROOM_TYPES[r.type].hard ?? (isM ? 2 : 0); }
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
  const CONT = isM
    ? { dome: ['cybercase', 'cybercase', 'safe', 'serverrack'], vault: ['safe', 'cybercase', 'safe', 'serverrack'], server: ['serverrack', 'serverrack', 'cybercase', 'terminal'], security: ['weaponcase', 'weaponcase', 'terminal', 'medbox'], lab: ['medbox', 'terminal', 'serverrack'], office: ['terminal', 'serverrack', 'safe'], gallery: ['cybercase', 'terminal'], bridge: ['terminal', 'medbox'] }
    : { lobby: ['gallery', 'safe', 'gallery', 'gallery'], vault: ['safe', 'safe', 'gallery', 'safe'], gallery: ['gallery', 'gallery', 'safe'], security: ['weaponcase', 'weaponcase', 'medbox', 'pc'], office: ['pc', 'drawer', 'safe'], suite: ['suitcase', 'minibar', 'safe'], bar: ['minibar', 'minibar', 'drawer'], kitchen: ['drawer', 'medbox'], clinic: ['medbox', 'medbox'], room: ['suitcase', 'drawer'] };
  const PROP = isM
    ? { dome: ['pillar', 'plinth', 'bench', 'serverbank', 'coolpod'], server: ['serverbank', 'coolpod', 'coolpod', 'pillar', 'console'], bridge: ['pillar', 'plinth', 'bench'], lab: ['robotarm', 'robotarm', 'labtable', 'coolpod', 'locker'], gallery: ['plinth', 'plinth', 'bench'], office: ['console', 'desk', 'serverbank', 'bookshelf'], security: ['console', 'desk', 'locker', 'crates'], vault: ['pillar', 'plinth', 'serverbank', 'coolpod'] }
    : { lobby: ['sofa', 'planter', 'pillar', 'luggagecart'], suite: ['bed', 'sofa', 'bookshelf', 'table'], room: ['bed', 'table', 'luggagecart'], bar: ['counter', 'stool', 'table'], kitchen: ['counter', 'counter', 'crates'], gallery: ['plinth', 'plinth', 'bench'], office: ['desk', 'bookshelf', 'console'], security: ['console', 'desk', 'locker', 'crates'], clinic: ['labtable', 'bed', 'locker'], vault: ['crates', 'shelf'] };
  const place = (x,y,kind,face=0,tall=false) => {
    if (at(x,y)!==0) return;
    set(x,y,tall?2:3); props.push({x,y,kind,face,tall});
  };
  for (const r of rooms) {
    const edge = freeEdge(r).filter(c=>r.type!=='lobby'||(c.y>r.y+1&&c.x!==r.x));
    const list = CONT[r.type] || ['drawer'];
    const nC = r.tier === 'core'
      ? Math.min(list.length, Math.max(3, Math.floor(r.w * r.h / 18)))
      : r.tier === 'mid'
        ? Math.min(list.length, 2 + (rng() < 0.45 ? 1 : 0))
        : Math.min(list.length, 1 + (rng() < 0.35 ? 1 : 0));
    let alarmCount = 0;
    for (let i = 0; i < nC; i++) {
      let kind = list[i % list.length];
      if ((r.type === 'office' || r.type === 'suite') && kind === 'safe' && rng() > (r.type === 'office' ? 0.35 : 0.3)) kind = 'drawer';
      const c = take(edge); if (!c) break;
      set(c.x, c.y, 3);
      const alarm = r.tier === 'core' && (kind === 'safe' || kind === 'gallery' || kind === 'cybercase') && alarmCount < 2;
      if (alarm) alarmCount++;
      containers.push({ x: c.x, y: c.y, face: c.face, kind, room: r.id, alarm });
    }
    const cx=Math.floor(r.cx);
    if(r.type==='dome'){
      place(cx,Math.floor(r.cy),'holo');
      for(const c of edge) if(c.x===r.x||c.x===r.x+r.w-1){
        if(c.y%3!==0)place(c.x,c.y,'serverbank',c.face,true);
      }
      continue;
    }
    if (r.type==='lobby') {
      // 两侧座席留出中央通道，边缘保留横向通路
      place(cx,r.y+1,'rostrum');
      for(let offset=-2;offset<=2;offset++)place(cx+offset,r.y,'stage');
      for(const s of [-1,1]){
        const side=cx+s*Math.floor((r.w-2)/2);
        for(const row of [1,5,9,12]) place(side,r.y+row,'column',0,true);
        for(let j=4;j<r.h-2;j++){
          place(cx+s,r.y+j,'velvet');
          if(Math.abs(side-cx)>2) place(cx+s*2,r.y+j,'velvet');
        }
        for(const j of [3,7,11,13]) place(side,r.y+j,'antique',s<0?3:1);
      }
      continue;
    }
    if(['vault','office','suite'].includes(r.type)){
      const c=take(edge); if(c) place(c.x,c.y,'strongbox',c.face,true);
    }
    const nP = Math.max(['lab','server'].includes(r.type)?3:0,Math.floor(r.w*r.h/16));
    for (let i = 0; i < nP; i++) {
      const kind = i===0&&r.type==='lab'?'robotarm':r.type==='server'&&i<3?'coolpod':PROP[r.type][ri(0, PROP[r.type].length - 1)];
      const tall = kind === 'pillar' || kind === 'shelf' || kind === 'locker' || kind === 'serverbank' || kind === 'coolpod' || kind === 'bookshelf';
      let c;
      if (kind === 'pillar' || kind === 'plinth' || kind === 'table' || kind === 'sofa' || kind === 'stool' || kind === 'planter' || kind === 'holo') {
        // 房间中部
        const x = ri(r.x + 1, r.x + r.w - 2), y = ri(r.y + 1, r.y + r.h - 2);
        if (at(x, y) !== 0) continue;
        c = { x, y, face: ri(0, 3) };
      } else c = take(edge);
      if (!c) continue;
      set(c.x, c.y, tall ? 2 : 3); props.push({ x: c.x, y: c.y, face: c.face, kind, tall });
    }
  }
  if(!isM){
    const bars=[];
    for(let y=2;y<N-2;y++) for(let x=2;x<N-2;x++){
      if(at(x,y)||rooms.some(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h)) continue;
      const alongZ=at(x-1,y)===1, alongX=at(x,y-1)===1;
      if(alongZ===alongX||bars.some(b=>Math.hypot(b.x-x,b.y-y)<7)) continue;
      // 路障只占双格通道的一侧
      const clear=[-1,0,1].every(i=>[0,1].every(j=>at(x+(alongZ?j:i),y+(alongZ?i:j))===0));
      if(clear){place(x,y,'barrier',alongZ?0:1);bars.push({x,y});}
    }
  }
  // 连通性保护：如果家具堵死了路，拆掉
  if(!fixConnectivity(g,props,containers))return null;
  const required=isM?['holo','robotarm','coolpod']:['rostrum','column','strongbox','barrier','antique','velvet'];
  if(required.some(kind=>!props.some(p=>p.kind===kind)))return null;

  // --- 撤离点：选离外墙近、彼此远的几个地面格 ---
  const EX_NAMES = isM
    ? ['故障裂隙一','故障裂隙二','故障裂隙三','故障裂隙四']
    : ['飞艇泊位一','飞艇泊位二','飞艇泊位三','飞艇泊位四'];
  const floorCells = []; for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) if (at(x, y) === 0) floorCells.push({ x, y });
  const edgeScore = c => Math.min(c.x, c.y, N - 1 - c.x, N - 1 - c.y);
  let cand = floorCells.filter(c => edgeScore(c) < 7 && at(c.x + 1, c.y) === 0 && at(c.x, c.y + 1) === 0 && at(c.x + 1, c.y + 1) === 0);
  const outer=cand.filter(c=>c.x+1<bySize[0].x||c.y+1<bySize[0].y||c.x>=bySize[0].x+bySize[0].w||c.y>=bySize[0].y+bySize[0].h);
  if(outer.length>=12)cand=outer;
  // 泊位必须面向实际外窗：沿墙外法线一直到边界都没有其他房间
  const rim=isM?[]:cand.filter(c=>{
    for(const [dx,dy] of [[0,1],[-1,0],[0,-1],[1,0]]){
      const x=c.x+(dx>0?2:dx),y=c.y+(dy>0?2:dy);
      let clear=true;
      for(let j=0;j<N&&clear;j++)for(let i=0;i<2;i++){
        if(at(x+dx*j+i*Math.abs(dy),y+dy*j+i*Math.abs(dx))!==1)clear=false;
      }
      if(clear){c.dockYaw=Math.atan2(dx,dy);return true;}
    }
    return false;
  });
  if(!isM&&rim.length>=8) cand=rim;
  const extracts = [];
  for (let k = 0; k < 4 && cand.length; k++) {
    let best = null, bs = -1;
    for (let t = 0; t < 60; t++) { const c = cand[ri(0, cand.length - 1)]; let s = 99; for (const e of extracts) s = Math.min(s, Math.hypot(e.x - c.x, e.y - c.y)); if (s > bs) { bs = s; best = c; } }
    extracts.push({ x: best.x + 1, y: best.y + 1, name: EX_NAMES[k], active: true,dockYaw:best.dockYaw });
  }
  // 只开放其中 2 个（另 2 个本局关闭）
  const offs = [...extracts].sort(() => rng() - 0.5).slice(0, Math.max(0, extracts.length - 2));
  for (const e of offs) e.active = false;

  // --- 出生点：离开放撤离点尽量远 ---
  if(!isM) for(const e of extracts) if(e.active) for(let y=e.y-2;y<e.y+2;y++) for(let x=e.x-2;x<e.x+2;x++){
    floorCol[y*N+x]=0xffeed2;floorHard[y*N+x]=2;
  }
  const act = extracts.filter(e => e.active);
  let spawn = null, sb = -1;
  for (let t = 0; t < 200; t++) { const c = floorCells[ri(0, floorCells.length - 1)]; let s = 99; for (const e of act) s = Math.min(s, Math.hypot(e.x - c.x, e.y - c.y)); if (s > sb && at(c.x, c.y) === 0) { sb = s; spawn = c; } }

  return { seed, theme, g, at, floorCol, floorHard, rooms, props, containers, extracts, spawn, floorCells, rng };
}

function fixConnectivity(g, props, containers) {
  const seen = new Uint8Array(N * N); let start = -1;
  for (let i = 0; i < N * N; i++) if (g[i] === 0) { start = i; break; }
  const total = () => { let n = 0; for (let i = 0; i < N * N; i++) if (g[i] === 0) n++; return n; };
  for (let pass = 0; pass < 6; pass++) {
    seen.fill(0); const q = [start]; seen[start] = 1; let n = 1;
    while (q.length) { const i = q.pop(); const x = i % N, y = (i / N) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = (y + dy) * N + x + dx; if (!seen[j] && g[j] === 0) { seen[j] = 1; n++; q.push(j); } } }
    if (n === total()) return true;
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
    if (!removed) return false;
  }
}

// --- 查询工具 ---
export const blocksMove = v => v !== 0;
export const blocksSight = v => v === 1 || v === 2;

function rayAABB2D(ox, oz, dx, dz, x0, z0, x1, z1) {
  let tmin = -Infinity, tmax = Infinity;
  for (const [o, d, a, b] of [[ox, dx, x0, x1], [oz, dz, z0, z1]]) {
    if (Math.abs(d) < 1e-9) { if (o < a || o > b) return -1; continue; }
    let t1 = (a - o) / d, t2 = (b - o) / d; if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2); if (tmin > tmax) return -1;
  }
  return tmax < 0 ? -1 : Math.max(0, tmin);
}

// 网格射线（DDA），高障碍精确测试物体 AABB，返回碰到阻挡前的距离（米）
export function rayGrid(map, ox, oz, dx, dz, maxD) {
  let cx = Math.floor(ox / CELL), cy = Math.floor(oz / CELL);
  const stepX = dx > 0 ? 1 : -1, stepY = dz > 0 ? 1 : -1;
  const tdx = Math.abs(CELL / (dx || 1e-9)), tdy = Math.abs(CELL / (dz || 1e-9));
  let tx = ((dx > 0 ? (cx + 1) * CELL - ox : ox - cx * CELL)) / Math.abs(dx || 1e-9);
  let ty = ((dz > 0 ? (cy + 1) * CELL - oz : oz - cy * CELL)) / Math.abs(dz || 1e-9);
  let t = 0, best = maxD;
  const testTall = (gx, gy) => {
    const list = map.colGrid && gx >= 0 && gy >= 0 && gx < N && gy < N ? map.colGrid[gy * N + gx] : null;
    if (!list) return;
    for (const b of list) {
      if (!b.tall) continue;
      const h = rayAABB2D(ox, oz, dx, dz, b.x0, b.z0, b.x1, b.z1);
      if (h >= 0 && h < best) best = h;
    }
  };
  if (map.at(cx, cy) === 2) testTall(cx, cy);
  while (t < best) {
    if (tx < ty) { t = tx; tx += tdx; cx += stepX; } else { t = ty; ty += tdy; cy += stepY; }
    if (t >= best) break;
    const v = map.at(cx, cy);
    if (v === 1) return Math.min(t, best);
    if (v === 2) {
      if (!map.colGrid) return Math.min(t, best);
      testTall(cx, cy);
    }
  }
  return best;
}

// 纯墙体射线（只检测格值 1 的实心墙；家具/容器改用精确 3D AABB 检测）
export function rayWalls(map, ox, oz, dx, dz, maxD) {
  let cx = Math.floor(ox / CELL), cy = Math.floor(oz / CELL);
  if (map.at(cx, cy) === 1) return 0;
  const stepX = dx > 0 ? 1 : -1, stepY = dz > 0 ? 1 : -1;
  const tdx = Math.abs(CELL / (dx || 1e-9)), tdy = Math.abs(CELL / (dz || 1e-9));
  let tx = ((dx > 0 ? (cx + 1) * CELL - ox : ox - cx * CELL)) / Math.abs(dx || 1e-9);
  let ty = ((dz > 0 ? (cy + 1) * CELL - oz : oz - cy * CELL)) / Math.abs(dz || 1e-9);
  let t = 0;
  while (t < maxD) {
    if (tx < ty) { t = tx; tx += tdx; cx += stepX; } else { t = ty; ty += tdy; cy += stepY; }
    if (t >= maxD) break;
    if (map.at(cx, cy) === 1) return t;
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
