/**
 * Hand-built SVG illustrations. Thick ink outlines + flat palette fills,
 * in the spirit of a retro science textbook.
 */
type P = { className?: string; style?: React.CSSProperties };
const S = { stroke: "#171717", strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function CRT({ className, style, screen = "#41C9A2" }: P & { screen?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={className} style={style} aria-hidden>
      <path d="M40 188 L180 188 L168 206 L52 206 Z" fill="#6748D7" {...S} />
      <rect x="20" y="18" width="180" height="160" rx="14" fill="#F5F0E7" {...S} />
      <rect x="20" y="18" width="180" height="160" rx="14" fill="url(#crt-h)" opacity=".25" />
      <rect x="36" y="32" width="148" height="104" rx="18" fill="#171717" {...S} />
      <rect x="44" y="40" width="132" height="88" rx="12" fill={screen} />
      <g fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700" fill="#171717">
        <text x="54" y="62">&gt; print("hi")</text>
        <text x="54" y="80">hi</text>
        <text x="54" y="98">&gt; _</text>
      </g>
      <rect x="44" y="40" width="132" height="88" rx="12" fill="url(#crt-scan)" opacity=".35" />
      <circle cx="166" cy="156" r="8" fill="#FF4D36" {...S} />
      <circle cx="144" cy="156" r="5" fill="#F3D84B" {...S} />
      <rect x="40" y="150" width="70" height="10" rx="3" fill="#171717" />
      <defs>
        <pattern id="crt-scan" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="2" fill="#171717" />
        </pattern>
        <pattern id="crt-h" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.2" fill="#171717" />
        </pattern>
      </defs>
    </svg>
  );
}

export function Floppy({ className, style }: P) {
  return (
    <svg viewBox="0 0 160 160" className={className} style={style} aria-hidden>
      <path d="M14 14 H128 L146 32 V146 H14 Z" fill="#438DFF" {...S} />
      <rect x="40" y="14" width="70" height="44" fill="#F5F0E7" {...S} />
      <rect x="86" y="22" width="14" height="28" fill="#171717" />
      <rect x="30" y="80" width="100" height="66" fill="#F5F0E7" {...S} />
      <g stroke="#171717" strokeWidth="2">
        <line x1="40" y1="96" x2="120" y2="96" />
        <line x1="40" y1="110" x2="110" y2="110" />
        <line x1="40" y1="124" x2="100" y2="124" />
      </g>
      <text x="40" y="92" fontFamily="JetBrains Mono" fontSize="9" fontWeight="800" fill="#FF4D36">
        UNIX_V4.C
      </text>
    </svg>
  );
}

export function Transistor({ className, style }: P) {
  return (
    <svg viewBox="0 0 140 200" className={className} style={style} aria-hidden>
      <path d="M30 70 V30 A40 40 0 0 1 110 30 V70 Z" fill="#171717" {...S} />
      <rect x="30" y="58" width="80" height="14" fill="#F3D84B" {...S} />
      <g {...S} strokeWidth="5" fill="none">
        <path d="M45 72 V150 L30 190" />
        <path d="M70 72 V190" />
        <path d="M95 72 V150 L110 190" />
      </g>
      <g fontFamily="JetBrains Mono" fontSize="11" fontWeight="800" fill="#171717">
        <text x="14" y="198">E</text>
        <text x="66" y="198" dx="10">B</text>
        <text x="114" y="198">C</text>
      </g>
      <path d="M48 30 Q70 14 92 30" stroke="#F5F0E7" strokeWidth="3" fill="none" opacity=".6" strokeLinecap="round" />
    </svg>
  );
}

export function PunchCard({ className, style }: P) {
  const holes: [number, number][] = [];
  for (let c = 0; c < 18; c++) for (let r = 0; r < 6; r++) if ((c * 7 + r * 3) % 5 === 0 || (c + r) % 7 === 0) holes.push([c, r]);
  return (
    <svg viewBox="0 0 260 130" className={className} style={style} aria-hidden>
      <path d="M22 8 H250 V122 H8 V22 Z" fill="#F3D84B" {...S} />
      {holes.map(([c, r], i) => (
        <rect key={i} x={28 + c * 12} y={22 + r * 16} width="6" height="10" fill="#171717" />
      ))}
      <text x="30" y="118" fontFamily="JetBrains Mono" fontSize="8" fontWeight="700" fill="#171717">
        DO 10 I = 1, 100 · FORTRAN · 1957
      </text>
    </svg>
  );
}

export function Chip({ className, style }: P) {
  return (
    <svg viewBox="0 0 160 160" className={className} style={style} aria-hidden>
      <g {...S} strokeWidth="4">
        {[40, 60, 80, 100, 120].map((p) => (
          <g key={p}>
            <line x1={p} y1="12" x2={p} y2="34" />
            <line x1={p} y1="126" x2={p} y2="148" />
            <line x1="12" y1={p} x2="34" y2={p} />
            <line x1="126" y1={p} x2="148" y2={p} />
          </g>
        ))}
      </g>
      <rect x="30" y="30" width="100" height="100" rx="8" fill="#171717" {...S} />
      <rect x="48" y="48" width="64" height="64" rx="4" fill="#FF4D36" />
      <g stroke="#171717" strokeWidth="2" opacity=".6">
        {[56, 64, 72, 80, 88, 96, 104].map((p) => (
          <line key={p} x1={p} y1="48" x2={p} y2="112" />
        ))}
      </g>
      <circle cx="42" cy="42" r="4" fill="#F5F0E7" />
    </svg>
  );
}

export function Cog({ className, style }: P) {
  const teeth = Array.from({ length: 10 }, (_, i) => i * 36);
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden>
      <g transform="translate(60 60)">
        {teeth.map((a) => (
          <rect key={a} x="-9" y="-56" width="18" height="20" rx="3" fill="#41C9A2" {...S} transform={`rotate(${a})`} />
        ))}
        <circle r="40" fill="#41C9A2" {...S} />
        <circle r="14" fill="#F5F0E7" {...S} />
      </g>
    </svg>
  );
}

export function Pointer({ className, style }: P) {
  return (
    <svg viewBox="0 0 80 100" className={className} style={style} aria-hidden>
      <path d="M10 8 L10 78 L28 62 L40 92 L54 86 L42 56 L66 56 Z" fill="#F5F0E7" {...S} />
    </svg>
  );
}

export function Squiggle({ className, color = "#FF4D36" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 300 24" className={className} preserveAspectRatio="none" aria-hidden>
      <path d="M2 12 Q 14 2 26 12 T 50 12 T 74 12 T 98 12 T 122 12 T 146 12 T 170 12 T 194 12 T 218 12 T 242 12 T 266 12 T 290 12" stroke={color} strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Star({ className, style, fill = "#F3D84B" }: P & { fill?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path d="M50 4 L60 38 L96 40 L67 60 L78 95 L50 74 L22 95 L33 60 L4 40 L40 38 Z" fill={fill} {...S} />
    </svg>
  );
}
