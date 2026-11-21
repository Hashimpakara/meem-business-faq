import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { C, useTime } from './lib';
import { Hook } from './scenes/Hook';
import { Services } from './scenes/Services';
import { Solution } from './scenes/Solution';
import { Trust } from './scenes/Trust';
import { Cta } from './scenes/Cta';

const useFont = () => {
  const [handle] = useState(() => delayRender('font'));
  useEffect(() => {
    const f = new FontFace('DM Sans', `url(${staticFile('DMSans-latin.woff2')}) format('woff2')`, { weight: '100 1000' });
    f.load().then((loaded) => { (document.fonts as any).add(loaded); continueRender(handle); });
  }, [handle]);
};

const Background: React.FC = () => {
  const t = useTime();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <AbsoluteFill style={{
        backgroundImage: 'radial-gradient(rgba(11,31,58,0.075) 1.6px, transparent 1.8px)',
        backgroundSize: '44px 44px', backgroundPosition: `22px ${(-t * 16) % 44}px`,
        maskImage: 'radial-gradient(ellipse 75% 60% at 50% 45%, transparent 30%, black 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 75% 60% at 50% 45%, transparent 30%, black 100%)',
      }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 42%, rgba(255,255,255,0.85), rgba(255,255,255,0) 70%)' }} />
    </AbsoluteFill>
  );
};

const Scenes: React.FC = () => {
  const t = useTime();
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Background />
      <Services t={t} />
      <Hook t={t} />
      <Solution t={t} />
      <Trust t={t} />
      <Cta t={t} />
    </AbsoluteFill>
  );
};

const Grain: React.FC = () => {
  const frame = Math.floor(useCurrentFrame());
  return (
    <AbsoluteFill style={{ mixBlendMode: 'soft-light', opacity: 0.35, pointerEvents: 'none' }}>
      <svg width="1080" height="1920">
        <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 24} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="1080" height="1920" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Main: React.FC<{ blur: boolean }> = ({ blur }) => {
  useFont();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {blur ? (
        <CameraMotionBlur shutterAngle={200} samples={7}><Scenes /></CameraMotionBlur>
      ) : <Scenes />}
      <Grain />
    </AbsoluteFill>
  );
};
