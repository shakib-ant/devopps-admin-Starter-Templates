import { ACTIVITY_FEED } from '@/data/dashboardData';
import {
  CreditCard,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const TYPE_META = {
  upgrade: { icon: Sparkles, color: 'text-blue-400 bg-blue-500/10' },
  system: { icon: Terminal, color: 'text-violet-400 bg-violet-500/10' },
  payment: { icon: CreditCard, color: 'text-amber-400 bg-amber-500/10' },
  security: { icon: ShieldCheck, color: 'text-emerald-400 bg-emerald-500/10' },
  refund: { icon: RotateCcw, color: 'text-rose-400 bg-rose-500/10' },
};

export default function ActivityFeed() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Live Activity
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Real-time workspace events
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Live
        </span>
      </div>

      <div className="mt-5 space-y-4">
        {ACTIVITY_FEED.map((item) => {
          const meta = TYPE_META[item.type] || TYPE_META.system;
          const Icon = meta.icon;

          return (
            <div key={item.id} className="flex items-start gap-3">
              <div
                className={cn(
                  'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl',
                  meta.color
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs leading-relaxed text-foreground">
                  <span className="font-semibold">{item.actor}</span>{' '}
                  <span className="text-muted-foreground">{item.action}</span>
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">
                  {item.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
