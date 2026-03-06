import { useId } from "react";

const STRIPE_ANGLES: [number, number][] = [
  [-72, -62],
  [-55, -45],
  [-37, -27],
  [-20, -10],
  [-2,   +8],
  [+15, +25],
  [+33, +43],
  [+50, +60],
  [+68, +78],
];

function circlePoint(deg: number): [number, number] {
  const θ = (deg * Math.PI) / 180;
  return [100 * Math.cos(θ) ** 2, 50 + 50 * Math.sin(2 * θ)];
}

function makeStripePath(a1: number, a2: number): string {
  const [x1, y1] = circlePoint(a1);
  const [x2, y2] = circlePoint(a2);
  const [mx, my] = circlePoint((a1 + a2) / 2);

  // Quadratic bezier control points — pull each side toward the stripe's
  // midpoint angle direction, creating a gentle inward curvature
  const f = 0.44;
  const c1x = (1 - f) * (x1 / 2)        + f * mx;
  const c1y = (1 - f) * ((50 + y1) / 2) + f * my;
  const c2x = (1 - f) * (x2 / 2)        + f * mx;
  const c2y = (1 - f) * ((50 + y2) / 2) + f * my;

  const x1s = x1.toFixed(3), y1s = y1.toFixed(3);
  const x2s = x2.toFixed(3), y2s = y2.toFixed(3);
  const c1xs = c1x.toFixed(3), c1ys = c1y.toFixed(3);
  const c2xs = c2x.toFixed(3), c2ys = c2y.toFixed(3);

  return [
    `M 0,50`,
    `Q ${c1xs},${c1ys} ${x1s},${y1s}`,
    `A 50,50 0 0,1 ${x2s},${y2s}`,
    `Q ${c2xs},${c2ys} 0,50`,
    `Z`,
  ].join(" ");
}

export function generateEnkiSVG(color: string): string {
  const paths = STRIPE_ANGLES.map(([a1, a2]) => makeStripePath(a1, a2));
  return [
    `<svg width="500" height="500" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">`,
    `  <defs><clipPath id="c"><circle cx="50" cy="50" r="49.5"/></clipPath></defs>`,
    `  <g clip-path="url(#c)">`,
    ...paths.map((d) => `    <path d="${d}" fill="${color}"/>`),
    `  </g>`,
    `</svg>`,
  ].join("\n");
}

export function downloadEnkiSVG(color: string, filename: string) {
  const svg = generateEnkiSVG(color);
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

interface EnkiMarkProps {
  color?: string;
  size?: number;
  className?: string;
}

export function EnkiMark({ color = "#1a1a1a", size = 40, className = "" }: EnkiMarkProps) {
  const uid = useId().replace(/:/g, "");
  const clipId = `enki-clip-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="50" cy="50" r="49.5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {STRIPE_ANGLES.map(([a1, a2], i) => (
          <path key={i} d={makeStripePath(a1, a2)} fill={color} />
        ))}
      </g>
    </svg>
  );
}

interface EnkiLogoProps {
  variant?: "light" | "dark";
  size?: number;
  className?: string;
}

export function EnkiLogo({ variant = "light", size = 36, className = "" }: EnkiLogoProps) {
  const markColor = variant === "dark" ? "#1a1a1a" : "#FAD6A5";
  const textColor = variant === "dark" ? "#1a1a1a" : "#FAD6A5";
  return (
    <div className={`flex items-center gap-[0.6em] ${className}`}>
      <EnkiMark color={markColor} size={size} />
      <span
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 600,
          fontSize: size * 0.48,
          color: textColor,
          letterSpacing: "-0.01em",
          lineHeight: 1,
        }}
      >
        Enki Solutions
      </span>
    </div>
  );
}
