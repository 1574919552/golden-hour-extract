// 合成音效：用 WebAudio 现场生成，没有音频文件。
// 枪声 = 瞬态爆音 + 噪声主体 + 低频冲击 + 机械声 + 室内混响尾音；远处的枪声更闷、混响更多，并按声速延迟。
let ctx = null, master = null, muffleF = null, wet = null, noiseBuf = null, duckCb = null;
export let volume = 0.6;
export function setDuckHandler(fn) { duckCb = fn; }

function impulse(c, sec, decay) {
  const n = Math.floor(c.sampleRate * sec), b = c.createBuffer(2, n, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch); let lp = 0;
    for (let i = 0; i < n; i++) { lp = lp * 0.6 + (Math.random() * 2 - 1) * 0.4; d[i] = lp * Math.pow(1 - i / n, decay); }
    for (let k = 0; k < 6; k++) { const i = Math.floor(c.sampleRate * (0.008 + Math.random() * 0.05)); d[i] += (Math.random() - 0.5) * 0.9; } // 早期反射
  }
  return b;
}

function init() {
  if (ctx) return ctx;
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.knee.value = 12; comp.ratio.value = 5; comp.attack.value = 0.002; comp.release.value = 0.18;
  muffleF = ctx.createBiquadFilter(); muffleF.type = 'lowpass'; muffleF.frequency.value = 20000; muffleF.Q.value = 0.5;
  master = ctx.createGain(); master.gain.value = volume;
  master.connect(muffleF); muffleF.connect(comp); comp.connect(ctx.destination);
  const conv = ctx.createConvolver(); conv.buffer = impulse(ctx, 1.7, 3.2);
  wet = ctx.createGain(); wet.gain.value = 0.32; wet.connect(conv); conv.connect(master);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
}
export function unlock() { const c = init(); if (c && c.state === 'suspended') c.resume(); }
export function getContext() { return init(); }
export function getNoiseBuffer() { init(); return noiseBuf; }
export function setVolume(v) { volume = v; if (master) master.gain.value = v; }

// 一条输出通道：增益 → 低通（距离越远越闷）→ 声像，同时送一份到混响
function bus(t, { gain = 1, pan = 0, lp = 20000, send = 0 }) {
  const g = ctx.createGain(); g.gain.value = gain;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp;
  g.connect(f);
  const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
  if (p) { p.pan.value = Math.max(-1, Math.min(1, pan)); f.connect(p); p.connect(master); } else f.connect(master);
  if (send > 0) { const s = ctx.createGain(); s.gain.value = send; f.connect(s); s.connect(wet); }
  return g;
}
// 噪声片段
function noise(out, t, dur, { type = 'bandpass', f = 1000, f2 = 0, q = 0.8, gain = 1, att = 0.001, rate = 1 } = {}) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.playbackRate.value = rate;
  const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur); fl.Q.value = q;
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(fl); fl.connect(g); g.connect(out); s.start(t, Math.random() * 0.8, dur + 0.05);
}
// 正弦/三角波（可滑音）
function tone(out, t, dur, f, f2, gain, type = 'sine', att = 0.002) {
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.02);
}
const distOpts = (dist, pan, extra = {}) => {
  const far = Math.min(1, dist / 50);
  return { gain: 1 / (1 + dist / 14), pan, lp: 16000 * (1 - far * 0.9) + 600, send: 0.35 + far * 0.9, ...extra };
};

// ---------- 枪声 ----------
const GUN = {
  pistol: { crack: 0.75, cf: 3600, bf: 1800, bd: 0.11, bg: 0.6, tf: 150, td: 0.09, tg: 0.7, mech: 0.22, tail: 0.5 },
  smg: { crack: 0.55, cf: 4200, bf: 2200, bd: 0.08, bg: 0.5, tf: 170, td: 0.07, tg: 0.55, mech: 0.14, tail: 0.4 },
  rifle: { crack: 0.95, cf: 3000, bf: 1500, bd: 0.14, bg: 0.7, tf: 115, td: 0.12, tg: 0.85, mech: 0.18, tail: 0.65 },
  shotgun: { crack: 0.8, cf: 2200, bf: 900, bd: 0.26, bg: 0.95, tf: 72, td: 0.2, tg: 1.0, mech: 0, tail: 0.85 },
  dmr: { crack: 1.0, cf: 2600, bf: 1300, bd: 0.22, bg: 0.85, tf: 82, td: 0.18, tg: 1.0, mech: 0.2, tail: 0.95 },
};
export function shot(kind, pan = 0, dist = 0) {
  const c = init(); if (!c) return;
  if (dist < 18 && duckCb) duckCb(dist < 3 ? 0.42 : 0.65, 0.06, 0.35);
  const G = GUN[kind] || GUN.pistol, t = c.currentTime + dist / 343;
  const far = Math.min(1, dist / 50), v = 0.94 + Math.random() * 0.12;
  const out = bus(t, distOpts(dist, pan, { send: G.tail * (0.5 + far * 0.9) }));
  noise(out, t, 0.014, { type: 'highpass', f: G.cf * v, q: 0.5, gain: G.crack * (1 - far * 0.7) });
  noise(out, t, G.bd, { f: G.bf * v, f2: G.bf * 0.45, q: 0.7, gain: G.bg });
  tone(out, t, G.td, G.tf * 1.7 * v, G.tf * 0.45, G.tg, 'sine', 0.001);
  if (G.mech && dist < 25) noise(out, t + 0.035, 0.045, { f: 2600, q: 5, gain: G.mech * (1 - far) });
}

// ---------- 换弹、机械动作 ----------
const FOLEY = {
  magOut: o => { noise(o.out, o.t, 0.05, { f: 1900, q: 3, gain: 0.35 }); noise(o.out, o.t + 0.03, 0.14, { type: 'lowpass', f: 1300, gain: 0.18 }); },
  magIn: o => { noise(o.out, o.t, 0.03, { f: 2800, q: 5, gain: 0.35 }); noise(o.out, o.t + 0.055, 0.05, { f: 1600, q: 4, gain: 0.5 }); tone(o.out, o.t + 0.055, 0.06, 260, 120, 0.25); },
  slap: o => { tone(o.out, o.t, 0.07, 220, 90, 0.35); noise(o.out, o.t, 0.03, { f: 2200, q: 3, gain: 0.25 }); },
  bolt: o => { noise(o.out, o.t, 0.035, { f: 3300, q: 8, gain: 0.5 }); tone(o.out, o.t, 0.12, 1850, 1700, 0.06); noise(o.out, o.t + 0.07, 0.04, { f: 2500, q: 6, gain: 0.4 }); },
  shellIn: o => { noise(o.out, o.t, 0.05, { f: 1400, q: 3, gain: 0.35 }); tone(o.out, o.t, 0.05, 520, 300, 0.2); },
  pumpBack: o => noise(o.out, o.t, 0.1, { f: 900, f2: 1700, q: 2, gain: 0.45 }),
  pumpFwd: o => { noise(o.out, o.t, 0.09, { f: 1700, f2: 900, q: 2, gain: 0.45 }); noise(o.out, o.t + 0.08, 0.03, { f: 3000, q: 6, gain: 0.4 }); },
  cloth: o => noise(o.out, o.t, 0.16, { f: 1500, q: 1, gain: 0.12, att: 0.04 }),
  draw: o => { noise(o.out, o.t, 0.12, { f: 1200, q: 1, gain: 0.12, att: 0.03 }); noise(o.out, o.t + 0.1, 0.03, { f: 3000, q: 6, gain: 0.2 }); },
};
export function foley(kind) { const c = init(); if (!c || !FOLEY[kind]) return; FOLEY[kind]({ out: bus(c.currentTime, { send: 0.08 }), t: c.currentTime }); }

// 弹壳落地：黄铜是清脆的叮当声，霰弹壳是闷的塑料声
export function tinkle(kind, dist = 0, pan = 0) {
  const c = init(); if (!c || dist > 22) return; const t = c.currentTime, out = bus(t, distOpts(dist, pan, { send: 0.15 }));
  if (kind === '12g') { tone(out, t, 0.06, 420, 260, 0.2); noise(out, t, 0.04, { type: 'lowpass', f: 900, gain: 0.15 }); return; }
  const r = 0.9 + Math.random() * 0.25;
  for (const [f, g, d] of [[3150, 0.07, 0.22], [4970, 0.05, 0.16], [7380, 0.03, 0.1]]) tone(out, t, d, f * r, 0, g);
}
// 子弹打在墙上 / 人身上
export function impact(kind, dist = 0, pan = 0) {
  const c = init(); if (!c) return; const t = c.currentTime, out = bus(t, distOpts(dist, pan, { send: 0.2 }));
  if (kind === 'flesh') { noise(out, t, 0.09, { type: 'lowpass', f: 700, gain: 0.5 }); tone(out, t, 0.08, 140, 70, 0.35); }
  else { noise(out, t, 0.07, { type: 'lowpass', f: 1600, gain: 0.35 }); noise(out, t, 0.02, { f: 2900, q: 2, gain: 0.25 }); }
}
// 子弹贴身飞过
export function whiz(pan = 0) {
  const c = init(); if (!c) return; const t = c.currentTime, out = bus(t, { pan, send: 0.1 });
  noise(out, t, 0.012, { type: 'highpass', f: 3500, gain: 0.45 });
  noise(out, t, 0.16, { f: 3200, f2: 900, q: 3, gain: 0.35, att: 0.01 });
}
// 击杀确认
export function kill(head) {
  const c = init(); if (!c) return; const t = c.currentTime, out = bus(t, {});
  tone(out, t, 0.08, 880, 0, 0.12, 'triangle'); tone(out, t + 0.06, 0.14, 1320, 0, 0.12, 'triangle');
  if (head) tone(out, t, 0.25, 2400, 2300, 0.07);
}
// 被重击：耳鸣 + 声音变闷
export function ring(k = 1) {
  const c = init(); if (!c) return; const t = c.currentTime;
  if (duckCb) duckCb(0.32, 0.12, 0.6);
  tone(bus(t, {}), t, 1.4 * k, 3600, 0, 0.04 * k, 'sine', 0.01);
  muffleF.frequency.cancelScheduledValues(t); muffleF.frequency.setValueAtTime(700, t); muffleF.frequency.exponentialRampToValueAtTime(20000, t + 1.3 * k);
}

// ---------- 其它 ----------
export function click() { const c = init(); if (!c) return; noise(bus(c.currentTime, {}), c.currentTime, 0.04, { type: 'highpass', f: 4000, gain: 0.25 }); }
export function reload() { foley('cloth'); }
export function hit(head) { const c = init(); if (!c) return; const t = c.currentTime, o = bus(t, {}); noise(o, t, 0.05, { f: head ? 5200 : 3600, q: 6, gain: head ? 0.5 : 0.35 }); if (head) tone(o, t, 0.12, 2600, 0, 0.06); }
export function hurt() { const c = init(); if (!c) return; if (duckCb) duckCb(0.32, 0.12, 0.6); const t = c.currentTime, o = bus(t, {}); noise(o, t, 0.18, { type: 'lowpass', f: 500, gain: 0.7 }); tone(o, t, 0.14, 95, 45, 0.6); }
export function step(dist = 0, pan = 0) { const c = init(); if (!c) return; const t = c.currentTime; noise(bus(t, distOpts(dist, pan, { send: 0.05 })), t, 0.05, { type: 'lowpass', f: 500 + Math.random() * 200, gain: 0.16 }); }
export function rustle() { const c = init(); if (!c) return; noise(bus(c.currentTime, {}), c.currentTime, 0.12, { f: 1800, q: 1.2, gain: 0.18 }); }
export function found(r) { const c = init(); if (!c) return; const t = c.currentTime; tone(bus(t, {}), t, 0.25 + r * 0.1, [440, 520, 660, 880, 1100][r] || 440, 0, 0.12 + r * 0.03, 'triangle', 0.01); }
export function beep(f = 880, d = 0.08) { const c = init(); if (!c) return; const t = c.currentTime; tone(bus(t, {}), t, d, f, 0, 0.12, 'square', 0.002); }
export function ricochet(dist = 0, pan = 0) {
  const c = init(); if (!c || dist > 35) return; const t = c.currentTime, out = bus(t, distOpts(dist, pan, { send: 0.28 }));
  tone(out, t, 0.15, 2200 + Math.random() * 900, 950 + Math.random() * 400, 0.14, 'triangle', 0.001);
  noise(out, t, 0.03, { type: 'highpass', f: 3400, gain: 0.22 });
}
export function woodHit(dist = 0, pan = 0) {
  const c = init(); if (!c || dist > 35) return; const t = c.currentTime, out = bus(t, distOpts(dist, pan, { send: 0.18 }));
  noise(out, t, 0.055, { type: 'bandpass', f: 950, q: 1.4, gain: 0.34 });
  tone(out, t, 0.06, 175, 78, 0.22, 'triangle', 0.001);
}
export function alarm(theme = 'solstice') {
  const c = init(); if (!c) return; const t = c.currentTime, out = bus(t, { send: 0.45 });
  if (duckCb) duckCb(0.35, 0.25, 0.8);
  for (let i = 0; i < 3; i++) {
    const st = t + i * 0.55;
    if (theme === 'matrix') {
      tone(out, st, 0.24, 920, 740, 0.14, 'sawtooth', 0.01);
      tone(out, st + 0.24, 0.22, 620, 560, 0.12, 'triangle', 0.01);
    } else {
      tone(out, st, 0.32, 784, 0, 0.14, 'triangle', 0.008);
      tone(out, st + 0.05, 0.32, 1175, 0, 0.09, 'sine', 0.008);
    }
  }
}
