import type {CSSProperties} from 'react';
import {FLOWER_PALETTES, FlowerThemeId} from '../types/letter';

interface AmbientOverlayProps {
  flower: FlowerThemeId;
  showPetals: boolean;
  showButterflies: boolean;
  density?: 'cover' | 'reading';
}

const PETAL_SEEDS = [
  {left: 6, delay: 0, dur: 17, sway: 46, size: 14, rot: 22, op: 0.62, c: 0},
  {left: 14, delay: -6, dur: 20, sway: -38, size: 11, rot: 85, op: 0.5, c: 1},
  {left: 23, delay: -12, dur: 18, sway: 52, size: 16, rot: 140, op: 0.45, c: 2},
  {left: 34, delay: -3, dur: 22, sway: -44, size: 12, rot: 48, op: 0.48, c: 0},
  {left: 47, delay: -9, dur: 19, sway: 36, size: 13, rot: 190, op: 0.4, c: 1},
  {left: 59, delay: -14, dur: 21, sway: -48, size: 15, rot: 110, op: 0.5, c: 2},
  {left: 71, delay: -4, dur: 16, sway: 44, size: 12, rot: 240, op: 0.58, c: 0},
  {left: 81, delay: -11, dur: 20, sway: -50, size: 14, rot: 310, op: 0.52, c: 1},
  {left: 91, delay: -7, dur: 18, sway: -32, size: 13, rot: 60, op: 0.6, c: 2},
  {left: 41, delay: -15, dur: 24, sway: 58, size: 10, rot: 175, op: 0.36, c: 2},
  {left: 66, delay: -2, dur: 23, sway: -34, size: 11, rot: 18, op: 0.42, c: 0},
  {left: 8, delay: -13, dur: 22, sway: 40, size: 12, rot: 130, op: 0.46, c: 1},
];

const BUTTERFLY_SEEDS = [
  {
    top: '18%',
    left: '12%',
    size: 28,
    dur: '21s',
    delay: '0s',
    x1: '95px',
    y1: '-34px',
    x2: '180px',
    y2: '22px',
    x3: '72px',
    y3: '52px',
    wingSpeed: '0.32s',
  },
  {
    top: '62%',
    left: '74%',
    size: 24,
    dur: '25s',
    delay: '-7s',
    x1: '-85px',
    y1: '-48px',
    x2: '-155px',
    y2: '-8px',
    x3: '-62px',
    y3: '38px',
    wingSpeed: '0.38s',
  },
  {
    top: '30%',
    left: '80%',
    size: 20,
    dur: '23s',
    delay: '-13s',
    x1: '-60px',
    y1: '36px',
    x2: '-130px',
    y2: '-20px',
    x3: '-40px',
    y3: '-42px',
    wingSpeed: '0.35s',
  },
];

export function AmbientOverlay({
  flower,
  showPetals,
  showButterflies,
  density = 'cover',
}: AmbientOverlayProps) {
  const palette = FLOWER_PALETTES[flower];
  const petals = density === 'cover' ? PETAL_SEEDS : PETAL_SEEDS.slice(0, 6);
  const butterflies =
    density === 'cover' ? BUTTERFLY_SEEDS : BUTTERFLY_SEEDS.slice(0, 1);

  if (!showPetals && !showButterflies) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-10"
      aria-hidden="true"
    >
      {showPetals &&
        petals.map((p, idx) => {
          const style: CSSProperties = {
            left: `${p.left}%`,
            top: '-32px',
            width: `${p.size}px`,
            height: `${p.size * 1.25}px`,
            ['--petal-delay' as string]: `${p.delay}s`,
            ['--petal-duration' as string]: `${p.dur}s`,
            ['--petal-sway' as string]: `${p.sway}px`,
            ['--petal-opacity' as string]: String(
              density === 'cover' ? p.op : p.op * 0.55
            ),
          };
          return (
            <div key={idx} className="petal-node absolute" style={style}>
              <svg
                viewBox="0 0 24 30"
                className="w-full h-full drop-shadow-xs"
                style={{transform: `rotate(${p.rot}deg)`}}
              >
                <path
                  d="M12 1 C20 6, 23 17, 15 26 C12.8 28.5, 9.2 28.5, 7 25 C1 16, 4 6, 12 1 Z"
                  fill={palette.petals[p.c]}
                  fillOpacity="0.92"
                />
                <path
                  d="M12 4 C13 11, 13 18, 11 25"
                  stroke="#FFFFFF"
                  strokeOpacity="0.2"
                  strokeWidth="0.8"
                  fill="none"
                />
              </svg>
            </div>
          );
        })}

      {showButterflies &&
        butterflies.map((b, idx) => {
          const style: CSSProperties = {
            top: b.top,
            left: b.left,
            width: `${b.size}px`,
            height: `${b.size}px`,
            ['--bf-duration' as string]: b.dur,
            ['--bf-delay' as string]: b.delay,
            ['--bf-x1' as string]: b.x1,
            ['--bf-y1' as string]: b.y1,
            ['--bf-x2' as string]: b.x2,
            ['--bf-y2' as string]: b.y2,
            ['--bf-x3' as string]: b.x3,
            ['--bf-y3' as string]: b.y3,
            ['--wing-speed' as string]: b.wingSpeed,
          };
          return (
            <div key={idx} className="butterfly-flight absolute opacity-70" style={style}>
              <svg viewBox="0 0 40 36" className="w-full h-full">
                <g className="wing-left">
                  <path
                    d="M19 17 C12 4, 2 4, 3 15 C4 22, 12 21, 18 19 Z"
                    fill={palette.butterflyWing}
                    fillOpacity="0.85"
                    stroke="var(--gold)"
                    strokeWidth="0.6"
                  />
                  <path
                    d="M19 19 C13 21, 7 26, 10 31 C13 34, 18 28, 19 21 Z"
                    fill={palette.butterflyWing}
                    fillOpacity="0.72"
                    stroke="var(--gold)"
                    strokeWidth="0.5"
                  />
                </g>
                <g className="wing-right">
                  <path
                    d="M21 17 C28 4, 38 4, 37 15 C36 22, 28 21, 22 19 Z"
                    fill={palette.butterflyWing}
                    fillOpacity="0.85"
                    stroke="var(--gold)"
                    strokeWidth="0.6"
                  />
                  <path
                    d="M21 19 C27 21, 33 26, 30 31 C27 34, 22 28, 21 21 Z"
                    fill={palette.butterflyWing}
                    fillOpacity="0.72"
                    stroke="var(--gold)"
                    strokeWidth="0.5"
                  />
                </g>
                <ellipse cx="20" cy="20" rx="1.1" ry="6.5" fill="var(--gold)" />
              </svg>
            </div>
          );
        })}
    </div>
  );
}
