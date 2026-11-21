import React from 'react';
import { Composition } from 'remotion';
import { Main } from './Main';

export const Root: React.FC = () => (
  <>
    <Composition id="MeemAd" component={Main} durationInFrames={1050} fps={30} width={1080} height={1920} defaultProps={{ blur: true }} />
    <Composition id="MeemAdPreview" component={Main} durationInFrames={1050} fps={30} width={1080} height={1920} defaultProps={{ blur: false }} />
  </>
);
