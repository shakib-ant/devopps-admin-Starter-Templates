import {
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ICONS = {
  revenue: DollarSign,
  users: Users,
  conversion: TrendingUp,
  aov: ShoppingCart,
};

function Sparkline({ data, isUp }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 88;
  const height = 30;

  const points = data
    .map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      <polyline
        fill="none"
        stroke={isUp ? '#10b981' : '#f43f5e'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export default function KpiCards({ kpis }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => {
        const Icon = ICONS[kpi.id] || DollarSign;
        const isUp = kpi.trend === 'up';

        return (
          <div
            key={kpi.id}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  {kpi.label}
                </span>
              </div>

              <span
                className={cn(
                  'inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold',
                  isUp
                    ? 'bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20'
                    : 'bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/20'
                )}
              >
                {isUp ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {kpi.change}
              </span>
            </div>

            <div className="mt-4 flex items-end justify-between gap-2">
              <div>
                <p className="font-mono text-2xl font-bold tracking-tight text-foreground">
                  {kpi.value}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {kpi.subtext}
                </p>
              </div>
              <Sparkline data={kpi.sparkline} isUp={isUp} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
