// Riso-print artwork for /latest. Every shape is a flat ink laid down with
// multiply, so where two inks cross they darken the way overprinted riso
// layers do. Layers carry a class so CSS can "print" them in on load or nudge
// them out of register on hover.

import type { CSSProperties, JSX } from "react";

export const INK = {
  blue: "#3255A4",
  pink: "#FF48B0",
  yellow: "#FFE800",
  green: "#00A95C",
  orange: "#FF6C2F",
};

type Ink = keyof typeof INK;

const multiply: CSSProperties = { mixBlendMode: "multiply" };

// Slightly ragged edges, as if the ink bled into the paper.
function InkEdge({ id, scale = 3 }: { id: string; scale?: number }) {
  return (
    <filter id={id}>
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7" />
      <feDisplacementMap in="SourceGraphic" scale={scale} />
    </filter>
  );
}

function Halftone({ id, ink, size = 7, r = 1.6 }: { id: string; ink: Ink; size?: number; r?: number }) {
  return (
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
      <circle cx={size / 2} cy={size / 2} r={r} fill={INK[ink]} />
    </pattern>
  );
}

/* ── hero landscape ─────────────────────────────────────────────── */

export function Landscape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 340" className={className} aria-hidden>
      <defs>
        <InkEdge id="edge-land" />
        <Halftone id="ht-sun" ink="orange" />
        <Halftone id="ht-hill" ink="blue" size={6} r={1.2} />
        <clipPath id="sun-low">
          <rect x="560" y="160" width="300" height="140" />
        </clipPath>
      </defs>

      <g filter="url(#edge-land)">
        {/* yellow pass */}
        <g className="print" style={{ "--d": "0ms", "--x": "-14px", "--y": "8px" } as CSSProperties}>
          <circle cx="700" cy="150" r="122" fill={INK.yellow} style={multiply} />
          <circle cx="160" cy="92" r="18" fill={INK.yellow} style={multiply} />
        </g>

        {/* pink pass */}
        <g className="print" style={{ "--d": "140ms", "--x": "12px", "--y": "-10px" } as CSSProperties}>
          <path d="M60 340 A230 230 0 0 1 520 340 L430 340 A140 140 0 0 0 150 340 Z" fill={INK.pink} style={multiply} />
          <circle cx="890" cy="84" r="20" fill={INK.pink} style={multiply} />
          <path d="M540 58 L546 74 L562 80 L546 86 L540 102 L534 86 L518 80 L534 74 Z" fill={INK.pink} style={multiply} />
        </g>

        {/* orange halftone on the low half of the sun */}
        <g className="print" style={{ "--d": "260ms", "--x": "-8px", "--y": "-6px" } as CSSProperties}>
          <circle cx="700" cy="150" r="122" fill="url(#ht-sun)" clipPath="url(#sun-low)" style={multiply} />
        </g>

        {/* blue pass */}
        <g className="print" style={{ "--d": "380ms", "--x": "10px", "--y": "10px" } as CSSProperties}>
          <path
            d="M0 266 C120 216 240 222 360 258 C470 292 560 298 660 266 C770 230 880 226 1000 258 L1000 340 L0 340 Z"
            fill={INK.blue}
            style={multiply}
          />
          <g fill="none" stroke={INK.blue} strokeWidth="3.2" strokeLinecap="round" style={multiply}>
            {/* a key line around the sun, printed a little off */}
            <circle cx="708" cy="143" r="122" strokeWidth="2" opacity="0.8" />
            {/* birds */}
            <path d="M548 132 q9 -10 18 0 q9 -10 18 0" />
            <path d="M598 104 q7 -8 14 0 q7 -8 14 0" />
            {/* someone on the hill, looking at the sun */}
            <circle cx="436" cy="226" r="7.5" fill={INK.blue} />
            <path d="M436 234 L436 252 M436 240 L446 248 M436 240 L428 249 M436 252 L429 266 M436 252 L443 266" />
          </g>
        </g>

        {/* green pass */}
        <g className="print" style={{ "--d": "500ms", "--x": "-10px", "--y": "6px" } as CSSProperties}>
          <path
            d="M0 312 C160 280 300 290 440 310 C590 332 760 296 1000 306 L1000 340 L0 340 Z"
            fill={INK.green}
            style={multiply}
          />
          <path
            d="M0 312 C160 280 300 290 440 310 C590 332 760 296 1000 306 L1000 340 L0 340 Z"
            fill="url(#ht-hill)"
            opacity="0.5"
            style={multiply}
          />
          <g fill="none" stroke={INK.green} strokeWidth="3" strokeLinecap="round" style={multiply}>
            <path d="M120 296 l-3 -16 M128 296 l2 -14 M136 297 l5 -12" />
            <path d="M820 290 l-3 -14 M828 290 l1 -16 M836 291 l5 -11" />
          </g>
        </g>
      </g>
    </svg>
  );
}

/* ── sunset for the footer ──────────────────────────────────────── */

export function Sunset({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 220" className={className} aria-hidden>
      <defs>
        <InkEdge id="edge-sunset" />
        <Halftone id="ht-water" ink="blue" size={7} r={1.5} />
      </defs>
      <g filter="url(#edge-sunset)">
        <circle cx="500" cy="168" r="120" fill={INK.pink} style={multiply} />
        <circle cx="520" cy="178" r="74" fill={INK.yellow} style={multiply} />
        <rect x="0" y="168" width="1000" height="52" fill={INK.blue} style={multiply} />
        <rect x="0" y="168" width="1000" height="52" fill="url(#ht-water)" style={multiply} />
        <g fill="none" stroke={INK.yellow} strokeWidth="4" strokeLinecap="round">
          <path d="M420 184 h160 M450 198 h100 M478 210 h44" />
        </g>
      </g>
    </svg>
  );
}

/* ── project glyphs ─────────────────────────────────────────────── */

type ShapeName = "circle" | "half" | "arch" | "square" | "triangle" | "blob";

// Each shape is drawn inside a 100×100 box.
const shapes: Record<ShapeName, (fill: string) => JSX.Element> = {
  circle: (fill) => <circle cx="50" cy="50" r="40" fill={fill} />,
  half: (fill) => <path d="M10 64 A40 40 0 0 1 90 64 Z" fill={fill} />,
  arch: (fill) => <path d="M10 86 A40 40 0 0 1 90 86 L70 86 A20 20 0 0 0 30 86 Z" fill={fill} />,
  square: (fill) => <rect x="18" y="18" width="64" height="64" rx="4" transform="rotate(12 50 50)" fill={fill} />,
  triangle: (fill) => <path d="M50 12 L88 82 L12 82 Z" fill={fill} />,
  blob: (fill) => (
    <path d="M30 18 C50 4 82 10 90 36 C98 62 84 90 54 92 C24 94 6 74 10 50 C12 34 18 26 30 18 Z" fill={fill} />
  ),
};

type Layer = [ShapeName, Ink, number, number, number];

// One pair of overprinted shapes per project, in list order.
const glyphs: [Layer, Layer][] = [
  [["circle", "yellow", 12, 10, 0.95], ["half", "pink", 36, 44, 0.95]],
  [["square", "blue", 10, 24, 0.85], ["circle", "yellow", 46, 12, 0.8]],
  [["arch", "pink", 14, 14, 1.05], ["circle", "green", 52, 50, 0.6]],
  [["triangle", "green", 12, 10, 0.95], ["circle", "blue", 46, 50, 0.65]],
  [["circle", "orange", 10, 34, 0.8], ["arch", "blue", 38, 14, 0.95]],
  [["blob", "yellow", 12, 12, 1], ["square", "pink", 56, 56, 0.55]],
  [["half", "blue", 14, 34, 0.95], ["circle", "orange", 56, 12, 0.55]],
  [["circle", "pink", 14, 14, 0.85], ["arch", "green", 36, 44, 0.85]],
  [["triangle", "blue", 18, 18, 0.85], ["square", "yellow", 44, 50, 0.6]],
];

export function Glyph({ index, className }: { index: number; className?: string }) {
  const [a, b] = glyphs[index % glyphs.length];
  const id = `ht-glyph-${index}`;
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden>
      <defs>
        <Halftone id={id} ink="blue" size={5} r={1} />
      </defs>
      {[a, b].map(([name, ink, x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <g className={i === 0 ? "glyph-a" : "glyph-b"} style={multiply}>
            {shapes[name](INK[ink])}
            {i === 0 && <g opacity="0.35">{shapes[name](`url(#${id})`)}</g>}
          </g>
        </g>
      ))}
    </svg>
  );
}

/* ── colored blobs behind the line sketches ─────────────────────── */

const blobs = [
  "M38 30 C70 4 140 8 168 40 C196 72 178 128 132 144 C86 160 30 146 16 106 C2 66 14 46 38 30Z",
  "M30 52 C40 16 110 6 150 24 C190 42 192 102 160 130 C128 158 60 154 32 128 C4 102 22 80 30 52Z",
  "M54 22 C96 2 170 20 182 66 C194 112 150 150 100 150 C50 150 10 124 14 82 C18 40 30 34 54 22Z",
  "M100 14 C150 14 186 46 186 86 C186 126 146 152 100 152 C54 152 14 126 14 86 C14 46 50 14 100 14Z",
];

const tints: [Ink, number][] = [
  ["yellow", 1],
  ["pink", 0.45],
  ["green", 0.35],
  ["orange", 0.45],
];

export function Inked({
  index,
  children,
  className = "",
}: {
  index: number;
  children: React.ReactNode;
  className?: string;
}) {
  const [ink, opacity] = tints[index % tints.length];
  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 200 160"
        preserveAspectRatio="none"
        className="blob absolute inset-[6%] h-[88%] w-[88%]"
        aria-hidden
      >
        <path d={blobs[index % blobs.length]} fill={INK[ink]} opacity={opacity} />
      </svg>
      <div className="relative text-ink-blue mix-blend-multiply">{children}</div>
    </div>
  );
}

/* ── small section marks ────────────────────────────────────────── */

const marks: [ShapeName, Ink][] = [
  ["circle", "yellow"],
  ["triangle", "pink"],
  ["half", "green"],
  ["square", "orange"],
  ["arch", "blue"],
  ["blob", "pink"],
  ["circle", "green"],
];

export function Mark({ index, className }: { index: number; className?: string }) {
  const [name, ink] = marks[index % marks.length];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g style={multiply}>{shapes[name](INK[ink])}</g>
    </svg>
  );
}
