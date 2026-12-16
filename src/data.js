// 物品与武器数据表 —— 想加新物品、调价格、调枪械手感，改这里就行。
// w/h：占几格；value：商人收购基准价；rarity：0 白 1 绿 2 蓝 3 紫 4 金

export const RARITY = [
  { name: '普通', color: '#9a948d' },
  { name: '优良', color: '#6fbf73' },
  { name: '稀有', color: '#4fa3ff' },
  { name: '史诗', color: '#b77cff' },
  { name: '传说', color: '#ffb340' },
];

export const ITEMS = {
  // ---------- 武器 ----------
  p9: { name: 'P9 手枪', short: 'P9', type: 'weapon', slot: 'sidearm', w: 2, h: 1, value: 1800, price: 3000, rarity: 0, weapon: 'p9' },
  vesper: { name: 'VESPER 冲锋枪', short: 'VESPER', type: 'weapon', slot: 'primary', w: 3, h: 2, value: 9000, price: 15000, rarity: 1, weapon: 'vesper' },
  halcyon: { name: 'HALCYON 突击步枪', short: 'HALCYON', type: 'weapon', slot: 'primary', w: 4, h: 2, value: 18000, price: 32000, rarity: 2, weapon: 'halcyon' },
  breaker: { name: 'BREAKER 霰弹枪', short: 'BREAKER', type: 'weapon', slot: 'primary', w: 4, h: 1, value: 11000, price: 19000, rarity: 1, weapon: 'breaker' },
  marrow: { name: 'MARROW 精确射手步枪', short: 'MARROW', type: 'weapon', slot: 'primary', w: 5, h: 2, value: 30000, price: 52000, rarity: 3, weapon: 'marrow' },

  // ---------- 弹药（可堆叠） ----------
  // pen：穿透等级 1–6，≥ 护甲防护等级才能击穿；dmgK：伤害倍率；slug：霰弹枪独头弹（单发高伤害、散布小）
  a9: { name: '9mm 普通弹', short: '9MM', type: 'ammo', caliber: '9mm', w: 1, h: 1, stack: 60, value: 12, price: 22, rarity: 0, pen: 1 },
  a9ap: { name: '9mm 穿甲弹', short: '9AP', type: 'ammo', caliber: '9mm', w: 1, h: 1, stack: 60, value: 45, price: 80, rarity: 1, pen: 3, dmgK: 0.9 },
  a556: { name: '5.56 普通弹', short: '5.56', type: 'ammo', caliber: '556', w: 1, h: 1, stack: 60, value: 30, price: 55, rarity: 1, pen: 3 },
  a556ap: { name: '5.56 穿甲弹', short: '5.56AP', type: 'ammo', caliber: '556', w: 1, h: 1, stack: 60, value: 95, price: 170, rarity: 3, pen: 5, dmgK: 0.92 },
  a12: { name: '12 号鹿弹', short: '12G', type: 'ammo', caliber: '12g', w: 1, h: 1, stack: 24, value: 40, price: 70, rarity: 0, pen: 1 },
  a12slug: { name: '12 号独头弹', short: '独头弹', type: 'ammo', caliber: '12g', w: 1, h: 1, stack: 24, value: 90, price: 160, rarity: 2, pen: 3, slug: true },
  a762: { name: '7.62 普通弹', short: '7.62', type: 'ammo', caliber: '762', w: 1, h: 1, stack: 40, value: 70, price: 120, rarity: 2, pen: 4 },
  a762ap: { name: '7.62 穿甲弹', short: '7.62AP', type: 'ammo', caliber: '762', w: 1, h: 1, stack: 40, value: 190, price: 330, rarity: 3, pen: 6, dmgK: 0.95 },

  // ---------- 护甲 / 头盔 / 胸挂 / 背包 ----------
  // cls：防护等级 1–6；dur：耐久上限。头盔只挡爆头，护甲只挡身体
  helm1: { name: '防暴头盔', short: '防暴盔', type: 'armor', slot: 'helmet', w: 2, h: 2, value: 3000, price: 5500, rarity: 0, armor: { cls: 2, dur: 25 } },
  helm2: { name: '战术头盔', short: '战术盔', type: 'armor', slot: 'helmet', w: 2, h: 2, value: 11000, price: 19000, rarity: 2, armor: { cls: 4, dur: 40 } },
  helm3: { name: '重型防弹头盔', short: '重盔', type: 'armor', slot: 'helmet', w: 2, h: 2, value: 26000, price: 45000, rarity: 3, armor: { cls: 5, dur: 55 } },
  vest1: { name: '轻型防弹衣', short: '轻甲', type: 'armor', slot: 'armor', w: 2, h: 2, value: 5000, price: 9000, rarity: 1, armor: { cls: 2, dur: 40 } },
  vest2: { name: '战术防弹衣', short: '战术甲', type: 'armor', slot: 'armor', w: 3, h: 3, value: 16000, price: 28000, rarity: 2, armor: { cls: 4, dur: 70 } },
  vest3: { name: '重型防弹衣', short: '重甲', type: 'armor', slot: 'armor', w: 3, h: 3, value: 38000, price: 65000, rarity: 3, armor: { cls: 5, dur: 100 } },
  vest4: { name: '重型突击甲', short: '突击甲', type: 'armor', slot: 'armor', w: 3, h: 3, value: 64000, price: 108000, rarity: 4, armor: { cls: 6, dur: 110 } },
  // 胸挂：自带格子，只能放 only 里列出的类型
  rig1: { name: '简易胸挂', short: '简易挂', type: 'rig', slot: 'rig', w: 2, h: 2, value: 1200, price: 2000, rarity: 0, grid: [3, 1], only: ['ammo', 'med'] },
  rig2: { name: '战术胸挂', short: '战术挂', type: 'rig', slot: 'rig', w: 2, h: 2, value: 6000, price: 10000, rarity: 1, grid: [4, 2], only: ['ammo', 'med'] },
  rig3: { name: '突击胸挂', short: '突击挂', type: 'rig', slot: 'rig', w: 3, h: 2, value: 14000, price: 24000, rarity: 2, grid: [5, 2], only: ['ammo', 'med'] },
  bag1: { name: '小挎包', short: '挎包', type: 'backpack', slot: 'backpack', w: 2, h: 2, value: 1500, price: 2500, rarity: 0, grid: [4, 3] },
  bag2: { name: '突击背包', short: '突击包', type: 'backpack', slot: 'backpack', w: 3, h: 3, value: 7000, price: 12000, rarity: 1, grid: [5, 5] },
  bag3: { name: '登山背包', short: '登山包', type: 'backpack', slot: 'backpack', w: 3, h: 4, value: 18000, price: 30000, rarity: 2, grid: [6, 7] },

  // ---------- 枪械配件 ----------
  // kind：装在枪的哪个位置；fits：能装的枪；其余为倍率（<1 更好），magK 为弹匣容量倍率，noise 为枪声传播距离倍率
  sup9: { name: '9mm 消音器', short: '9mm消音', type: 'mod', w: 2, h: 1, value: 6000, price: 11000, rarity: 2, mod: { kind: 'muzzle', fits: ['p9', 'vesper'], noise: 0.45, recoil: 0.92, ads: 1.04, len: 0.13, r: 0.0135 } },
  supR: { name: '步枪消音器', short: '步枪消音', type: 'mod', w: 2, h: 1, value: 12000, price: 21000, rarity: 3, mod: { kind: 'muzzle', fits: ['halcyon', 'marrow'], noise: 0.5, recoil: 0.9, ads: 1.06, len: 0.16, r: 0.0165 } },
  comp: { name: '枪口制退器', short: '制退器', type: 'mod', w: 1, h: 1, value: 3000, price: 5500, rarity: 1, mod: { kind: 'muzzle', fits: ['vesper', 'halcyon', 'marrow', 'breaker'], recoil: 0.8, noise: 1.15, len: 0.05, r: 0.0115 } },
  vgrip: { name: '垂直握把', short: '垂直握把', type: 'mod', w: 1, h: 1, value: 2500, price: 4500, rarity: 1, mod: { kind: 'grip', fits: ['vesper', 'halcyon', 'marrow'], recoil: 0.86, ads: 1.03 } },
  agrip: { name: '斜角握把', short: '斜角握把', type: 'mod', w: 1, h: 1, value: 2800, price: 5000, rarity: 1, mod: { kind: 'grip', fits: ['vesper', 'halcyon', 'marrow'], recoil: 0.94, ads: 0.9 } },
  mag9x: { name: '9mm 扩容弹匣', short: '9mm扩容', type: 'mod', w: 1, h: 2, value: 4500, price: 8000, rarity: 2, mod: { kind: 'mag', fits: ['p9', 'vesper'], magK: 1.5, ads: 1.04, reload: 1.1 } },
  drum556: { name: '5.56 60 发四排弹匣', short: '60发弹匣', type: 'mod', w: 2, h: 2, value: 14000, price: 24000, rarity: 3, mod: { kind: 'mag', fits: ['halcyon'], magK: 2, ads: 1.12, reload: 1.3 } },
  mag762x: { name: '7.62 20 发弹匣', short: '20发弹匣', type: 'mod', w: 1, h: 2, value: 7000, price: 12000, rarity: 2, mod: { kind: 'mag', fits: ['marrow'], magK: 2, ads: 1.06, reload: 1.1 } },
  stockT: { name: '战术枪托', short: '战术托', type: 'mod', w: 2, h: 1, value: 5000, price: 9000, rarity: 2, mod: { kind: 'stock', fits: ['vesper', 'halcyon', 'marrow', 'breaker'], recoil: 0.84, ads: 1.05 } },
  stockL: { name: '轻量化枪托', short: '轻量托', type: 'mod', w: 2, h: 1, value: 3500, price: 6500, rarity: 1, mod: { kind: 'stock', fits: ['vesper', 'halcyon', 'marrow', 'breaker'], recoil: 1.04, ads: 0.86 } },

  // ---------- 医疗 ----------
  band: { name: '绷带', short: '绷带', type: 'med', w: 1, h: 1, value: 300, price: 600, rarity: 0, heal: 25, time: 2.2 },
  medkit: { name: '急救包', short: '急救包', type: 'med', w: 1, h: 2, value: 1800, price: 3400, rarity: 1, heal: 70, time: 4 },
  stim: { name: '肾上腺针', short: '肾上腺', type: 'med', w: 1, h: 1, value: 3200, price: 6000, rarity: 2, heal: 35, time: 1, stamina: true },

  // ---------- 战利品 ----------
  keycard: { name: '客房房卡', short: '房卡', type: 'loot', w: 1, h: 1, value: 450, rarity: 0 },
  lighter: { name: '镀金打火机', short: '打火机', type: 'loot', w: 1, h: 1, value: 900, rarity: 0 },
  towel: { name: '酒店浴袍', short: '浴袍', type: 'loot', w: 2, h: 2, value: 700, rarity: 0 },
  wine: { name: '陈年红酒', short: '红酒', type: 'loot', w: 1, h: 2, value: 2600, rarity: 1 },
  champagne: { name: '香槟', short: '香槟', type: 'loot', w: 1, h: 2, value: 3800, rarity: 1 },
  cigar: { name: '雪茄盒', short: '雪茄', type: 'loot', w: 2, h: 1, value: 4200, rarity: 1 },
  phone: { name: '旧手机', short: '手机', type: 'loot', w: 1, h: 1, value: 2200, rarity: 1 },
  cash: { name: '一叠现金', short: '现金', type: 'loot', w: 1, h: 1, value: 5000, rarity: 2 },
  ssd: { name: '加密硬盘', short: '硬盘', type: 'loot', w: 1, h: 1, value: 8500, rarity: 2 },
  laptop: { name: '笔记本电脑', short: '笔记本', type: 'loot', w: 2, h: 2, value: 14000, rarity: 2 },
  gpu: { name: '显卡', short: '显卡', type: 'loot', w: 2, h: 1, value: 16000, rarity: 2 },
  watch: { name: '金表', short: '金表', type: 'loot', w: 1, h: 1, value: 24000, rarity: 3 },
  jewel: { name: '珠宝盒', short: '珠宝', type: 'loot', w: 2, h: 2, value: 42000, rarity: 3 },
  painting: { name: '油画卷轴', short: '油画', type: 'loot', w: 1, h: 3, value: 36000, rarity: 3 },
  vase: { name: '古董花瓶', short: '花瓶', type: 'loot', w: 2, h: 3, value: 58000, rarity: 3 },
  goldbar: { name: '金条', short: '金条', type: 'loot', w: 1, h: 1, value: 85000, rarity: 4 },
  heart: { name: '「至日之心」宝石', short: '至日之心', type: 'loot', w: 1, h: 1, value: 260000, rarity: 4 },
  neurochip: { name: '神经接入芯片', short: '神经芯片', type: 'loot', w: 1, h: 1, value: 19000, rarity: 2 },
  matrixkey: { name: '矩阵加密密钥', short: '矩阵密钥', type: 'loot', w: 1, h: 1, value: 34000, rarity: 3 },
  aibox: { name: 'AI 黑匣子', short: 'AI黑匣', type: 'loot', w: 2, h: 2, value: 64000, rarity: 3 },
  qcore: { name: '「矩阵核心」量子处理器', short: '矩阵核心', type: 'loot', w: 2, h: 2, value: 320000, rarity: 4 },
};

export const MAPS = {
  solstice: {
    id: 'solstice', name: '奥瑞莲酒店 · 47F 拍卖层', tag: '黄金时刻 · 均衡综合', diff: '★☆☆', enemies: 14,
    desc: '酒店顶层被私人武装接管。暖金夕阳洒满大堂与金库，适合均衡搜刮与中距离交火。',
    highlights: '金条 · 古董花瓶 · 至日之心',
  },
  matrix: {
    id: 'matrix', name: '幕网 · 60F 数据穹顶', tag: '矩阵暗夜 · 赛博潜行', diff: '★★☆', enemies: 16,
    desc: '午夜暴雨中的企业数据穹顶。翡翠冷光与黑曜石长廊间潜伏着红眸特战守卫，机柜与全息展柜藏有高价科技核心。',
    highlights: '神经芯片 · AI 黑匣子 · 矩阵核心',
  },
};

// 枪械手感参数
// recoil：每发枪口上跳（弧度）；recoilH：左右偏移占上跳的比例；ret：停火后自动回正的比例（混合式后坐力）
// adsTime：开镜用时（秒）；draw：切枪举枪用时；reloadEmpty：空仓换弹用时；scope：瞄准镜倍率（有就用画中画瞄准镜）
// vmKick：枪模后坐的视觉强度（只影响画面，不影响弹道）
export const WEAPONS = {
  p9: { caliber: '9mm', mag: 15, rpm: 360, auto: false, dmg: 26, spread: 0.010, recoil: 0.020, recoilH: 0.35, ret: 0.6, reload: 1.5, reloadEmpty: 1.9, adsTime: 0.16, draw: 0.35, vmKick: 1.0, range: 50, pellets: 1, zoom: 1.15, sound: 'pistol' },
  vesper: { caliber: '9mm', mag: 30, rpm: 860, auto: true, dmg: 22, spread: 0.018, recoil: 0.013, recoilH: 0.42, ret: 0.45, reload: 2.0, reloadEmpty: 2.5, adsTime: 0.2, draw: 0.45, vmKick: 0.7, range: 55, pellets: 1, zoom: 1.25, sound: 'smg' },
  halcyon: { caliber: '556', mag: 30, rpm: 680, auto: true, dmg: 33, spread: 0.010, recoil: 0.017, recoilH: 0.45, ret: 0.4, reload: 2.4, reloadEmpty: 2.9, adsTime: 0.26, draw: 0.55, vmKick: 0.85, range: 90, pellets: 1, zoom: 1.45, sound: 'rifle' },
  breaker: { caliber: '12g', mag: 6, rpm: 75, auto: false, dmg: 17, spread: 0.065, recoil: 0.06, recoilH: 0.3, ret: 0.5, reload: 3.0, reloadEmpty: 3.4, adsTime: 0.26, draw: 0.6, vmKick: 1.6, range: 28, pellets: 9, zoom: 1.15, sound: 'shotgun' },
  marrow: { caliber: '762', mag: 10, rpm: 220, auto: false, dmg: 68, spread: 0.004, recoil: 0.045, recoilH: 0.25, ret: 0.55, reload: 2.8, reloadEmpty: 3.3, adsTime: 0.34, draw: 0.65, vmKick: 1.3, range: 140, pellets: 1, zoom: 1.2, scope: 4, sound: 'dmr' },
};
// 连射时前 8 发的固定后坐规律（可以靠练习压住），之后改为随机左右偏移
// v：上跳倍数；h：左右偏移（占上跳的比例，正 = 向右）
export const RECOIL_PATTERN = { v: [1, 1.12, 1.25, 1.32, 1.3, 1.25, 1.2, 1.15], h: [0, 0.12, 0.25, 0.18, -0.08, -0.3, -0.26, 0.04] };
// 敌人中弹硬直：身体后仰的时长（秒），硬直期间至少停火 pause 秒
export const FLINCH = { body: 0.1, head: 0.16, pause: 0.08 };
export const RECOIL_RECOVER = 6; // 停火后回正速度（越大越快）

// 各种容器能刷出什么（权重越大越常见）
export const LOOT_TABLES = {
  drawer: { name: '抽屉柜', grid: [4, 3], rolls: [1, 3], search: 0.9, table: { keycard: 30, lighter: 18, phone: 12, band: 14, a9: 14, cash: 6, cigar: 6, watch: 1.2 } },
  suitcase: { name: '行李箱', grid: [5, 4], rolls: [2, 4], search: 1.1, table: { towel: 18, wine: 12, champagne: 9, phone: 10, laptop: 6, cash: 9, cigar: 8, jewel: 1.6, watch: 1.4, bag1: 3 } },
  minibar: { name: '迷你吧', grid: [3, 2], rolls: [1, 3], search: 0.7, table: { wine: 30, champagne: 22, cigar: 10, lighter: 10 } },
  medbox: { name: '医疗箱', grid: [4, 3], rolls: [2, 4], search: 0.8, table: { band: 40, medkit: 22, stim: 7 } },
  weaponcase: { name: '武器箱', grid: [6, 4], rolls: [2, 4], search: 1.3, table: { a9: 20, a556: 16, a12: 12, a762: 6, a9ap: 6, a556ap: 2.5, a12slug: 5, a762ap: 1.5, p9: 5, vesper: 4, breaker: 3, halcyon: 2, vest1: 4, vest2: 1.5, helm1: 3, helm2: 1, rig1: 3, rig2: 1.5, bag2: 2, comp: 2, vgrip: 2, agrip: 2, stockL: 1.5, stockT: 1, sup9: 1, mag9x: 1, supR: 0.4, drum556: 0.3 } },
  pc: { name: '电脑主机', grid: [3, 3], rolls: [1, 2], search: 1.4, table: { ssd: 30, gpu: 14, phone: 10 } },
  safe: { name: '保险箱', grid: [4, 4], rolls: [2, 3], search: 1.8, table: { cash: 30, watch: 16, jewel: 10, goldbar: 5, ssd: 10, painting: 6, heart: 0.6 } },
  gallery: { name: '展柜', grid: [4, 4], rolls: [1, 2], search: 1.6, table: { vase: 10, painting: 12, jewel: 6, goldbar: 2 } },
  serverrack: { name: '服务器机柜', grid: [4, 4], rolls: [2, 4], search: 1.4, table: { ssd: 28, gpu: 22, neurochip: 22, matrixkey: 12, aibox: 8, laptop: 8 } },
  cybercase: { name: '全息藏品展柜', grid: [4, 4], rolls: [1, 3], search: 1.7, table: { neurochip: 22, matrixkey: 22, aibox: 20, watch: 12, goldbar: 10, qcore: 6, heart: 3 } },
  terminal: { name: '加密数据终端', grid: [3, 3], rolls: [1, 3], search: 1.1, table: { ssd: 30, neurochip: 26, matrixkey: 18, cash: 14, phone: 12 } },
};

// 敌人配置
// 敌人命中率规则：每发命中率 = acc × 距离系数 × 瞄准收敛 × 连发衰减 × 玩家状态，上限 cap
// 距离系数 = (1 - 距离/武器射程)^falloff，最低 minFar；near 米内乘 nearBonus
// 瞄准收敛：持续看到你 settle 秒后才瞄准完毕，刚发现你时只有 start 倍；视线断开超过 0.5 秒重新收敛
export const ENEMY_AIM = { settle: 1.6, start: 0.2, near: 8, nearBonus: 1.3, falloff: 1.6, minFar: 0.03, burstDecay: 0.82, moving: 0.65, sprint: 0.45, crouch: 0.8, cap: 0.75 };
export const ENEMY_TYPES = {
  guard: { name: '酒店保安', matrixName: '幕网巡卫', hp: 85, weapon: 'p9', acc: 0.36, react: 0.62, armor: null, pen: 1, loot: { a9: 40, band: 20, keycard: 25, cash: 6 }, color: 0x2b3a55 },
  merc: { name: '雇佣兵', matrixName: '义体守卫', hp: 110, weapon: 'vesper', acc: 0.38, react: 0.55, armor: 'vest1', helmet: 'helm1', helmetChance: 0.5, pen: 1, loot: { a9: 30, a9ap: 6, band: 16, medkit: 10, cash: 10, watch: 2, rig1: 3, comp: 1.5, vgrip: 1.5 }, color: 0x4a4636 },
  elite: { name: '至日卫队', matrixName: '黑衣特工', hp: 140, weapon: 'halcyon', acc: 0.46, react: 0.42, armor: 'vest2', helmet: 'helm2', helmetChance: 0.8, pen: 3, loot: { a556: 30, a556ap: 8, medkit: 14, ssd: 8, goldbar: 2, stim: 6, rig2: 3, stockT: 1.5, supR: 0.8 }, color: 0x5a1f14 },
};

// 商人货架
export const TRADER_STOCK = ['p9', 'vesper', 'breaker', 'halcyon', 'marrow', 'a9', 'a9ap', 'a12', 'a12slug', 'a556', 'a556ap', 'a762', 'a762ap', 'helm1', 'helm2', 'helm3', 'vest1', 'vest2', 'vest3', 'vest4', 'rig1', 'rig2', 'rig3', 'bag1', 'bag2', 'bag3', 'sup9', 'supR', 'comp', 'vgrip', 'agrip', 'mag9x', 'drum556', 'mag762x', 'stockT', 'stockL', 'band', 'medkit', 'stim'];

// 护甲规则（头盔和防弹衣共用）
// 穿透等级 ≥ 防护等级：击穿，护甲只吃掉一小部分伤害；低于：被挡下，只剩钝伤，差得越多钝伤越小
// 耐久越低越容易被击穿；耐久打空后完全不防护
export const ARMOR = {
  passKeep: 0.85,             // 击穿后剩下的伤害比例
  blunt: 0.24, bluntStep: 0.05, bluntMin: 0.06, // 挡下时的钝伤比例 = max(bluntMin, blunt - (防护等级 - 穿透等级 - 1) × bluntStep)
  durPass: 0.2, durBlock: 0.3, // 每点原始伤害消耗的耐久（击穿 / 挡下）
  worn: 0.55,                 // 磨损后的额外击穿概率 = (1 - 耐久/上限) × worn
  headChance: 0.1,            // 敌人命中玩家时打中头部的概率
  repairCost: 0.55,           // 维修价 = 物品价值 × 损耗比例 × repairCost
  repairLoss: 0.12,           // 每次维修，耐久上限减少「这次修复量」的 12%
};
export const SLUG = { dmgK: 6.2, spreadK: 0.22 }; // 独头弹：伤害 = 单颗弹丸伤害 × dmgK
export const SELL_RATE = 1.0; // 卖出价 = value × SELL_RATE

export const RAID_TIME = 15 * 60; // 秒
export const SECURE_GRID = [2, 2]; // 安全箱：死亡不掉落
export const POCKET_GRID = [2, 1];
