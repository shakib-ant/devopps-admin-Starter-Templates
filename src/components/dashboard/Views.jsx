import { useState } from 'react';
import { CUSTOMERS } from '@/data/dashboardData';
import OrdersTable from './OrdersTable';
import RevenueChart from './RevenueChart';
import TrafficChannels from './TrafficChannels';
import { Check, Search, Shield, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AnalyticsView({ range, metrics }) {
  const funnelSteps = [
    { stage: 'Site Visits', count: '115,080', pct: 100 },
    { stage: 'Product Viewed', count: '68,420', pct: 59 },
    { stage: 'Added to Cart', count: '24,190', pct: 21 },
    { stage: 'Checkout Completed', count: '5,660', pct: 4.9 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart series={metrics.series} range={range} />
        </div>
        <TrafficChannels />
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold text-foreground">
          Conversion Funnel
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          End-to-end user journey drop-off analysis
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {funnelSteps.map((step, i) => (
            <div
              key={step.stage}
              className="rounded-xl border border-border bg-muted/30 p-4"
            >
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Step {i + 1}</span>
                <span className="font-mono font-semibold text-primary">
                  {step.pct}%
                </span>
              </div>
              <p className="mt-2 font-mono text-xl font-bold text-foreground">
                {step.count}
              </p>
              <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                {step.stage}
              </p>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  style={{ width: `${step.pct}%` }}
                  className="h-full rounded-full bg-primary"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CustomersView() {
  const [query, setQuery] = useState('');

  const filtered = CUSTOMERS.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.company.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase())
  );

  const statusBadge = {
    Active: 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/25',
    'At Risk': 'bg-amber-500/10 text-amber-400 ring-amber-500/25',
    Churned: 'bg-rose-500/10 text-rose-400 ring-rose-500/25',
  };

  return (
    <div className="rounded-2xl border border-border bg-card">
      <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Customer Accounts
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {CUSTOMERS.length} verified workspace accounts
          </p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name or company..."
            className="h-9 w-64 rounded-xl border border-border bg-background pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-border text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-3">Customer</th>
              <th className="px-5 py-3">Company</th>
              <th className="px-5 py-3">Tier</th>
              <th className="px-5 py-3">Orders</th>
              <th className="px-5 py-3">Lifetime Value</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-accent/40">
                <td className="px-5 py-3.5">
                  <p className="font-semibold text-foreground">{c.name}</p>
                  <p className="text-[11px] text-muted-foreground">{c.email}</p>
                </td>
                <td className="px-5 py-3.5 text-foreground">{c.company}</td>
                <td className="px-5 py-3.5">
                  <span className="rounded-lg border border-border bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-foreground">
                    {c.tier}
                  </span>
                </td>
                <td className="px-5 py-3.5 font-mono text-muted-foreground">
                  {c.orders}
                </td>
                <td className="px-5 py-3.5 font-mono font-semibold text-foreground">
                  {c.ltv}
                </td>
                <td className="px-5 py-3.5">
                  <span
                    className={cn(
                      'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1',
                      statusBadge[c.status]
                    )}
                  >
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function OrdersView({ orders, onUpdateStatus }) {
  return <OrdersTable orders={orders} onUpdateStatus={onUpdateStatus} />;
}

export function SettingsView({ theme, onToggleTheme }) {
  const [workspaceName, setWorkspaceName] = useState('CommandOS Production');
  const [adminEmail, setAdminEmail] = useState('admin@dr-samdani.dev');
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-border bg-card p-6"
      >
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold text-foreground">
            Workspace Configuration
          </h2>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Manage your admin workspace identity and preferences.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground">
              Workspace Name
            </label>
            <input
              type="text"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              className="h-9 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground">
              Admin Contact Email
            </label>
            <input
              type="email"
              value={adminEmail}
              onChange={(e) => setAdminEmail(e.target.value)}
              className="h-9 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border bg-muted/30 p-3.5">
            <div>
              <p className="text-xs font-semibold text-foreground">
                Appearance Theme
              </p>
              <p className="text-[11px] text-muted-foreground">
                Currently using {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary/40"
            >
              Switch to {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border bg-muted/30 p-3.5">
            <div className="flex items-center gap-2.5">
              <Shield className="h-4 w-4 text-emerald-400" />
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Real-time Anomaly Alerts
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Notify when order volume or traffic spikes
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAlertsEnabled((v) => !v)}
              className={cn(
                'h-6 w-11 rounded-full p-0.5 transition-colors',
                alertsEnabled ? 'bg-primary' : 'bg-muted'
              )}
            >
              <div
                className={cn(
                  'h-5 w-5 rounded-full bg-white transition-transform',
                  alertsEnabled ? 'translate-x-5' : 'translate-x-0'
                )}
              />
            </button>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
              <Check className="h-3.5 w-3.5" />
              Saved!
            </span>
          )}
          <button
            type="submit"
            className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-opacity hover:opacity-90"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
