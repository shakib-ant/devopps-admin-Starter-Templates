import { useEffect, useState } from 'react';
import {
  BarChart3,
  Download,
  LayoutDashboard,
  Moon,
  Search,
  Settings,
  ShoppingBag,
  Sun,
  Users,
  X,
} from 'lucide-react';

export default function CommandPalette({
  open,
  onClose,
  onNavigate,
  onToggleTheme,
  onExportCsv,
  theme,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  if (!open) return null;

  const actions = [
    {
      id: 'nav-overview',
      label: 'Go to Overview',
      group: 'Navigation',
      icon: LayoutDashboard,
      run: () => onNavigate('overview'),
    },
    {
      id: 'nav-analytics',
      label: 'Go to Analytics',
      group: 'Navigation',
      icon: BarChart3,
      run: () => onNavigate('analytics'),
    },
    {
      id: 'nav-orders',
      label: 'Go to Orders',
      group: 'Navigation',
      icon: ShoppingBag,
      run: () => onNavigate('orders'),
    },
    {
      id: 'nav-customers',
      label: 'Go to Customers',
      group: 'Navigation',
      icon: Users,
      run: () => onNavigate('customers'),
    },
    {
      id: 'nav-settings',
      label: 'Go to Settings',
      group: 'Navigation',
      icon: Settings,
      run: () => onNavigate('settings'),
    },
    {
      id: 'action-theme',
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      group: 'Quick Actions',
      icon: theme === 'dark' ? Sun : Moon,
      run: onToggleTheme,
    },
    {
      id: 'action-export',
      label: 'Export Orders as CSV',
      group: 'Quick Actions',
      icon: Download,
      run: onExportCsv,
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to a page..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-muted-foreground">
              No matching commands found.
            </p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-foreground transition-colors hover:bg-accent"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <span>{item.label}</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
