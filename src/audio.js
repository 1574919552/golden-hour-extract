// 合成音效：用 WebAudio 现场生成，没有音频文件。
let ctx = null, master = null, noiseBuf = null;
export let volume = 0.6;

function init() {
  if (ctx) return ctx;
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
  master = ctx.createGain(); master.gain.value = volume; master.connect(ctx.destination);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
}
export function unlock() { const c = init(); if (c && c.state === 'suspended') c.resume(); }
export function setVolume(v) { volume = v; if (master) master.gain.value = v; }

function burst({ dur = 0.15, freq = 1200, q = 0.7, type = 'lowpass', gain = 0.8, pan = 0, dist = 0, pitch = 0, body = 0 }) {
  const c = init(); if (!c) return;
  const t = c.currentTime;
  const att = Math.max(0.04, 1 - dist / 60);
  const out = c.createGain(); out.gain.setValueAtTime(gain * att, t); out.gain.exponentialRampToValueAtTime(0.001, t + dur);
  const p = c.createStereoPanner ? c.createStereoPanner() : null;
  const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq * (dist > 20 ? 0.5 : 1); f.Q.value = q;
  const s = c.createBufferSource(); s.buffer = noiseBuf; s.playbackRate.value = 1 + pitch;
  s.connect(f); f.connect(out);
  if (p) { p.pan.value = Math.max(-1, Math.min(1, pan)); out.connect(p); p.connect(master); } else out.connect(master);
  s.start(t, Math.random() * 0.5, dur + 0.05);
  if (body) {
    const o = c.createOscillator(), og = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(body, t); o.frequency.exponentialRampToValueAtTime(body * 0.4, t + 0.12);
    og.gain.setValueAtTime(0.6 * att * gain, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.14); o.connect(og); og.connect(p || master); if (p) {} o.start(t); o.stop(t + 0.16);
  }
}

const SHOTS = {
  pistol: { dur: 0.16, freq: 2400, gain: 0.55, body: 160 },
  smg: { dur: 0.11, freq: 2800, gain: 0.45, body: 180 },
  rifle: { dur: 0.2, freq: 1900, gain: 0.65, body: 120 },
  shotgun: { dur: 0.32, freq: 1300, gain: 0.85, body: 80 },
  dmr: { dur: 0.36, freq: 1600, gain: 0.9, body: 70 },
};
export function shot(kind, pan = 0, dist = 0) { burst({ ...SHOTS[kind] || SHOTS.pistol, pan, dist }); }
export function click() { burst({ dur: 0.04, freq: 4000, type: 'highpass', gain: 0.25 }); }
export function reload() { burst({ dur: 0.06, freq: 3000, type: 'bandpass', q: 4, gain: 0.35 }); setTimeout(() => burst({ dur: 0.07, freq: 2200, type: 'bandpass', q: 5, gain: 0.4 }), 260); }
export function hit(head) { burst({ dur: 0.05, freq: head ? 5200 : 3600, type: 'bandpass', q: 6, gain: head ? 0.5 : 0.35 }); }
export function hurt() { burst({ dur: 0.18, freq: 400, gain: 0.7, body: 90 }); }
export function step(dist = 0, pan = 0) { burst({ dur: 0.05, freq: 500, gain: 0.14, dist, pan }); }
export function rustle() { burst({ dur: 0.12, freq: 1800, type: 'bandpass', q: 1.2, gain: 0.18 }); }
export function found(r) { const c = init(); if (!c) return; const t = c.currentTime; const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = [440, 520, 660, 880, 1100][r] || 440; g.gain.setValueAtTime(0.0, t); g.gain.linearRampToValueAtTime(0.12 + r * 0.03, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25 + r * 0.1); o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.5); }
export function beep(f = 880, d = 0.08) { const c = init(); if (!c) return; const t = c.currentTime; const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.02); }
