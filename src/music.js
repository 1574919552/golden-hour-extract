// 程序化动态配乐：纯 WebAudio 实时合成，零外部音频素材。
// 针对 3 分钟撤离局设计：模拟磁带饱和暖音色 + 16 小节（~40 秒）快速起承转合高潮弧线
// Intro（立刻沉浸）→ Groove（律动升温）→ Fill（鼓点加花）→ Climax（副歌高潮）→ Breathe（留白换曲）
import * as SFX from './audio.js';

const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

// 每层总线目标权重：{ chords, pad, bass, drums, perc, stab, lead }
const MIX = {
  hideout: { chords: 0.80, pad: 0.72, bass: 0.50, drums: 0.30, perc: 0.65, stab: 0.25, lead: 0.35 },
  calm:    { chords: 0.78, pad: 0.75, bass: 0.48, drums: 0.22, perc: 0.60, stab: 0.15, lead: 0.00 },
  alert:   { chords: 0.72, pad: 0.80, bass: 0.78, drums: 0.62, perc: 0.78, stab: 0.55, lead: 0.35 },
  combat:  { chords: 0.70, pad: 0.88, bass: 0.98, drums: 1.00, perc: 0.75, stab: 0.85, lead: 0.92 },
  extract: { chords: 0.78, pad: 0.95, bass: 1.00, drums: 1.00, perc: 0.88, stab: 0.95, lead: 1.00 },
};

// 16 小节 4 段式结构：intro(0-3) -> groove(4-7) -> climax(8-13) -> breathe(14-15)
function sectionOf(bar16) {
  if (bar16 < 4) return 'intro';
  if (bar16 < 8) return 'groove';
  if (bar16 < 14) return 'climax';
  return 'breathe';
}

// ---------- 西海岸黄金时代 3 首曲目（每首 8 小节 A/B，铺满 16 小节弧线） ----------
const SOLSTICE_TRACKS = [
  {
    name: 'Pacific Slow Lane',
    bpm: 94,
    swing: 0.019,
    chords: [
      [53, 56, 60, 63, 67], // Fm9
      [53, 56, 62, 67, 70], // Bb13
      [51, 55, 58, 62, 67], // Ebmaj9
      [48, 52, 55, 58, 63], // C7#9
      [49, 53, 56, 60, 63], // Dbmaj9
      [48, 51, 55, 58, 62], // Cm9
      [46, 49, 53, 56, 60], // Bbm9
      [48, 52, 55, 58, 63], // C7#9
    ],
    bass: [
      [29,0,0,41, 0,0,29,0, 0,0,36,0, 29,0,34,0],
      [34,0,0,46, 0,0,34,0, 0,0,41,0, 34,0,36,39],
      [27,0,0,39, 0,0,27,0, 0,0,34,0, 27,0,31,34],
      [36,0,0,48, 0,0,36,0, 0,0,43,0, 36,0,34,31],
      [25,0,0,37, 0,0,25,0, 0,0,32,0, 25,0,29,32],
      [36,0,0,48, 0,0,36,0, 0,0,43,0, 36,0,39,43],
      [34,0,0,46, 0,0,34,0, 0,0,41,0, 34,0,31,29],
      [36,0,0,48, 0,0,36,0, 0,0,43,0, 36,0,34,31],
    ],
    // 降低一个八度（MIDI 60~75 丝绒中音区），两小节呼应 + 两小节留白
    lead: [
      [65,0,0,0, 68,0,70,0, 72,0,0,70, 68,0,65,0],
      [67,0,0,0, 65,0,63,0, 65,0,0,0,  0,0,0,0],
      [0,0,0,0,  0,0,70,72,  75,0,0,72, 70,0,68,0],
      [67,0,0,0, 63,0,65,0,  0,0,0,0,   0,0,0,0],
      [68,0,0,0, 72,0,73,0, 72,0,0,68, 65,0,63,0],
      [67,0,0,70, 72,0,0,70, 67,0,0,0,  0,0,0,0],
      [0,0,0,0,  68,0,70,0, 72,0,0,70, 68,0,65,0],
      [63,0,0,67, 70,0,0,72, 70,0,67,0, 65,0,0,0],
    ],
  },
  {
    name: 'Sunset Strip 1986',
    bpm: 98,
    swing: 0.015,
    chords: [
      [48, 51, 55, 58, 62], // Cm9
      [56, 60, 63, 67, 70], // Abmaj9
      [51, 55, 58, 62, 67], // Ebmaj9
      [58, 62, 65, 68, 72], // Bb13
      [53, 56, 60, 63, 67], // Fm9
      [55, 58, 62, 65, 69], // Gm9
      [56, 60, 63, 67, 70], // Abmaj9
      [55, 59, 62, 65, 70], // G7#9
    ],
    bass: [
      [36,0,36,0, 48,0,36,0, 39,0,43,0, 36,0,43,46],
      [32,0,32,0, 44,0,32,0, 36,0,39,0, 32,0,39,43],
      [27,0,27,0, 39,0,27,0, 31,0,34,0, 27,0,34,39],
      [34,0,34,0, 46,0,34,0, 38,0,41,0, 34,0,38,41],
      [29,0,29,0, 41,0,29,0, 32,0,36,0, 29,0,36,39],
      [31,0,31,0, 43,0,31,0, 34,0,38,0, 31,0,38,41],
      [32,0,32,0, 44,0,32,0, 36,0,39,0, 32,0,39,44],
      [31,0,31,0, 43,0,31,0, 35,0,38,0, 31,0,34,35],
    ],
    lead: [
      [67,0,0,70, 72,0,0,74, 72,0,70,0, 67,0,63,0],
      [68,0,0,72, 75,0,0,72, 70,0,0,0,  0,0,0,0],
      [0,0,0,0,  67,0,70,0, 75,0,74,0, 70,0,67,0],
      [65,0,0,70, 72,0,70,0, 67,0,0,0,  0,0,0,0],
      [68,0,0,72, 75,0,0,72, 68,0,67,0, 63,0,65,0],
      [67,0,0,70, 74,0,0,70, 67,0,0,0,  0,0,0,0],
      [0,0,0,0,  68,0,72,0, 75,0,79,0, 75,0,72,0],
      [67,0,0,71, 74,0,0,77, 74,0,71,0, 67,0,0,0],
    ],
  },
  {
    name: 'Rooftop Velvet Jazz',
    bpm: 90,
    swing: 0.020,
    chords: [
      [55, 58, 62, 65, 69], // Gm9
      [48, 52, 55, 58, 62], // C13
      [53, 57, 60, 64, 67], // Fmaj9
      [50, 53, 57, 60, 64], // Dm9
      [51, 55, 58, 62, 67], // Ebmaj9
      [50, 54, 57, 60, 65], // D7#9
      [55, 58, 62, 65, 69], // Gm9
      [57, 61, 64, 67, 72], // A7#9
    ],
    bass: [
      [31,0,0,43, 0,0,31,0, 0,0,38,0, 31,0,36,0],
      [36,0,0,48, 0,0,36,0, 0,0,43,0, 36,0,34,31],
      [29,0,0,41, 0,0,29,0, 0,0,36,0, 29,0,33,36],
      [26,0,0,38, 0,0,26,0, 0,0,33,0, 26,0,29,33],
      [27,0,0,39, 0,0,27,0, 0,0,34,0, 27,0,31,34],
      [26,0,0,38, 0,0,26,0, 0,0,33,0, 26,0,29,30],
      [31,0,0,43, 0,0,31,0, 0,0,38,0, 31,0,34,38],
      [33,0,0,45, 0,0,33,0, 0,0,40,0, 33,0,36,38],
    ],
    lead: [
      [67,0,0,0, 70,0,72,0, 74,0,0,72, 70,0,67,0],
      [69,0,0,0, 67,0,65,0, 67,0,0,0,  0,0,0,0],
      [0,0,0,0,  69,0,72,0, 74,0,77,0, 74,0,72,0],
      [69,0,0,0, 65,0,67,0, 69,0,0,0,  0,0,0,0],
      [70,0,0,0, 74,0,75,0, 74,0,0,70, 67,0,65,0],
      [69,0,0,72, 74,0,0,72, 69,0,0,0,  0,0,0,0],
      [0,0,0,0,  67,0,70,0, 72,0,74,0, 70,0,67,0],
      [64,0,0,67, 69,0,0,72, 69,0,67,0, 64,0,0,0],
    ],
  },
];

const MATRIX_TRACKS = [
  {
    name: 'Obsidian Vault',
    bpm: 112,
    swing: 0,
    chords: [
      [50, 53, 57, 60, 64], // Dm9
      [46, 53, 57, 60, 65], // Bbmaj7
      [43, 50, 53, 58, 62], // Gm9
      [45, 52, 55, 61, 64], // A7
      [50, 53, 57, 60, 67], // Dm11
      [48, 55, 58, 62, 65], // Cm9
      [46, 53, 57, 60, 65], // Bbmaj7
      [45, 52, 57, 61, 64], // A7
    ],
    bass: [
      [38,38,38,38, 38,38,50,38, 38,38,38,38, 45,38,48,38],
      [34,34,34,34, 34,34,46,34, 34,34,34,34, 41,34,46,34],
      [31,31,31,31, 31,31,43,31, 31,31,31,31, 38,31,41,31],
      [33,33,33,33, 33,33,45,33, 33,33,40,33, 45,33,48,45],
      [38,38,38,38, 38,38,50,38, 38,38,45,38, 50,38,48,38],
      [36,36,36,36, 36,36,48,36, 36,36,43,36, 48,36,46,36],
      [34,34,34,34, 34,34,46,34, 34,34,41,34, 46,34,45,34],
      [33,33,33,33, 33,33,45,33, 33,33,40,33, 45,33,49,45],
    ],
    arp: [
      [62,65,69,72, 74,72,69,65, 62,65,69,76, 74,72,69,65],
      [58,62,65,69, 74,69,65,62, 58,62,65,72, 70,69,65,62],
      [55,58,62,67, 70,67,62,58, 55,58,62,69, 67,65,62,58],
      [57,61,64,67, 73,69,67,64, 57,61,64,71, 69,67,64,61],
      [62,65,69,74, 77,74,69,65, 62,65,69,79, 77,74,69,65],
      [60,63,67,70, 74,70,67,63, 60,63,67,75, 74,70,67,63],
      [58,62,65,69, 74,69,65,62, 58,62,65,74, 72,69,65,62],
      [57,61,64,69, 73,69,64,61, 57,61,64,76, 73,69,64,61],
    ],
  },
  {
    name: 'Neural Cascade',
    bpm: 116,
    swing: 0,
    chords: [
      [45, 48, 52, 55, 59], // Am9
      [41, 48, 52, 55, 60], // Fmaj7
      [43, 47, 50, 55, 59], // G6
      [40, 44, 47, 50, 55], // E7#9
      [45, 48, 52, 55, 62], // Am11
      [43, 47, 50, 55, 59], // G6
      [41, 48, 52, 55, 60], // Fmaj7
      [40, 44, 47, 52, 56], // E7
    ],
    bass: [
      [33,33,33,33, 33,33,45,33, 33,33,40,33, 45,33,43,33],
      [29,29,29,29, 29,29,41,29, 29,29,36,29, 41,29,40,29],
      [31,31,31,31, 31,31,43,31, 31,31,38,31, 43,31,41,31],
      [28,28,28,28, 28,28,40,28, 28,28,35,28, 40,28,44,40],
      [33,33,33,33, 33,33,45,33, 33,33,40,33, 45,33,48,33],
      [31,31,31,31, 31,31,43,31, 31,31,38,31, 43,31,45,31],
      [29,29,29,29, 29,29,41,29, 29,29,36,29, 41,29,43,29],
      [28,28,28,28, 28,28,40,28, 28,28,35,28, 40,28,44,47],
    ],
    arp: [
      [57,60,64,67, 71,67,64,60, 57,60,64,72, 71,67,64,60],
      [53,57,60,64, 69,64,60,57, 53,57,60,67, 65,64,60,57],
      [55,59,62,67, 71,67,62,59, 55,59,62,69, 67,62,59,55],
      [52,56,59,64, 68,64,59,56, 52,56,59,71, 68,64,59,56],
      [57,60,64,69, 74,69,64,60, 57,60,64,76, 74,69,64,60],
      [55,59,62,67, 71,67,62,59, 55,59,62,74, 71,67,62,59],
      [53,57,60,64, 69,64,60,57, 53,57,60,72, 69,64,60,57],
      [52,56,59,64, 68,64,59,56, 52,56,59,71, 68,64,59,56],
    ],
  },
];

const getTracks = theme => (theme === 'matrix' ? MATRIX_TRACKS : SOLSTICE_TRACKS);
const getTrack = (theme, idx) => { const list = getTracks(theme); return list[idx % list.length]; };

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

function makeTapeCurve() {
  const n = 256, c = new Float32Array(n), norm = Math.tanh(1.45);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / (n - 1) - 1;
    c[i] = Math.tanh(x * 1.45) / norm;
  }
  return c;
}

function createBus(ctx, noiseBuf, bpm, vol = 0.6) {
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -15; comp.knee.value = 12; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.22;
  const tape = ctx.createWaveShaper(); tape.curve = makeTapeCurve(); tape.oversample = 'none';
  const eq = ctx.createBiquadFilter(); eq.type = 'peaking'; eq.frequency.value = 2200; eq.Q.value = 0.9; eq.gain.value = -4.0;
  const muffle = ctx.createBiquadFilter(); muffle.type = 'lowpass'; muffle.frequency.value = 18000; muffle.Q.value = 0.6;
  const duckGain = ctx.createGain(); duckGain.gain.value = 1.0;
  const master = ctx.createGain(); master.gain.value = 0.27 * vol;
  master.connect(tape); tape.connect(duckGain); duckGain.connect(eq); eq.connect(muffle); muffle.connect(comp); comp.connect(ctx.destination);

  const conv = ctx.createConvolver(); conv.buffer = makePlateIR(ctx, 1.1);
  const revLP = ctx.createBiquadFilter(); revLP.type = 'lowpass'; revLP.frequency.value = 4000;
  const reverbSend = ctx.createGain(); reverbSend.gain.value = 1.0;
  reverbSend.connect(conv); conv.connect(revLP); revLP.connect(duckGain);

  const delayL = ctx.createDelay(1.5), delayR = ctx.createDelay(1.5);
  const dt = 0.75 * 60 / bpm;
  delayL.delayTime.value = dt; delayR.delayTime.value = dt * 0.666;
  const fbL = ctx.createGain(), fbR = ctx.createGain(); fbL.gain.value = 0.30; fbR.gain.value = 0.26;
  const dLP = ctx.createBiquadFilter(); dLP.type = 'lowpass'; dLP.frequency.value = 2000;
  const dHP = ctx.createBiquadFilter(); dHP.type = 'highpass'; dHP.frequency.value = 35;
  const delayOut = ctx.createGain(); delayOut.gain.value = 0.24;
  const delaySend = ctx.createGain(); delaySend.gain.value = 1.0;
  delaySend.connect(delayL); delaySend.connect(delayR);
  delayL.connect(fbL); fbL.connect(dLP); dLP.connect(dHP); dHP.connect(delayR);
  delayR.connect(fbR); fbR.connect(delayL);
  delayL.connect(delayOut); delayR.connect(delayOut); delayOut.connect(duckGain);

  const layer = () => { const g = ctx.createGain(); g.gain.value = 0; g.connect(master); return g; };
  const chords = layer(), pad = layer(), bass = layer(), drums = layer(), perc = layer(), stab = layer(), lead = layer();
  const chordsLP = ctx.createBiquadFilter(); chordsLP.type = 'lowpass'; chordsLP.frequency.value = 2300; chordsLP.Q.value = 0.5;
  const chordsIn = ctx.createGain(); chordsIn.gain.value = 1.0;
  const chordsRev = ctx.createGain(); chordsRev.gain.value = 0.36;
  chordsIn.connect(chordsLP); chordsLP.connect(chords); chordsLP.connect(chordsRev); chordsRev.connect(reverbSend);
  const padRev = ctx.createGain(); padRev.gain.value = 0.48; pad.connect(padRev); padRev.connect(reverbSend);
  const drumsRev = ctx.createGain(); drumsRev.gain.value = 0.16; drums.connect(drumsRev); drumsRev.connect(reverbSend);
  const stabRev = ctx.createGain(); stabRev.gain.value = 0.22; stab.connect(stabRev); stabRev.connect(reverbSend);
  const leadRev = ctx.createGain(); leadRev.gain.value = 0.34; lead.connect(leadRev); leadRev.connect(reverbSend);
  const leadDel = ctx.createGain(); leadDel.gain.value = 0.32; lead.connect(leadDel); leadDel.connect(delaySend);
  return {
    ctx, noiseBuf, master, duckGain, muffle, reverbSend, delaySend, delayL, delayR, chordsIn,
    layers: { chords, pad, bass, drums, perc, stab, lead },
    prevLeadFreq: 0,
  };
}

// 播完立即断开临时节点，防止后台长期运行或 GC 延迟导致僵尸节点在总线堆积
function autoFree(src, ...nodes) {
  src.onended = () => { for (const n of nodes) try { n.disconnect(); } catch {} };
}

// ---------- 乐器合成 ----------
function playRhodes(b, t, notes, dur) {
  const c = b.ctx, bus = b.chordsIn;
  notes.forEach((m, idx) => {
    const nt = t + idx * 0.016, f = mtof(m);
    const car = c.createOscillator(); car.type = 'sine'; car.frequency.setValueAtTime(f, nt);
    const mod = c.createOscillator(); mod.type = 'sine'; mod.frequency.setValueAtTime(f * 3, nt);
    const modG = c.createGain();
    modG.gain.setValueAtTime(f * 1.35, nt);
    modG.gain.exponentialRampToValueAtTime(f * 0.04, nt + 0.14);
    mod.connect(modG); modG.connect(car.frequency);

    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, nt);
    g.gain.linearRampToValueAtTime(0.105 / Math.sqrt(notes.length), nt + 0.014);
    g.gain.exponentialRampToValueAtTime(0.032 / Math.sqrt(notes.length), nt + dur * 0.45);
    g.gain.exponentialRampToValueAtTime(0.0001, nt + dur);

    car.connect(g); g.connect(bus);
    autoFree(car, car, mod, modG, g);
    car.start(nt); mod.start(nt);
    car.stop(nt + dur + 0.04); mod.stop(nt + dur + 0.04);
  });
}

// Juno 复古暖合成铺底（一开局立刻沉沦的氛围）
function playWarmPad(b, t, notes, dur, bright = 1.0) {
  const c = b.ctx, lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.7;
  lp.frequency.setValueAtTime(420, t);
  lp.frequency.exponentialRampToValueAtTime(980 * bright, t + dur * 0.35);
  lp.frequency.exponentialRampToValueAtTime(520, t + dur);
  lp.connect(b.layers.pad);

  const sub = notes.slice(0, 4);
  sub.forEach((m, idx) => {
    const f = mtof(m);
    const o1 = c.createOscillator(); o1.type = 'sawtooth'; o1.frequency.setValueAtTime(f, t); o1.detune.value = idx % 2 === 0 ? -7 : 7;
    const o2 = c.createOscillator(); o2.type = 'triangle'; o2.frequency.setValueAtTime(f * 0.5, t);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.038, t + Math.min(0.45, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.026, t + dur * 0.75);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const g2 = c.createGain(); g2.gain.value = 0.45;
    o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp);
    if (idx === sub.length - 1) autoFree(o1, o1, o2, g2, g, lp);
    else autoFree(o1, o1, o2, g2, g);
    o1.start(t); o2.start(t);
    o1.stop(t + dur + 0.06); o2.stop(t + dur + 0.06);
  });
}

// 西海岸放克电吉他/Clavinet 切音（Groove & Climax 反拍律动）
function playFunkStab(b, t, notes) {
  const c = b.ctx, lp = c.createBiquadFilter(); lp.type = 'bandpass'; lp.Q.value = 1.4;
  lp.frequency.setValueAtTime(1650, t);
  lp.frequency.exponentialRampToValueAtTime(520, t + 0.085);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.09, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
  lp.connect(g); g.connect(b.layers.stab);
  const sub = notes.slice(1, 4);
  sub.forEach((m, idx) => {
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(mtof(m + 12), t);
    o.connect(lp);
    if (idx === sub.length - 1) autoFree(o, o, lp, g);
    else autoFree(o, o);
    o.start(t); o.stop(t + 0.13);
  });
}

function playMoogBass(b, t, midi, dur, soft = false) {
  const c = b.ctx, f = mtof(midi);
  const s1 = c.createOscillator(); s1.type = 'sawtooth'; s1.frequency.setValueAtTime(f, t);
  const sub = c.createOscillator(); sub.type = 'sine'; sub.frequency.setValueAtTime(f, t);

  const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.Q.value = soft ? 1.2 : 2.5;
  fl.frequency.setValueAtTime(130, t);
  fl.frequency.exponentialRampToValueAtTime(soft ? 380 : 880, t + 0.025);
  fl.frequency.exponentialRampToValueAtTime(190, t + Math.min(dur, 0.28));

  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(soft ? 0.22 : 0.28, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.16, t + dur * 0.5);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  s1.connect(fl); fl.connect(g); sub.connect(g); g.connect(b.layers.bass);
  autoFree(s1, s1, sub, fl, g);
  s1.start(t); sub.start(t);
  s1.stop(t + dur + 0.03); sub.stop(t + dur + 0.03);
}

// 丝绒中音区滑音主奏（柔和耐听不刺耳）
function playSilkyLead(b, t, midi, dur) {
  const c = b.ctx, f = mtof(midi), f0 = b.prevLeadFreq || f;
  b.prevLeadFreq = f;
  const o1 = c.createOscillator(); o1.type = 'triangle';
  const o2 = c.createOscillator(); o2.type = 'sine';
  o1.frequency.setValueAtTime(f0, t); o1.frequency.exponentialRampToValueAtTime(f, t + 0.075);
  o2.frequency.setValueAtTime(f0, t); o2.frequency.exponentialRampToValueAtTime(f, t + 0.075);

  const vib = c.createOscillator(); vib.frequency.value = 5.2;
  const vg = c.createGain(); vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(2.6, t + 0.16);
  vib.connect(vg); vg.connect(o1.frequency); vg.connect(o2.frequency);

  const o2g = c.createGain(); o2g.gain.value = 0.65;
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1950;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.15, t + 0.035);
  g.gain.exponentialRampToValueAtTime(0.10, t + dur * 0.65);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  o1.connect(lp); o2.connect(o2g); o2g.connect(lp); lp.connect(g);
  g.connect(b.layers.lead);
  autoFree(o1, o1, o2, vib, vg, o2g, lp, g);
  o1.start(t); o2.start(t); vib.start(t);
  o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
}

function playKick(b, t, accent = 1) {
  const c = b.ctx, o = c.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(125, t);
  o.frequency.exponentialRampToValueAtTime(44, t + 0.07);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.45 * accent, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
  o.connect(g); g.connect(b.layers.drums);
  autoFree(o, o, g);
  o.start(t); o.stop(t + 0.3);
}

function playSnareClap(b, t, accent = 1) {
  const c = b.ctx, bus = b.layers.drums;
  const body = c.createOscillator(); body.type = 'triangle';
  body.frequency.setValueAtTime(195, t); body.frequency.exponentialRampToValueAtTime(110, t + 0.07);
  const bg = c.createGain(); bg.gain.setValueAtTime(0.18 * accent, t); bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
  body.connect(bg); bg.connect(bus); autoFree(body, body, bg); body.start(t); body.stop(t + 0.13);

  const s = c.createBufferSource(); s.buffer = b.noiseBuf;
  const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1850; bp.Q.value = 0.85;
  const ng = c.createGain();
  ng.gain.setValueAtTime(0.0001, t); ng.gain.linearRampToValueAtTime(0.24 * accent, t + 0.003);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
  s.connect(bp); bp.connect(ng); ng.connect(bus);
  autoFree(s, s, bp, ng);
  s.start(t, Math.random() * 0.4, 0.16);
}

function playHat(b, t, open = false, accent = 1) {
  const c = b.ctx, s = c.createBufferSource(); s.buffer = b.noiseBuf;
  const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7800;
  const dur = open ? 0.18 : 0.042;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime((open ? 0.075 : 0.058) * accent, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(hp); hp.connect(g); g.connect(b.layers.perc);
  autoFree(s, s, hp, g);
  s.start(t, Math.random() * 0.5, dur + 0.02);
}

function playRim(b, t, accent = 1) {
  const c = b.ctx, o = c.createOscillator(); o.type = 'triangle';
  o.frequency.setValueAtTime(840, t); o.frequency.exponentialRampToValueAtTime(410, t + 0.025);
  const g = c.createGain(); g.gain.setValueAtTime(0.10 * accent, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
  const rs = c.createGain(); rs.gain.value = 0.22;
  o.connect(g); g.connect(b.layers.perc); g.connect(rs); rs.connect(b.reverbSend);
  autoFree(o, o, g, rs);
  o.start(t); o.stop(t + 0.06);
}

// 进副歌前的复古桶鼓加花 + 噪波推升（Fill & Riser）
function playTom(b, t, pitch, accent = 0.85) {
  const c = b.ctx, o = c.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(pitch * 1.35, t);
  o.frequency.exponentialRampToValueAtTime(pitch, t + 0.12);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.28 * accent, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
  o.connect(g); g.connect(b.layers.drums);
  autoFree(o, o, g);
  o.start(t); o.stop(t + 0.22);
}

function playCrash(b, t) {
  const c = b.ctx, s = c.createBufferSource(); s.buffer = b.noiseBuf;
  const bp = c.createBiquadFilter(); bp.type = 'highpass'; bp.frequency.value = 5200;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.11, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
  const rs = c.createGain(); rs.gain.value = 0.45;
  s.connect(bp); bp.connect(g); g.connect(b.layers.perc); g.connect(rs); rs.connect(b.reverbSend);
  autoFree(s, s, bp, g, rs);
  s.start(t, Math.random() * 0.2, 1.0);
}

function playRiser(b, t, dur) {
  const c = b.ctx, s = c.createBufferSource(); s.buffer = b.noiseBuf;
  const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.6;
  bp.frequency.setValueAtTime(350, t);
  bp.frequency.exponentialRampToValueAtTime(3600, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.08, t + dur * 0.9);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.04);
  s.connect(bp); bp.connect(g); g.connect(b.layers.perc);
  autoFree(s, s, bp, g);
  s.start(t, Math.random() * 0.2, dur + 0.08);
}

function playArp(b, t, midi, dur) {
  const c = b.ctx, f = mtof(midi);
  const o = c.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(f, t);
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(3000, t); lp.frequency.exponentialRampToValueAtTime(850, t + dur);
  const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.10, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(lp); lp.connect(g); g.connect(b.layers.lead);
  autoFree(o, o, lp, g);
  o.start(t); o.stop(t + dur + 0.03);
}

function scheduleStep(b, themeName, track, step256, t, m, raidSec = 0) {
  const active = k => m[k] >= 0.02 || b.layers[k].gain.value >= 0.02;
  const bar16 = (step256 >> 4) & 15, bar = bar16 & 7, s = step256 & 15;
  const sec = sectionOf(bar16);
  const stepDur = 60 / track.bpm / 4;

  // 随着局内时间推进（3分钟撤离局），60秒后即便 calm 也带出热身律动
  const isClimax = sec === 'climax' || m.lead >= 0.6;
  const isGroove = sec === 'groove' || isClimax || m.drums >= 0.5 || raidSec >= 25;
  const isFillBar = bar16 === 7 || bar16 === 15;

  if (themeName === 'matrix') {
    if (s === 0 && active('pad')) playWarmPad(b, t, track.chords[bar], stepDur * 16.5, isClimax ? 1.15 : 0.8);
    const bm = track.bass[bar][s];
    if (bm && active('bass') && (sec !== 'breathe' || s % 4 === 0)) playMoogBass(b, t, bm, stepDur * 0.85, sec === 'intro');
    const am = track.arp[bar][s];
    if (am && active('lead') && isGroove && (s % 2 === 0 || s === 7 || s === 15)) playArp(b, t, am, stepDur * 1.4);
    if (active('drums') && sec !== 'breathe') {
      if (isFillBar && s >= 8) {
        if (s % 2 === 0) playTom(b, t, 150 - (s - 8) * 9, 0.85);
      } else {
        if (s === 0 || s === 6 || s === 8 || s === 14) playKick(b, t, s === 0 ? 1 : 0.8);
        if (s === 4 || s === 12) playSnareClap(b, t, 0.9);
      }
    }
    if (isFillBar && s === 8 && active('perc')) playRiser(b, t, stepDur * 8);
    if (bar16 === 8 && s === 0 && active('perc')) playCrash(b, t);
    if (s % 2 === 0 && active('perc')) playHat(b, t, s === 10, s % 4 === 0 ? 0.9 : 0.55);
    return;
  }

  // solstice: 西海岸黄金时代 3 分钟快高潮弧线
  const sw = (s % 2 === 1) ? track.swing : 0;
  const st = t + sw;

  if (s === 0 && active('pad')) {
    playWarmPad(b, st, track.chords[bar], stepDur * 16.5, isClimax ? 1.15 : 0.82);
  }
  if (active('chords')) {
    if (s === 0) playRhodes(b, st, track.chords[bar], stepDur * 6.2);
    else if (s === 6 && sec !== 'breathe') playRhodes(b, st, track.chords[bar], stepDur * 5.6);
    else if (s === 12 && (isGroove || sec === 'intro')) playRhodes(b, st, track.chords[bar], stepDur * 3.8);
  }
  if (active('stab') && isGroove && sec !== 'breathe' && !isFillBar) {
    if (s === 6 || s === 14) playFunkStab(b, st, track.chords[bar]);
  }

  const bm = track.bass[bar][s];
  if (bm && active('bass')) {
    if (sec === 'intro' || sec === 'breathe') {
      if (s === 0 || s === 10) playMoogBass(b, st, bm, stepDur * 4.5, true);
    } else {
      playMoogBass(b, st, bm, stepDur * (s === 0 || s === 6 ? 2.2 : 1.4), false);
    }
  }

  const lm = track.lead[bar][s];
  if (lm && active('lead') && isClimax && sec !== 'breathe') {
    playSilkyLead(b, st, lm, stepDur * (s === 0 || s === 8 ? 3.2 : 1.9));
  }

  if (active('drums') && sec !== 'breathe') {
    if (isFillBar && s >= 8) {
      if (s === 8 || s === 10 || s === 12 || s === 14 || s === 15) {
        playTom(b, st, 155 - (s - 8) * 10, 0.85);
      }
    } else if (isGroove) {
      if (s === 0 || s === 3 || s === 10) playKick(b, st, s === 0 ? 1.0 : 0.78);
      if (s === 4 || s === 12) playSnareClap(b, st, 0.92);
    } else {
      if (s === 0 || s === 10) playKick(b, st, 0.65);
    }
  }

  if (active('perc')) {
    if (bar16 === 8 && s === 0) playCrash(b, st);
    if (isFillBar && s === 8) playRiser(b, st, stepDur * 8);
    if (s === 4 || s === 12) playRim(b, st, isGroove ? 0.75 : 0.55);
    else if ((s === 7 || s === 15) && isGroove) playRim(b, st, 0.42);
    if (s % 2 === 0 && sec !== 'breathe') playHat(b, st, s === 14 && isClimax, s % 4 === 0 ? 0.9 : 0.52);
  }
}

// ---------- 实时播放器状态 ----------
let bus = null, timer = null, curTheme = 'solstice', curState = 'hideout';
let trackIdx = 0, raidSec = 0, visBound = false, suspendTimer = null;
let nextTime = 0, stepIdx = 0, curVol = 0.6, muffled = false, wantStart = false;

function handleVisibility() {
  if (!bus) return;
  if (document.hidden) {
    if (timer) { clearInterval(timer); timer = null; }
    if (suspendTimer) clearTimeout(suspendTimer);
    bus.master.gain.setTargetAtTime(0.0001, bus.ctx.currentTime, 0.05);
    suspendTimer = setTimeout(() => {
      if (document.hidden && bus && bus.ctx.state === 'running' && bus.ctx.suspend) bus.ctx.suspend().catch(() => {});
    }, 120);
  } else {
    if (suspendTimer) { clearTimeout(suspendTimer); suspendTimer = null; }
    if (!wantStart) return;
    const resumeRun = () => {
      if (!bus || !wantStart || document.hidden) return;
      applyMuffle(bus);
      nextTime = bus.ctx.currentTime + 0.08;
      if (!timer) timer = setInterval(tick, 50);
    };
    if (bus.ctx.state === 'suspended' && bus.ctx.resume) bus.ctx.resume().then(resumeRun).catch(() => {});
    else resumeRun();
  }
}

function syncDelay(b, trk) {
  const dt = 0.75 * 60 / trk.bpm;
  b.delayL.delayTime.value = dt; b.delayR.delayTime.value = dt * 0.666;
}

function applyMix(b, state, immediate = false) {
  const m = MIX[state] || MIX.calm, t = b.ctx.currentTime;
  for (const k of Object.keys(b.layers)) {
    const g = b.layers[k].gain;
    if (immediate) g.setValueAtTime(m[k], t);
    else g.setTargetAtTime(m[k], t, 0.65);
  }
}

function applyMuffle(b) {
  const t = b.ctx.currentTime;
  b.muffle.frequency.setTargetAtTime(muffled ? 680 : 18000, t, 0.08);
  b.master.gain.setTargetAtTime(0.27 * curVol * (muffled ? 0.62 : 1), t, 0.08);
}

function ensureBus() {
  const c = SFX.getContext();
  if (!c) return null;
  if (!bus || bus.ctx !== c) {
    bus = createBus(c, SFX.getNoiseBuffer() || makeNoiseBuf(c), getTrack(curTheme, trackIdx).bpm, curVol);
    applyMix(bus, curState, true);
    applyMuffle(bus);
  }
  return bus;
}

function tick() {
  if (!bus || bus.ctx.state !== 'running') return;
  const now = bus.ctx.currentTime;
  if (nextTime < now - 0.05) nextTime = now + 0.05;
  const m = MIX[curState] || MIX.calm;
  while (nextTime < now + 0.32) {
    const trk = getTrack(curTheme, trackIdx);
    const stepDur = 60 / trk.bpm / 4;
    scheduleStep(bus, curTheme, trk, stepIdx, nextTime, m, raidSec);
    nextTime += stepDur;
    stepIdx = (stepIdx + 1) & 255;
    if (stepIdx === 0) {
      trackIdx = (trackIdx + 1) % getTracks(curTheme).length;
      bus.prevLeadFreq = 0;
      syncDelay(bus, getTrack(curTheme, trackIdx));
    }
  }
}

export function duck(depth = 0.45, hold = 0.08, release = 0.38) {
  if (!bus || bus.ctx.state !== 'running') return;
  const t = bus.ctx.currentTime, g = bus.duckGain.gain;
  g.cancelScheduledValues(t);
  g.setTargetAtTime(depth, t, 0.015);
  g.setTargetAtTime(1.0, t + hold, release * 0.35);
}

export function setRaidTime(sec) { raidSec = sec || 0; }

export function start(theme = curTheme, state = curState) {
  const themeChanged = theme !== curTheme;
  curTheme = theme; curState = state; wantStart = true; raidSec = 0;
  if (themeChanged) { trackIdx = 0; stepIdx = 0; }
  SFX.setDuckHandler(duck);
  if (!visBound && typeof document !== 'undefined') {
    visBound = true;
    document.addEventListener('visibilitychange', handleVisibility);
  }
  const b = ensureBus();
  if (!b) return;
  syncDelay(b, getTrack(curTheme, trackIdx));
  applyMix(b, curState, false);
  if (typeof document !== 'undefined' && document.hidden) return;
  if (!timer) {
    nextTime = b.ctx.currentTime + 0.05;
    stepIdx = 0;
    timer = setInterval(tick, 50);
  } else if (themeChanged) {
    b.prevLeadFreq = 0;
    nextTime = b.ctx.currentTime + 0.05;
  }
}

export function setTheme(theme) {
  if (theme === curTheme) return;
  curTheme = theme; trackIdx = 0; stepIdx = 0;
  if (bus) {
    syncDelay(bus, getTrack(curTheme, trackIdx));
    bus.prevLeadFreq = 0;
    nextTime = bus.ctx.currentTime + 0.05;
  }
}

export function nextTrack() {
  trackIdx = (trackIdx + 1) % getTracks(curTheme).length;
  stepIdx = 0;
  if (bus) {
    syncDelay(bus, getTrack(curTheme, trackIdx));
    bus.prevLeadFreq = 0;
    nextTime = bus.ctx.currentTime + 0.05;
  }
}

export function getNowPlaying() {
  return { theme: curTheme, state: curState, trackIdx, track: getTrack(curTheme, trackIdx).name, total: getTracks(curTheme).length, bar: (stepIdx >> 4) & 15, section: sectionOf((stepIdx >> 4) & 15) };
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

// 离线渲染预览（默认可指定起始小节，用于验收 Groove -> Fill -> Climax 跌落）
export async function renderOffline(theme = 'solstice', statesSeq = ['combat'], barsPerState = 8, idx = 0, startBar = 4) {
  const trk = getTrack(theme, idx);
  const stepDur = 60 / trk.bpm / 4;
  const totalBars = statesSeq.length * barsPerState;
  const totalSec = totalBars * 16 * stepDur + 0.8;
  const sr = 44100;
  const off = new OfflineAudioContext(2, Math.ceil(totalSec * sr), sr);
  const b = createBus(off, makeNoiseBuf(off), trk.bpm, 0.85);
  let step = (startBar & 15) * 16, t = 0.05;
  for (let si = 0; si < statesSeq.length; si++) {
    const m = MIX[statesSeq[si]] || MIX.combat;
    for (const k of Object.keys(b.layers)) {
      if (si === 0) b.layers[k].gain.setValueAtTime(m[k], 0);
      else b.layers[k].gain.setTargetAtTime(m[k], t, 0.45);
    }
    for (let bar = 0; bar < barsPerState; bar++) {
      for (let s = 0; s < 16; s++) {
        scheduleStep(b, theme, trk, step & 255, t, m, 30);
        t += stepDur; step++;
      }
    }
  }
  return off.startRendering();
}
