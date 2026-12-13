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
  a9: { name: '9mm 子弹', short: '9MM', type: 'ammo', caliber: '9mm', w: 1, h: 1, stack: 60, value: 12, price: 22, rarity: 0 },
  a556: { name: '5.56 子弹', short: '5.56', type: 'ammo', caliber: '556', w: 1, h: 1, stack: 60, value: 30, price: 55, rarity: 1 },
  a12: { name: '12 号霰弹', short: '12G', type: 'ammo', caliber: '12g', w: 1, h: 1, stack: 24, value: 40, price: 70, rarity: 0 },
  a762: { name: '7.62 子弹', short: '7.62', type: 'ammo', caliber: '762', w: 1, h: 1, stack: 40, value: 70, price: 120, rarity: 2 },

  // ---------- 护甲 / 背包 ----------
  vest1: { name: '轻型防弹衣', short: '轻甲', type: 'armor', slot: 'armor', w: 2, h: 2, value: 5000, price: 9000, rarity: 1, armor: { cls: 2, dur: 40, cut: 0.3 } },
  vest2: { name: '战术防弹衣', short: '战术甲', type: 'armor', slot: 'armor', w: 3, h: 3, value: 16000, price: 28000, rarity: 2, armor: { cls: 4, dur: 70, cut: 0.5 } },
  vest3: { name: '重型防弹衣', short: '重甲', type: 'armor', slot: 'armor', w: 3, h: 3, value: 38000, price: 65000, rarity: 3, armor: { cls: 5, dur: 100, cut: 0.62 } },
  bag1: { name: '小挎包', short: '挎包', type: 'backpack', slot: 'backpack', w: 2, h: 2, value: 1500, price: 2500, rarity: 0, grid: [4, 3] },
  bag2: { name: '突击背包', short: '突击包', type: 'backpack', slot: 'backpack', w: 3, h: 3, value: 7000, price: 12000, rarity: 1, grid: [5, 5] },
  bag3: { name: '登山背包', short: '登山包', type: 'backpack', slot: 'backpack', w: 3, h: 4, value: 18000, price: 30000, rarity: 2, grid: [6, 7] },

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
    id: 'solstice', name: '至日酒店 · 47F 空中层', tag: '黄金时刻 · 均衡综合', diff: '★☆☆', enemies: 11,
    desc: '酒店顶层被私人武装接管。暖金夕阳洒满大堂与金库，适合均衡搜刮与中距离交火。',
    highlights: '金条 · 古董花瓶 · 至日之心',
  },
  matrix: {
    id: 'matrix', name: '矩阵数据穹顶 · 60F 暗夜', tag: '矩阵暗夜 · 赛博潜行', diff: '★★☆', enemies: 13,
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
  weaponcase: { name: '武器箱', grid: [6, 4], rolls: [2, 4], search: 1.3, table: { a9: 20, a556: 16, a12: 12, a762: 6, p9: 5, vesper: 4, breaker: 3, halcyon: 2, vest1: 4, vest2: 1.5, bag2: 2 } },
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
  guard: { name: '酒店保安', hp: 85, weapon: 'p9', acc: 0.32, react: 0.75, armor: null, loot: { a9: 40, band: 20, keycard: 25, cash: 6 }, color: 0x2b3a55 },
  merc: { name: '雇佣兵', hp: 110, weapon: 'vesper', acc: 0.38, react: 0.55, armor: 'vest1', loot: { a9: 30, band: 16, medkit: 10, cash: 10, watch: 2 }, color: 0x4a4636 },
  elite: { name: '至日卫队', hp: 140, weapon: 'halcyon', acc: 0.46, react: 0.42, armor: 'vest2', loot: { a556: 30, medkit: 14, ssd: 8, goldbar: 2, stim: 6 }, color: 0x5a1f14 },
};

// 商人货架
export const TRADER_STOCK = ['p9', 'vesper', 'breaker', 'halcyon', 'marrow', 'a9', 'a12', 'a556', 'a762', 'vest1', 'vest2', 'vest3', 'bag1', 'bag2', 'bag3', 'band', 'medkit', 'stim'];
export const SELL_RATE = 1.0; // 卖出价 = value × SELL_RATE

export const RAID_TIME = 15 * 60; // 秒
export const SECURE_GRID = [2, 2]; // 安全箱：死亡不掉落
export const POCKET_GRID = [4, 1];
