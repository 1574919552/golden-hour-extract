// 画质档位（不是平衡性数值）。samples：场景 4 倍多重采样抗锯齿（中、高档），最后一道合成里另有边缘抗锯齿。lights：同时生效的灯光数量（离玩家最近的几盏，远处的灯只保留发光外观）
export const QUALITY = {
  high: { name: '高', lights: 3, samples: 4, bloom: true, scale: 1, maxDpr: 1.2, refl: 0.45, ssao: true },
  mid: { name: '中', lights: 3, samples: 4, bloom: true, scale: 1, maxDpr: 1.0, refl: 0.35, ssao: false },
  low: { name: '低', lights: 2, samples: 0, bloom: false, scale: 0.85, maxDpr: 1.0, refl: 0, ssao: false },
};
export const QORDER = ['low', 'mid', 'high'];
export const qOf = settings => QUALITY[settings.quality] || QUALITY.mid;
