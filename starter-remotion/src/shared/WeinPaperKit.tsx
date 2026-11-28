import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont as loadArchivoBlack} from '@remotion/google-fonts/ArchivoBlack';
import {loadFont as loadPlusJakarta} from '@remotion/google-fonts/PlusJakartaSans';
import {loadFont as loadFraunces} from '@remotion/google-fonts/Fraunces';

const archivo = loadArchivoBlack('normal', {weights: ['400'], subsets: ['latin']});
const jakarta = loadPlusJakarta('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});
const fraunces = loadFraunces('normal', {weights: ['700', '800', '900'], subsets: ['latin']});

export const FONT = {
  display: archivo.fontFamily,
  body: jakarta.fontFamily,
  serif: fraunces.fontFamily,
} as const;

export const PALETTE = {
  // Episode 1: Wi-Fi
  creamPaper: '#F5E5C8',
  creamEdge: '#E5CCA6',
  creamLight: '#FBF3E4',
  charcoal: '#241F1B',
  concrete: '#9C968C',
  concreteDark: '#787269',
  wood: '#B67B48',
  woodDark: '#8A562C',
  roof: '#B5532E',
  roofDark: '#7C351B',
  chairCoral: '#D66544',
  chairCoralDark: '#B34C30',
  lime: '#7EB92C',
  limeBright: '#96D43B',
  limeDark: '#5B8C1B',
  lampYellow: '#F4BE37',
  floorYellow: '#DFB15B',

  // Episode 2: Bulan
  nightTop: '#0C323E',
  nightMid: '#154B5B',
  nightDeep: '#08212A',
  moonYellow: '#F5C43D',
  moonGlow: '#FBE18A',
  buildingFar: '#274B58',
  buildingMid: '#1C3944',
  forestDark: '#1E4638',
  forestMid: '#2D5F49',
  forestLight: '#3F7A5B',
  busYellow: '#F5BC38',
  busYellowShade: '#D99C22',
  roadGray: '#5C6970',

  // Episode 3: Suara
  darkBlue: '#1D334A',
  mint: '#3EA882',
  mintLight: '#73CCA9',
  coral: '#D95A48',
  coralLight: '#F28B7A',
  skullPeach: '#EBC5A6',
  skullInner: '#E2AF8D',

  // Shared
  tape: '#DFC99B',
  white: '#FFFFFF',
  mutedText: '#5C5246',
} as const;

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

/**
 * Handmade cotton/construction paper backdrop with warm vignette & fine paper grain.
 */
export const PaperBackdrop: React.FC<{
  variant: 'cream' | 'night';
  children?: React.ReactNode;
}> = ({variant, children}) => {
  const isNight = variant === 'night';
  return (
    <AbsoluteFill
      style={{
        background: isNight
          ? `radial-gradient(ellipse 90% 80% at 50% 32%, ${PALETTE.nightMid} 0%, ${PALETTE.nightTop} 58%, ${PALETTE.nightDeep} 100%)`
          : `radial-gradient(ellipse 95% 85% at 48% 36%, ${PALETTE.creamLight} 0%, ${PALETTE.creamPaper} 58%, ${PALETTE.creamEdge} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Subtle paper-fiber texture pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: isNight ? 0.08 : 0.09,
          backgroundImage: isNight
            ? 'radial-gradient(rgba(255,248,225,0.7) 1.2px, transparent 1.2px), radial-gradient(rgba(0,0,0,0.5) 1px, transparent 1px)'
            : 'radial-gradient(rgba(110,78,42,0.55) 1.2px, transparent 1.2px), radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '26px 26px, 19px 19px',
          backgroundPosition: '0 0, 9px 11px',
          pointerEvents: 'none',
        }}
      />
      {/* Top-left paper craft key light */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isNight
            ? 'radial-gradient(circle at 75% 18%, rgba(245,196,61,0.12) 0%, transparent 48%)'
            : 'radial-gradient(circle at 18% 12%, rgba(255,252,240,0.42) 0%, transparent 55%)',
          pointerEvents: 'none',
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

/**
 * Subtle 15Hz stop-motion boil for paper titles/labels only.
 */
export const PaperBoil: React.FC<{
  seed?: string;
  amp?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({seed = 'b', amp = 1.2, children, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const divisor = Math.max(1, Math.round(fps / 15));
  const step = Math.floor(frame / divisor);
  const dx = (random(`${seed}x${step}`) - 0.5) * 2 * amp;
  const dy = (random(`${seed}y${step}`) - 0.5) * 2 * amp;
  return (
    <div style={{...style, translate: `${dx.toFixed(1)}px ${dy.toFixed(1)}px`}}>
      {children}
    </div>
  );
};

/**
 * Translucent craft masking tape strip.
 */
export const CraftTape: React.FC<{
  width?: number;
  height?: number;
  rotate?: string;
  style?: React.CSSProperties;
}> = ({width = 96, height = 30, rotate = '-24deg', style}) => (
  <div
    style={{
      width,
      height,
      background: 'rgba(223, 201, 155, 0.85)',
      boxShadow: '0 3px 6px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.4)',
      clipPath:
        'polygon(4% 0%, 96% 2%, 100% 30%, 97% 65%, 100% 100%, 4% 98%, 0% 70%, 3% 35%)',
      rotate,
      pointerEvents: 'none',
      ...style,
    }}
  />
);

/**
 * Cover Title Header (visible from frame 0 so TikTok/IG/Shorts cover thumbnail pops!).
 * Keeps generous safe margin from top (y=195px) and sides.
 */
export const CoverTitle: React.FC<{
  title: string;
  subtitle?: string;
  accentColor: string;
  darkBg?: boolean;
  hideAfterFrame?: number;
}> = ({title, subtitle, accentColor, darkBg = false, hideAfterFrame}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const introScale = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 210},
  });

  const fadeOut =
    hideAfterFrame !== undefined
      ? interpolate(frame, [hideAfterFrame - 12, hideAfterFrame], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  if (fadeOut <= 0.01) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 196,
        left: 72,
        right: 72,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 45,
        opacity: fadeOut,
        scale: String(0.92 + 0.08 * introScale),
        pointerEvents: 'none',
      }}
    >
      <PaperBoil seed={`cover-${title}`} amp={1.0}>
        <div style={{position: 'relative', rotate: '-1deg'}}>
          <div
            style={{
              background: darkBg ? PALETTE.creamLight : PALETTE.white,
              padding: '22px 44px 20px',
              borderRadius: 10,
              boxShadow: '0 14px 28px rgba(0,0,0,0.28)',
              borderTop: `8px solid ${accentColor}`,
              textAlign: 'center',
              clipPath:
                'polygon(0.5% 3%, 15% 0%, 36% 2.5%, 60% 0%, 84% 2.5%, 99.5% 1%, 99% 96%, 82% 100%, 54% 97%, 24% 100%, 1% 96%)',
            }}
          >
            <div
              style={{
                fontFamily: FONT.display,
                fontSize: title.length > 18 ? 52 : 60,
                lineHeight: 1.08,
                color: PALETTE.charcoal,
                letterSpacing: '0.01em',
                textTransform: 'uppercase',
              }}
            >
              {title}
            </div>
            {subtitle && (
              <div
                style={{
                  fontFamily: FONT.body,
                  fontSize: 25,
                  fontWeight: 700,
                  color: PALETTE.mutedText,
                  marginTop: 6,
                }}
              >
                {subtitle}
              </div>
            )}
          </div>
          <CraftTape
            width={92}
            height={28}
            rotate="-26deg"
            style={{position: 'absolute', top: -12, left: -22}}
          />
          <CraftTape
            width={92}
            height={28}
            rotate="24deg"
            style={{position: 'absolute', top: -12, right: -22}}
          />
        </div>
      </PaperBoil>
    </div>
  );
};

/**
 * Crisp cut-paper concept label badge with spring pop-in.
 */
export const ConceptLabel: React.FC<{
  text: string;
  at: number;
  bg?: string;
  color?: string;
  borderColor?: string;
  fontSize?: number;
  rotate?: string;
  style?: React.CSSProperties;
}> = ({
  text,
  at,
  bg = PALETTE.white,
  color = PALETTE.charcoal,
  borderColor = PALETTE.charcoal,
  fontSize = 30,
  rotate = '0deg',
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < at) return null;
  const s = spring({
    frame: frame - at,
    fps,
    config: {damping: 13, stiffness: 230, mass: 0.65},
  });
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: bg,
        color,
        border: `3.5px solid ${borderColor}`,
        borderRadius: 14,
        padding: '10px 24px',
        fontFamily: FONT.body,
        fontWeight: 800,
        fontSize,
        lineHeight: 1.15,
        whiteSpace: 'nowrap',
        boxShadow: '0 8px 18px rgba(0,0,0,0.24)',
        scale: String(0.6 + 0.4 * s),
        opacity: Math.min(1, s * 2.5),
        rotate,
        ...style,
      }}
    >
      {text}
    </div>
  );
};

/**
 * Clean native 1-2 line subtitle positioned safely clear of TikTok/IG/Shorts bottom & right overlays.
 */
export interface SubtitleCue {
  startSec: number;
  endSec: number;
  text: string;
  highlight?: string;
}

export const WeinSubtitle: React.FC<{
  cues: SubtitleCue[];
  darkTheme?: boolean;
  accentColor: string;
}> = ({cues, darkTheme = false, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sec = frame / fps;

  const active = cues.find((c) => sec >= c.startSec && sec < c.endSec);
  if (!active) return null;

  const startFrame = Math.round(active.startSec * fps);
  const pop = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: {damping: 16, stiffness: 260, mass: 0.55},
  });

  const renderText = () => {
    if (!active.highlight) return active.text;
    const idx = active.text.toLowerCase().indexOf(active.highlight.toLowerCase());
    if (idx === -1) return active.text;
    const before = active.text.slice(0, idx);
    const match = active.text.slice(idx, idx + active.highlight.length);
    const after = active.text.slice(idx + active.highlight.length);
    return (
      <>
        {before}
        <span
          style={{
            color: darkTheme ? PALETTE.nightDeep : PALETTE.charcoal,
            background: accentColor,
            padding: '2px 10px',
            borderRadius: 8,
            boxDecorationBreak: 'clone',
          }}
        >
          {match}
        </span>
        {after}
      </>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: 1475, // 76.8% height — well above bottom 18% platform bar
        left: 64,
        right: 128, // extra right room for TikTok/Reels/Shorts action buttons
        display: 'flex',
        justifyContent: 'center',
        zIndex: 60,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          background: darkTheme
            ? 'rgba(248, 239, 222, 0.96)'
            : 'rgba(34, 29, 24, 0.93)',
          color: darkTheme ? PALETTE.charcoal : PALETTE.creamLight,
          fontFamily: FONT.body,
          fontWeight: 800,
          fontSize: 40,
          lineHeight: 1.28,
          textAlign: 'center',
          padding: '18px 28px',
          borderRadius: 18,
          maxWidth: 860,
          boxShadow: '0 12px 26px rgba(0,0,0,0.34)',
          border: darkTheme
            ? '3px solid rgba(255,255,255,0.6)'
            : '2.5px solid rgba(245,229,200,0.22)',
          scale: String(0.92 + 0.08 * pop),
          opacity: Math.min(1, pop * 2.5),
          translate: `0px ${((1 - pop) * 14).toFixed(1)}px`,
        }}
      >
        {renderText()}
      </div>
    </div>
  );
};

/**
 * Persistent subtle @wein.story watermark + bold closing question card at episode end.
 */
export const WeinHandleBadge: React.FC<{
  darkTheme?: boolean;
  prominentAtFrame?: number;
}> = ({darkTheme = false, prominentAtFrame}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const isProminent = prominentAtFrame !== undefined && frame >= prominentAtFrame;
  const s = isProminent
    ? spring({
        frame: frame - prominentAtFrame!,
        fps,
        config: {damping: 13, stiffness: 200},
      })
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        top: 122,
        left: 64,
        zIndex: 55,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        background: isProminent
          ? PALETTE.charcoal
          : darkTheme
            ? 'rgba(255,255,255,0.14)'
            : 'rgba(36,31,27,0.1)',
        color: isProminent
          ? PALETTE.creamLight
          : darkTheme
            ? PALETTE.creamLight
            : PALETTE.charcoal,
        padding: isProminent ? '10px 24px' : '7px 18px',
        borderRadius: 999,
        fontFamily: FONT.body,
        fontWeight: 800,
        fontSize: isProminent ? 28 : 23,
        letterSpacing: '0.02em',
        boxShadow: isProminent ? '0 8px 20px rgba(0,0,0,0.3)' : 'none',
        scale: String(1 + s * 0.08),
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: 99,
          background: PALETTE.lampYellow,
          display: 'inline-block',
        }}
      />
      <span>@wein.story</span>
    </div>
  );
};

/**
 * Closing interactive question + @wein.story card cleanly in the upper safe zone.
 */
export const ClosingQuestionCard: React.FC<{
  question: string;
  at: number;
  accentColor: string;
}> = ({question, at, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < at) return null;
  const pop = spring({
    frame: frame - at,
    fps,
    config: {damping: 13, stiffness: 190},
  });
  return (
    <div
      style={{
        position: 'absolute',
        top: 205,
        left: 68,
        right: 68,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 55,
        scale: String(0.84 + 0.16 * pop),
        opacity: Math.min(1, pop * 2.2),
      }}
    >
      <div
        style={{
          background: PALETTE.creamLight,
          border: `4px solid ${PALETTE.charcoal}`,
          borderTop: `10px solid ${accentColor}`,
          borderRadius: 20,
          padding: '24px 34px 22px',
          maxWidth: 880,
          textAlign: 'center',
          boxShadow: '0 16px 34px rgba(0,0,0,0.32)',
          position: 'relative',
        }}
      >
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 34,
            fontWeight: 800,
            color: PALETTE.charcoal,
            lineHeight: 1.28,
          }}
        >
          {question}
        </div>
        <div
          style={{
            marginTop: 14,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: PALETTE.charcoal,
            color: PALETTE.creamLight,
            fontFamily: FONT.body,
            fontWeight: 800,
            fontSize: 24,
            padding: '7px 22px',
            borderRadius: 999,
          }}
        >
          <span>Tulis di komentar</span>
          <span style={{color: PALETTE.lampYellow}}>· @wein.story</span>
        </div>
      </div>
    </div>
  );
};

/**
 * Hand-drawn charcoal Stickman matching the exact aesthetic of the 3-panel reference image.
 */
export type StickmanExpr = 'happy' | 'confused' | 'shocked' | 'curious' | 'neutral';
export type StickmanPose = 'stand' | 'sit' | 'walk' | 'pointUp' | 'holdPhone' | 'bust';

export const Stickman: React.FC<{
  size?: number;
  expr?: StickmanExpr;
  pose?: StickmanPose;
  facing?: 'left' | 'right';
  walkCycle?: number; // continuous phase for walking
  pointAngle?: number; // degrees for pointing arm
  showSparks?: boolean;
  style?: React.CSSProperties;
}> = ({
  size = 220,
  expr = 'happy',
  pose = 'stand',
  facing = 'right',
  walkCycle = 0,
  pointAngle = -42,
  showSparks = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 10) * 2.5;
  const flip = facing === 'left' ? -1 : 1;
  const legSwing = pose === 'walk' ? Math.sin(walkCycle) * 18 : 0;
  const armSwing = pose === 'walk' ? Math.cos(walkCycle) * 14 : 0;

  return (
    <svg
      width={size}
      height={size * 1.35}
      viewBox="0 0 160 216"
      style={{
        overflow: 'visible',
        filter: 'drop-shadow(0 6px 8px rgba(24,18,12,0.22))',
        ...style,
      }}
    >
      <g
        transform={`translate(80, ${108 + bob}) scale(${flip}, 1) translate(-80, -108)`}
        stroke={PALETTE.charcoal}
        strokeWidth={7.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* Shock / realization yellow paper sparks around head */}
        {showSparks && (
          <g stroke={PALETTE.lampYellow} strokeWidth={7}>
            <line x1="112" y1="22" x2="132" y2="8" />
            <line x1="124" y1="42" x2="148" y2="38" />
            <line x1="92" y1="14" x2="98" y2="-8" />
          </g>
        )}

        {/* Head (cream construction paper circle + bold charcoal outline) */}
        <circle cx="80" cy="54" r="34" fill={PALETTE.creamLight} strokeWidth={7.5} />

        {/* Facial Expression */}
        {expr === 'happy' && (
          <>
            <circle cx="71" cy="49" r="3.6" fill={PALETTE.charcoal} stroke="none" />
            <circle cx="91" cy="49" r="3.6" fill={PALETTE.charcoal} stroke="none" />
            <path d="M 71 63 Q 81 73 92 63" strokeWidth={5.2} />
          </>
        )}
        {expr === 'neutral' && (
          <>
            <circle cx="71" cy="50" r="3.6" fill={PALETTE.charcoal} stroke="none" />
            <circle cx="91" cy="50" r="3.6" fill={PALETTE.charcoal} stroke="none" />
            <line x1="73" y1="66" x2="89" y2="66" strokeWidth={5} />
          </>
        )}
        {expr === 'confused' && (
          <>
            <circle cx="71" cy="50" r="3.8" fill={PALETTE.charcoal} stroke="none" />
            <circle cx="92" cy="48" r="3.8" fill={PALETTE.charcoal} stroke="none" />
            <path d="M 65 40 L 76 42" strokeWidth={4} />
            <path d="M 86 38 L 97 41" strokeWidth={4} />
            <path d="M 73 67 Q 81 61 90 67" strokeWidth={5} />
          </>
        )}
        {expr === 'curious' && (
          <>
            <circle cx="73" cy="48" r="4" fill={PALETTE.charcoal} stroke="none" />
            <circle cx="93" cy="47" r="4" fill={PALETTE.charcoal} stroke="none" />
            <circle cx="84" cy="66" r="4.5" fill={PALETTE.charcoal} stroke="none" />
          </>
        )}
        {expr === 'shocked' && (
          <>
            <circle cx="72" cy="48" r="4.5" fill={PALETTE.charcoal} stroke="none" />
            <circle cx="93" cy="48" r="4.5" fill={PALETTE.charcoal} stroke="none" />
            <ellipse
              cx="84"
              cy="67"
              rx="6.5"
              ry="8.5"
              fill={PALETTE.charcoal}
              stroke="none"
            />
          </>
        )}

        {/* Body & Limbs by Pose */}
        {pose === 'bust' && (
          <>
            <path d="M 54 152 Q 62 96 80 88 Q 98 96 106 152" />
            {/* Hand pointing / holding phone */}
            <path d="M 66 118 L 106 126" />
          </>
        )}

        {pose === 'sit' && (
          <>
            {/* Torso */}
            <line x1="80" y1="88" x2="80" y2="146" />
            {/* Seated Legs */}
            <path d="M 80 146 L 112 146 L 112 192" />
            <path d="M 80 146 L 100 152 L 100 192" />
            {/* Arms holding phone/tablet forward */}
            <path d="M 80 106 L 106 122 L 116 112" />
            <path d="M 80 112 L 104 128 L 114 118" />
            {/* Small Phone */}
            <rect
              x="110"
              y="92"
              width="20"
              height="32"
              rx="4"
              fill={PALETTE.darkBlue}
              stroke={PALETTE.charcoal}
              strokeWidth={4}
              transform="rotate(14 120 108)"
            />
          </>
        )}

        {pose === 'holdPhone' && (
          <>
            <line x1="80" y1="88" x2="80" y2="150" />
            <line x1="80" y1="150" x2="64" y2="200" />
            <line x1="80" y1="150" x2="96" y2="200" />
            <path d="M 80 106 L 108 122 L 122 106" />
            <path d="M 80 110 L 60 132 L 72 144" />
            {/* Phone with Play Icon */}
            <g transform="translate(112, 76) rotate(12)">
              <rect
                x="0"
                y="0"
                width="32"
                height="50"
                rx="6"
                fill={PALETTE.darkBlue}
                stroke={PALETTE.charcoal}
                strokeWidth={4.5}
              />
              <polygon
                points="12,16 12,34 24,25"
                fill={PALETTE.creamLight}
                stroke="none"
              />
            </g>
          </>
        )}

        {pose === 'pointUp' && (
          <>
            <line x1="80" y1="88" x2="80" y2="148" />
            <line x1="80" y1="148" x2="64" y2="198" />
            <line x1="80" y1="148" x2="96" y2="198" />
            {/* Resting left arm */}
            <path d="M 80 106 L 56 128 L 62 146" />
            {/* Pointing right arm */}
            <g transform={`rotate(${pointAngle} 80 106)`}>
              <line x1="80" y1="106" x2="132" y2="106" />
            </g>
          </>
        )}

        {(pose === 'stand' || pose === 'walk') && (
          <>
            <line x1="80" y1="88" x2="80" y2="148" />
            <line x1="80" y1="148" x2={64 + legSwing} y2="198" />
            <line x1="80" y1="148" x2={96 - legSwing} y2="198" />
            <line x1="80" y1="106" x2={56 - armSwing} y2="138" />
            <line x1="80" y1="106" x2={108 + armSwing} y2="134" />
          </>
        )}
      </g>
    </svg>
  );
};
