import type { AxisStat } from '../types/index';

interface RadarChartProps {
  axisStats: AxisStat[];
}

export default function RadarChart({ axisStats }: RadarChartProps) {
  const cx = 150;
  const cy = 145;
  const maxR = 92;
  const n = axisStats.length;
  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const pt = (r: number, i: number): [number, number] => [
    cx + r * Math.cos(angle(i)),
    cy + r * Math.sin(angle(i))
  ];

  const toPoly = (factorFn: (ax: AxisStat, i: number) => number) =>
    axisStats
      .map((ax, i) => pt(maxR * factorFn(ax, i), i).map((v) => v.toFixed(1)).join(','))
      .join(' ');

  return (
    <svg viewBox="0 0 300 295" className="w-full max-w-[320px] mx-auto overflow-visible">
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <polygon
          key={f}
          points={toPoly(() => f)}
          fill="none"
          stroke="rgba(56,189,248,0.16)"
          strokeWidth="1"
        />
      ))}

      {axisStats.map((ax, i) => {
        const [x, y] = pt(maxR, i);
        return (
          <line
            key={ax.key}
            x1={cx}
            y1={cy}
            x2={x.toFixed(1)}
            y2={y.toFixed(1)}
            stroke="rgba(56,189,248,0.16)"
            strokeWidth="1"
          />
        );
      })}

      {/* 70% pass target line */}
      <polygon
        points={toPoly(() => 0.7)}
        fill="none"
        stroke="rgba(0,240,168,0.4)"
        strokeDasharray="4 3"
        strokeWidth="1.2"
      />

      {/* User skill polygon */}
      <polygon
        points={toPoly((ax) => (ax.hasData ? Math.max(0.12, ax.accuracy / 100) : 0.08))}
        fill="rgba(0,212,255,0.22)"
        stroke="#00D4FF"
        strokeWidth="2"
      />

      {axisStats.map((ax, i) => {
        const val = ax.hasData ? Math.max(0.12, ax.accuracy / 100) : 0.08;
        const [x, y] = pt(maxR * val, i);
        const col = !ax.hasData
          ? '#587092'
          : ax.accuracy >= 70
            ? '#00F0A8'
            : ax.accuracy >= 50
              ? '#FFB82E'
              : '#FF3B6B';
        return (
          <circle
            key={`dot-${ax.key}`}
            cx={x.toFixed(1)}
            cy={y.toFixed(1)}
            r="4"
            fill={col}
            stroke="#050912"
            strokeWidth="1.5"
          />
        );
      })}

      {axisStats.map((ax, i) => {
        const [x, y] = pt(maxR + 24, i);
        const anchor = Math.abs(x - cx) < 10 ? 'middle' : x > cx ? 'start' : 'end';
        const pctTxt = ax.hasData ? `${ax.accuracy}%` : '--';
        return (
          <g key={`lbl-${ax.key}`}>
            <text
              x={x.toFixed(1)}
              y={(y - 2).toFixed(1)}
              textAnchor={anchor}
              fill="#C8DFF7"
              fontSize="11"
              fontWeight="600"
            >
              {ax.label}
            </text>
            <text
              x={x.toFixed(1)}
              y={(y + 12).toFixed(1)}
              textAnchor={anchor}
              fill="#00D4FF"
              fontSize="10.5"
              fontFamily="monospace"
            >
              {pctTxt}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
