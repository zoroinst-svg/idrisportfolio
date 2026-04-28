type Axis = { label: string; value: number };

type Theme = {
  grid: string;
  axis: string;
  fill: string;
  stroke: string;
  dot: string;
  label: string;
  ringStops: number; // number of concentric grid rings
};

const themes: Record<"dark" | "light", Theme> = {
  dark: {
    grid: "rgba(255,255,255,0.10)",
    axis: "rgba(255,255,255,0.18)",
    fill: "rgba(167,147,255,0.28)",
    stroke: "rgba(167,147,255,0.95)",
    dot: "#A793FF",
    label: "rgba(229,229,234,0.85)",
    ringStops: 4,
  },
  light: {
    grid: "rgba(0,0,0,0.08)",
    axis: "rgba(0,0,0,0.14)",
    fill: "rgba(91,63,224,0.18)",
    stroke: "rgba(91,63,224,0.9)",
    dot: "#5B3FE0",
    label: "rgba(20,20,30,0.85)",
    ringStops: 4,
  },
};

function angleFor(i: number, n: number) {
  return -Math.PI / 2 + (i * 2 * Math.PI) / n;
}

function pointAt(cx: number, cy: number, r: number, angle: number) {
  return {
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
  };
}

function labelAnchor(angle: number): "start" | "middle" | "end" {
  const x = Math.cos(angle);
  if (Math.abs(x) < 0.2) return "middle";
  return x > 0 ? "start" : "end";
}

function labelDy(angle: number) {
  const y = Math.sin(angle);
  if (y < -0.5) return -6; // top labels
  if (y > 0.5) return 12; // bottom labels
  return 4;
}

export default function RadarChart({
  axes,
  size = 220,
  theme = "dark",
  labelPadding = 56,
}: {
  axes: Axis[];
  size?: number;
  theme?: "dark" | "light";
  labelPadding?: number;
}) {
  const t = themes[theme];
  const cx = size / 2;
  const cy = size / 2;
  const r = (size - labelPadding * 2) / 2;
  const n = axes.length;

  const ringValues = Array.from({ length: t.ringStops }, (_, i) => (i + 1) / t.ringStops);

  const dataPoints = axes.map((a, i) => pointAt(cx, cy, r * a.value, angleFor(i, n)));
  const dataPath = dataPoints.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ") + " Z";

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width="100%"
      height="100%"
      role="img"
      aria-label="Skill profile radar"
      style={{ overflow: "visible" }}
    >
      {/* Grid rings */}
      {ringValues.map((v) => {
        const pts = Array.from({ length: n }, (_, i) =>
          pointAt(cx, cy, r * v, angleFor(i, n))
        );
        const d =
          pts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ") + " Z";
        return (
          <path
            key={v}
            d={d}
            fill="none"
            stroke={t.grid}
            strokeWidth="1"
          />
        );
      })}

      {/* Axes */}
      {axes.map((_, i) => {
        const p = pointAt(cx, cy, r, angleFor(i, n));
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke={t.axis}
            strokeWidth="1"
          />
        );
      })}

      {/* Data polygon */}
      <path d={dataPath} fill={t.fill} stroke={t.stroke} strokeWidth="1.5" strokeLinejoin="round" />

      {/* Data dots */}
      {dataPoints.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="2.5" fill={t.dot} />
      ))}

      {/* Labels */}
      {axes.map((a, i) => {
        const ang = angleFor(i, n);
        const labelP = pointAt(cx, cy, r + 12, ang);
        return (
          <text
            key={i}
            x={labelP.x}
            y={labelP.y + labelDy(ang)}
            fontSize="9"
            fontWeight={500}
            fill={t.label}
            textAnchor={labelAnchor(ang)}
            style={{ fontFamily: "Inter, system-ui, sans-serif" }}
          >
            {a.label}
          </text>
        );
      })}
    </svg>
  );
}
