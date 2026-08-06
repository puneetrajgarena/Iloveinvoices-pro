'use client';
import React, { useState, useCallback } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { toast } from 'sonner';
import ImageViewer from './ImageViewer';
import InvoiceFormPanel from './InvoiceFormPanel';
import ApproveGate from './ApproveGate';
import { validateInvoiceMath, safeParse, logDiagnostic } from '@/lib/errorDiagnostics';
import type { Invoice } from '@/lib/mockData';

interface Props {
  invoice: Partial<Invoice>;
  imageUrl: string;
  isApproved: boolean;
  onApprove: () => void;
  onReset: () => void;
}

export default function SplitScreenEditor({ invoice, imageUrl, isApproved, onApprove, onReset }: Props) {
  const [mathCheck, setMathCheck] = useState<{ valid: boolean; delta: number } | null>(null);
  const [showApproveModal, setShowApproveModal] = useState(false);

  const form = useForm({
    defaultValues: {
      billNumber: invoice.billNumber ?? '',
      vendorName: invoice.vendorName ?? '',
      vendorGSTIN: invoice.vendorGSTIN ?? '',
      vendorAddress: invoice.vendorAddress ?? '',
      vendorPhone: invoice.vendorPhone ?? '',
      buyerName: invoice.buyerName ?? '',
      buyerGSTIN: invoice.buyerGSTIN ?? '',
      date: invoice.date ?? '',
      dueDate: invoice.dueDate ?? '',
      vehicleNumber: invoice.vehicleNumber ?? '',
      transportMode: invoice.transportMode ?? '',
      poNumber: invoice.poNumber ?? '',
      notes: invoice.notes ?? '',
      subtotal: String(invoice.subtotal ?? ''),
      taxAmount: String(invoice.taxAmount ?? ''),
      grandTotal: String(invoice.grandTotal ?? ''),
      lineItems: invoice.lineItems ?? [],
    },
  });

  const { fields, append, remove } = useFieldArray({ control: form.control, name: 'lineItems' });

  const runMathCheck = useCallback(() => {
    const values = form.getValues();
    const lineItems = (values.lineItems ?? []).map(li => ({
      qty: safeParse(li.qty),
      rate: safeParse(li.rate),
      amount: safeParse(li.amount),
    }));
    const result = validateInvoiceMath(
      lineItems,
      safeParse(values.subtotal),
      safeParse(values.taxAmount),
      safeParse(values.grandTotal)
    );
    setMathCheck({ valid: result.valid, delta: result.delta });
    if (!result.valid) {
      toast.error(`Math mismatch detected! Difference: ₹${result.delta.toFixed(2)}`);
    } else {
      toast.success('All calculations verified ✓');
    }
  }, [form]);

  const handleApproveClick = useCallback(() => {
    runMathCheck();
    const values = form.getValues();
    const lineItems = (values.lineItems ?? []).map(li => ({
      qty: safeParse(li.qty),
      rate: safeParse(li.rate),
      amount: safeParse(li.amount),
    }));
    const result = validateInvoiceMath(
      lineItems,
      safeParse(values.subtotal),
      safeParse(values.taxAmount),
      safeParse(values.grandTotal)
    );
    if (!result.valid) {
      logDiagnostic('SplitScreenEditor', 'math_mismatch', 'Approve blocked due to math mismatch');
      toast.error('Fix math mismatch before approving.');
      return;
    }
    setShowApproveModal(true);
  }, [form, runMathCheck]);

  return (
    <div className="h-full flex flex-col">
      {/* Math mismatch alert bar */}
      {mathCheck && !mathCheck.valid && (
        <div className="math-mismatch-alert flex items-center gap-3 px-4 py-2.5 shrink-0 animate-slide-up">
          <svg className="w-4 h-4 text-danger shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
          </svg>
          <p className="text-sm font-semibold text-danger">⚠ Math Mismatch Detected — Grand total differs by ₹{mathCheck.delta.toFixed(2)}</p>
          <button onClick={() => setMathCheck(null)} className="ml-auto text-danger/60 hover:text-danger text-xs">Dismiss</button>
        </div>
      )}

      {/* Split screen */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Image viewer */}
        <div className="w-1/2 border-r border-border overflow-hidden hidden md:block">
          <ImageViewer imageUrl={imageUrl} isDuplicate={invoice.isDuplicate ?? false} />
        </div>

        {/* Right: Form */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          <InvoiceFormPanel
            form={form}
            fields={fields}
            append={append}
            remove={remove}
            isApproved={isApproved}
            isDuplicate={invoice.isDuplicate ?? false}
            mathCheck={mathCheck}
            onRunMathCheck={runMathCheck}
            onApproveClick={handleApproveClick}
            onReset={onReset}
          />
        </div>
      </div>

      {/* Approve gate modal */}
      {showApproveModal && (
        <ApproveGate
          vendorName={form.getValues('vendorName')}
          grandTotal={form.getValues('grandTotal')}
          onConfirm={() => { setShowApproveModal(false); onApprove(); }}
          onCancel={() => setShowApproveModal(false)}
        />
      )}
    </div>
  );
}