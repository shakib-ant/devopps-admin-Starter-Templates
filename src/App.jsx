import { useEffect, useState } from 'react';
import {
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  RANGE_METRICS,
} from '@/data/dashboardData';
import Sidebar from '@/components/dashboard/Sidebar';
import Topbar from '@/components/dashboard/Topbar';
import CommandPalette from '@/components/dashboard/CommandPalette';
import KpiCards from '@/components/dashboard/KpiCards';
import RevenueChart from '@/components/dashboard/RevenueChart';
import TrafficChannels from '@/components/dashboard/TrafficChannels';
import OrdersTable from '@/components/dashboard/OrdersTable';
import ActivityFeed from '@/components/dashboard/ActivityFeed';
import {
  AnalyticsView,
  CustomersView,
  OrdersView,
  SettingsView,
} from '@/components/dashboard/Views';
import { Download, Plus, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const RANGES = ['7D', '30D', '90D', '12M'];

export default function App() {
  const [activeView, setActiveView] = useState('overview');
  const [range, setRange] = useState('30D');
  const [theme, setTheme] = useState('dark');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [toast, setToast] = useState(null);

  // Sync light/dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  // Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    showToast(`Order ${orderId} marked as ${newStatus}`);
  };

  const handleAddQuickOrder = () => {
    const nextNum = 9842 + orders.length - INITIAL_ORDERS.length;
    const newOrder = {
      id: `ORD-${nextNum}`,
      customer: 'Zayd Rahman',
      email: 'zayd.r@example.com',
      plan: 'Pro Annual',
      amount: 480,
      status: 'Pending',
      date: '2026-12-02 23:00',
      payment: 'Visa •••• 9921',
    };
    setOrders((prev) => [newOrder, ...prev]);
    showToast(`Created sample order ${newOrder.id}`);
  };

  const handleExportCsv = () => {
    const headers = ['ID', 'Customer', 'Email', 'Plan', 'Amount', 'Status', 'Date'];
    const rows = orders.map((o) => [
      o.id,
      o.customer,
      o.email,
      o.plan,
      o.amount,
      o.status,
      o.date,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `commandos-orders-${range.toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Exported orders CSV');
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const currentMetrics = RANGE_METRICS[range];
  const pendingCount = orders.filter((o) => o.status === 'Pending').length;

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        pendingOrdersCount={pendingCount}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          activeView={activeView}
          theme={theme}
          onToggleTheme={() =>
            setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
          }
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenCommandPalette={() => setCommandOpen(true)}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
        />

        <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          {/* Hero Header Strip */}
          {activeView === 'overview' && (
            <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-r from-blue-600/15 via-indigo-500/10 to-violet-600/10 p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    <Sparkles className="h-3 w-3" />
                    Command Center Live
                  </div>
                  <h2 className="mt-2 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    Welcome back, Dr. Samdani
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                    Here is your real-time revenue, traffic, and order pulse for
                    the last <span className="font-semibold text-foreground">{range}</span>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {/* Date Range Selector */}
                  <div className="inline-flex rounded-xl border border-border bg-card/80 p-1 backdrop-blur-sm">
                    {RANGES.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRange(r)}
                        className={cn(
                          'rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition-all',
                          range === r
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {r}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>

                  <button
                    type="button"
                    onClick={handleAddQuickOrder}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-opacity hover:opacity-90"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    New Order
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Active View */}
          {activeView === 'overview' && (
            <>
              <KpiCards kpis={currentMetrics.kpis} />

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <RevenueChart series={currentMetrics.series} range={range} />
                </div>
                <TrafficChannels />
              </div>

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="xl:col-span-2">
                  <OrdersTable
                    orders={orders}
                    onUpdateStatus={handleUpdateOrderStatus}
                    compact
                  />
                </div>
                <ActivityFeed />
              </div>
            </>
          )}

          {activeView === 'analytics' && (
            <AnalyticsView range={range} metrics={currentMetrics} />
          )}

          {activeView === 'orders' && (
            <OrdersView
              orders={orders}
              onUpdateStatus={handleUpdateOrderStatus}
            />
          )}

          {activeView === 'customers' && <CustomersView />}

          {activeView === 'settings' && (
            <SettingsView
              theme={theme}
              onToggleTheme={() =>
                setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
              }
            />
          )}
        </main>
      </div>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={setActiveView}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onExportCsv={handleExportCsv}
        theme={theme}
      />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-border bg-popover px-4 py-2.5 text-xs font-semibold text-foreground shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
