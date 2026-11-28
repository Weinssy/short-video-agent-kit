import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
export interface SfxEvent {
  id: string;
  file: string;
  frame: number;
  volume: number;
}

/**
 * Standar produksi baru @wein.story: 60 fps native (1080 x 1920).
 * Semua episode baru memakai helper berbasis detik agar selalu mulus 60 fps
 * dan tidak bergantung pada hitungan frame manual.
 */
export const FPS_60 = 60;

/** Konversi detik absolut -> nomor frame pada 60 fps. */
export const sec = (seconds: number): number => Math.round(seconds * FPS_60);

/** Hitung batas adegan [awal, akhir) dalam frame 60 fps dari detik absolut. */
export const secRange = (startSec: number, endSec: number) => {
  const startFrame = sec(startSec);
  const endFrame = sec(endSec);
  return {
    startFrame,
    endFrame,
    durationInFrames: Math.max(1, endFrame - startFrame),
  };
};

/** Hook waktu berbasis detik untuk animasi yang identik di 60 fps. */
export const useTime = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  return {
    frame,
    fps,
    t: frame / fps,
    durationInFrames,
    totalSec: durationInFrames / fps,
  };
};

/** Spring berbasis detik (aman di 60 fps maupun 30 fps). */
export const springAtSec = (
  t: number,
  atSec: number,
  fps: number,
  config: {damping?: number; stiffness?: number; mass?: number} = {
    damping: 14,
    stiffness: 180,
  },
) => {
  if (t < atSec) return 0;
  return spring({
    frame: Math.round((t - atSec) * fps),
    fps,
    config,
  });
};

/** Interpolasi berbasis detik dengan clamp otomatis. */
export const interpolateSec = (
  t: number,
  inputSec: readonly number[],
  output: readonly number[],
  easing?: (input: number) => number,
) =>
  interpolate(t, inputSec, output, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easing ?? Easing.linear,
  });

/** Buat cue SFX berdasarkan detik absolut untuk komposisi 60 fps. */
export const sfxAtSec = (
  id: string,
  file: string,
  atSec: number,
  volume: number,
): SfxEvent => ({
  id,
  file,
  frame: sec(atSec),
  volume,
});
