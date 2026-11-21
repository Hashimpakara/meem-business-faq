import React from 'react';
import { AbsoluteFill, interpolateColors } from 'remotion';
import cues from '../cues.json';
import { Abs, BACK_OUT, C, EXPO_IN, EXPO_IN_OUT, EXPO_OUT, FONT, Highlight, IN_OUT, MaskLine, clamp01, lerp, prog } from '../lib';
import { Icon } from '../icons';

const H = cues.hook;

const Skeleton: React.FC<{ w: number; color?: string; h?: number; mt?: number }> = ({ w, color = '#E3E8F0', h = 12, mt = 14 }) => (
  <div style={{ width: w, height: h, borderRadius: h / 2, background: color, marginTop: mt }} />
);

/** Flat document card used across the hook. */
export const DocCard: React.FC<{ kind: 'cert' | 'passport' | 'qid' | 'form'; scale?: number; style?: React.CSSProperties; draw?: number }> = ({
  kind, scale = 1, style, draw = 1,
}) => {
  const shadow = '0 40px 80px -30px rgba(11,31,58,0.35), 0 6px 16px -6px rgba(11,31,58,0.12)';
  if (kind === 'passport') {
    return (
      <div style={{ width: 200 * scale, height: 280 * scale, borderRadius: 18 * scale, background: C.navy2, boxShadow: shadow,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...style }}>
        <Icon name="globe" size={96 * scale} color="#C9D6EE" p={draw} stroke={1.6} />
        <div style={{ width: 90 * scale, height: 8 * scale, borderRadius: 4 * scale, background: 'rgba(201,214,238,0.5)', marginTop: 26 * scale }} />
        <div style={{ width: 60 * scale, height: 8 * scale, borderRadius: 4 * scale, background: 'rgba(201,214,238,0.3)', marginTop: 12 * scale }} />
      </div>
    );
  }
  if (kind === 'qid') {
    return (
      <div style={{ width: 310 * scale, height: 196 * scale, borderRadius: 20 * scale, background: C.paper, boxShadow: shadow,
        display: 'flex', alignItems: 'center', padding: `0 ${26 * scale}px`, gap: 22 * scale, ...style }}>
        <div style={{ width: 86 * scale, height: 104 * scale, borderRadius: 14 * scale, background: C.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="qid" size={64 * scale} color={C.navy} p={draw} />
        </div>
        <div>
          <Skeleton w={140 * scale} h={12 * scale} mt={0} color="#CBD5E3" />
          <Skeleton w={110 * scale} h={10 * scale} mt={16 * scale} />
          <Skeleton w={150 * scale} h={10 * scale} mt={12 * scale} />
        </div>
      </div>
    );
  }
  return (
    <div style={{ width: 240 * scale, height: 310 * scale, borderRadius: 20 * scale, background: C.paper, boxShadow: shadow,
      padding: 28 * scale, ...style }}>
      <div style={{ width: 70 * scale, height: 70 * scale, borderRadius: 18 * scale, background: C.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={kind === 'cert' ? 'cert' : 'doc'} size={46 * scale} color={C.navy} p={draw} />
      </div>
      <Skeleton w={150 * scale} h={14 * scale} mt={26 * scale} color="#CBD5E3" />
      <Skeleton w={180 * scale} h={10 * scale} mt={18 * scale} />
      <Skeleton w={160 * scale} h={10 * scale} mt={12 * scale} />
      <Skeleton w={120 * scale} h={10 * scale} mt={12 * scale} />
      {kind === 'cert' ? (
        <div style={{ position: 'absolute', right: 26 * scale, bottom: 26 * scale, width: 46 * scale, height: 46 * scale, borderRadius: 23 * scale, border: `${3 * scale}px solid ${C.accent}`, opacity: 0.7 }} />
      ) : null}
    </div>
  );
};

const headline: React.CSSProperties = { fontFamily: FONT, fontWeight: 700, fontSize: 112, lineHeight: 1.04, letterSpacing: '-0.035em', color: C.navy };

// Floating document field for Q3 (x, y, z, rotZ, kind, scale)
const FIELD: [number, number, number, number, 'cert' | 'passport' | 'qid' | 'form', number][] = [
  [170, 430, -300, -12, 'cert', 1], [905, 400, -500, 10, 'passport', 1], [540, 290, -950, 4, 'form', 1],
  [90, 800, 120, 8, 'qid', 1], [1000, 780, 60, -9, 'form', 1], [320, 610, -760, 6, 'qid', 0.9],
  [770, 600, -680, -5, 'cert', 1], [210, 1460, -220, 9, 'form', 1], [880, 1480, -320, -11, 'qid', 1],
  [540, 1660, -860, -3, 'passport', 1], [40, 1170, -420, -14, 'cert', 1], [1050, 1150, -380, 12, 'qid', 0.9],
  [430, 1800, 160, 7, 'cert', 1], [720, 170, 90, -8, 'qid', 1], [650, 480, -1150, 15, 'form', 1], [370, 250, -1050, -10, 'passport', 1],
];

export const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > H.end + 0.1) return null;

  // ---------- Q1 ----------
  const q1In = prog(t, -0.25, 1.0, EXPO_OUT);
  const whip = prog(t, H.q2 - 0.05, 0.38, EXPO_IN); // Q1 leaves left
  const q1X = -whip * 1350;
  const ring = prog(t, 0.1, 1.5, IN_OUT);

  // ---------- Q2 ----------
  const q2In = prog(t, H.q2 - 0.05, 0.6, EXPO_OUT);
  const q2X = (1 - q2In) * 1350;
  const push = prog(t, H.q3 - 0.05, 0.45, EXPO_IN); // Q2 pushes through camera
  const q2Scale = 1 + push * 1.6;
  const q2Op = 1 - clamp01((t - H.q3 + 0.05) / 0.35);

  // ---------- Q3 ----------
  const q3 = t >= H.q3 - 0.2;
  const fieldIn = prog(t, H.q3 - 0.1, 1.1, EXPO_OUT);
  const chaos = Math.max(0, t - H.chaos);
  const fly = prog(t, H.fly, 0.5, EXPO_IN_OUT);
  const textOut = prog(t, H.fly, 0.35, EXPO_IN);
  const marker = prog(t, 4.45, 0.5, EXPO_OUT);
  const camQ3 = 1 + (t - H.q3) * 0.012;

  return (
    <AbsoluteFill>
      {/* Q1 */}
      {t < H.q2 + 0.45 && (
        <AbsoluteFill style={{ transform: `translateX(${q1X}px) scale(${1 + t * 0.015})` }}>
          <Abs style={{ left: 0, right: 0, top: 330, height: 520, perspective: 1400, display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', transform: `translateY(${(1 - q1In) * 380}px) rotateX(${(1 - q1In) * 40}deg) rotateZ(${lerp(-12, -4, q1In)}deg)`, opacity: clamp01(q1In * 3) }}>
              <DocCard kind="cert" scale={1.45} draw={prog(t, 0.0, 1.0, IN_OUT)} />
              {/* deadline badge */}
              <div style={{ position: 'absolute', right: -60, top: -50, width: 150, height: 150, borderRadius: 75, background: C.navy,
                boxShadow: '0 24px 50px -18px rgba(11,31,58,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                transform: `scale(${prog(t, 0.25, 0.6, BACK_OUT)}) rotate(4deg)` }}>
                <svg width="150" height="150" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
                  <circle cx="75" cy="75" r="64" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="6" />
                  <circle cx="75" cy="75" r="64" fill="none" stroke={C.accent} strokeWidth="6" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring * 0.82} />
                </svg>
                <Icon name="calendar" size={66} color="#fff" p={prog(t, 0.35, 0.8, IN_OUT)} />
              </div>
            </div>
          </Abs>
          <Abs style={{ left: 0, right: 0, top: 950, ...headline }}>
            <div style={{ fontSize: 164, lineHeight: 1.0 }}>
              <MaskLine t={t} tin={-0.2}><Highlight p={prog(t, 0.35, 0.6, EXPO_OUT)}>CR renewal</Highlight></MaskLine>
            </div>
            <div style={{ fontSize: 110, marginTop: 8 }}>
              <MaskLine t={t} tin={-0.1}>coming up?</MaskLine>
            </div>
          </Abs>
        </AbsoluteFill>
      )}

      {/* Q2 */}
      {t > H.q2 - 0.1 && t < H.q3 + 0.45 && (
        <AbsoluteFill style={{ transform: `translateX(${q2X}px) scale(${q2Scale})`, opacity: q2Op, transformOrigin: '50% 40%' }}>
          <Abs style={{ left: 0, right: 0, top: 330, height: 520 }}>
            {[-1, 0, 1].map((k, i) => {
              const p = prog(t, H.q2 + 0.05 + i * 0.13, 0.7, BACK_OUT);
              return (
                <div key={k} style={{ position: 'absolute', left: 540 - 130 + k * 170, top: 70,
                  transform: `translateY(${(1 - p) * 700}px) rotate(${lerp(k * 30, k * 13, p)}deg)`, transformOrigin: '50% 120%' }}>
                  <DocCard kind="passport" scale={1.3} draw={prog(t, H.q2 + 0.2 + i * 0.13, 0.8, IN_OUT)} />
                </div>
              );
            })}
          </Abs>
          <Abs style={{ left: 0, right: 0, top: 930, ...headline }}>
            <div style={{ fontSize: 164, lineHeight: 0.98 }}>
              <MaskLine t={t} tin={H.q2 + 0.06}>Employee</MaskLine>
              <MaskLine t={t} tin={H.q2 + 0.13}><Highlight p={prog(t, H.q2 + 0.45, 0.55, EXPO_OUT)}>visas</Highlight></MaskLine>
            </div>
            <div style={{ fontSize: 104, marginTop: 10 }}>
              <MaskLine t={t} tin={H.q2 + 0.2}>to process?</MaskLine>
            </div>
          </Abs>
        </AbsoluteFill>
      )}

      {/* Q3: the paperwork field */}
      {q3 && (
        <AbsoluteFill style={{ perspective: 1600, transform: `scale(${camQ3})` }}>
          {FIELD.map(([x, y, z, r, kind, s], i) => {
            const delay = (i % 8) * 0.06;
            const pin = prog(t, H.q3 - 0.1 + delay, 1.2, EXPO_OUT);
            const zz = lerp(-2600, z, pin) + chaos * chaos * 520 + chaos * 120;
            const sway = Math.sin(t * 0.9 + i * 1.7);
            const rx = Math.sin(t * 0.7 + i) * 14 + chaos * 40 * Math.sin(i);
            const ry = Math.cos(t * 0.6 + i * 2) * 16 + chaos * 50 * Math.cos(i);
            const blur = zz < -500 ? Math.min(5, (-zz - 500) / 160) : zz > 150 ? Math.min(8, (zz - 150) / 60) : 0;
            return (
              <div key={i} style={{ position: 'absolute', left: x, top: y + sway * 14, transformStyle: 'preserve-3d',
                transform: `translate(-50%,-50%) translateZ(${zz}px) rotateZ(${r + sway * 3 + chaos * 30 * Math.sin(i * 3)}deg) rotateX(${rx}deg) rotateY(${ry}deg)`,
                opacity: clamp01(pin * 2) * (1 - fly), filter: blur > 0.3 ? `blur(${blur.toFixed(2)}px)` : undefined }}>
                <DocCard kind={kind} scale={s} draw={pin} />
              </div>
            );
          })}
        </AbsoluteFill>
      )}
      {q3 && (
        <Abs style={{ left: 0, right: 0, top: 840, ...headline,
          transform: `scale(${1 + textOut * 0.5})`, opacity: 1 - textOut }}>
          <div style={{ position: 'absolute', inset: '-120px -60px', background: `radial-gradient(closest-side, ${C.bg} 62%, rgba(244,246,249,0))`, opacity: prog(t, H.q3, 0.6) }} />
          <div style={{ fontSize: 96 }}>
            <MaskLine t={t} tin={H.q3text}>Who’s handling your</MaskLine>
          </div>
          <div style={{ fontSize: 172, lineHeight: 1.0, marginTop: 6 }}>
            <MaskLine t={t} tin={H.q3text + 0.1}><Highlight p={marker}>PRO work?</Highlight></MaskLine>
          </div>
        </Abs>
      )}

      {/* Fly-through card: becomes the page of scene 2 */}
      {t > H.fly - 0.05 && (
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 1080, height: 1920, background: C.paper, borderRadius: lerp(120, 0, fly),
            boxShadow: '0 60px 120px -40px rgba(11,31,58,0.4)',
            transform: `translateY(${lerp(900, 0, fly)}px) scale(${lerp(0.22, 1, fly)}) rotate(${lerp(-14, 0, fly)}deg)`, opacity: clamp01((t - H.fly + 0.05) * 10) }} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
