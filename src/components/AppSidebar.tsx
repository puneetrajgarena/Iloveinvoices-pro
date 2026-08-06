'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const navItems = [
  { key: 'nav-scanner', href: '/scanner-main-workspace', icon: 'CameraIcon', label: 'Scanner', badge: null },
  { key: 'nav-history', href: '/history-hub', icon: 'ClockIcon', label: 'History', badge: '3' },
  { key: 'nav-subscription', href: '/subscription-view', icon: 'SparklesIcon', label: 'Subscription', badge: null },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`hidden lg:flex flex-col bg-card border-r border-border transition-all duration-300 ease-in-out ${collapsed ? 'w-16' : 'w-56'} shrink-0`}
    >
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-border ${collapsed ? 'justify-center px-0' : ''}`}>
        <AppLogo size={32} />
        {!collapsed && (
          <span className="font-semibold text-sm text-foreground tracking-tight whitespace-nowrap overflow-hidden">
            iloveinvoices<span className="text-primary"> pro</span>
          </span>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navItems.map(item => {
          const isActive = pathname === item.href || (item.href === '/scanner-main-workspace' && pathname === '/');
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative
                ${isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}
                ${collapsed ? 'justify-center px-0' : ''}`}
              title={collapsed ? item.label : undefined}
            >
              <Icon name={item.icon as 'CameraIcon'} size={18} variant="outline" className="shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {!collapsed && item.badge && (
                <span className="ml-auto text-xs font-semibold px-1.5 py-0.5 rounded-full bg-warning/20 text-warning">
                  {item.badge}
                </span>
              )}
              {collapsed && item.badge && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-warning" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom: collapse toggle + user */}
      <div className="border-t border-border px-2 py-3 space-y-2">
        <div className={`flex items-center gap-3 px-3 py-2 rounded-lg ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <span className="text-xs font-bold text-primary">RL</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-foreground truncate">Ravi Logistics</p>
              <p className="text-xs text-muted-foreground truncate">Growth Plan</p>
            </div>
          )}
        </div>
        <button
          onClick={() => setCollapsed(c => !c)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all duration-150"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <Icon name={collapsed ? 'ChevronRightIcon' : 'ChevronLeftIcon'} size={14} variant="outline" />
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}