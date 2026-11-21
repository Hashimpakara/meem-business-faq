import React from 'react';
import { AbsoluteFill } from 'remotion';
import cues from '../cues.json';
import { Abs, BACK_OUT, C, EXPO_IN, EXPO_OUT, FONT, Highlight, MaskLine, MaskWords, QUINT_OUT, clamp01, lerp, prog } from '../lib';

const T = cues.trust;
const COLS = 20, ROWS = 25, GAP = 46;
const GX = 540 - ((COLS - 1) * GAP) / 2;
const GY = 820 - ((ROWS - 1) * GAP) / 2;
const NUM_CY = 660;

// dots ordered by distance from the number's centre
const DOTS = (() => {
  const arr: { x: number; y: number; d: number; i: number }[] = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x = GX + c * GAP, y = GY + r * GAP;
    arr.push({ x, y, d: Math.hypot(x - 540, (y - NUM_CY) * 0.8), i: r * COLS + c });
  }
  const sorted = [...arr].sort((a, b) => a.d - b.d);
  sorted.forEach((p, k) => ((p as any).rank = k));
  return arr as (typeof arr[number] & { rank: number })[];
})();

const DIGIT_H = 300;
const Digit: React.FC<{ pos: number }> = ({ pos }) => {
  const m = ((pos % 10) + 10) % 10;
  return (
    <div style={{ height: DIGIT_H, width: 206, overflow: 'hidden', position: 'relative' }}>
      <div style={{ transform: `translateY(${-m * DIGIT_H}px)` }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => (
          <div key={i} style={{ height: DIGIT_H, lineHeight: `${DIGIT_H}px`, textAlign: 'center' }}>{d}</div>
        ))}
      </div>
    </div>
  );
};

export const Trust: React.FC<{ t: number }> = ({ t }) => {
  if (t < T.start - 0.05 || t > T.end + 0.05) return null;

  const enter = prog(t, T.start, 0.6, EXPO_OUT);
  const camY = (1 - enter) * 2300;
  const count = prog(t, T.countStart, T.land - T.countStart, QUINT_OUT);
  const value = 500 * count;
  const landed = t >= T.land;
  const punch = landed ? 1 + 0.05 * (1 - prog(t, T.land, 0.5, EXPO_OUT)) : 1;
  const plus = prog(t, T.land - 0.02, 0.55, BACK_OUT);
  const exit = prog(t, T.exit, 0.4, EXPO_IN);
  const dim = prog(t, T.land + 0.2, 0.8, EXPO_OUT);
  const converge = prog(t, T.exit - 0.05, 0.5, EXPO_IN);
  const filled = value;

  return (
    <AbsoluteFill style={{ transform: `translateY(${camY}px) scale(${1 + (t - T.start) * 0.008})` }}>
      {/* 500 dots */}
      {DOTS.map((p) => {
        const appear = prog(t, T.start + 0.1 + p.d / 1600, 0.5, EXPO_OUT);
        const on = p.rank < filled;
        const tx = lerp(p.x, 540, converge);
        const ty = lerp(p.y, 860, converge);
        return (
          <div key={p.i} style={{ position: 'absolute', left: tx - 5, top: ty - 5, width: 10, height: 10, borderRadius: 5,
            background: on ? C.accent : '#CBD4E2', transform: `scale(${appear * (on ? 1.15 : 1)})`,
            opacity: lerp(on ? 0.9 : 0.55, on ? 0.22 : 0.18, dim) * (1 - converge * 0.6) }} />
        );
      })}

      {/* soft halo so the number always reads */}
      <Abs style={{ left: 40, right: 40, top: NUM_CY - 330, height: 980, background: `radial-gradient(closest-side, ${C.bg} 50%, rgba(244,246,249,0))`, opacity: 0.92 }} />

      {/* odometer */}
      <Abs style={{ left: 0, right: 0, top: NUM_CY - DIGIT_H / 2, display: 'flex', justifyContent: 'center',
        fontFamily: FONT, fontWeight: 700, fontSize: 330, letterSpacing: '-0.04em', color: C.navy,
        transform: `scale(${punch}) translateY(${-exit * 120}px)`, opacity: 1 - exit }}>
        <div style={{ display: 'flex', transform: `translateX(${lerp(40, 0, plus)}px)` }}>
          <Digit pos={value / 100} />
          <Digit pos={value / 10} />
          <Digit pos={value} />
          <div style={{ height: DIGIT_H, lineHeight: `${DIGIT_H}px`, color: C.accent, width: 170, marginLeft: 20, transform: `scale(${plus})`, transformOrigin: '30% 55%', opacity: clamp01(plus * 2) }}>+</div>
        </div>
      </Abs>

      <Abs style={{ left: 465, top: NUM_CY + 200, width: 150, height: 8, borderRadius: 4, background: C.accent,
        transform: `scaleX(${prog(t, T.land + 0.05, 0.7, EXPO_OUT) * (1 - exit)})` }} />

      <Abs style={{ left: 60, right: 60, top: NUM_CY + 250, fontFamily: FONT, fontWeight: 700, fontSize: 80, lineHeight: 1.04, letterSpacing: '-0.03em', color: C.navy }}>
        <MaskLine t={t} tin={T.l1} tout={T.exit}>Businesses supported</MaskLine>
        <MaskLine t={t} tin={T.l1 + 0.12} tout={T.exit}><Highlight p={prog(t, T.l1 + 0.6, 0.6, EXPO_OUT)}>in Qatar</Highlight></MaskLine>
      </Abs>
      <Abs style={{ left: 80, right: 80, top: NUM_CY + 450, fontFamily: FONT, fontWeight: 500, fontSize: 46, color: C.grey }}>
        <MaskWords t={t} tin={T.l2} tout={T.exit} text="Across our corporate services" stagger={0.06} />
      </Abs>
    </AbsoluteFill>
  );
};
