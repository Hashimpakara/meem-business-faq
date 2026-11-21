import React from 'react';

type Shape = { d?: string; rect?: [number, number, number, number, number]; circle?: [number, number, number] };

const ICONS: Record<string, Shape[]> = {
  cert: [
    { rect: [9, 5, 30, 38, 3] },
    { d: 'M15 13h18M15 19h18' },
    { circle: [24, 29, 5] },
    { d: 'M21 33.5 20 40l4-2 4 2-1-6.5' },
  ],
  passport: [
    { rect: [11, 5, 26, 38, 3] },
    { circle: [24, 20, 7] },
    { d: 'M17 20h14M24 13c-2.6 2.2-2.6 11.8 0 14M24 13c2.6 2.2 2.6 11.8 0 14' },
    { d: 'M18 35h12' },
  ],
  card: [
    { rect: [5, 11, 38, 26, 3] },
    { rect: [10, 17, 9, 7, 1.5] },
    { d: 'M24 19h13M24 25h9M10 31h27' },
  ],
  qid: [
    { rect: [5, 11, 38, 26, 3] },
    { circle: [16, 21, 3.5] },
    { d: 'M10 31c1-3.5 3.4-5 6-5s5 1.5 6 5' },
    { d: 'M27 19h10M27 25h10M27 31h6' },
  ],
  clip: [
    { d: 'M18 8h-5a3 3 0 0 0-3 3v28a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3V11a3 3 0 0 0-3-3h-5' },
    { rect: [18, 5, 12, 6, 2] },
    { d: 'M17 26l5 5 9-10' },
  ],
  doc: [
    { d: 'M13 5h15l9 9v27a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z' },
    { d: 'M28 5v9h9' },
    { d: 'M17 22h14M17 28h14M17 34h9' },
  ],
  gov: [
    { d: 'M6 17 24 7l18 10' },
    { d: 'M8 18h32' },
    { d: 'M12.5 22v13M20.5 22v13M27.5 22v13M35.5 22v13' },
    { d: 'M6 39h36' },
  ],
  follow: [
    { d: 'M37.5 19A14.5 14.5 0 0 0 11 16' },
    { d: 'M11 8.5V16h7.5' },
    { d: 'M10.5 29A14.5 14.5 0 0 0 37 32' },
    { d: 'M37 39.5V32h-7.5' },
  ],
  brief: [
    { rect: [6, 14, 36, 26, 3] },
    { d: 'M18 14v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4' },
    { d: 'M6 25h36' },
    { d: 'M21 25v3.5h6V25' },
  ],
  calendar: [
    { rect: [7, 10, 34, 31, 4] },
    { d: 'M7 19h34M16 6v8M32 6v8' },
    { d: 'M18 29l4 4 8-8' },
  ],
  globe: [
    { circle: [24, 24, 17] },
    { d: 'M7 24h34M24 7c-5 5-5 29 0 34M24 7c5 5 5 29 0 34' },
  ],
};

/** Line icon whose strokes draw on as `p` goes 0 → 1. */
export const Icon: React.FC<{ name: string; size: number; color: string; p?: number; stroke?: number; style?: React.CSSProperties }> = ({
  name, size, color, p = 1, stroke = 2.2, style,
}) => {
  const shapes = ICONS[name];
  const n = shapes.length;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={style}
      fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {shapes.map((s, i) => {
        // each shape draws in sequence with overlap
        const local = Math.min(1, Math.max(0, (p * (n + 1) - i) / 2));
        const common = { pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - local, opacity: local > 0 ? 1 : 0 } as const;
        if (s.d) return <path key={i} d={s.d} {...common} />;
        if (s.rect) return <rect key={i} x={s.rect[0]} y={s.rect[1]} width={s.rect[2]} height={s.rect[3]} rx={s.rect[4]} {...common} />;
        if (s.circle) return <circle key={i} cx={s.circle[0]} cy={s.circle[1]} r={s.circle[2]} {...common} />;
        return null;
      })}
    </svg>
  );
};

export const WhatsAppGlyph: React.FC<{ size: number; bg?: string; fg?: string }> = ({ size, bg = '#25D366', fg = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <path d="M24 4.5A19.5 19.5 0 0 0 7.2 33.9L4.5 43.5l9.9-2.6A19.5 19.5 0 1 0 24 4.5z" fill={bg} />
    <path d="M17.6 14.2c.6-.6 1.6-.5 2.1.2l2 3.3c.4.6.2 1.4-.3 1.9l-1.3 1.2c1.1 2.6 3.2 4.7 5.8 5.8l1.2-1.3c.5-.5 1.3-.7 1.9-.3l3.3 2c.7.4.8 1.5.2 2.1l-1.5 1.5c-1 1-2.5 1.4-3.9.9-5.2-1.8-9.3-5.9-11.1-11.1-.5-1.4-.1-2.9.9-3.9z" fill={fg} />
  </svg>
);
