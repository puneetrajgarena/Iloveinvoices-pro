'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { currentSubscription, subscriptionTiers } from '@/lib/mockData';

export default function UsageMeter() {
  const { billsUsed, billsLimit, renewalDate, tier } = currentSubscription;
  const pct = Math.min((billsUsed / billsLimit) * 100, 100);
  const currentTier = subscriptionTiers.find(t => t.id === tier);
  const isNearLimit = pct >= 80;
  const isAtLimit = pct >= 100;

  const barColor = isAtLimit
    ? 'bg-danger'
    : isNearLimit
    ? 'bg-warning' :'bg-primary';

  return (
    <div className="glass-card rounded-2xl p-5 mb-8 border border-border">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Current Plan</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-primary/15 text-primary border border-primary/25">
              {currentTier?.name ?? 'Growth'}
            </span>
          </div>
          <p className="text-lg font-bold text-foreground">
            ₹{currentTier?.monthlyPrice.toLocaleString('en-IN')}/month
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">Renews on {renewalDate}</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="btn-ghost px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5">
            <Icon name="CreditCardIcon" size={14} variant="outline" />
            Manage Billing
          </button>
          <button className="btn-ghost px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 text-danger hover:border-danger/30 hover:text-danger hover:bg-danger/5">
            <Icon name="ArrowDownCircleIcon" size={14} variant="outline" />
            Downgrade
          </button>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-muted-foreground">Monthly Usage</span>
          <span className={`text-xs font-bold text-mono ${isAtLimit ? 'text-danger' : isNearLimit ? 'text-warning' : 'text-foreground'}`}>
            {billsUsed.toLocaleString('en-IN')} / {billsLimit.toLocaleString('en-IN')} bills
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-muted overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${barColor}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-xs text-muted-foreground">{pct.toFixed(0)}% used</span>
          {isNearLimit && !isAtLimit && (
            <span className="flex items-center gap-1 text-xs text-warning font-medium">
              <Icon name="ExclamationTriangleIcon" size={12} variant="solid" />
              {billsLimit - billsUsed} bills remaining — consider upgrading
            </span>
          )}
          {isAtLimit && (
            <span className="flex items-center gap-1 text-xs text-danger font-semibold">
              <Icon name="ExclamationCircleIcon" size={12} variant="solid" />
              Limit reached — upgrade to continue
            </span>
          )}
          {!isNearLimit && (
            <span className="text-xs text-muted-foreground">{billsLimit - billsUsed} remaining</span>
          )}
        </div>
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-border">
        {[
          { key: 'stat-approved', label: 'Approved', value: '312', icon: 'CheckCircleIcon', color: 'text-success' },
          { key: 'stat-exported', label: 'Exported', value: '289', icon: 'ArrowDownTrayIcon', color: 'text-primary' },
          { key: 'stat-pending', label: 'Pending', value: '35', icon: 'ClockIcon', color: 'text-warning' },
        ].map(s => (
          <div key={s.key} className="text-center">
            <Icon name={s.icon as 'CheckCircleIcon'} size={16} variant="outline" className={`${s.color} mx-auto mb-1`} />
            <p className={`text-base font-bold text-mono ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}