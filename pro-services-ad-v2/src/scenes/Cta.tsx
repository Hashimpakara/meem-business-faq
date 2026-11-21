import React from 'react';
import { AbsoluteFill, interpolateColors } from 'remotion';
import cues from '../cues.json';
import { Abs, BACK_OUT, C, EXPO_IN_OUT, EXPO_OUT, FONT, MaskLine, clamp01, lerp, prog } from '../lib';
import { Icon, WhatsAppGlyph } from '../icons';

const K = cues.cta;

const Word: React.FC<{ t: number; tin: number; children: React.ReactNode; color?: string }> = ({ t, tin, children, color }) => {
  const p = prog(t, tin, 0.65, EXPO_OUT);
  return (
    <span style={{ display: 'inline-block', overflow: 'hidden', padding: '0.06em 0.04em 0.16em', margin: '-0.06em -0.04em -0.16em', verticalAlign: 'top' }}>
      <span style={{ display: 'inline-block', transform: `translateY(${(1 - p) * 115}%) rotate(${(1 - p) * 6}deg)`, transformOrigin: 'left bottom', color }}>{children}</span>
    </span>
  );
};

export const Cta: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.start - 0.05) return null;

  const settle = 1 + 0.018 * (t >= K.final ? 1 - prog(t, K.final, 0.6, EXPO_OUT) : 0);
  const cam = 1 + Math.min(1, (t - K.start) / 8) * 0.025;

  // typing bubble → pill morph
  const bubbleIn = prog(t, K.typing, 0.5, BACK_OUT);
  const morph = prog(t, K.pill - 0.1, 0.55, EXPO_IN_OUT);
  const w = lerp(190, 880, morph);
  const h = lerp(110, 164, morph);
  const bg = interpolateColors(morph, [0, 1], [C.paper, C.navy]);
  const cardIn = prog(t, K.card, 0.8, EXPO_OUT);

  return (
    <AbsoluteFill style={{ transform: `scale(${cam * settle})` }}>
      {/* headline */}
      <Abs style={{ left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 164, lineHeight: 1.0, letterSpacing: '-0.045em', color: C.navy }}>
        <div><Word t={t} tin={K.words[0]}>Need</Word>{' '}<Word t={t} tin={K.words[1]} color={C.accent}>PRO</Word></div>
        <div><Word t={t} tin={K.words[2]}>support?</Word></div>
      </Abs>

      {/* bubble / pill */}
      {t > K.typing - 0.05 && (
        <Abs style={{ left: 540 - w / 2, top: 790 - h / 2 + 10, width: w, height: h, borderRadius: h / 2, background: bg,
          transform: `scale(${bubbleIn})`, boxShadow: `0 ${lerp(20, 40, morph)}px ${lerp(40, 80, morph)}px -24px rgba(11,31,58,${lerp(0.22, 0.45, morph)})`,
          border: morph < 0.5 ? `2px solid ${C.line}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
          {/* typing dots */}
          {morph < 0.6 && [0, 1, 2].map((k) => {
            const b = Math.max(0, Math.sin((t - K.typing) * 9 - k * 0.9));
            return <div key={k} style={{ width: 20, height: 20, borderRadius: 10, background: C.muted, transform: `translateY(${-b * 12}px)`, opacity: 1 - morph * 1.8 }} />;
          })}
          {morph > 0.4 && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22,
              fontFamily: FONT, fontWeight: 700, fontSize: 66, letterSpacing: '-0.02em', color: '#fff', opacity: clamp01((morph - 0.4) * 3) }}>
              <div style={{ transform: `scale(${prog(t, K.pill + 0.15, 0.5, BACK_OUT)})` }}><WhatsAppGlyph size={70} bg="#fff" fg={C.navy} /></div>
              <MaskLine t={t} tin={K.pill + 0.1} align="left">WhatsApp us today</MaskLine>
            </div>
          )}
          {/* attention ring */}
          {[K.pill + 1.2, K.pill + 2.95, K.final + 0.05].map((rt, k) => {
            const rp = prog(t, rt, 1.2, EXPO_OUT);
            if (t < rt || rp >= 1) return null;
            return <div key={k} style={{ position: 'absolute', inset: 0, borderRadius: h / 2, border: `3px solid ${C.navy}`, transform: `scale(${1 + rp * 0.12}, ${1 + rp * 0.5})`, opacity: (1 - rp) * 0.5 }} />;
          })}
        </Abs>
      )}

      {/* contact card */}
      {t > K.card - 0.05 && (
        <Abs style={{ left: 90, right: 90, top: 990, height: 450, borderRadius: 44, background: C.paper, border: `2px solid ${C.line}`,
          boxShadow: '0 50px 100px -40px rgba(11,31,58,0.30)', transform: `translateY(${(1 - cardIn) * 160}px)`, opacity: clamp01(cardIn * 2.5),
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT }}>
          <div style={{ fontWeight: 700, fontSize: 56, letterSpacing: '-0.02em', color: C.navy }}>
            <MaskLine t={t} tin={K.rows[0]}>Meem Business Services</MaskLine>
          </div>
          <div style={{ width: 560 * prog(t, K.rows[0] + 0.15, 0.7, EXPO_OUT), height: 2, background: C.line, margin: '30px 0 28px' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, fontWeight: 700, fontSize: 74, color: C.navy, letterSpacing: '-0.01em' }}>
            <div style={{ transform: `scale(${prog(t, K.rows[1], 0.55, BACK_OUT)})` }}><WhatsAppGlyph size={74} /></div>
            <MaskLine t={t} tin={K.rows[1] + 0.05} align="left">+974 7178 1944</MaskLine>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 24, fontWeight: 500, fontSize: 48, color: C.grey }}>
            <Icon name="globe" size={46} color={C.grey} p={prog(t, K.rows[2], 0.8)} stroke={2.6} />
            <MaskLine t={t} tin={K.rows[2] + 0.05} align="left">meembusiness.com</MaskLine>
          </div>
        </Abs>
      )}
    </AbsoluteFill>
  );
};
