import React from 'react';
import {Composition} from 'remotion';
import {HEIGHT, WIDTH} from './shared/WeinPaperKit';
import {FPS_60} from './shared/fps60';
import {
  SAMPLE_DURATION_FRAMES,
  SampleEpisode,
} from './compositions/SampleEpisode';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SampleEpisode"
      component={SampleEpisode}
      durationInFrames={SAMPLE_DURATION_FRAMES}
      fps={FPS_60}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{
        brandHandle: '@your.handle',
      }}
    />
  );
};
