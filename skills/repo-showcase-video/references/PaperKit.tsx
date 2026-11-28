import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type {Caption} from '@remotion/captions';
import {C, FONT} from '../tokens';

/**
 * Rich radial paper-wash backdrop with subtle grid/grain dots so paper cards pop.
 */
export const VignetteBg: React.FC<{
  colors: readonly [string, string];
  dotOpacity?: number;
}> = ({colors, dotOpacity = 0.06}) => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 85% 75% at 50% 42%, ${colors[0]} 0%, ${colors[1]} 100%)`,
      }}
    >
      {/* Subtle paper dot-texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: dotOpacity,
          backgroundImage:
            'radial-gradient(rgba(255,250,240,0.8) 1.5px, transparent 1.5px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Top-left warm key light glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 18% 12%, rgba(255, 240, 210, 0.14) 0%, transparent 55%)',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Subtle stop-motion paper boil (re-rolls every 2 frames = 15Hz).
 * Apply ONLY to screen-space paper banners/tags, never world props.
 */
export const Boil: React.FC<{
  amp?: number;
  rot?: number;
  seed?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({amp = 1.4, rot = 0.18, seed = 'boil', children, style}) => {
  const frame = useCurrentFrame();
  const step = Math.floor(frame / 2);
  const dx = (random(`${seed}-x-${step}`) - 0.5) * 2 * amp;
  const dy = (random(`${seed}-y-${step}`) - 0.5) * 2 * amp;
  const dr = (random(`${seed}-r-${step}`) - 0.5) * 2 * rot;
  return (
    <div
      style={{
        ...style,
        translate: `${dx.toFixed(2)}px ${dy.toFixed(2)}px`,
        rotate: `${dr.toFixed(2)}deg`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Spring pop-in for cut-paper props with slight seeded rotation settle.
 */
export const PopIn: React.FC<{
  at: number;
  seed?: string;
  tiltDeg?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({at, seed = 'pop', tiltDeg = 0, style, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = spring({
    frame: Math.max(0, frame - at),
    fps,
    config: {damping: 13, stiffness: 200, mass: 0.65},
  });
  const startTilt = (random(seed) - 0.5) * 10;
  const currentRot = tiltDeg + startTilt * (1 - progress);
  const visible = frame >= at;
  return (
    <div
      style={{
        ...style,
        opacity: visible ? Math.min(1, progress * 2.5) : 0,
        scale: String(visible ? 0.55 + 0.45 * progress : 0.55),
        rotate: `${currentRot.toFixed(2)}deg`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Smooth camera move wrapper (push, pull, pan, or gentle crane) — runs on ones.
 */
export const CameraMove: React.FC<{
  fromScale?: number;
  toScale?: number;
  fromY?: number;
  toY?: number;
  fromX?: number;
  toX?: number;
  fromRot?: number;
  toRot?: number;
  origin?: string;
  children: React.ReactNode;
}> = ({
  fromScale = 1,
  toScale = 1.05,
  fromY = 0,
  toY = 0,
  fromX = 0,
  toX = 0,
  fromRot = 0,
  toRot = 0,
  origin = '50% 45%',
  children,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });
  const s = fromScale + (toScale - fromScale) * t;
  const x = fromX + (toX - fromX) * t;
  const y = fromY + (toY - fromY) * t;
  const r = fromRot + (toRot - fromRot) * t;
  return (
    <AbsoluteFill
      style={{
        transformOrigin: origin,
        scale: String(s),
        translate: `${x.toFixed(1)}px ${y.toFixed(1)}px`,
        rotate: `${r.toFixed(2)}deg`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Translucent tan masking tape strip with notched ends.
 */
export const MaskingTape: React.FC<{
  width?: number;
  height?: number;
  rotate?: string;
  style?: React.CSSProperties;
}> = ({width = 116, height = 38, rotate = '-24deg', style}) => (
  <div
    style={{
      width,
      height,
      background:
        'linear-gradient(135deg, rgba(226,207,168,0.88) 0%, rgba(206,184,140,0.84) 100%)',
      boxShadow:
        '0 3px 6px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.45)',
      clipPath:
        'polygon(4% 0%, 96% 2%, 100% 24%, 97% 50%, 100% 78%, 95% 100%, 3% 98%, 0% 74%, 3% 48%, 0% 22%)',
      rotate,
      pointerEvents: 'none',
      ...style,
    }}
  />
);

/**
 * Taped torn-paper headline banner in top safe zone (Y = 10.5% - 17.5%).
 */
export const TapeBanner: React.FC<{
  text: string;
  accent?: 'terracotta' | 'green' | 'amber' | 'ink';
}> = ({text, accent = 'ink'}) => {
  const accentBar =
    accent === 'green'
      ? C.green
      : accent === 'terracotta'
        ? C.terracotta
        : accent === 'amber'
          ? C.amber
          : C.ink;

  const fontSize = text.length > 26 ? 42 : text.length > 21 ? 46 : 52;

  return (
    <div
      style={{
        position: 'absolute',
        top: 204, // ~10.6% of 1920 — cleanly below TikTok/Shorts top chrome
        left: 72,
        right: 72,
        zIndex: 40,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <Boil amp={1.3} rot={0.2} seed={`banner-${text}`}>
        <div
          style={{
            position: 'relative',
            rotate: '-0.8deg',
          }}
        >
          {/* Torn paper card */}
          <div
            style={{
              background: C.cream,
              padding: '22px 40px 20px',
              minWidth: 780,
              maxWidth: 920,
              textAlign: 'center',
              position: 'relative',
              boxShadow:
                '0 12px 26px rgba(0,0,0,0.34), inset 0 2px 0 rgba(255,255,255,0.75)',
              clipPath:
                'polygon(0.5% 4%, 7% 0%, 14% 3%, 23% 0.5%, 34% 3%, 47% 0%, 60% 3%, 72% 0.5%, 84% 3%, 93% 0%, 99.5% 4%, 99% 95%, 91% 100%, 79% 96%, 67% 99.5%, 54% 96%, 41% 100%, 28% 96.5%, 16% 99.5%, 6% 96%, 0.5% 98%)',
            }}
          >
            {/* Accent underline pill */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 7,
                background: accentBar,
              }}
            />
            <div
              style={{
                fontFamily: FONT.banner,
                fontSize,
                lineHeight: 1.12,
                color: C.ink,
                letterSpacing: '0.01em',
                textTransform: 'uppercase',
              }}
            >
              {text}
            </div>
          </div>

          {/* Left & right masking tape corners */}
          <MaskingTape
            width={106}
            height={34}
            rotate="-28deg"
            style={{position: 'absolute', top: -14, left: -24}}
          />
          <MaskingTape
            width={106}
            height={34}
            rotate="26deg"
            style={{position: 'absolute', top: -14, right: -24}}
          />
        </div>
      </Boil>
    </div>
  );
};

/**
 * Receipt-styled card matching Weinssy/split-bill-kelompok DESIGN.md with optional serrated zig-zag bottom.
 */
export const ReceiptPaper: React.FC<{
  width?: number;
  serratedBottom?: boolean;
  serratedTop?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  width = 860,
  serratedBottom = true,
  serratedTop = false,
  style,
  children,
}) => {
  const teeth = 24;
  const toothW = width / teeth;
  const buildZigZag = (isTop: boolean) => {
    const pts: string[] = [];
    for (let i = 0; i <= teeth; i++) {
      const x = i * toothW;
      const y = isTop ? 14 : 0;
      pts.push(`${x},${y}`);
      if (i < teeth) {
        pts.push(`${x + toothW / 2},${isTop ? 0 : 14}`);
      }
    }
    return isTop
      ? `M 0,14 L ${pts.join(' L ')} L ${width},14 Z`
      : `M 0,0 L ${pts.join(' L ')} L ${width},0 Z`;
  };

  return (
    <div
      style={{
        width,
        filter: 'drop-shadow(0 18px 34px rgba(0,0,0,0.34))',
        ...style,
      }}
    >
      {serratedTop && (
        <svg
          width={width}
          height={14}
          viewBox={`0 0 ${width} 14`}
          style={{display: 'block'}}
        >
          <path d={buildZigZag(true)} fill={C.paper} />
        </svg>
      )}
      <div
        style={{
          background: C.paper,
          borderRadius: `${serratedTop ? 0 : 14}px ${serratedTop ? 0 : 14}px ${serratedBottom ? 0 : 14}px ${serratedBottom ? 0 : 14}px`,
          borderLeft: `2px solid ${C.border}`,
          borderRight: `2px solid ${C.border}`,
          borderTop: serratedTop ? 'none' : `2px solid ${C.border}`,
          borderBottom: serratedBottom ? 'none' : `2px solid ${C.border}`,
          padding: '28px 30px',
          color: C.ink,
          fontFamily: FONT.ui,
        }}
      >
        {children}
      </div>
      {serratedBottom && (
        <svg
          width={width}
          height={14}
          viewBox={`0 0 ${width} 14`}
          style={{display: 'block'}}
        >
          <path d={buildZigZag(false)} fill={C.paper} />
        </svg>
      )}
    </div>
  );
};

/**
 * Official Split Bill Kelompok receipt SVG icon from repo icon.svg.
 */
export const ReceiptIcon: React.FC<{size?: number}> = ({size = 96}) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <rect width="64" height="64" rx="14" fill={C.paper} />
    <path
      d="M16 10h32v44l-5-3-5 3-6-3-6 3-5-3-5 3V10z"
      fill="#FFFFFF"
      stroke={C.ink}
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <line
      x1="22"
      y1="21"
      x2="42"
      y2="21"
      stroke={C.ink}
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <line
      x1="22"
      y1="29"
      x2="36"
      y2="29"
      stroke={C.muted}
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <line
      x1="22"
      y1="37"
      x2="42"
      y2="37"
      stroke={C.green}
      strokeWidth="3.4"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Tactile rubber stamp slam (LUNAS, BEDA LAGI!, PAS!, BERES!).
 */
export const RubberStamp: React.FC<{
  text: string;
  at: number;
  color?: string;
  bg?: string;
  rotate?: string;
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  at,
  color = C.green,
  bg = 'rgba(235, 245, 238, 0.94)',
  rotate = '-8deg',
  fontSize = 48,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < at) return null;
  const s = spring({
    frame: frame - at,
    fps,
    config: {damping: 11, stiffness: 260, mass: 0.7},
  });
  const scaleVal = interpolate(s, [0, 1], [2.1, 1]);
  const opacityVal = interpolate(frame - at, [0, 3], [0, 1], {
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        display: 'inline-block',
        border: `6px solid ${color}`,
        borderRadius: 14,
        padding: '10px 26px',
        background: bg,
        color,
        fontFamily: FONT.banner,
        fontSize,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        boxShadow: '0 10px 24px rgba(0,0,0,0.22)',
        scale: String(scaleVal),
        opacity: opacityVal,
        rotate,
        ...style,
      }}
    >
      <div
        style={{
          border: `2px dashed ${color}`,
          borderRadius: 8,
          padding: '4px 14px',
        }}
      >
        {text}
      </div>
    </div>
  );
};

/**
 * 6 four-point celebratory paper sparkles bursting outward.
 */
export const SparkleBurst: React.FC<{
  at: number;
  x: number;
  y: number;
  seed?: string;
  radius?: number;
}> = ({at, x, y, seed = 'spark', radius = 110}) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > 18) return null;
  const cols = [C.sparkYellow, C.sparkMint, '#FFFFFF', C.amber];
  const progress = f / 18;
  return (
    <>
      {Array.from({length: 8}).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2 + random(`${seed}-${i}`) * 0.4;
        const dist = 24 + radius * Math.pow(progress, 0.7);
        const sc = Math.sin(progress * Math.PI) * 1.15;
        return (
          <svg
            key={i}
            width={34}
            height={34}
            viewBox="-12 -12 24 24"
            style={{
              position: 'absolute',
              left: x + Math.cos(angle) * dist - 17,
              top: y + Math.sin(angle) * dist - 17,
              scale: String(Math.max(0, sc)),
              rotate: `${f * 14 + i * 25}deg`,
              pointerEvents: 'none',
              zIndex: 55,
            }}
          >
            <path
              d="M0-11 L2.8-2.8 L11 0 L2.8 2.8 L0 11 L-2.8 2.8 L-11 0 L-2.8-2.8Z"
              fill={cols[i % cols.length]}
            />
          </svg>
        );
      })}
    </>
  );
};

/**
 * Hand-drawn red marker ellipse drawing itself around a key proof area.
 */
export const RedMarkerCircle: React.FC<{
  at: number;
  width: number;
  height: number;
  duration?: number;
  style?: React.CSSProperties;
}> = ({at, width, height, duration = 14, style}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const progress = interpolate(frame, [at, at + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const rx = width / 2 - 10;
  const ry = height / 2 - 10;
  const circumference = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2);
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{pointerEvents: 'none', ...style}}
    >
      <ellipse
        cx={width / 2}
        cy={height / 2}
        rx={rx}
        ry={ry}
        fill="none"
        stroke="#D63A2B"
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        transform={`rotate(-1.8 ${width / 2} ${height / 2})`}
      />
    </svg>
  );
};

/**
 * Crisp animated cursor for UI demo interactions.
 */
export const CursorPointer: React.FC<{
  x: number;
  y: number;
  clicking?: boolean;
}> = ({x, y, clicking = false}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      zIndex: 60,
      pointerEvents: 'none',
      scale: clicking ? '0.86' : '1',
      filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.35))',
    }}
  >
    <svg width={52} height={58} viewBox="0 0 36 42">
      <path
        d="M3 2 L3 34 L12 25 L19 39 L24 36 L17 22 L30 22 Z"
        fill="#FFFFFF"
        stroke={C.ink}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

/**
 * Kraft masking-tape strip wipe used entering S10 CTA.
 */
export const TapePullWipe: React.FC<{duration?: number; label?: string}> = ({
  duration = 12,
  label = 'PATUNGAN BERES',
}) => {
  const frame = useCurrentFrame();
  if (frame > duration) return null;
  const x = interpolate(frame, [0, duration], [-1200, 1280], {
    easing: Easing.inOut(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 80, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          top: '36%',
          left: 0,
          width: 1200,
          height: 300,
          translate: `${x}px 0px`,
          rotate: '-6deg',
          background:
            'linear-gradient(90deg, #D9C398 0%, #E7D5B0 50%, #CFAF78 100%)',
          boxShadow: '0 22px 45px rgba(0,0,0,0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONT.banner,
          fontSize: 64,
          color: C.ink,
          letterSpacing: '0.06em',
        }}
      >
        {label}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Torn-paper word-by-word karaoke captions (1-3 words per page).
 * Placed safely above TikTok/Shorts bottom UI chrome (Y = ~76%).
 */
type CaptionPage = {
  words: Caption[];
  startMs: number;
  endMs: number;
};

function buildPages(captions: Caption[], maxWords = 3): CaptionPage[] {
  const pages: CaptionPage[] = [];
  let cur: Caption[] = [];
  for (let i = 0; i < captions.length; i++) {
    const w = captions[i];
    cur.push(w);
    const next = captions[i + 1];
    const trimmed = w.text.trim();
    const endsPunct = /[.,!?:;]$/.test(trimmed);
    const bigGap = next ? next.startMs - w.endMs > 230 : true;
    const isLong = cur.reduce((acc, item) => acc + item.text.trim().length, 0) > 19;
    if (cur.length >= maxWords || endsPunct || bigGap || isLong) {
      pages.push({
        words: cur,
        startMs: cur[0].startMs,
        endMs: next ? Math.min(next.startMs, w.endMs + 280) : w.endMs + 400,
      });
      cur = [];
    }
  }
  return pages;
}

const CAPTION_PAGES = (captions: Caption[]) => buildPages(captions, 3);

export const WordTagCaptions: React.FC<{
  captions: Caption[];
  bandY: number;
  accent: 'terracotta' | 'green' | 'amber';
}> = ({captions, bandY, accent}) => {
  const frame = useCurrentFrame();
  const {fps, height} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const pages = React.useMemo(() => CAPTION_PAGES(captions), [captions]);
  const activePage = pages.find((p) => ms >= p.startMs && ms < p.endMs);
  if (!activePage) return null;

  const baseBg =
    accent === 'green'
      ? C.green
      : accent === 'amber'
        ? '#B86A1B'
        : C.terracotta;

  return (
    <div
      style={{
        position: 'absolute',
        top: Math.round(height * bandY),
        left: 72,
        right: 72,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        zIndex: 50,
        pointerEvents: 'none',
      }}
    >
      {activePage.words
        .filter((w) => ms >= w.startMs - 30)
        .map((w) => {
          const wordStartFrame = Math.round((w.startMs / 1000) * fps);
          const pop = spring({
            frame: Math.max(0, frame - wordStartFrame),
            fps,
            config: {damping: 14, stiffness: 280, mass: 0.55},
          });
          const raw = w.text.trim();
          const isKeyword = raw.toUpperCase().includes('PATUNGAN') && raw === raw.toUpperCase();
          const key = `${w.startMs}-${raw}`;
          const tilt = (random(`${key}-rot`) - 0.5) * 6.5;
          const yRand = (random(`${key}-y`) - 0.5) * 9;
          const floatY = Math.sin((frame + random(`${key}-ph`) * 40) / 10) * 1.5;

          return (
            <div
              key={key}
              style={{
                background: isKeyword ? C.sparkYellow : baseBg,
                color: isKeyword ? C.ink : C.paper,
                fontFamily: isKeyword ? FONT.banner : FONT.caption,
                fontWeight: 900,
                fontSize: isKeyword ? 60 : 54,
                lineHeight: 1.04,
                padding: isKeyword ? '14px 26px' : '11px 20px 14px',
                borderRadius: 6,
                rotate: `${tilt.toFixed(2)}deg`,
                translate: `0px ${(yRand + floatY + (1 - pop) * -12).toFixed(1)}px`,
                scale: String(0.62 + 0.38 * pop),
                boxShadow:
                  '0 8px 18px rgba(0,0,0,0.36), inset 0 1.5px 0 rgba(255,255,255,0.28)',
                clipPath:
                  'polygon(1% 5%, 18% 0%, 42% 3%, 68% 0%, 92% 4%, 99% 2%, 100% 93%, 86% 99%, 56% 96%, 24% 100%, 3% 96%, 0% 90%)',
              }}
            >
              {raw}
            </div>
          );
        })}
    </div>
  );
};

/**
 * Subtle progress bar at very top edge (3px) + faint paper film vignette.
 */
export const ProgressStrip: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const pct = (frame / Math.max(1, durationInFrames - 1)) * 100;
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 6,
        background: 'rgba(255,255,255,0.12)',
        zIndex: 70,
      }}
    >
      <div
        style={{
          width: `${pct.toFixed(2)}%`,
          height: '100%',
          background: C.sparkYellow,
        }}
      />
    </div>
  );
};
