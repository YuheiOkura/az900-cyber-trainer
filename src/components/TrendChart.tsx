import type { TrendPoint } from '../types/index';

interface TrendChartProps {
  trend: TrendPoint[];
}

export default function TrendChart({ trend }: TrendChartProps) {
  if (!trend || trend.length === 0) return null;

  const w = 420;
  const h = 135;
  const padL = 34;
  const padR = 16;
  const padT = 16;
  const padB = 26;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const passY = padT + plotH * (1 - 0.7);

  const coords = trend.map((t, i) => {
    const x = trend.length === 1 ? padL + plotW / 2 : padL + (plotW * i) / (trend.length - 1);
    const y = padT + plotH * (1 - t.acc / 100);
    return { x, y, ...t };
  });

  const polyline = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const area =
    coords.length > 1
      ? `${coords[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} ${polyline} ${coords[
          coords.length - 1
        ].x.toFixed(1)},${(padT + plotH).toFixed(1)}`
      : '';

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
      <defs>
        <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.0" />
        </linearGradient>
      </defs>

      <line
        x1={padL}
        y1={passY.toFixed(1)}
        x2={w - padR}
        y2={passY.toFixed(1)}
        stroke="rgba(0,240,168,0.45)"
        strokeDasharray="4 3"
        strokeWidth="1"
      />
      <text x="4" y={(passY + 3).toFixed(1)} fill="#00F0A8" fontSize="9.5" fontFamily="monospace">
        70%
      </text>
      <line
        x1={padL}
        y1={padT + plotH}
        x2={w - padR}
        y2={padT + plotH}
        stroke="rgba(56,189,248,0.2)"
        strokeWidth="1"
      />

      {area && <polygon points={area} fill="url(#trendGrad)" />}
      {coords.length > 1 && (
        <polyline points={polyline} fill="none" stroke="#00D4FF" strokeWidth="2.2" />
      )}

      {coords.map((c) => (
        <g key={c.label}>
          <circle
            cx={c.x.toFixed(1)}
            cy={c.y.toFixed(1)}
            r="4"
            fill={c.acc >= 70 ? '#00F0A8' : '#FFB82E'}
            stroke="#050912"
            strokeWidth="1.5"
          />
          <text
            x={c.x.toFixed(1)}
            y={(c.y - 8).toFixed(1)}
            textAnchor="middle"
            fill="#E8F3FF"
            fontSize="9.5"
            fontFamily="monospace"
          >
            {c.acc}%
          </text>
          <text
            x={c.x.toFixed(1)}
            y={(h - 6).toFixed(1)}
            textAnchor="middle"
            fill="#6F89AC"
            fontSize="9"
            fontFamily="monospace"
          >
            {c.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
