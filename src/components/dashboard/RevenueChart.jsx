import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function RevenueChart({ series, range }) {
  const [metric, setMetric] = useState('revenue');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const values = series.map((item) => item[metric]);
  const maxVal = Math.max(...values) * 1.15 || 10;

  const svgWidth = 680;
  const svgHeight = 240;
  const padX = 28;
  const padY = 20;
  const plotW = svgWidth - padX * 2;
  const plotH = svgHeight - padY * 2;

  const points = series.map((item, idx) => {
    const x =
      series.length === 1
        ? padX + plotW / 2
        : padX + (idx / (series.length - 1)) * plotW;
    const y = padY + plotH - (item[metric] / maxVal) * plotH;
    return { x, y, ...item };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
          padY + plotH
        ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padY + plotH).toFixed(1)} Z`
      : '';

  const formatVal = (val) =>
    metric === 'revenue' ? `$${val.toLocaleString()}` : `${val} orders`;

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Performance Trajectory
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {metric === 'revenue' ? 'Gross revenue' : 'Completed order volume'}{' '}
            over {range}
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-border bg-muted/60 p-1">
          {['revenue', 'orders'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMetric(m)}
              className={cn(
                'rounded-lg px-3 py-1 text-xs font-medium capitalize transition-all',
                metric === m
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Area */}
      <div className="relative mt-5 w-full">
        {activePoint && (
          <div
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-xl border border-border bg-popover/95 px-3 py-1.5 text-xs shadow-xl backdrop-blur-md"
            style={{
              left: `${(activePoint.x / svgWidth) * 100}%`,
            }}
          >
            <p className="font-medium text-muted-foreground">
              {activePoint.label}
            </p>
            <p className="font-mono font-bold text-foreground">
              {formatVal(activePoint[metric])}
            </p>
          </div>
        )}

        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="h-60 w-full overflow-visible"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
            const y = padY + plotH * t;
            return (
              <line
                key={i}
                x1={padX}
                y1={y}
                x2={svgWidth - padX}
                y2={y}
                stroke="hsl(var(--border))"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
            );
          })}

          {/* Area Fill */}
          <path d={areaPath} fill="url(#heroAreaGrad)" />

          {/* Main Line */}
          <path
            d={linePath}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Hover Vertical Guide */}
          {activePoint && (
            <line
              x1={activePoint.x}
              y1={padY}
              x2={activePoint.x}
              y2={padY + plotH}
              stroke="#3b82f6"
              strokeOpacity="0.4"
              strokeDasharray="3 3"
              strokeWidth="1.5"
            />
          )}

          {/* Data Points & Labels */}
          {points.map((pt, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <g
                key={pt.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="cursor-pointer"
              >
                <rect
                  x={pt.x - plotW / (series.length * 2)}
                  y={padY}
                  width={plotW / series.length}
                  height={plotH}
                  fill="transparent"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 6 : 3.5}
                  fill={isHovered ? '#60a5fa' : '#3b82f6'}
                  stroke="hsl(var(--card))"
                  strokeWidth="2"
                  className="transition-all duration-150"
                />
                <text
                  x={pt.x}
                  y={svgHeight - 2}
                  textAnchor="middle"
                  className="fill-muted-foreground font-mono text-[10px]"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
