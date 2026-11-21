import React from 'react';
import { AbsoluteFill, interpolateColors } from 'remotion';
import cues from '../cues.json';
import { Abs, BACK_OUT, C, EXPO_IN, EXPO_IN_OUT, EXPO_OUT, FONT, IN_OUT, MaskLine, clamp01, lerp, prog } from '../lib';
import { Icon } from '../icons';

const S = cues.solution;
const NODE_X = 220;
const NODE_Y = [800, 1090, 1380];
const NODE_R = 75;
const STEPS: [string, string[]][] = [['doc', ['Document', 'preparation']], ['gov', ['Government', 'applications']], ['follow', ['Regular', 'follow-ups']]];

const Brand: React.FC<{ t: number; color: string; sub: string; bar: string; morph: number }> = ({ t, color, sub, bar, morph }) => (
  <Abs style={{ left: 0, right: 0, top: 960 - 170, height: 340, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    transform: `translateY(${lerp(0, 400 - 960, morph)}px) scale(${lerp(1, 0.62, morph)})`, fontFamily: FONT, color }}>
    <div style={{ fontWeight: 700, fontSize: 190, lineHeight: 1, letterSpacing: '-0.045em' }}>
      <MaskLine t={t} tin={S.brand + 0.05} dur={0.8}>Meem</MaskLine>
    </div>
    <div style={{ fontWeight: 500, fontSize: 80, letterSpacing: '-0.02em', color: sub, marginTop: 10 }}>
      <MaskLine t={t} tin={S.brand + 0.2} dur={0.8}>Business Services</MaskLine>
    </div>
    <div style={{ width: 150 * prog(t, S.brand + 0.45, 0.8), height: 8, borderRadius: 4, background: bar, marginTop: 34 }} />
  </Abs>
);

export const Solution: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.wipe - 0.02 || t > S.end + 0.05) return null;

  const expand = prog(t, S.wipe, 0.6, EXPO_IN_OUT);
  const contract = prog(t, S.contract, 0.7, EXPO_IN_OUT);
  const r = lerp(22, 1250, expand) * (1 - contract) + NODE_R * contract;
  const cx = lerp(540, NODE_X, contract);
  const cy = lerp(960, NODE_Y[0], contract);
  const circleColor = interpolateColors(expand, [0, 0.6], [C.accent, C.navy]);
  const morph = prog(t, S.contract, 0.8, EXPO_IN_OUT);

  const exit = prog(t, S.exit, 0.6, EXPO_IN);
  const camY = -exit * 2300;
  const drift = (t - S.contract) * 6;

  return (
    <AbsoluteFill style={{ transform: `translateY(${camY}px)` }}>
      {/* steps */}
      <AbsoluteFill style={{ transform: `translateY(${-Math.max(0, drift)}px)` }}>
        {/* connector lines */}
        {[0, 1].map((i) => {
          const y0 = NODE_Y[i] + NODE_R, y1 = NODE_Y[i + 1] - NODE_R;
          const p = prog(t, S.lines[i], 0.5, IN_OUT);
          if (t < S.lines[i] - 0.3) return null;
          return (
            <React.Fragment key={i}>
              <Abs style={{ left: NODE_X - 2, top: y0, width: 4, height: y1 - y0, borderRadius: 2, background: '#D6DFEE' }} />
              <Abs style={{ left: NODE_X - 2, top: y0, width: 4, height: (y1 - y0) * p, borderRadius: 2, background: C.accent }} />
              {p > 0 && p < 1 && <Abs style={{ left: NODE_X - 10, top: y0 + (y1 - y0) * p - 10, width: 20, height: 20, borderRadius: 10, background: C.accent, boxShadow: `0 0 0 8px rgba(47,111,222,0.18)` }} />}
            </React.Fragment>
          );
        })}
        {STEPS.map(([icon, label], i) => {
          const tn = S.nodes[i];
          if (t < tn - 0.3) return null;
          const y = NODE_Y[i];
          const pop = i === 0 ? 1 : prog(t, tn - 0.05, 0.6, BACK_OUT);
          const fill = i === 0 ? 1 : prog(t, tn + 0.05, 0.45, EXPO_OUT);
          const draw = prog(t, i === 0 ? S.contract + 0.55 : tn + 0.1, 0.9, IN_OUT);
          const spin = i === 2 ? prog(t, tn + 0.9, 1.1, IN_OUT) * 360 : 0;
          const done = i < 2 ? prog(t, S.nodes[i + 1] + 0.15, 0.5, BACK_OUT) : 0;
          const landed = i === 0 ? contract >= 1 : true;
          return (
            <React.Fragment key={i}>
              {landed && (
                <Abs style={{ left: NODE_X - NODE_R, top: y - NODE_R, width: NODE_R * 2, height: NODE_R * 2, borderRadius: NODE_R,
                  background: C.paper, border: `2px solid ${C.line}`, transform: `scale(${pop})`,
                  boxShadow: '0 30px 60px -24px rgba(11,31,58,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ position: 'absolute', inset: -2, borderRadius: NODE_R, background: C.navy, transform: `scale(${fill})` }} />
                  <div style={{ position: 'relative', transform: `rotate(${spin}deg)` }}>
                    <Icon name={icon} size={76} color="#fff" p={draw} />
                  </div>
                  {done > 0 && (
                    <div style={{ position: 'absolute', right: -8, top: -8, width: 50, height: 50, borderRadius: 25, background: C.accent,
                      border: `4px solid ${C.bg}`, transform: `scale(${done})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                  )}
                </Abs>
              )}
              <Abs style={{ left: NODE_X + NODE_R + 40, top: y - 104, fontFamily: FONT }}>
                <div style={{ fontWeight: 500, fontSize: 30, letterSpacing: '0.08em', color: C.muted }}>
                  <MaskLine t={t} tin={(i === 0 ? S.nodes[0] : tn) + 0.05} align="left">{`0${i + 1}`}</MaskLine>
                </div>
                <div style={{ fontWeight: 700, fontSize: 70, lineHeight: 1.02, letterSpacing: '-0.03em', color: C.navy, marginTop: 2, whiteSpace: 'nowrap' }}>
                  {label.map((ln, k) => <MaskLine key={k} t={t} tin={(i === 0 ? S.nodes[0] : tn) + 0.12 + k * 0.07} align="left">{ln}</MaskLine>)}
                </div>
              </Abs>
            </React.Fragment>
          );
        })}
      </AbsoluteFill>

      {/* navy copy of the brand (revealed as the circle contracts) */}
      {t > S.contract && <Brand t={t} color={C.navy} sub={C.ink} bar={C.accent} morph={morph} />}

      {/* the circle: dot → full-bleed brand field → node 01 */}
      {contract < 1 && (
        <div style={{ position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: '50%', overflow: 'hidden', background: circleColor }}>
          <div style={{ position: 'absolute', left: -(cx - r), top: -(cy - r), width: 1080, height: 1920 }}>
            {[0, 1, 2].map((k) => {
              const rp = prog(t, S.wipe + 0.35 + k * 0.4, 1.6, EXPO_OUT);
              return <div key={k} style={{ position: 'absolute', left: 540 - 600, top: 960 - 600, width: 1200, height: 1200, borderRadius: 600,
                border: '2px solid rgba(255,255,255,0.10)', transform: `scale(${lerp(0.15, 1.4, rp)})`, opacity: 1 - rp }} />;
            })}
            <Brand t={t} color="#FFFFFF" sub="rgba(255,255,255,0.78)" bar="#5B8DEF" morph={morph} />
            {/* icon draws inside the circle as it lands, so the match cut is seamless */}
            <div style={{ position: 'absolute', left: NODE_X - 38, top: NODE_Y[0] - 38, opacity: contract }}>
              <Icon name="doc" size={76} color="#fff" p={prog(t, S.contract + 0.55, 0.9, IN_OUT)} />
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
