import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';

export const C = {
  bg: '#F4F6F9',
  paper: '#FFFFFF',
  navy: '#0B1F3A',
  navy2: '#13294B',
  ink: '#2B3340',
  grey: '#6B7280',
  muted: '#A3ACBA',
  line: '#E2E7EF',
  accent: '#2F6FDE',
  tint: '#E7EEFB',
  wa: '#25D366',
};

export const FONT = "'DM Sans', sans-serif";

// Easing curves
export const EXPO_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const QUINT_OUT = Easing.bezier(0.22, 1, 0.36, 1);
export const IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const EXPO_IN_OUT = Easing.bezier(0.87, 0, 0.13, 1);
export const EXPO_IN = Easing.bezier(0.7, 0, 0.84, 0);
export const BACK_OUT = Easing.bezier(0.34, 1.35, 0.64, 1);

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
/** eased progress of t through [start, start+dur] */
export const prog = (t: number, start: number, dur: number, ease: (x: number) => number = EXPO_OUT) =>
  ease(clamp01((t - start) / dur));

/** current time in seconds (fractional under motion-blur sub-frame sampling) */
export const useTime = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};

/** deterministic pseudo-random */
export const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** A line of text that rises out of a mask. */
export const MaskLine: React.FC<{
  t: number; tin: number; tout?: number; dur?: number; outDur?: number; children: React.ReactNode;
  style?: React.CSSProperties; align?: 'center' | 'left';
}> = ({ t, tin, tout, dur = 0.7, outDur = 0.4, children, style, align = 'center' }) => {
  const pin = prog(t, tin, dur, EXPO_OUT);
  const pout = tout !== undefined ? prog(t, tout, outDur, EXPO_IN) : 0;
  const y = (1 - pin) * 115 - pout * 115;
  const rot = (1 - pin) * 4;
  return (
    <div style={{ overflow: 'hidden', padding: '0.08em 0.06em 0.16em', margin: '-0.08em -0.06em -0.16em', textAlign: align }}>
      <div style={{ transform: `translateY(${y}%) rotate(${rot}deg)`, transformOrigin: 'left bottom', ...style }}>{children}</div>
    </div>
  );
};

/** Words that rise individually out of masks, staggered. */
export const MaskWords: React.FC<{
  t: number; tin: number; tout?: number; text: string; stagger?: number; dur?: number;
  style?: React.CSSProperties; wordStyle?: (i: number, w: string) => React.CSSProperties;
  justify?: 'center' | 'flex-start';
}> = ({ t, tin, tout, text, stagger = 0.06, dur = 0.7, style, wordStyle, justify = 'center' }) => {
  const words = text.split(' ');
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: justify, columnGap: '0.24em', ...style }}>
      {words.map((w, i) => {
        const pin = prog(t, tin + i * stagger, dur, EXPO_OUT);
        const pout = tout !== undefined ? prog(t, tout + i * stagger * 0.5, 0.4, EXPO_IN) : 0;
        const y = (1 - pin) * 115 - pout * 115;
        return (
          <span key={i} style={{ display: 'inline-block', overflow: 'hidden', padding: '0.08em 0.04em 0.16em', margin: '-0.08em -0.04em -0.16em' }}>
            <span style={{ display: 'inline-block', transform: `translateY(${y}%)`, ...(wordStyle ? wordStyle(i, w) : {}) }}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

export const Abs: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ position: 'absolute', ...style }}>{children}</div>
);

/** Key-word emphasis: a tint bar sweeps in behind the word while it turns accent blue. */
export const Highlight: React.FC<{ p: number; children: React.ReactNode; from?: string; to?: string; bar?: string }> = ({
  p, children, from = '#0B1F3A', to = '#2F6FDE', bar = '#DCE7FB',
}) => {
  const mix = (a: string, b: string) => {
    const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
    const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
    return `rgb(${pa.map((v, k) => Math.round(v + (pb[k] - v) * p)).join(',')})`;
  };
  return (
    <span style={{ position: 'relative', display: 'inline-block', color: mix(from, to), isolation: 'isolate' }}>
      <span style={{ position: 'absolute', left: '-0.06em', right: '-0.06em', bottom: '0.1em', height: '0.34em', background: bar,
        borderRadius: '0.08em', transform: `scaleX(${p})`, transformOrigin: 'left', zIndex: -1 }} />
      {children}
    </span>
  );
};
