'use client';
import React, { useState } from 'react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';
import { subscriptionTiers, currentSubscription } from '@/lib/mockData';
import UsageMeter from './UsageMeter';
import PricingCard from './PricingCard';
import FeatureMatrix from './FeatureMatrix';

export default function SubscriptionView() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>(
    currentSubscription.billingCycle
  );

  return (
    <div className="min-h-full bg-background invoice-grid-bg">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 py-8 pb-24 lg:pb-10">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Icon name="SparklesIcon" size={14} variant="solid" className="text-primary" />
            <span className="text-xs font-semibold text-primary">Subscription & Billing</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">
            Simple, transparent pricing
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Scale your invoice processing as your business grows. Switch plans anytime.
          </p>
        </div>

        {/* Current plan usage */}
        <UsageMeter />

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className={`text-sm font-medium transition-colors ${billingCycle === 'monthly' ? 'text-foreground' : 'text-muted-foreground'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(c => c === 'monthly' ? 'yearly' : 'monthly')}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${billingCycle === 'yearly' ? 'bg-primary' : 'bg-muted'}`}
            aria-label="Toggle billing cycle"
            role="switch"
            aria-checked={billingCycle === 'yearly'}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0.5'}`}
            />
          </button>
          <span className={`text-sm font-medium transition-colors ${billingCycle === 'yearly' ? 'text-foreground' : 'text-muted-foreground'}`}>
            Yearly
          </span>
          {billingCycle === 'yearly' && (
            <span className="px-2 py-0.5 rounded-full bg-success/15 text-success text-xs font-semibold border border-success/25 animate-fade-in">
              Save up to 17%
            </span>
          )}
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {subscriptionTiers.map(tier => (
            <PricingCard
              key={tier.id}
              tier={tier}
              billingCycle={billingCycle}
              isCurrentPlan={tier.id === currentSubscription.tier}
              onUpgrade={() => {
                if (tier.id === currentSubscription.tier) {
                  toast.info('You are already on this plan.');
                  return;
                }
                // Backend: replace with actual subscription upgrade API call
                toast.success(`Upgrading to ${tier.name} plan… Redirecting to payment gateway.`);
              }}
            />
          ))}
        </div>

        {/* Feature matrix */}
        <FeatureMatrix billingCycle={billingCycle} />

        {/* FAQ / trust row */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { key: 'trust-cancel', icon: 'ArrowPathIcon', title: 'Cancel anytime', desc: 'No lock-in. Downgrade or cancel from your account settings with one click.' },
            { key: 'trust-data', icon: 'LockClosedIcon', title: 'Your data is safe', desc: 'All invoices encrypted at rest. Auto-purged after 30 days per your settings.' },
            { key: 'trust-support', icon: 'ChatBubbleLeftRightIcon', title: 'Priority support', desc: 'Growth and Business plans include SLA-backed support with <4hr response.' },
          ].map(item => (
            <div key={item.key} className="glass-card rounded-xl p-4 flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <Icon name={item.icon as 'ArrowPathIcon'} size={16} variant="outline" className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}