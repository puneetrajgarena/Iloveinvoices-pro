'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Tier {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  yearlySaving: number;
  billLimitLabel: string;
  features: string[];
  notIncluded: string[];
  color: string;
  accentColor: string;
  popular: boolean;
}

interface Props {
  tier: Tier;
  billingCycle: 'monthly' | 'yearly';
  isCurrentPlan: boolean;
  onUpgrade: () => void;
}

export default function PricingCard({ tier, billingCycle, isCurrentPlan, onUpgrade }: Props) {
  const price = billingCycle === 'monthly' ? tier.monthlyPrice : tier.yearlyPrice;
  const priceLabel = billingCycle === 'monthly' ? '/month' : '/year';

  return (
    <div
      className={`relative rounded-2xl border transition-all duration-300 flex flex-col
        ${tier.popular
          ? 'border-primary/40 glow-primary'
          : isCurrentPlan
          ? 'border-success/30' :'border-border hover:border-border/80'
        }`}
      style={{ background: tier.accentColor }}
    >
      {tier.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary text-background">
            Most Popular
          </span>
        </div>
      )}

      {isCurrentPlan && (
        <div className="absolute -top-3 right-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-success/20 text-success border border-success/30">
            Current Plan
          </span>
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col">
        {/* Tier header */}
        <div className="mb-5">
          <h3 className="text-base font-bold text-foreground">{tier.name}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{tier.billLimitLabel}</p>
        </div>

        {/* Price */}
        <div className="mb-5">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-mono text-foreground">
              ₹{price.toLocaleString('en-IN')}
            </span>
            <span className="text-sm text-muted-foreground">{priceLabel}</span>
          </div>
          {billingCycle === 'yearly' && (
            <p className="text-xs text-success font-medium mt-1 flex items-center gap-1">
              <Icon name="TagIcon" size={11} variant="solid" />
              Save ₹{tier.yearlySaving.toLocaleString('en-IN')} vs monthly
            </p>
          )}
          {billingCycle === 'monthly' && (
            <p className="text-xs text-muted-foreground mt-1">
              ₹{tier.yearlyPrice.toLocaleString('en-IN')}/yr · save ₹{tier.yearlySaving.toLocaleString('en-IN')}
            </p>
          )}
        </div>

        {/* Features */}
        <ul className="space-y-2 flex-1 mb-6">
          {tier.features.map(f => (
            <li key={`feat-${tier.id}-${f}`} className="flex items-start gap-2 text-sm text-foreground">
              <Icon name="CheckIcon" size={14} variant="outline" className="text-success shrink-0 mt-0.5" />
              {f}
            </li>
          ))}
          {tier.notIncluded.map(f => (
            <li key={`notfeat-${tier.id}-${f}`} className="flex items-start gap-2 text-sm text-muted-foreground/50">
              <Icon name="XMarkIcon" size={14} variant="outline" className="shrink-0 mt-0.5" />
              {f}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={onUpgrade}
          className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
            ${isCurrentPlan
              ? 'bg-success/15 text-success border border-success/30 cursor-default'
              : tier.popular
              ? 'btn-primary' :'btn-ghost hover:border-primary/40'
            }`}
        >
          {isCurrentPlan ? 'Current Plan' : `Upgrade to ${tier.name}`}
        </button>
      </div>
    </div>
  );
}