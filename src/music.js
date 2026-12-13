// 程序化动态配乐：纯 WebAudio 实时合成，零外部音频素材。
// solstice：3 首 8 小节 A/B 轮换西海岸黄金时代 G-Funk / 日落 Rhodes / 复古爵士
// matrix：2 首 8 小节 A/B 轮换暗夜赛博脉冲合成器
import * as SFX from './audio.js';

const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

const MIX = {
  hideout: { chords: 0.80, bass: 0.48, drums: 0.28, perc: 0.70, lead: 0.24 },
  calm:    { chords: 0.75, bass: 0.40, drums: 0.20, perc: 0.65, lead: 0.00 },
  alert:   { chords: 0.70, bass: 0.78, drums: 0.55, perc: 0.80, lead: 0.18 },
  combat:  { chords: 0.68, bass: 0.95, drums: 1.00, perc: 0.65, lead: 0.85 },
  extract: { chords: 0.75, bass: 1.00, drums: 1.00, perc: 0.80, lead: 1.00 },
};

const SOLSTICE_TRACKS = [
  {
    name: 'Pacific Slow Lane',
    bpm: 92,
    swing: 0.018,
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
    lead: [
      [77,0,0,0, 80,0,82,0, 84,0,0,82, 80,0,77,0],
      [79,0,0,0, 77,0,75,0, 77,0,0,0,  0,0,75,77],
      [79,0,0,82, 84,0,87,0, 84,0,0,82, 79,0,77,0],
      [75,0,0,0, 77,0,79,0, 75,0,0,0,  72,0,75,0],
      [80,0,0,0, 84,0,85,0, 84,0,0,80, 77,0,75,0],
      [79,0,0,82, 84,0,0,82, 79,0,0,0,  75,0,77,0],
      [77,0,0,0, 80,0,82,0, 80,0,0,77, 75,0,72,0],
      [75,0,0,79, 82,0,0,84, 82,0,79,0, 77,0,75,0],
    ],
  },
  {
    name: 'Sunset Strip 1986',
    bpm: 96,
    swing: 0.014,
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
      [79,0,0,82, 84,0,0,86, 84,0,82,0, 79,0,75,0],
      [80,0,0,84, 87,0,0,84, 82,0,80,0, 79,0,0,0],
      [79,0,82,0, 87,0,86,0, 82,0,0,79, 75,0,74,0],
      [77,0,0,82, 84,0,82,0, 79,0,0,0,  0,0,77,79],
      [80,0,0,84, 87,0,0,84, 80,0,79,0, 75,0,77,0],
      [79,0,0,82, 86,0,0,82, 79,0,77,0, 74,0,77,0],
      [80,0,84,0, 87,0,91,0, 87,0,84,0, 82,0,80,0],
      [79,0,0,83, 86,0,0,89, 86,0,83,0, 79,0,77,0],
    ],
  },
  {
    name: 'Rooftop Velvet Jazz',
    bpm: 88,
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
      [79,0,0,0, 82,0,84,0, 86,0,0,84, 82,0,79,0],
      [81,0,0,0, 79,0,77,0, 79,0,0,0,  0,0,77,79],
      [81,0,0,84, 86,0,89,0, 86,0,0,84, 81,0,79,0],
      [77,0,0,0, 79,0,81,0, 77,0,0,0,  74,0,77,0],
      [82,0,0,0, 86,0,87,0, 86,0,0,82, 79,0,77,0],
      [81,0,0,84, 86,0,0,84, 81,0,0,0,  78,0,81,0],
      [79,0,0,0, 82,0,84,0, 86,0,0,82, 79,0,77,0],
      [76,0,0,79, 81,0,0,84, 81,0,79,0, 76,0,74,0],
    ],
  },
];

const MATRIX_TRACKS = [
  {
    name: 'Obsidian Vault',
    bpm: 110,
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
    bpm: 114,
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
  o.connect(lp); lp.connect(g); g.connect(b.layers.lead);
  o.start(t); o.stop(t + dur + 0.03);
}

function scheduleStep(b, themeName, track, stepIdx, t, m) {
  const active = k => m[k] >= 0.02 || b.layers[k].gain.value >= 0.02;
  const bar = (stepIdx >> 4) & 7, s = stepIdx & 15;
  const stepDur = 60 / track.bpm / 4;
  if (themeName === 'matrix') {
    if (s === 0 && active('chords')) playPad(b, t, track.chords[bar], stepDur * 16.5);
    const bm = track.bass[bar][s];
    if (bm && active('bass')) playMoogBass(b, t, bm, stepDur * 0.85);
    const am = track.arp[bar][s];
    if (am && active('lead') && (s % 2 === 0 || s === 7 || s === 15)) playArp(b, t, am, stepDur * 1.4);
    if (active('drums')) {
      if (s === 0 || s === 6 || s === 8 || s === 14) playKick(b, t, s === 0 ? 1 : 0.8);
      if (s === 4 || s === 12) playSnareClap(b, t, 0.9);
    }
    if (s % 2 === 0 && active('perc')) playHat(b, t, s === 10, s % 4 === 0 ? 0.9 : 0.55);
    return;
  }

  // solstice: West Coast Golden Hour
  const sw = (s % 2 === 1) ? track.swing : 0;
  const st = t + sw;

  if (active('chords')) {
    if (s === 0) playRhodes(b, st, track.chords[bar], stepDur * 6.2);
    else if (s === 6) playRhodes(b, st, track.chords[bar], stepDur * 5.6);
    else if (s === 12) playRhodes(b, st, track.chords[bar], stepDur * 3.8);
  }

  const bm = track.bass[bar][s];
  if (bm && active('bass')) playMoogBass(b, st, bm, stepDur * (s === 0 || s === 6 ? 2.2 : 1.4));

  const lm = track.lead[bar][s];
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
let trackIdx = 0, barsPlayed = 0;
let nextTime = 0, stepIdx = 0, curVol = 0.6, muffled = false, wantStart = false;

function syncDelay(b, trk) {
  const dt = 0.75 * 60 / trk.bpm;
  b.delayL.delayTime.value = dt; b.delayR.delayTime.value = dt * 0.666;
}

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
    scheduleStep(bus, curTheme, trk, stepIdx, nextTime, m);
    nextTime += stepDur;
    stepIdx = (stepIdx + 1) & 127;
    if ((stepIdx & 15) === 0) {
      barsPlayed++;
      if (barsPlayed >= 16) {
        barsPlayed = 0;
        stepIdx = 0;
        trackIdx = (trackIdx + 1) % getTracks(curTheme).length;
        bus.prevLeadFreq = 0;
        syncDelay(bus, getTrack(curTheme, trackIdx));
      }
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

export function start(theme = curTheme, state = curState) {
  const themeChanged = theme !== curTheme;
  curTheme = theme; curState = state; wantStart = true;
  if (themeChanged) { trackIdx = 0; barsPlayed = 0; stepIdx = 0; }
  SFX.setDuckHandler(duck);
  const b = ensureBus();
  if (!b) return;
  syncDelay(b, getTrack(curTheme, trackIdx));
  applyMix(b, curState, false);
  if (!timer) {
    nextTime = b.ctx.currentTime + 0.05;
    stepIdx = 0; barsPlayed = 0;
    timer = setInterval(tick, 50);
  } else if (themeChanged) {
    b.prevLeadFreq = 0;
    nextTime = b.ctx.currentTime + 0.05;
  }
}

export function setTheme(theme) {
  if (theme === curTheme) return;
  curTheme = theme; trackIdx = 0; barsPlayed = 0; stepIdx = 0;
  if (bus) {
    syncDelay(bus, getTrack(curTheme, trackIdx));
    bus.prevLeadFreq = 0;
    nextTime = bus.ctx.currentTime + 0.05;
  }
}

export function nextTrack() {
  trackIdx = (trackIdx + 1) % getTracks(curTheme).length;
  barsPlayed = 0; stepIdx = 0;
  if (bus) {
    syncDelay(bus, getTrack(curTheme, trackIdx));
    bus.prevLeadFreq = 0;
    nextTime = bus.ctx.currentTime + 0.05;
  }
}

export function getNowPlaying() {
  return { theme: curTheme, state: curState, trackIdx, track: getTrack(curTheme, trackIdx).name, total: getTracks(curTheme).length };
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
export async function renderOffline(theme = 'solstice', statesSeq = ['calm', 'combat'], barsPerState = 4, idx = 0) {
  const trk = getTrack(theme, idx);
  const stepDur = 60 / trk.bpm / 4;
  const totalBars = statesSeq.length * barsPerState;
  const totalSec = totalBars * 16 * stepDur + 0.8;
  const sr = 44100;
  const off = new OfflineAudioContext(2, Math.ceil(totalSec * sr), sr);
  const b = createBus(off, makeNoiseBuf(off), trk.bpm, 0.85);
  let step = 0, t = 0.05;
  for (let si = 0; si < statesSeq.length; si++) {
    const m = MIX[statesSeq[si]] || MIX.calm;
    for (const k of Object.keys(b.layers)) {
      if (si === 0) b.layers[k].gain.setValueAtTime(m[k], 0);
      else b.layers[k].gain.setTargetAtTime(m[k], t, 0.45);
    }
    for (let bar = 0; bar < barsPerState; bar++) {
      for (let s = 0; s < 16; s++) {
        scheduleStep(b, theme, trk, step & 127, t, m);
        t += stepDur; step++;
      }
    }
  }
  return off.startRendering();
}
