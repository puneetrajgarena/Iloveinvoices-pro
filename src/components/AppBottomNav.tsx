'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

const tabs = [
  { key: 'tab-scanner', href: '/scanner-main-workspace', icon: 'CameraIcon', label: 'Scanner' },
  { key: 'tab-history', href: '/history-hub', icon: 'ClockIcon', label: 'History' },
  { key: 'tab-subscription', href: '/subscription-view', icon: 'SparklesIcon', label: 'Plans' },
];

export default function AppBottomNav() {
  const pathname = usePathname();
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-card/95 backdrop-blur-xl border-t border-border flex items-center justify-around px-2 pb-safe">
      {tabs.map(tab => {
        const isActive = pathname === tab.href || (tab.href === '/scanner-main-workspace' && pathname === '/');
        return (
          <Link
            key={tab.key}
            href={tab.href}
            className={`flex flex-col items-center gap-1 py-3 px-5 rounded-xl transition-all duration-150 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
          >
            <Icon name={tab.icon as 'CameraIcon'} size={20} variant={isActive ? 'solid' : 'outline'} />
            <span className="text-xs font-medium">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}