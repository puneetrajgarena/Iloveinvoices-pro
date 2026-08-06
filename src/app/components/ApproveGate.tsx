'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { safeParse } from '@/lib/errorDiagnostics';

interface Props {
  vendorName: string;
  grandTotal: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ApproveGate({ vendorName, grandTotal, onConfirm, onCancel }: Props) {
  const amount = safeParse(grandTotal);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative glass-card rounded-2xl p-6 w-full max-w-sm border border-border animate-slide-up glow-primary">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-success/15 flex items-center justify-center">
            <Icon name="CheckCircleIcon" size={20} variant="solid" className="text-success" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Approve Invoice</h3>
            <p className="text-xs text-muted-foreground">This action cannot be undone</p>
          </div>
        </div>

        <div className="bg-muted rounded-xl p-4 mb-5 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Vendor</span>
            <span className="text-foreground font-medium truncate ml-4">{vendorName || 'Unknown Vendor'}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Grand Total</span>
            <span className="text-success font-bold text-mono">₹{amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Timestamp</span>
            <span className="text-foreground text-mono text-xs">06/08/2026 00:51:05</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={onCancel} className="btn-ghost flex-1 py-2.5 rounded-xl text-sm font-medium">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn-primary flex-1 py-2.5 rounded-xl text-sm font-semibold">
            Approve & Save
          </button>
        </div>
      </div>
    </div>
  );
}