import { useState, useRef, useEffect } from 'react';
import {
  Bell,
  CheckCheck,
  Menu,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Topbar({
  activeView,
  theme,
  onToggleTheme,
  onOpenMobileMenu,
  onOpenCommandPalette,
  notifications,
  onMarkAllRead,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const viewTitles = {
    overview: 'Executive Overview',
    analytics: 'Traffic & Funnel Analytics',
    orders: 'Order Management',
    customers: 'Customer Directory',
    settings: 'Workspace Settings',
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/80 px-4 backdrop-blur-xl sm:px-6">
      {/* Left: Mobile menu + Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="rounded-lg border border-border bg-card p-2 text-muted-foreground hover:text-foreground lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs font-medium text-muted-foreground sm:inline">
              CommandOS
            </span>
            <span className="hidden text-xs text-muted-foreground/50 sm:inline">
              /
            </span>
            <h1 className="text-sm font-semibold text-foreground sm:text-base">
              {viewTitles[activeView] || 'Dashboard'}
            </h1>
          </div>
        </div>
      </div>

      {/* Right: Search, Theme, Notifications, Profile */}
      <div className="flex items-center gap-2.5">
        {/* Command Palette Trigger */}
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="hidden items-center gap-2.5 rounded-xl border border-border bg-card/80 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:flex"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Quick search...</span>
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
            Ctrl K
          </kbd>
        </button>

        {/* Mobile search icon */}
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="rounded-xl border border-border bg-card p-2 text-muted-foreground hover:text-foreground sm:hidden"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          className="rounded-xl border border-border bg-card p-2 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-indigo-500" />
          )}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative rounded-xl border border-border bg-card p-2 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-blue-500 ring-2 ring-card" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                  >
                    <CheckCheck className="h-3 w-3" />
                    Mark all read
                  </button>
                )}
              </div>

              <div className="divide-y divide-border/60">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className={cn(
                      'px-4 py-3 transition-colors hover:bg-accent/50',
                      item.unread && 'bg-primary/5'
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold text-foreground">
                        {item.title}
                      </p>
                      <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Admin Avatar */}
        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card py-1 pl-1.5 pr-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 text-xs font-bold text-white">
            DS
          </div>
          <div className="hidden text-left md:block">
            <p className="text-xs font-semibold leading-none text-foreground">
              Dr. Samdani
            </p>
            <p className="mt-0.5 text-[10px] leading-none text-muted-foreground">
              Super Admin
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
