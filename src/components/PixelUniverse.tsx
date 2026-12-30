import type { CSSProperties } from 'react';

const PIXEL_PALETTE = ['#ff479c', '#18e0ff', '#2f54ff', '#ffd166', '#d8b4ff'];

const PIXELS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: 10 + (i % 4) * 6,
  left: `${(i * 19 + 5) % 94}%`,
  top: `${(i * 23 + 8) % 86}%`,
  color: PIXEL_PALETTE[i % PIXEL_PALETTE.length],
  dur: `${5 + (i % 5)}s`,
  delay: `${(i % 6) * 0.4}s`,
}));

const STARS = Array.from({ length: 14 }, (_, j) => ({
  id: j,
  glyph: j % 2 === 0 ? '✦' : '★',
  size: 12 + (j % 3) * 6,
  left: `${(j * 29 + 11) % 92}%`,
  top: `${(j * 17 + 12) % 84}%`,
  color: j % 3 === 0 ? '#18e0ff' : j % 3 === 1 ? '#ff479c' : '#ffffff',
  dur: `${3 + (j % 4)}s`,
  delay: `${(j % 5) * 0.35}s`,
}));

export function PixelUniverse() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      {PIXELS.map((px) => (
        <span
          key={`px-${px.id}`}
          className="ap-float-pixel absolute rounded-[4px] opacity-[0.24]"
          style={
            {
              width: `${px.size}px`,
              height: `${px.size}px`,
              left: px.left,
              top: px.top,
              backgroundColor: px.color,
              '--dur': px.dur,
              animationDelay: px.delay,
            } as CSSProperties
          }
        />
      ))}
      {STARS.map((star) => (
        <span
          key={`st-${star.id}`}
          className="ap-twinkle-star absolute select-none opacity-[0.42]"
          style={
            {
              fontSize: `${star.size}px`,
              left: star.left,
              top: star.top,
              color: star.color,
              '--dur': star.dur,
              animationDelay: star.delay,
            } as CSSProperties
          }
        >
          {star.glyph}
        </span>
      ))}
    </div>
  );
}
