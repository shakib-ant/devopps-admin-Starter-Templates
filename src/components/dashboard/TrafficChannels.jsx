import { TRAFFIC_CHANNELS } from '@/data/dashboardData';
import { cn } from '@/lib/utils';
import { Globe } from 'lucide-react';

export default function TrafficChannels() {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Traffic Channels
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Acquisition breakdown
          </p>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Globe className="h-4 w-4" />
        </div>
      </div>

      {/* Stacked Segment Bar */}
      <div className="mt-5 flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
        {TRAFFIC_CHANNELS.map((ch) => (
          <div
            key={ch.name}
            style={{ width: `${ch.share}%` }}
            className={cn('h-full transition-all duration-300', ch.color)}
            title={`${ch.name}: ${ch.share}%`}
          />
        ))}
      </div>

      {/* Channel List */}
      <div className="mt-5 space-y-3.5">
        {TRAFFIC_CHANNELS.map((ch) => (
          <div key={ch.name} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className={cn('h-2 w-2 rounded-full', ch.color)} />
                <span className="font-medium text-foreground">{ch.name}</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <span className="text-muted-foreground">{ch.visitors}</span>
                <span className="font-semibold text-foreground">
                  {ch.share}%
                </span>
              </div>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                style={{ width: `${ch.share}%` }}
                className={cn('h-full rounded-full', ch.color)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-border/80 bg-muted/40 px-3.5 py-2.5 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">115,080</span> total
        sessions tracked this period.
      </div>
    </div>
  );
}
