import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {
  ClosingQuestionCard,
  ConceptLabel,
  CoverTitle,
  PALETTE,
  PaperBackdrop,
  Stickman,
  WeinHandleBadge,
  WeinSubtitle,
  type SubtitleCue,
} from '../shared/WeinPaperKit';
import {
  interpolateSec,
  sec,
  useTime,
} from '../shared/fps60';

export const SAMPLE_DURATION_SEC = 8;
export const SAMPLE_DURATION_FRAMES = sec(SAMPLE_DURATION_SEC);

const SAMPLE_SUBTITLES: SubtitleCue[] = [
  {startSec: 0.2, endSec: 3.6, text: 'Stickman & papercut diorama,', highlight: 'papercut'},
  {startSec: 3.8, endSec: 7.4, text: 'rendered natively at smooth 60 fps.', highlight: '60 fps'},
];

export const SampleEpisode: React.FC<{brandHandle?: string}> = ({
  brandHandle = '@your.handle',
}) => {
  const {t} = useTime();

  // Smooth 60fps walk across sidewalk (seconds-based, works identically at any fps)
  const walkX = interpolateSec(t, [0.2, 3.8], [260, 560], Easing.inOut(Easing.quad));
  const isDoneWalking = t >= 3.8;

  return (
    <PaperBackdrop variant="cream">
      {/* Main Stage */}
      <AbsoluteFill>
        {/* Warm Sidewalk Strip */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 1210,
            height: 170,
            background: '#DDD0B8',
            borderTop: `6px solid ${PALETTE.charcoal}`,
          }}
        />

        {/* Animated Stickman */}
        <div
          style={{
            position: 'absolute',
            left: walkX - 95,
            top: 840,
          }}
        >
          <Stickman
            size={210}
            expr={isDoneWalking ? 'happy' : 'curious'}
            pose={isDoneWalking ? 'pointUp' : 'walk'}
            walkCycle={t * 11}
            showSparks={isDoneWalking}
          />
        </div>

        {/* Concept Pill Popping at 4.0s */}
        <div style={{position: 'absolute', left: 315, top: 615}}>
          <ConceptLabel
            text="60 FPS NATIVE"
            at={sec(4.0)}
            bg={PALETTE.lime}
            color={PALETTE.white}
            fontSize={34}
          />
        </div>
      </AbsoluteFill>

      {/* Frame-0 Cover Title */}
      <CoverTitle
        title="SMOOTH 60 FPS!"
        subtitle="Stickman & papercut starter template"
        accentColor={PALETTE.lime}
        hideAfterFrame={sec(5.2)}
      />

      {/* Closing Prompt Card */}
      <ClosingQuestionCard
        question={`Ready to build your next short? Follow ${brandHandle}`}
        at={sec(5.3)}
        accentColor={PALETTE.lime}
      />

      {/* Handle Watermark */}
      <WeinHandleBadge prominentAtFrame={sec(5.3)} />

      {/* Native 2-Line Subtitles */}
      <WeinSubtitle cues={SAMPLE_SUBTITLES} accentColor={PALETTE.limeBright} />
    </PaperBackdrop>
  );
};
