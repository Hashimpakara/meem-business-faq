import React from 'react';
import { AbsoluteFill } from 'remotion';
import cues from '../cues.json';
import { Abs, BACK_OUT, C, EXPO_IN, EXPO_IN_OUT, EXPO_OUT, FONT, IN_OUT, MaskLine, clamp01, lerp, prog, rand } from '../lib';
import { Icon } from '../icons';

const S = cues.services;
const ITEMS: [string, string[]][] = [
  ['cert', ['CR & trade license', 'renewals']],
  ['card', ['Computer cards']],
  ['qid', ['QIDs']],
  ['clip', ['Labour approvals']],
];
const PITCH = 196; // ghost-page row pitch
const ROW_H = 170; // ghost-page row height
const HEIGHTS = [262, 196, 196, 196];
const GAP = 26;
const TOPS = HEIGHTS.map((_, i) => HEIGHTS.slice(0, i).reduce((a, b) => a + b + GAP, 0));
const TOTAL = TOPS[3] + HEIGHTS[3];
const stackH = (k: number) => {
  const i = Math.floor(k), f = k - i;
  const h = (n: number) => (n <= 0 ? 0 : TOPS[n - 1] + HEIGHTS[n - 1]);
  return i >= 4 ? TOTAL : lerp(h(i), h(i + 1), f);
};

const Check: React.FC<{ p: number; size?: number }> = ({ p, size = 68 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flex: 'none' }}>
    <circle cx="12" cy="12" r="11" fill="none" stroke="#CDD5E1" strokeWidth="1.4" />
    <circle cx="12" cy="12" r="11.3" fill={C.navy} style={{ transform: `scale(${BACK_OUT(clamp01(p * 1.6))})`, transformOrigin: '12px 12px' }} />
    <path d="M7 12.4l3.3 3.3L17 9" fill="none" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01((p - 0.25) / 0.75)} />
  </svg>
);

/** Static skeleton page used for the pulled-back "wall of paperwork". */
const GhostPage: React.FC<{ seed: number; t: number }> = ({ seed, t }) => (
  <div style={{ width: 1080, height: 1920, background: C.paper, borderRadius: 60, padding: '420px 110px 0', boxShadow: '0 80px 160px -60px rgba(11,31,58,0.35)' }}>
    <div style={{ width: 860, height: 8, borderRadius: 4, background: C.tint, marginBottom: 90 }} />
    {[0, 1, 2, 3].map((r) => {
      const icon = ['cert', 'card', 'qid', 'clip', 'doc', 'passport'][Math.floor(rand(seed * 7 + r) * 6)];
      return (
        <div key={r} style={{ height: ROW_H, marginBottom: PITCH - ROW_H, borderRadius: 32, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', padding: '0 40px 0 28px' }}>
          <div style={{ width: 116, height: 116, borderRadius: 30, background: C.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={icon} size={68} color={C.navy} />
          </div>
          <div style={{ flex: 1, paddingLeft: 34 }}>
            <div style={{ width: 200 + rand(seed + r * 3) * 260, height: 22, borderRadius: 11, background: '#D5DCE6' }} />
          </div>
          <Check p={0} />
        </div>
      );
    })}
  </div>
);

export const Services: React.FC<{ t: number }> = ({ t }) => {
  if (t < cues.hook.end - 0.02 || t > S.end + 0.05) return null;

  const pull = prog(t, S.pullback, 1.25, EXPO_IN_OUT);
  const collapse = prog(t, S.collapse, 0.5, EXPO_IN);
  const worldScale = lerp(1, 0.36, pull) * lerp(1, 0, collapse);
  const worldRot = lerp(0, -6, pull) + collapse * 30;
  const pageRadius = lerp(0, 60, pull);

  // feed: list re-centres as items arrive
  const arrived = S.rows.reduce((acc, r) => acc + prog(t, r - 0.05, 0.75, EXPO_OUT), 0);
  const listTop = 960 - TOTAL / 2 + (TOTAL - stackH(arrived)) / 2;
  const bar = S.rows.reduce((acc, r) => acc + prog(t, r + S.checkDelay, 0.6, EXPO_OUT), 0) / 4;

  const ghosts: [number, number][] = [];
  for (let gx = -2; gx <= 2; gx++) for (let gy = -1; gy <= 1; gy++) if (gx || gy) ghosts.push([gx, gy]);

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${worldScale}) rotate(${worldRot}deg)` }}>
        {/* wall of other pages */}
        {pull > 0.001 && ghosts.map(([gx, gy], i) => {
          const d = Math.hypot(gx, gy);
          const appear = prog(t, S.pullback + 0.15 + d * 0.12, 0.8, EXPO_OUT);
          const drift = Math.sin(t * 1.3 + i) * 30;
          return (
            <div key={i} style={{ position: 'absolute', left: gx * 1220, top: gy * 2080 + drift,
              transform: `scale(${lerp(0.8, 1, appear)}) rotate(${(rand(i) - 0.5) * 8}deg)`, opacity: appear }}>
              <GhostPage seed={i + 1} t={t} />
            </div>
          );
        })}

        {/* the live page */}
        <div style={{ position: 'absolute', inset: 0, background: C.paper, borderRadius: pageRadius, overflow: 'hidden',
          boxShadow: pull > 0 ? '0 80px 160px -60px rgba(11,31,58,0.45)' : undefined }}>
          {/* progress rail */}
          <Abs style={{ left: 100, right: 100, top: 400, height: 8, borderRadius: 4, background: C.tint, opacity: prog(t, S.rows[0] - 0.2, 0.5) }}>
            <div style={{ width: `${bar * 100}%`, height: '100%', borderRadius: 4, background: C.accent }} />
          </Abs>
          <Abs style={{ left: 100, right: 100, top: listTop }}>
            {ITEMS.map(([icon, label], i) => {
              const tin = S.rows[i];
              const pin = prog(t, tin, 0.8, EXPO_OUT);
              const chk = prog(t, tin + S.checkDelay, 0.5, IN_OUT);
              if (t < tin - 0.05) return null;
              return (
                <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: TOPS[i], height: HEIGHTS[i],
                  transform: `translateY(${(1 - pin) * 140}px) scale(${lerp(0.94, 1, pin)})`, opacity: clamp01(pin * 2.5),
                  background: C.paper, borderRadius: 32, border: `2px solid ${C.line}`,
                  boxShadow: `0 ${lerp(40, 18, pin)}px ${lerp(80, 40, pin)}px -24px rgba(11,31,58,${lerp(0.25, 0.1, pin)})`,
                  display: 'flex', alignItems: 'center', padding: '0 34px 0 26px' }}>
                  <div style={{ width: 120, height: 120, borderRadius: 32, background: C.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none',
                    transform: `scale(${prog(t, tin, 0.6, BACK_OUT)})` }}>
                    <Icon name={icon} size={68} color={C.navy} p={prog(t, tin + 0.05, 0.9, IN_OUT)} />
                  </div>
                  <div style={{ flex: 1, paddingLeft: 32, fontFamily: FONT, fontWeight: 700, fontSize: 62, lineHeight: 1.08, letterSpacing: '-0.025em', color: C.navy }}>
                    {label.map((ln, k) => <MaskLine key={k} t={t} tin={tin + 0.08 + k * 0.08} align="left">{ln}</MaskLine>)}
                  </div>
                  <Check p={chk} />
                </div>
              );
            })}
          </Abs>
        </div>
      </div>

      {/* the dot that everything collapses into */}
      {t > S.collapse + 0.2 && (
        <div style={{ position: 'absolute', left: 540 - 22, top: 960 - 22, width: 44, height: 44, borderRadius: 22, background: C.accent,
          transform: `scale(${prog(t, S.collapse + 0.25, 0.3, BACK_OUT)})` }} />
      )}
    </AbsoluteFill>
  );
};
