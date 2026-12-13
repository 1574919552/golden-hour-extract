// 敌人士兵：分段人形（骨骼 + 刚性蒙皮，每个敌人 3 次绘制）+ 程序动画
// 步态：脚踩实地面、离开落脚点太远才迈步（不会滑步）；双手用两段 IK 握在枪上；上身/头跟随瞄准；
// 受击：按方向和部位的弹簧反应；死亡：Verlet 布娃娃（重力、地面、撞墙）。全部代码生成。
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { gunGeometry } from './guns.js';
import { heightField, normalTex, wrapTex } from './proctex.js';
import { CELL, blocksMove } from './map.js';

const V3 = THREE.Vector3, _a = new V3(), _b = new V3(), _c = new V3(), _d = new V3(), _q = new THREE.Quaternion(), _m = new THREE.Matrix4();

// 每类敌人的外观
const LOOKS = {
  guard: { camo: false, cloth: 0x2c364c, pants: 0x1f2430, gear: 0x181a1f, skin: 0xb88a6a, helmet: false, vest: true, lightVest: true, iff: 0xff6a30 },
  merc: { camo: true, cloth: 0x5c5b4a, pants: 0x45463a, gear: 0x383a34, skin: 0xa87a5a, helmet: true, vest: true, iff: 0xff4a2a },
  elite: { camo: true, cloth: 0x2c2f36, pants: 0x212329, gear: 0x181a1e, accent: 0x9c2016, skin: 0x9a7058, helmet: true, vest: true, iff: 0xff3220 },
};

// 骨骼：[名字, 父骨骼, 局部位置]。四肢沿 -Y 伸出（关节在骨骼原点）
const BONES = [
  ['root', null, [0, 0, 0]], ['pelvis', 'root', [0, 0.98, 0]], ['spine', 'pelvis', [0, 0.1, 0]], ['chest', 'spine', [0, 0.2, 0]],
  ['neck', 'chest', [0, 0.2, 0]], ['head', 'neck', [0, 0.07, 0]],
  ['shL', 'chest', [0.19, 0.14, 0]], ['elL', 'shL', [0, -0.29, 0]], ['haL', 'elL', [0, -0.26, 0]],
  ['shR', 'chest', [-0.19, 0.14, 0]], ['elR', 'shR', [0, -0.29, 0]], ['haR', 'elR', [0, -0.26, 0]],
  ['hipL', 'pelvis', [0.1, -0.06, 0]], ['knL', 'hipL', [0, -0.44, 0]], ['ftL', 'knL', [0, -0.43, 0]],
  ['hipR', 'pelvis', [-0.1, -0.06, 0]], ['knR', 'hipR', [0, -0.44, 0]], ['ftR', 'knR', [0, -0.43, 0]],
  ['gun', 'root', [0, 1.3, 0.3]],
];
const UA = 0.29, FA = 0.26, TH = 0.44, SH = 0.43;

let TEX = null;
function tex() {
  if (TEX) return TEX;
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#8b9196'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 75; i++) {
    x.fillStyle = ['#484f56', '#b8bec2', '#343a40', '#6d757a', '#262b30'][i % 5];
    x.beginPath(); const px = Math.random() * 256, py = Math.random() * 256, r = 10 + Math.random() * 24;
    for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283, rr = r * (0.5 + Math.random() * 0.6); x.lineTo(px + Math.cos(a) * rr * 1.35, py + Math.sin(a) * rr); }
    x.fill();
  }
  const molleField = heightField(128, {
    blur: 0,
    mix: 0.9,
    fn: (px, py) => {
      const row = (py % 64) < 38 ? 0.85 : 0.25;
      const stitch = (px % 32) < 4 ? -0.25 : 0;
      return Math.max(0, Math.min(1, row + stitch));
    },
  });
  TEX = {
    camo: wrapTex(c, 3, true),
    weave: normalTex(heightField(128, { blur: 0 }), 128, 2.2, 14),
    molle: normalTex(molleField, 128, 2.4, 10),
  };
  return TEX;
}

// ---------- 两段 IK：肩 S、目标 T、两段长 a b、弯曲方向 pole → 肘 E ----------
function ik2(S, T, a, b, pole, E) {
  const d = _d.subVectors(T, S); const L = Math.min(a + b - 1e-4, Math.max(Math.abs(a - b) + 1e-3, d.length())); d.normalize();
  const x = (a * a - b * b + L * L) / (2 * L), h = Math.sqrt(Math.max(0, a * a - x * x));
  const p = _c.copy(pole).addScaledVector(d, -pole.dot(d)).normalize();
  return E.copy(S).addScaledVector(d, x).addScaledVector(p, h);
}
// 让骨骼的 +Y 指向世界方向 y，+Z 尽量朝 hint；换算成相对父骨骼的局部旋转
function orient(bone, y, hint) {
  const Y = _a.copy(y).normalize(), X = _b.crossVectors(Y, hint).normalize(); if (X.lengthSq() < 1e-6) X.set(1, 0, 0);
  const Z = _c.crossVectors(X, Y);
  _m.makeBasis(X, Y, Z); _q.setFromRotationMatrix(_m);
  bone.parent.getWorldQuaternion(bone.quaternion).invert().multiply(_q);
  bone.updateMatrixWorld(true);
}
const wp = (o, v = new V3()) => o.getWorldPosition(v);

export class Soldier {
  constructor(type, weaponKey, theme = 'solstice', cache=new Map()) {
    const base = LOOKS[type] || LOOKS.guard;
    const police=theme==='solstice',agent=!police&&type==='guard',cyborg=!police&&!agent;
    this.agent=agent;
    const L={...base,camo:false,cloth:police?0x172842:agent?0x15161a:0x20262b,
      pants:police?0x132036:0x111419,gear:0x111317,helmet:cyborg,vest:cyborg,lightVest:false,iff:0xff1622};
    const T = tex();
    this.root = new THREE.Group(); this.b = {}; const bones = [];
    for (const [n, p, pos] of BONES) { const b = new THREE.Bone(); b.name = n; b.position.set(...pos); this.b[n] = b; bones.push(b); (p ? this.b[p] : this.root).add(b); }
    this.root.updateMatrixWorld(true);
    // ---- 零件：在骨骼局部坐标里摆，合并时按骨骼写入蒙皮权重 ----
    const lists = { camo: [], cloth: [], vest: [], hard: [], chrome: [], emissive: [] };
    // 同局同造型共享只读蒙皮几何，每人独立骨架、动画与受击材质
    const id=theme+':'+type+':'+weaponKey;
    const G=gunGeometry(weaponKey,theme);this.meta=G.meta;
    const reuse=cache.get(id),geometry=reuse||{};
    if(!reuse){
    const RB = (w, h, d, r = 0.02) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
    const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 3, 10);
    const add = (bone, geo, kind, col, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, blend = 0) => {
      const g = geo.index ? geo.toNonIndexed() : geo; geo !== g && geo.dispose();
      g.applyMatrix4(_m.compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(sx, sy, sz)));
      const bi = bones.indexOf(this.b[bone]), pi = bones.indexOf(this.b[bone].parent), n = g.attributes.position.count;
      const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), cl = new Float32Array(n * 3), c = new THREE.Color(col);
      if (kind === 'emissive') c.multiplyScalar(2.4);
      for (let i = 0; i < n; i++) {
        // 靠近关节的顶点一半跟父骨骼走，关节弯曲时过渡更自然、没有明显断口
        const y0 = g.attributes.position.getY(i), k = blend && y0 > -blend ? 0.5 * (1 + y0 / blend) * 0.5 : 0;
        si[i * 4] = bi; si[i * 4 + 1] = pi < 0 ? bi : pi; sw[i * 4] = 1 - k; sw[i * 4 + 1] = k; cl.set([c.r, c.g, c.b], i * 3);
      }
      g.applyMatrix4(this.b[bone].matrixWorld);
      g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); g.setAttribute('color', new THREE.BufferAttribute(cl, 3));
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color', 'skinIndex', 'skinWeight'].includes(k)) g.deleteAttribute(k);
      lists[kind === 'camo' && !L.camo ? 'cloth' : kind].push(g); // 保安穿纯色制服
    };
    // 下身（更修身干练的轮廓 + 右腿枪套）
    add('pelvis', RB(0.32, 0.21, 0.21, 0.06), 'camo', L.pants, 0, -0.02, 0);
    add('pelvis', RB(0.35, 0.052, 0.235, 0.02), 'cloth', L.gear, 0, 0.07, 0);
    for (const x of [-0.16, 0.16]) add('pelvis', RB(0.055, 0.11, 0.095, 0.02), 'cloth', L.gear, x, 0.0, 0.02);
    for (const s of [1, -1]) {
      const hip = s > 0 ? 'hipL' : 'hipR', kn = s > 0 ? 'knL' : 'knR', ft = s > 0 ? 'ftL' : 'ftR';
      add(hip, cap(0.092, 0.34), 'camo', L.pants, 0, -0.21, 0, 0, 0, 0, 1, 1, 1.05, 0.1);
      if(cyborg)add(hip, RB(0.055, 0.14, 0.125, 0.018), 'cloth', L.gear, s * 0.078, -0.22, 0.0); // 大腿侧袋/快拔腿板
      if (cyborg && s < 0) add(hip, RB(0.045, 0.11, 0.08, 0.015), 'hard', 0x16171b, -0.095, -0.21, 0.015); // 右腿枪套
      add(kn, cap(0.072, 0.32), 'camo', L.pants, 0, -0.2, -0.008, 0, 0, 0, 1, 1, 1.1, 0.1);
      if(cyborg)add(kn, RB(0.115, 0.13, 0.045, 0.02), 'hard', L.gear, 0, -0.03, 0.072); // 护膝
      add(ft, RB(0.108, 0.095, 0.27, 0.032), 'hard', 0x181513, 0, -0.03, 0.05);
      add(ft, RB(0.112, 0.025, 0.276, 0.01), 'hard', 0x0e0d0c, 0, -0.07, 0.05); // 战靴厚底
      if(police)add(kn,Cy(.079,.24,12),'hard',0x171517,0,-.3,-.008);
      add(ft, cap(0.068, 0.1), 'cloth', 0x221c18, 0, 0.05, 0);
    }
    // 上身
    add('spine', RB(0.29, 0.24, 0.195, 0.07), 'camo', L.cloth, 0, 0.1, 0);
    add('chest', RB(0.38, 0.29, 0.225, 0.08), 'camo', L.cloth, 0, 0.06, 0);
    if (L.vest) {
      const vw = L.lightVest ? 0.34 : 0.36, vh = L.lightVest ? 0.31 : 0.34;
      add('chest', RB(vw, vh, 0.072, 0.025), 'vest', L.gear, 0, 0.045, 0.128);
      add('chest', RB(vw, vh, 0.068, 0.025), 'vest', L.gear, 0, 0.045, -0.128);
      for (const s of [1, -1]) {
        add('chest', RB(0.058, 0.22, 0.23, 0.02), 'vest', L.gear, s * 0.185, 0.0, 0);
        add('chest', RB(0.072, 0.032, 0.27, 0.012), 'cloth', L.gear, s * 0.12, 0.21, 0);
      }
      if (!L.lightVest) {
        for (let i = 0; i < 3; i++) add('chest', RB(0.082, 0.125, 0.052, 0.015), 'vest', L.gear, -0.095 + i * 0.095, -0.06, 0.178);
        add('chest', RB(0.24, 0.24, 0.06, 0.02), 'vest', L.gear, 0, 0.03, -0.17); // 背部水袋/通信包
      }
      add('chest', RB(0.068, 0.088, 0.048, 0.012), 'cloth', L.gear, 0.12, 0.11, 0.175);
      add('chest', Cy(0.004, 0.34), 'hard', 0x111111, 0.145, 0.32, -0.155, -0.18, 0, -0.06); // 细长斜向鞭状电台天线
      add('chest', RB(0.14, 0.016, 0.014, 0.005), 'emissive', L.iff, 0, 0.155, -0.168); // 背板 IFF 发光条
      add('chest', RB(0.055, 0.012, 0.012, 0.004), 'emissive', L.iff, 0.11, 0.165, 0.168); // 前胸右肩侧 IFF 识别条
      if (L.accent) add('chest', RB(0.095, 0.042, 0.01, 0.005), 'cloth', L.accent, -0.1, 0.125, 0.168);
    }
    if(!cyborg){
      const gold=0xecc370;
      add('chest',RB(.36,.28,.238,.04),'cloth',L.cloth,0,.043,0);
      add('spine',RB(.32,.23,.217,.04),'cloth',L.cloth,0,.092,0);
      for(const s of [-1,1]){
        add('chest',RB(.065,.204,.016,.005),'cloth',police?0x213452:0x23252a,s*.063,.095,.126,0,0,-s*.44);
        add('head',RB(.043,.008,.01,.003),'cloth',0x1d1916,s*.045,.116,.11);
      }
      add('head',RB(.058,.006,.008,.002),'cloth',0x653d35,0,.054,.107);
      if(police){
        for(const s of [-1,1]){
          for(let j=0;j<3;j++)add('chest',Cy(.012,.009,10),'hard',gold,s*.076,.091-j*.078,.133,Math.PI/2);
          for(let j=0;j<2;j++)add('spine',Cy(.011,.009,10),'hard',gold,s*.076,.125-j*.066,.113,Math.PI/2);
          add('chest',RB(.099,.017,.066,.005),'hard',gold,s*.142,.202,0);
        }
        add('pelvis',RB(.365,.065,.247,.017),'hard',0x100e0d,0,.065,0);
        add('pelvis',RB(.078,.05,.016,.004),'hard',gold,0,.065,.13);
      }else{
        add('chest',new THREE.CylinderGeometry(.088,.012,.2,3),'cloth',0xf3f4f3,0,.11,.129,0,Math.PI,0,1,1,.12);
        add('chest',RB(.035,.18,.014,.006),'cloth',0x060609,0,.101,.148);
        add('chest',RB(.044,.04,.019,.005),'cloth',0x101115,0,.185,.15,0,0,.785);
        add('pelvis',RB(.355,.18,.244,.034),'cloth',L.cloth,0,.007,0);
      }
    }
    add('neck', cap(0.058, 0.07), 'cloth', L.helmet ? 0x1a1a1a : L.skin, 0, 0.03, 0);
    if (!L.helmet) { // 脸：鼻子、耳朵、下巴、眉骨
      add('head', RB(0.03, 0.05, 0.04, 0.012), 'cloth', L.skin, 0, 0.09, 0.115, -0.2);
      for (const s of [1, -1]) add('head', new THREE.SphereGeometry(0.028, 8, 6), 'cloth', L.skin, s * 0.1, 0.1, 0, 0, 0, 0, 0.45, 1, 0.8);
      add('head', RB(0.11, 0.05, 0.06, 0.02), 'cloth', L.skin, 0, 0.025, 0.07);
      add('head', RB(0.12, 0.02, 0.02, 0.008), 'cloth', 0x3a2a20, 0, 0.14, 0.11);
    } else add('head', RB(0.12, 0.08, 0.05, 0.025), 'cloth', 0x202124, 0, 0.04, 0.08); // 面罩口鼻部
    // 头：面罩/脸 + FAST 战术头盔或保安帽
    add('head', new THREE.SphereGeometry(0.105, 14, 10), 'cloth', L.helmet ? 0x191a1c : L.skin, 0, 0.1, 0.01, 0, 0, 0, 0.95, 1.15, 1.05);
    if (L.helmet) {
      add('head', new THREE.SphereGeometry(0.132, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), 'hard', L.gear, 0, 0.122, -0.005, 0, 0, 0, 1, 0.96, 1.08);
      add('head', RB(0.052, 0.036, 0.024, 0.008), 'hard', 0x111111, 0, 0.205, 0.126); // 前额夜视仪底座
      for (const s of [1, -1]) {
        add('head', Cy(0.044, 0.036), 'hard', 0x16171a, s * 0.112, 0.09, 0, 0, 0, Math.PI / 2); // 战术降噪耳机耳罩
        add('head', RB(0.018, 0.022, 0.175, 0.006), 'hard', 0x131417, s * 0.124, 0.15, -0.005); // 侧导轨
        add('head', RB(0.014, 0.016, 0.046, 0.004), 'emissive', L.iff, s * 0.132, 0.155, -0.04); // 头盔侧面 IFF 发光灯条
      }
      add('head', RB(0.085, 0.016, 0.016, 0.005), 'emissive', L.iff, 0, 0.175, -0.142); // 头盔后脑 IFF 发光条
      add('head', RB(0.17, 0.052, 0.04, 0.02), 'hard', 0x0a0c0e, 0, 0.115, 0.1); // 战术护目镜
      add('head', RB(.209,.023,.024,.009),'emissive',L.iff,0,.119,.123);
    } else if(police){
      add('head',Cy(.114,.055,20),'hard',0x101114,0,.181,0);
      add('head',new THREE.CylinderGeometry(.15,.115,.064,20),'cloth',0x172945,0,.224,0,-.14);
      add('head',Cy(.116,.007,20),'hard',0xebbf62,0,.175,0);
      add('head',Cy(.106,.011,18),'hard',0x121011,0,.161,.087,.11,0,0,1,1,.79);
      add('head',Cy(.026,.012,8),'hard',0xffcc66,0,.206,.132,Math.PI/2);
    } else {
      add('head',RB(.21,.081,.217,.034),'cloth',0x201c1c,0,.183,-.011,-.14);
      add('head',RB(.2,.014,.018,.004),'hard',0x080908,0,.123,.116);
      for(const s of [-1,1]){
        add('head',RB(.083,.052,.025,.012),'hard',0x070b0e,s*.05,.115,.12,0,s*.175);
        add('head',RB(.009,.013,.126,.003),'hard',0x111111,s*.094,.128,.057);
      }
    }
    // 手臂
    for (const s of [1, -1]) {
      const sh = s > 0 ? 'shL' : 'shR', el = s > 0 ? 'elL' : 'elR', ha = s > 0 ? 'haL' : 'haR';
      if(cyborg&&s>0){
        add(sh,cap(.074,.21),'chrome',0xc0ced9,0,-.146,0);
        add(el,cap(.065,.18),'chrome',0xe8f4ff,0,-.127,0);
        for(const y of [-.04,-.2])add(el,Cy(.069,.024,12),'hard',L.gear,0,y,0);
        add(el,Cy(.077,.141,12),'hard',L.gear,0,0,0,0,0,Math.PI/2);
        add(ha,RB(.062,.12,.086),'chrome',0xaab8c5,0,-.055,.01);
        continue;
      }
      add(sh, cap(0.068, 0.22), 'camo', L.cloth, 0, -0.14, 0, 0, 0, 0, 1, 1, 1, 0.08);
      add(sh, RB(0.125, 0.075, 0.125, 0.038), 'camo', L.cloth, 0, -0.01, 0);
      add(el, cap(0.056, 0.2), 'camo', L.cloth, 0, -0.12, 0, 0, 0, 0, 1, 1, 1, 0.08);
      add(el, cap(0.048, 0.04), 'cloth', 0x1a1a1a, 0, -0.23, 0);
      add(ha, RB(0.052, 0.105, 0.085, 0.022), 'cloth', 0x1a1a1a, 0, -0.055, 0.01);
    }
    // 枪

    { const g = G.geo.clone(), n = g.attributes.position.count, bi = bones.indexOf(this.b.gun); g.applyMatrix4(this.b.gun.matrixWorld);
      const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = bi; sw[i * 4] = 1; }
      g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); lists.hard.push(g); }
    }
    // ---- 合并成蒙皮网格 ----
    this.skel = new THREE.Skeleton(bones);
    this.mats = {
      camo: new THREE.MeshStandardMaterial({ map: L.camo?T.camo:null, vertexColors: true, roughness: 0.9, normalMap: T.weave, normalScale: new THREE.Vector2(0.6, 0.6) }),
      cloth: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, normalMap: T.weave, normalScale: new THREE.Vector2(0.5, 0.5) }),
      vest: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, normalMap: T.molle, normalScale: new THREE.Vector2(1.1, 1.1) }),
      chrome:new THREE.MeshStandardMaterial({vertexColors:true,metalness:.93,roughness:.17,envMapIntensity:2.5}),
      hard: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.45 }),
      emissive: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
    };
    // 用已有法线给背光人物一层柔和轮廓，不增加场景光源
    for(const mat of Object.values(this.mats)) if(mat.isMeshStandardMaterial){
      mat.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
          float facing=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
          float rim=(1.-facing)*(1.-facing);
          outgoingLight+=diffuseColor.rgb*(.28+.58*rim)+vec3(.034,.042,.049)*rim;
          #include <opaque_fragment>`);
      };
    }
    for (const k of ['camo', 'cloth', 'vest', 'hard', 'chrome', 'emissive']) {
      if(!reuse){
      if (!lists[k].length) continue;
      const geo = mergeGeometries(lists[k]); lists[k].forEach(g => g.dispose());
      if (k === 'camo' || k === 'vest') { // 迷彩/MOLLE 贴图坐标：按表面朝向投影
        const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
        for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)) > Math.abs(n.getZ(i)); uv.setXY(i, ax ? p.getZ(i) : p.getX(i), p.getY(i)); }
      }
      geometry[k]=geo;
      }
      if(!geometry[k])continue;
      const m = new THREE.SkinnedMesh(geometry[k], this.mats[k]); m.frustumCulled = false; this.root.add(m); m.bind(this.skel);
    }
    if(!reuse)cache.set(id,geometry);
    // 枪口火光
    this.flash = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.2, 1.2) }));
    this.flash.position.set(0, (this.meta.sightH || 0.03) * 0.4, this.meta.muzzleU + 0.04); this.flash.visible = false; this.b.gun.add(this.flash);
    // 动画状态
    this.feet = null; this.ck = 0; this.aimK = 0; this.t = Math.random() * 10; this.dead = false; this.rag = null;
    this.spr = { px: 0, pv: 0, rx: 0, rv: 0, hx: 0, hv: 0 };
    this.pistol = !this.meta.fore;
  }

  // 受击：dir = 子弹在敌人局部坐标里的水平方向（+z 朝前）
  hit(lx, lz, head) {
    const s = this.spr, k = head ? 1.4 : 1;
    s.pv += lz * 5 * k; s.rv += -lx * 4 * k; if (head) s.hv += 9;
    this.hitT = 0.12;
  }

  update(dt, o) {
    if (this.rag) return this.ragdoll(dt);
    const B = this.b, R = this.root, s = this.spr;
    this.t += dt;
    this.ck += ((o.crouch ? 1 : 0) - this.ck) * Math.min(1, dt * 5);
    this.aimK += ((o.aim ? 1 : 0) - this.aimK) * Math.min(1, dt * (o.aim ? 7 : 3));
    // 受击弹簧
    for (const [x, v] of [['px', 'pv'], ['rx', 'rv'], ['hx', 'hv']]) { s[v] += (-s[x] * 220 - s[v] * 18) * dt; s[x] += s[v] * dt; }
    if (this.hitT > 0) { this.hitT -= dt; this.mats.camo.emissive.setHex(0x3a0800); this.mats.cloth.emissive.setHex(0x3a0800); } else { this.mats.camo.emissive.setHex(0); this.mats.cloth.emissive.setHex(0); }
    // 移动速度（局部）
    const sp = Math.hypot(o.vx, o.vz), fw = new V3(Math.sin(o.yaw), 0, Math.cos(o.yaw));
    // ---- 躯干 ----
    const ck = this.ck, breathe = Math.sin(this.t * 1.7) * 0.006;
    const stepBob = this.feet ? Math.max(this.feet[0].s, this.feet[1].s) : 0;
    B.pelvis.position.y = 0.98 - 0.3 * ck - Math.sin(Math.PI * stepBob) * 0.03 * Math.min(1, sp / 2);
    B.pelvis.rotation.set(0.1 * ck, 0, 0);
    B.spine.rotation.set(Math.min(this.agent ? .075 : .25, sp * 0.05) + 0.15 * ck + s.px * 0.6, 0, s.rx * 0.6);
    B.chest.rotation.set(-o.pitch * 0.35 * this.aimK + s.px * 0.5 + breathe, 0, s.rx * 0.5);
    B.neck.rotation.set(-o.pitch * 0.25 * this.aimK, 0, 0);
    B.head.rotation.set(-o.pitch * 0.25 * this.aimK - s.hx * 0.35 + (1 - this.aimK) * 0.12, Math.sin(this.t * 0.4) * 0.25 * (1 - this.aimK), 0);
    // ---- 枪的姿势：瞄准 / 低姿警戒 / 换弹 ----
    const a = this.aimK, rl = o.reloadP == null ? 0 : Math.sin(Math.PI * Math.min(1, o.reloadP * 1.15));
    const sy = 1.43 - 0.3 * ck;
    if (this.pistol) {
      B.gun.position.set(-0.05 * a - 0.12 * (1 - a), sy - 0.02 - 0.32 * (1 - a), 0.48 * a + 0.22 * (1 - a));
      B.gun.rotation.set(-o.pitch * a + 1.0 * (1 - a) + 0.4 * rl + s.px * 0.5, 0.05 * a, 0);
    } else {
      const pitch = -o.pitch * a + 0.6 * (1 - a) + 0.25 * rl + s.px * 0.4;
      B.gun.rotation.set(pitch, 0.06 * a + 0.55 * (1 - a), -0.5 * rl);
      // 枪托抵在右肩：绕肩窝转动
      const piv = new V3(-0.15, sy + 0.01, 0.1), off = new V3(0.01, 0.065, 0.27).applyEuler(B.gun.rotation);
      B.gun.position.copy(piv).add(off).add(new V3(0.05 * (1 - a), -0.08 * (1 - a), -0.05 * (1 - a)));
    }
    R.updateMatrixWorld(true);
    // ---- 双手 IK 握枪 ----
    const M = this.meta, up = new V3(0, 1, 0);
    const rT = B.gun.localToWorld(new V3(0, M.grip[1] + 0.03, M.grip[0] - 0.05));
    let lT = this.pistol ? B.gun.localToWorld(new V3(0.03, M.grip[1] - 0.01, M.grip[0] - 0.02)) : B.gun.localToWorld(new V3(0, M.fore[1] - 0.05, M.fore[0] - 0.02));
    if (o.reloadP != null && !this.pistol) { // 左手：去弹匣井 → 胸前弹匣包 → 插回 → 护木
      const p = o.reloadP, magW = B.gun.localToWorld(new V3(0, (M.magAt || M.fore)[1] - 0.06, (M.magAt || M.fore)[0])), pouch = R.localToWorld(new V3(0.0, sy - 0.25, 0.25));
      const k1 = Math.min(1, p / 0.25), k2 = Math.min(1, Math.max(0, (p - 0.3) / 0.2)), k3 = Math.min(1, Math.max(0, (p - 0.55) / 0.2)), k4 = Math.min(1, Math.max(0, (p - 0.82) / 0.15));
      const t = lT.clone().lerp(magW, k1).lerp(pouch, k2).lerp(magW, k3).lerp(lT, k4); lT = t;
    }
    for (const [sh, el, ha, T, side] of [['shR', 'elR', 'haR', rT, -1], ['shL', 'elL', 'haL', lT, 1]]) {
      const S = wp(B[sh]), pole = new V3(side * 0.7, -1, -0.3).applyQuaternion(R.quaternion), E = ik2(S, T, UA, FA, pole, new V3());
      orient(B[sh], S.clone().sub(E), pole); orient(B[el], E.clone().sub(T), pole);
      orient(B[ha], up.clone().lerp(E.clone().sub(T).normalize(), 0.7), fw);
    }
    // ---- 脚：踩实地面，太远才迈步 ----
    const rest = s2 => R.localToWorld(new V3(s2 * 0.12, 0.08, 0.03 + 0.12 * ck * s2 * s2 - (s2 > 0 ? 0.12 * ck : -0.05 * ck)));
    if (!this.feet) this.feet = [1, -1].map(s2 => ({ side: s2, p: rest(s2), from: new V3(), to: new V3(), s: 0, step: false }));
    const vel = new V3(o.vx, 0, o.vz), thr = sp > 0.2 ? 0.2 + sp * 0.06 : 0.09, dur = Math.max(0.17, 0.34 - sp * 0.045);
    for (const f of this.feet) {
      const other = this.feet[f.side > 0 ? 1 : 0], r = rest(f.side);
      if (f.p.distanceTo(r) > 1.5) { f.p.copy(r); f.step = false; f.s = 0; } // 被传送等情况：直接落到原位
      if (f.step) { f.s = Math.min(1, f.s + dt / dur); f.to.copy(r).addScaledVector(vel, dur * (1.5 - f.s)); f.p.lerpVectors(f.from, f.to, f.s * f.s * (3 - 2 * f.s)); f.p.y = 0.08 + Math.sin(Math.PI * f.s) * (0.08 + sp * 0.025); if (f.s >= 1) { f.step = false; f.s = 0; } }
      else if (!other.step && f.p.distanceTo(r) > thr) { f.step = true; f.s = 0; f.from.copy(f.p); f.to.copy(r).addScaledVector(vel, dur * 0.6); f.to.y = 0.08; }
    }
    for (const [hip, kn, ft, f] of [['hipL', 'knL', 'ftL', this.feet[0]], ['hipR', 'knR', 'ftR', this.feet[1]]]) {
      const H = wp(B[hip]), pole = fw.clone().addScaledVector(new V3(Math.cos(o.yaw), 0, -Math.sin(o.yaw)), f.side * 0.15), K = ik2(H, f.p, TH, SH, pole, new V3());
      orient(B[hip], H.clone().sub(K), fw); orient(B[kn], K.clone().sub(f.p), fw); orient(B[ft], up, fw);
    }
  }

  // ---------- 布娃娃 ----------
  die(ix, iz, map) {
    const B = this.b, names = ['pelvis', 'neck', 'head', 'shL', 'elL', 'haL', 'shR', 'elR', 'haR', 'hipL', 'knL', 'ftL', 'hipR', 'knR', 'ftR'];
    this.root.updateMatrixWorld(true);
    const p = names.map(n => wp(B[n])); p[2].y += 0.16; p[5].add(new V3(0, -0.08, 0)); p[8].add(new V3(0, -0.08, 0));
    const v = p.map((q, i) => new V3(ix, 0, iz).multiplyScalar(i < 9 ? 2.6 : 0.8).add(new V3((Math.random() - 0.5) * 0.6, 0.3 + Math.random() * 0.5, (Math.random() - 0.5) * 0.6)));
    const prev = p.map((q, i) => q.clone().addScaledVector(v[i], -1 / 60));
    const pairs = [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [1, 6], [6, 7], [7, 8], [0, 9], [9, 10], [10, 11], [0, 12], [12, 13], [13, 14], [3, 6], [9, 12], [0, 3], [0, 6], [3, 9], [6, 12], [9, 1], [12, 1], [2, 3], [2, 6]];
    this.rag = { p, prev, c: pairs.map(([a, b]) => [a, b, p[a].distanceTo(p[b])]), t: 0, map };
    // 枪掉在地上
    const gw = wp(B.gun); this.gunDrop = { y: gw.y, v: 0 };
    this.flash.visible = false;
  }
  ragdoll(dt) {
    const r = this.rag, B = this.b; if (r.t > 4) return; r.t += dt;
    const n = Math.max(1, Math.round(dt * 120)), h = dt / n, map = r.map;
    for (let k = 0; k < n; k++) {
      r.p.forEach((q, i) => {
        const o = r.prev[i], vx = (q.x - o.x) * 0.99, vy = (q.y - o.y) * 0.99, vz = (q.z - o.z) * 0.99; o.copy(q);
        q.x += vx; q.y += vy - 9.8 * h * h; q.z += vz;
        const rad = i === 2 ? 0.12 : 0.07;
        if (q.y < rad) { q.y = rad; const fr = 0.6; q.x = o.x + (q.x - o.x) * fr; q.z = o.z + (q.z - o.z) * fr; }
        if (blocksMove(map.at(Math.floor(q.x / CELL), Math.floor(o.z / CELL))) && q.y < 1.2) q.x = o.x;
        if (blocksMove(map.at(Math.floor(q.x / CELL), Math.floor(q.z / CELL))) && q.y < 1.2) q.z = o.z;
      });
      for (let it = 0; it < 4; it++) for (const [a, b, len] of r.c) {
        const A = r.p[a], Bp = r.p[b], d = _a.subVectors(Bp, A), l = d.length() || 1e-4, f = (l - len) / l * 0.5;
        A.addScaledVector(d, f); Bp.addScaledVector(d, -f);
      }
    }
    // 骨骼跟随粒子
    const P = r.p, R = this.root; R.updateMatrixWorld(true);
    const side = new V3().subVectors(P[3], P[6]), upv = new V3().subVectors(P[1], P[0]), fwd = new V3().crossVectors(side, upv).normalize();
    B.pelvis.position.copy(R.worldToLocal(P[0].clone()));
    const hipSide = new V3().subVectors(P[9], P[12]), body = new V3().crossVectors(hipSide, upv).normalize();
    orient(B.pelvis, upv, body); B.spine.quaternion.identity(); B.chest.quaternion.identity(); B.spine.updateMatrixWorld(true);
    orient(B.neck, new V3().subVectors(P[2], P[1]), fwd); B.head.quaternion.identity(); B.head.updateMatrixWorld(true);
    for (const [bn, a, b] of [['shL', 3, 4], ['elL', 4, 5], ['shR', 6, 7], ['elR', 7, 8], ['hipL', 9, 10], ['knL', 10, 11], ['hipR', 12, 13], ['knR', 13, 14]]) orient(B[bn], new V3().subVectors(P[a], P[b]), fwd);
    const g = this.gunDrop, k = Math.min(1, dt * 6); if (g.y > 0.04) { g.v += 9.8 * dt; g.y = Math.max(0.04, g.y - g.v * dt); B.gun.position.y = g.y; }
    B.gun.rotation.x += (0 - B.gun.rotation.x) * k; B.gun.rotation.z += (Math.PI / 2 - B.gun.rotation.z) * k; // 枪侧躺落地
  }
}
const Cy = (r, h, s = 10) => new THREE.CylinderGeometry(r, r, h, s);
