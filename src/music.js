// 程序化动态配乐：纯 WebAudio 实时合成，零外部音频素材。
// solstice：92 BPM 美国西海岸黄金时代 G-Funk / 日落 Rhodes 爵士放克
// matrix：110 BPM 暗夜赛博脉冲合成器
import * as SFX from './audio.js';

const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

const MIX = {
  hideout: { chords: 0.80, bass: 0.48, drums: 0.28, perc: 0.70, lead: 0.24 },
  calm:    { chords: 0.75, bass: 0.40, drums: 0.20, perc: 0.65, lead: 0.00 },
  alert:   { chords: 0.70, bass: 0.78, drums: 0.55, perc: 0.80, lead: 0.18 },
  combat:  { chords: 0.68, bass: 0.95, drums: 1.00, perc: 0.65, lead: 0.85 },
  extract: { chords: 0.75, bass: 1.00, drums: 1.00, perc: 0.80, lead: 1.00 },
};

const SOLSTICE = {
  bpm: 92,
  swing: 0.018,
  chords: [
    [53, 56, 60, 63, 67], // Fm9
    [53, 56, 62, 67, 70], // Bb13 (smooth voice leading)
    [51, 55, 58, 62, 67], // Ebmaj9
    [48, 52, 55, 58, 63], // C7#9
  ],
  bass: [
    [29,0,0,41, 0,0,29,0, 0,0,36,0, 29,0,34,0],
    [34,0,0,46, 0,0,34,0, 0,0,41,0, 34,0,36,39],
    [27,0,0,39, 0,0,27,0, 0,0,34,0, 27,0,31,34],
    [36,0,0,48, 0,0,36,0, 0,0,43,0, 36,0,34,31],
  ],
  lead: [
    [77,0,0,0, 80,0,82,0, 84,0,0,82, 80,0,77,0],
    [79,0,0,0, 77,0,75,0, 77,0,0,0,  0,0,75,77],
    [79,0,0,82, 84,0,87,0, 84,0,0,82, 79,0,77,0],
    [75,0,0,0, 77,0,79,0, 75,0,0,0,  72,0,75,0],
  ],
};

const MATRIX = {
  bpm: 110,
  swing: 0,
  chords: [
    [50, 53, 57, 60, 64], // Dm9
    [46, 53, 57, 60, 65], // Bbmaj7
    [43, 50, 53, 58, 62], // Gm9
    [45, 52, 55, 61, 64], // A7
  ],
  bass: [
    [38,38,38,38, 38,38,50,38, 38,38,38,38, 45,38,48,38],
    [34,34,34,34, 34,34,46,34, 34,34,34,34, 41,34,46,34],
    [31,31,31,31, 31,31,43,31, 31,31,31,31, 38,31,41,31],
    [33,33,33,33, 33,33,45,33, 33,33,40,33, 45,33,48,45],
  ],
  arp: [
    [62,65,69,72, 74,72,69,65, 62,65,69,76, 74,72,69,65],
    [58,62,65,69, 74,69,65,62, 58,62,65,72, 70,69,65,62],
    [55,58,62,67, 70,67,62,58, 55,58,62,69, 67,65,62,58],
    [57,61,64,67, 73,69,67,64, 57,61,64,71, 69,67,64,61],
  ],
};

function makePlateIR(ctx, sec = 1.1) {
  const n = Math.floor(ctx.sampleRate * sec), buf = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch); let lp = 0;
    for (let i = 0; i < n; i++) {
      lp = lp * 0.65 + (Math.random() * 2 - 1) * 0.35;
      d[i] = lp * Math.pow(1 - i / n, 3.0) * 0.55;
    }
  }
  return buf;
}

function makeNoiseBuf(ctx) {
  const b = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

function createBus(ctx, noiseBuf, bpm, vol = 0.6) {
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.22;
  const eq = ctx.createBiquadFilter(); eq.type = 'peaking'; eq.frequency.value = 2200; eq.Q.value = 0.9; eq.gain.value = -4.0;
  const muffle = ctx.createBiquadFilter(); muffle.type = 'lowpass'; muffle.frequency.value = 18000; muffle.Q.value = 0.6;
  const duckGain = ctx.createGain(); duckGain.gain.value = 1.0;
  const master = ctx.createGain(); master.gain.value = 0.26 * vol;
  master.connect(duckGain); duckGain.connect(eq); eq.connect(muffle); muffle.connect(comp); comp.connect(ctx.destination);

  const conv = ctx.createConvolver(); conv.buffer = makePlateIR(ctx, 1.1);
  const revLP = ctx.createBiquadFilter(); revLP.type = 'lowpass'; revLP.frequency.value = 4200;
  const reverbSend = ctx.createGain(); reverbSend.gain.value = 1.0;
  reverbSend.connect(conv); conv.connect(revLP); revLP.connect(duckGain);

  const delayL = ctx.createDelay(1.5), delayR = ctx.createDelay(1.5);
  const dt = 0.75 * 60 / bpm;
  delayL.delayTime.value = dt; delayR.delayTime.value = dt * 0.666;
  const fbL = ctx.createGain(), fbR = ctx.createGain(); fbL.gain.value = 0.28; fbR.gain.value = 0.24;
  const dLP = ctx.createBiquadFilter(); dLP.type = 'lowpass'; dLP.frequency.value = 2200;
  const delayOut = ctx.createGain(); delayOut.gain.value = 0.22;
  const delaySend = ctx.createGain(); delaySend.gain.value = 1.0;
  delaySend.connect(delayL); delaySend.connect(delayR);
  delayL.connect(fbL); fbL.connect(dLP); dLP.connect(delayR);
  delayR.connect(fbR); fbR.connect(delayL);
  delayL.connect(delayOut); delayR.connect(delayOut); delayOut.connect(duckGain);

  const layer = () => { const g = ctx.createGain(); g.gain.value = 0; g.connect(master); return g; };
  const chords = layer(), bass = layer(), drums = layer(), perc = layer(), lead = layer();
  const chordsLP = ctx.createBiquadFilter(); chordsLP.type = 'lowpass'; chordsLP.frequency.value = 2400; chordsLP.Q.value = 0.5;
  const chordsIn = ctx.createGain(); chordsIn.gain.value = 1.0;
  const chordsRev = ctx.createGain(); chordsRev.gain.value = 0.32;
  chordsIn.connect(chordsLP); chordsLP.connect(chords); chordsLP.connect(chordsRev); chordsRev.connect(reverbSend);
  const drumsRev = ctx.createGain(); drumsRev.gain.value = 0.16; drums.connect(drumsRev); drumsRev.connect(reverbSend);
  const leadRev = ctx.createGain(); leadRev.gain.value = 0.28; lead.connect(leadRev); leadRev.connect(reverbSend);
  const leadDel = ctx.createGain(); leadDel.gain.value = 0.30; lead.connect(leadDel); leadDel.connect(delaySend);
  return {
    ctx, noiseBuf, master, duckGain, muffle, reverbSend, delaySend, delayL, delayR, chordsIn,
    layers: { chords, bass, drums, perc, lead },
    prevLeadFreq: 0,
  };
}

// ---------- 乐器合成 ----------
function playRhodes(b, t, notes, dur) {
  const c = b.ctx, bus = b.chordsIn;
  notes.forEach((m, idx) => {
    const nt = t + idx * 0.016, f = mtof(m);
    const car = c.createOscillator(); car.type = 'sine'; car.frequency.setValueAtTime(f, nt);
    const mod = c.createOscillator(); mod.type = 'sine'; mod.frequency.setValueAtTime(f * 3, nt);
    const modG = c.createGain();
    modG.gain.setValueAtTime(f * 1.4, nt);
    modG.gain.exponentialRampToValueAtTime(f * 0.05, nt + 0.14);
    mod.connect(modG); modG.connect(car.frequency);

    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, nt);
    g.gain.linearRampToValueAtTime(0.11 / Math.sqrt(notes.length), nt + 0.014);
    g.gain.exponentialRampToValueAtTime(0.035 / Math.sqrt(notes.length), nt + dur * 0.45);
    g.gain.exponentialRampToValueAtTime(0.0001, nt + dur);

    car.connect(g); g.connect(bus);
    car.start(nt); mod.start(nt);
    car.stop(nt + dur + 0.04); mod.stop(nt + dur + 0.04);
  });
}

function playMoogBass(b, t, midi, dur) {
  const c = b.ctx, f = mtof(midi);
  const s1 = c.createOscillator(); s1.type = 'sawtooth'; s1.frequency.setValueAtTime(f, t);
  const sub = c.createOscillator(); sub.type = 'sine'; sub.frequency.setValueAtTime(f, t);

  const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.Q.value = 2.6;
  fl.frequency.setValueAtTime(140, t);
  fl.frequency.exponentialRampToValueAtTime(920, t + 0.025);
  fl.frequency.exponentialRampToValueAtTime(210, t + Math.min(dur, 0.28));

  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.28, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.17, t + dur * 0.5);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  s1.connect(fl); fl.connect(g); sub.connect(g); g.connect(b.layers.bass);
  s1.start(t); sub.start(t);
  s1.stop(t + dur + 0.03); sub.stop(t + dur + 0.03);
}

function playGFunkLead(b, t, midi, dur) {
  const c = b.ctx, f = mtof(midi), f0 = b.prevLeadFreq || f;
  b.prevLeadFreq = f;
  const o1 = c.createOscillator(); o1.type = 'sine';
  const o2 = c.createOscillator(); o2.type = 'triangle';
  o1.frequency.setValueAtTime(f0, t); o1.frequency.exponentialRampToValueAtTime(f, t + 0.065);
  o2.frequency.setValueAtTime(f0, t); o2.frequency.exponentialRampToValueAtTime(f, t + 0.065);

  const vib = c.createOscillator(); vib.frequency.value = 5.4;
  const vg = c.createGain(); vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(4.5, t + 0.14);
  vib.connect(vg); vg.connect(o1.frequency); vg.connect(o2.frequency);

  const o2g = c.createGain(); o2g.gain.value = 0.32;
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.16, t + 0.025);
  g.gain.exponentialRampToValueAtTime(0.11, t + dur * 0.65);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  o1.connect(lp); o2.connect(o2g); o2g.connect(lp); lp.connect(g);
  g.connect(b.layers.lead);
  o1.start(t); o2.start(t); vib.start(t);
  o1.stop(t + dur + 0.04); o2.stop(t + dur + 0.04); vib.stop(t + dur + 0.04);
}

function playKick(b, t, accent = 1) {
  const c = b.ctx, o = c.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(125, t);
  o.frequency.exponentialRampToValueAtTime(44, t + 0.07);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.46 * accent, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
  o.connect(g); g.connect(b.layers.drums);
  o.start(t); o.stop(t + 0.3);
}

function playSnareClap(b, t, accent = 1) {
  const c = b.ctx, bus = b.layers.drums;
  const body = c.createOscillator(); body.type = 'triangle';
  body.frequency.setValueAtTime(200, t); body.frequency.exponentialRampToValueAtTime(115, t + 0.07);
  const bg = c.createGain(); bg.gain.setValueAtTime(0.18 * accent, t); bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
  body.connect(bg); bg.connect(bus); body.start(t); body.stop(t + 0.13);

  const s = c.createBufferSource(); s.buffer = b.noiseBuf;
  const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1950; bp.Q.value = 0.85;
  const ng = c.createGain();
  ng.gain.setValueAtTime(0.0001, t); ng.gain.linearRampToValueAtTime(0.26 * accent, t + 0.003);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
  s.connect(bp); bp.connect(ng); ng.connect(bus);
  s.start(t, Math.random() * 0.4, 0.17);
}

function playHat(b, t, open = false, accent = 1) {
  const c = b.ctx, s = c.createBufferSource(); s.buffer = b.noiseBuf;
  const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 8200;
  const dur = open ? 0.18 : 0.042;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime((open ? 0.085 : 0.065) * accent, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(hp); hp.connect(g); g.connect(b.layers.perc);
  s.start(t, Math.random() * 0.5, dur + 0.02);
}

function playRim(b, t, accent = 1) {
  const c = b.ctx, o = c.createOscillator(); o.type = 'triangle';
  o.frequency.setValueAtTime(840, t); o.frequency.exponentialRampToValueAtTime(410, t + 0.025);
  const g = c.createGain(); g.gain.setValueAtTime(0.11 * accent, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
  const rs = c.createGain(); rs.gain.value = 0.22;
  o.connect(g); g.connect(b.layers.perc); g.connect(rs); rs.connect(b.reverbSend);
  o.start(t); o.stop(t + 0.06);
}

// Matrix 合成乐器
function playPad(b, t, notes, dur) {
  const c = b.ctx, lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100;
  const rs = c.createGain(); rs.gain.value = 0.42;
  lp.connect(b.layers.chords); lp.connect(rs); rs.connect(b.reverbSend);
  notes.slice(0, 4).forEach(m => {
    const f = mtof(m);
    for (const det of [-8, 8]) {
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.detune.value = det;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.032, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(lp); o.start(t); o.stop(t + dur + 0.05);
    }
  });
}

function playArp(b, t, midi, dur) {
  const c = b.ctx, f = mtof(midi);
  const o = c.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(f, t);
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(3200, t); lp.frequency.exponentialRampToValueAtTime(900, t + dur);
  const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.11, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  const ds = c.createGain(); ds.gain.value = 0.35;
  o.connect(lp); lp.connect(g); g.connect(b.layers.lead); g.connect(ds); ds.connect(b.delaySend);
  o.start(t); o.stop(t + dur + 0.03);
}

function scheduleStep(b, themeName, stepIdx, t, m) {
  const active = k => m[k] >= 0.02 || b.layers[k].gain.value >= 0.02;
  const bar = (stepIdx >> 4) & 3, s = stepIdx & 15;
  if (themeName === 'matrix') {
    const stepDur = 60 / MATRIX.bpm / 4;
    if (s === 0 && active('chords')) playPad(b, t, MATRIX.chords[bar], stepDur * 16.5);
    const bm = MATRIX.bass[bar][s];
    if (bm && active('bass')) playMoogBass(b, t, bm, stepDur * 0.85);
    const am = MATRIX.arp[bar][s];
    if (am && active('lead') && (s % 2 === 0 || s === 7 || s === 15)) playArp(b, t, am, stepDur * 1.4);
    if (active('drums')) {
      if (s === 0 || s === 6 || s === 8 || s === 14) playKick(b, t, s === 0 ? 1 : 0.8);
      if (s === 4 || s === 12) playSnareClap(b, t, 0.9);
    }
    if (s % 2 === 0 && active('perc')) playHat(b, t, s === 10, s % 4 === 0 ? 0.9 : 0.55);
    return;
  }

  // solstice: 92 BPM West Coast Golden Hour
  const stepDur = 60 / SOLSTICE.bpm / 4;
  const sw = (s % 2 === 1) ? SOLSTICE.swing : 0;
  const st = t + sw;

  if (active('chords')) {
    if (s === 0) playRhodes(b, st, SOLSTICE.chords[bar], stepDur * 6.2);
    else if (s === 6) playRhodes(b, st, SOLSTICE.chords[bar], stepDur * 5.6);
    else if (s === 12) playRhodes(b, st, SOLSTICE.chords[bar], stepDur * 3.8);
  }

  const bm = SOLSTICE.bass[bar][s];
  if (bm && active('bass')) playMoogBass(b, st, bm, stepDur * (s === 0 || s === 6 ? 2.2 : 1.4));

  const lm = SOLSTICE.lead[bar][s];
  if (lm && active('lead')) playGFunkLead(b, st, lm, stepDur * (s === 0 || s === 8 ? 3.2 : 1.8));

  if (active('drums')) {
    if (s === 0 || s === 3 || s === 10) playKick(b, st, s === 0 ? 1.0 : 0.78);
    if (s === 4 || s === 12) playSnareClap(b, st, 0.92);
  }
  if (active('perc')) {
    if (s === 4 || s === 12) playRim(b, st, 0.75);
    else if (s === 7 || s === 15) playRim(b, st, 0.45);
    if (s % 2 === 0) playHat(b, st, s === 14, s % 4 === 0 ? 0.9 : 0.55);
  }
}

// ---------- 实时播放器状态 ----------
let bus = null, timer = null, curTheme = 'solstice', curState = 'hideout';
let nextTime = 0, stepIdx = 0, curVol = 0.6, muffled = false, wantStart = false;

function applyMix(b, state, immediate = false) {
  const m = MIX[state] || MIX.calm, t = b.ctx.currentTime;
  for (const k of Object.keys(b.layers)) {
    const g = b.layers[k].gain;
    if (immediate) g.setValueAtTime(m[k], t);
    else g.setTargetAtTime(m[k], t, 0.7);
  }
}

function applyMuffle(b) {
  const t = b.ctx.currentTime;
  b.muffle.frequency.setTargetAtTime(muffled ? 680 : 18000, t, 0.08);
  b.master.gain.setTargetAtTime(0.26 * curVol * (muffled ? 0.62 : 1), t, 0.08);
}

function ensureBus() {
  const c = SFX.getContext();
  if (!c) return null;
  if (!bus || bus.ctx !== c) {
    bus = createBus(c, SFX.getNoiseBuffer() || makeNoiseBuf(c), curTheme === 'matrix' ? MATRIX.bpm : SOLSTICE.bpm, curVol);
    applyMix(bus, curState, true);
    applyMuffle(bus);
  }
  return bus;
}

function tick() {
  if (!bus || bus.ctx.state !== 'running') return;
  const now = bus.ctx.currentTime;
  if (nextTime < now - 0.05) nextTime = now + 0.05;
  const bpm = curTheme === 'matrix' ? MATRIX.bpm : SOLSTICE.bpm;
  const stepDur = 60 / bpm / 4;
  const m = MIX[curState] || MIX.calm;
  while (nextTime < now + 0.32) {
    scheduleStep(bus, curTheme, stepIdx, nextTime, m);
    nextTime += stepDur;
    stepIdx = (stepIdx + 1) & 63;
  }
}

export function duck(depth = 0.45, hold = 0.08, release = 0.38) {
  if (!bus || bus.ctx.state !== 'running') return;
  const t = bus.ctx.currentTime, g = bus.duckGain.gain;
  g.cancelScheduledValues(t);
  g.setTargetAtTime(depth, t, 0.015);
  g.setTargetAtTime(1.0, t + hold, release * 0.35);
}

export function start(theme = curTheme, state = curState) {
  curTheme = theme; curState = state; wantStart = true;
  SFX.setDuckHandler(duck);
  const b = ensureBus();
  if (!b) return;
  const bpm = curTheme === 'matrix' ? MATRIX.bpm : SOLSTICE.bpm;
  const dt = 0.75 * 60 / bpm;
  b.delayL.delayTime.value = dt; b.delayR.delayTime.value = dt * 0.666;
  applyMix(b, curState, false);
  if (!timer) {
    nextTime = b.ctx.currentTime + 0.05;
    stepIdx = 0;
    timer = setInterval(tick, 50);
  }
}

export function setTheme(theme) {
  if (theme === curTheme) return;
  curTheme = theme; stepIdx = 0;
  if (bus) {
    const bpm = curTheme === 'matrix' ? MATRIX.bpm : SOLSTICE.bpm;
    const dt = 0.75 * 60 / bpm;
    bus.delayL.delayTime.value = dt; bus.delayR.delayTime.value = dt * 0.666;
    bus.prevLeadFreq = 0;
    nextTime = bus.ctx.currentTime + 0.05;
  }
}

export function setState(state) {
  if (state === curState) return;
  curState = state;
  if (bus) applyMix(bus, state, false);
}

export function setMuffled(on) {
  if (!!on === muffled) return;
  muffled = !!on;
  if (bus) applyMuffle(bus);
}

export function setVolume(v) {
  curVol = v;
  if (bus) applyMuffle(bus);
}

export function stop() {
  wantStart = false;
  if (timer) { clearInterval(timer); timer = null; }
  if (bus) bus.master.gain.setTargetAtTime(0.0001, bus.ctx.currentTime, 0.15);
}

export function onUnlock() { if (wantStart) start(curTheme, curState); }

// 离线渲染预览（用于验收试听）
export async function renderOffline(theme = 'solstice', statesSeq = ['calm', 'combat'], barsPerState = 2) {
  const bpm = theme === 'matrix' ? MATRIX.bpm : SOLSTICE.bpm;
  const stepDur = 60 / bpm / 4;
  const totalBars = statesSeq.length * barsPerState;
  const totalSec = totalBars * 16 * stepDur + 0.8;
  const sr = 44100;
  const off = new OfflineAudioContext(2, Math.ceil(totalSec * sr), sr);
  const b = createBus(off, makeNoiseBuf(off), bpm, 0.85);
  let step = 0, t = 0.05;
  for (let si = 0; si < statesSeq.length; si++) {
    const m = MIX[statesSeq[si]] || MIX.calm;
    for (const k of Object.keys(b.layers)) {
      if (si === 0) b.layers[k].gain.setValueAtTime(m[k], 0);
      else b.layers[k].gain.setTargetAtTime(m[k], t, 0.45);
    }
    for (let bar = 0; bar < barsPerState; bar++) {
      for (let s = 0; s < 16; s++) {
        scheduleStep(b, theme, step & 63, t, m);
        t += stepDur; step++;
      }
    }
  }
  return off.startRendering();
}
