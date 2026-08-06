'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';

const matrixRows = [
  { key: 'feat-ocr', label: 'AI OCR Extraction', starter: true, growth: true, business: true },
  { key: 'feat-bulk', label: 'Bulk Processing (100+ images)', starter: false, growth: true, business: true },
  { key: 'feat-pdf', label: 'PDF Export', starter: true, growth: true, business: true },
  { key: 'feat-excel', label: 'Excel Export', starter: false, growth: true, business: true },
  { key: 'feat-tally', label: 'Tally / SAP Export', starter: false, growth: true, business: true },
  { key: 'feat-whatsapp', label: 'WhatsApp Sharing', starter: false, growth: true, business: true },
  { key: 'feat-duplicate', label: 'Smart Duplicate Detection', starter: true, growth: true, business: true },
  { key: 'feat-math', label: 'Math Cross-Check Validation', starter: true, growth: true, business: true },
  { key: 'feat-history', label: '30-Day Bill History', starter: true, growth: true, business: true },
  { key: 'feat-users', label: 'Team Users', starter: '1', growth: '3', business: 'Unlimited' },
  { key: 'feat-api', label: 'API Access', starter: false, growth: false, business: true },
  { key: 'feat-branding', label: 'Custom PDF Branding', starter: false, growth: false, business: true },
  { key: 'feat-manager', label: 'Dedicated Account Manager', starter: false, growth: false, business: true },
  { key: 'feat-sla', label: 'SLA-backed Support', starter: false, growth: false, business: true },
];

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === 'string') {
    return <span className="text-sm font-medium text-primary text-mono">{value}</span>;
  }
  if (value) {
    return <Icon name="CheckCircleIcon" size={18} variant="solid" className="text-success mx-auto" />;
  }
  return <Icon name="MinusIcon" size={18} variant="outline" className="text-muted-foreground/30 mx-auto" />;
}

export default function FeatureMatrix({ billingCycle }: { billingCycle: 'monthly' | 'yearly' }) {
  return (
    <div className="glass-card rounded-2xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h2 className="text-base font-semibold text-foreground">Full Feature Comparison</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Everything included in each plan</p>
      </div>
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[520px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground tracking-wide w-1/2">
                Feature
              </th>
              {['Starter', 'Growth', 'Business'].map(t => (
                <th key={`matrix-head-${t}`} className="text-center px-4 py-3 text-xs font-semibold text-foreground">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrixRows.map((row, i) => (
              <tr
                key={row.key}
                className={`border-b border-border/50 transition-colors hover:bg-muted/20 ${i % 2 === 0 ? '' : 'bg-muted/10'}`}
              >
                <td className="px-6 py-3 text-sm text-foreground">{row.label}</td>
                <td className="px-4 py-3 text-center">
                  <Cell value={row.starter} />
                </td>
                <td className="px-4 py-3 text-center bg-primary/5">
                  <Cell value={row.growth} />
                </td>
                <td className="px-4 py-3 text-center">
                  <Cell value={row.business} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}