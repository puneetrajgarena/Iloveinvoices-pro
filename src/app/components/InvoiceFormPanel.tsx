'use client';
import React from 'react';
import { useForm, useFieldArray, UseFormReturn, UseFieldArrayReturn } from 'react-hook-form';
import Icon from '@/components/ui/AppIcon';
import { safeParse } from '@/lib/errorDiagnostics';

interface LineItem {
  id: string;
  description: string;
  hsn: string;
  qty: number;
  unit: string;
  rate: number;
  amount: number;
  gstRate: number;
  gstAmount: number;
}

interface FormValues {
  billNumber: string;
  vendorName: string;
  vendorGSTIN: string;
  vendorAddress: string;
  vendorPhone: string;
  buyerName: string;
  buyerGSTIN: string;
  date: string;
  dueDate: string;
  vehicleNumber: string;
  transportMode: string;
  poNumber: string;
  notes: string;
  subtotal: string;
  taxAmount: string;
  grandTotal: string;
  lineItems: LineItem[];
}

interface Props {
  form: UseFormReturn<FormValues>;
  fields: UseFieldArrayReturn<FormValues, 'lineItems'>['fields'];
  append: UseFieldArrayReturn<FormValues, 'lineItems'>['append'];
  remove: UseFieldArrayReturn<FormValues, 'lineItems'>['remove'];
  isApproved: boolean;
  isDuplicate: boolean;
  mathCheck: { valid: boolean; delta: number } | null;
  onRunMathCheck: () => void;
  onApproveClick: () => void;
  onReset: () => void;
}

function FieldGroup({ label, helper, children }: { label: string; helper?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground tracking-wide mb-1">{label}</label>
      {helper && <p className="text-xs text-muted-foreground/60 mb-1">{helper}</p>}
      {children}
    </div>
  );
}

export default function InvoiceFormPanel({ form, fields, append, remove, isApproved, isDuplicate, mathCheck, onRunMathCheck, onApproveClick, onReset }: Props) {
  const { register, watch } = form;
  const isDisabled = isApproved;

  const grandTotal = safeParse(watch('grandTotal'));

  return (
    <div className="p-4 lg:p-6 space-y-6 pb-24">
      {/* Status banner */}
      {isApproved && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-success/10 border border-success/20 animate-slide-up">
          <Icon name="CheckCircleIcon" size={18} variant="solid" className="text-success" />
          <div>
            <p className="text-sm font-semibold text-success">Invoice Approved</p>
            <p className="text-xs text-success/70">Saved at 06/08/2026 00:51 · Ready for export</p>
          </div>
          <button onClick={onReset} className="ml-auto text-xs text-muted-foreground hover:text-foreground underline">New Upload</button>
        </div>
      )}

      {isDuplicate && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-danger/10 border border-danger/20">
          <Icon name="ExclamationCircleIcon" size={18} variant="solid" className="text-danger" />
          <p className="text-sm text-danger font-medium">Duplicate bill detected — same vendor & bill number already exists.</p>
        </div>
      )}

      {/* Section: Bill Details */}
      <div className="glass-card rounded-xl p-4 space-y-4">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Bill Details</h3>
        <div className="grid grid-cols-2 gap-3">
          <FieldGroup label="Bill Number">
            <input {...register('billNumber')} disabled={isDisabled} placeholder="INV-2026-XXXX" className="input-field w-full px-3 py-2 text-sm disabled:opacity-60" />
          </FieldGroup>
          <FieldGroup label="PO Number">
            <input {...register('poNumber')} disabled={isDisabled} placeholder="PO/2026/XXXX" className="input-field w-full px-3 py-2 text-sm disabled:opacity-60" />
          </FieldGroup>
          <FieldGroup label="Bill Date">
            <input {...register('date')} disabled={isDisabled} placeholder="DD/MM/YYYY" className="input-field w-full px-3 py-2 text-sm disabled:opacity-60" />
          </FieldGroup>
          <FieldGroup label="Due Date">
            <input {...register('dueDate')} disabled={isDisabled} placeholder="DD/MM/YYYY" className="input-field w-full px-3 py-2 text-sm disabled:opacity-60" />
          </FieldGroup>
        </div>
      </div>

      {/* Section: Vendor */}
      <div className="glass-card rounded-xl p-4 space-y-4">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Vendor / Supplier</h3>
        <div className="grid grid-cols-1 gap-3">
          <FieldGroup label="Vendor Name">
            <input {...register('vendorName')} disabled={isDisabled} placeholder="e.g. Mehta Steel Traders" className="input-field w-full px-3 py-2 text-sm disabled:opacity-60" />
          </FieldGroup>
          <div className="grid grid-cols-2 gap-3">
            <FieldGroup label="GSTIN" helper="Optional">
              <input {...register('vendorGSTIN')} disabled={isDisabled} placeholder="27AAACM1234A1ZX" className="input-field w-full px-3 py-2 text-sm text-mono disabled:opacity-60" />
            </FieldGroup>
            <FieldGroup label="Phone">
              <input {...register('vendorPhone')} disabled={isDisabled} placeholder="+91 98000 00000" className="input-field w-full px-3 py-2 text-sm disabled:opacity-60" />
            </FieldGroup>
          </div>
          <FieldGroup label="Address">
            <input {...register('vendorAddress')} disabled={isDisabled} placeholder="Full address" className="input-field w-full px-3 py-2 text-sm disabled:opacity-60" />
          </FieldGroup>
        </div>
      </div>

      {/* Section: Buyer */}
      <div className="glass-card rounded-xl p-4 space-y-4">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Buyer / Bill To</h3>
        <div className="grid grid-cols-2 gap-3">
          <FieldGroup label="Buyer Name">
            <input {...register('buyerName')} disabled={isDisabled} placeholder="Your company name" className="input-field w-full px-3 py-2 text-sm disabled:opacity-60" />
          </FieldGroup>
          <FieldGroup label="Buyer GSTIN" helper="Optional">
            <input {...register('buyerGSTIN')} disabled={isDisabled} placeholder="27AABCR5678B2ZY" className="input-field w-full px-3 py-2 text-sm text-mono disabled:opacity-60" />
          </FieldGroup>
        </div>
      </div>

      {/* Section: Transport */}
      <div className="glass-card rounded-xl p-4 space-y-4">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Transport Details</h3>
        <div className="grid grid-cols-2 gap-3">
          <FieldGroup label="Vehicle Number" helper="Optional">
            <input {...register('vehicleNumber')} disabled={isDisabled} placeholder="MH12-AB-3456" className="input-field w-full px-3 py-2 text-sm text-mono uppercase disabled:opacity-60" />
          </FieldGroup>
          <FieldGroup label="Mode of Transport" helper="Optional">
            <select {...register('transportMode')} disabled={isDisabled} className="input-field w-full px-3 py-2 text-sm disabled:opacity-60">
              <option value="">Select mode</option>
              <option value="Road">Road</option>
              <option value="Rail">Rail</option>
              <option value="Sea">Sea</option>
              <option value="Air">Air</option>
            </select>
          </FieldGroup>
        </div>
      </div>

      {/* Section: Line Items */}
      <div className="glass-card rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Line Items</h3>
          {!isDisabled && (
            <button
              type="button"
              onClick={() => append({ id: `li-new-${Date.now()}`, description: '', hsn: '', qty: 1, unit: 'NOS', rate: 0, amount: 0, gstRate: 18, gstAmount: 0 })}
              className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 font-medium transition-colors"
            >
              <Icon name="PlusCircleIcon" size={14} variant="outline" />
              Add Item
            </button>
          )}
        </div>

        {/* Header */}
        <div className="grid grid-cols-12 gap-1.5 text-xs font-medium text-muted-foreground px-1">
          <div className="col-span-4">Description</div>
          <div className="col-span-1">HSN</div>
          <div className="col-span-1">Qty</div>
          <div className="col-span-1">Unit</div>
          <div className="col-span-2">Rate (₹)</div>
          <div className="col-span-1">GST%</div>
          <div className="col-span-2">Amount (₹)</div>
        </div>

        <div className="space-y-2">
          {fields.map((field, idx) => (
            <div key={field.id} className="grid grid-cols-12 gap-1.5 items-center group">
              <div className="col-span-4">
                <input {...register(`lineItems.${idx}.description`)} disabled={isDisabled} placeholder="Description" className="input-field w-full px-2 py-1.5 text-xs disabled:opacity-60" />
              </div>
              <div className="col-span-1">
                <input {...register(`lineItems.${idx}.hsn`)} disabled={isDisabled} placeholder="HSN" className="input-field w-full px-2 py-1.5 text-xs text-mono disabled:opacity-60" />
              </div>
              <div className="col-span-1">
                <input {...register(`lineItems.${idx}.qty`)} disabled={isDisabled} type="number" className="input-field w-full px-2 py-1.5 text-xs text-mono disabled:opacity-60" />
              </div>
              <div className="col-span-1">
                <input {...register(`lineItems.${idx}.unit`)} disabled={isDisabled} placeholder="NOS" className="input-field w-full px-2 py-1.5 text-xs disabled:opacity-60" />
              </div>
              <div className="col-span-2">
                <input {...register(`lineItems.${idx}.rate`)} disabled={isDisabled} type="number" className="input-field w-full px-2 py-1.5 text-xs text-mono disabled:opacity-60" />
              </div>
              <div className="col-span-1">
                <input {...register(`lineItems.${idx}.gstRate`)} disabled={isDisabled} type="number" className="input-field w-full px-2 py-1.5 text-xs text-mono disabled:opacity-60" />
              </div>
              <div className="col-span-2 flex items-center gap-1">
                <input {...register(`lineItems.${idx}.amount`)} disabled={isDisabled} type="number" className="input-field w-full px-2 py-1.5 text-xs text-mono disabled:opacity-60" />
                {!isDisabled && (
                  <button type="button" onClick={() => remove(idx)} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 w-5 h-5 rounded flex items-center justify-center hover:bg-danger/20" aria-label="Remove line item">
                    <Icon name="XMarkIcon" size={12} variant="outline" className="text-danger" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section: Totals */}
      <div className="glass-card rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Totals</h3>
          {!isDisabled && (
            <button type="button" onClick={onRunMathCheck} className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 font-medium transition-colors">
              <Icon name="CalculatorIcon" size={14} variant="outline" />
              Verify Math
            </button>
          )}
        </div>

        <div className="space-y-2">
          {[
            { key: 'field-subtotal', label: 'Subtotal (₹)', name: 'subtotal' as const },
            { key: 'field-tax', label: 'Total GST (₹)', name: 'taxAmount' as const },
          ].map(f => (
            <div key={f.key} className="flex items-center justify-between gap-4">
              <label className="text-sm text-muted-foreground">{f.label}</label>
              <input {...register(f.name)} disabled={isDisabled} type="number" className="input-field px-3 py-1.5 text-sm text-mono text-right w-36 disabled:opacity-60" />
            </div>
          ))}
          <div className="border-t border-border pt-2 flex items-center justify-between gap-4">
            <label className="text-sm font-semibold text-foreground">Grand Total (₹)</label>
            <div className="flex items-center gap-2">
              {mathCheck && !mathCheck.valid && (
                <Icon name="ExclamationTriangleIcon" size={16} variant="solid" className="text-danger" />
              )}
              {mathCheck && mathCheck.valid && (
                <Icon name="CheckCircleIcon" size={16} variant="solid" className="text-success" />
              )}
              <input {...register('grandTotal')} disabled={isDisabled} type="number" className={`input-field px-3 py-2 text-base font-bold text-mono text-right w-36 disabled:opacity-60 ${mathCheck && !mathCheck.valid ? 'border-danger' : ''}`} />
            </div>
          </div>
          <div className="flex items-center justify-end">
            <span className="text-lg font-bold text-gradient-primary text-mono">
              ₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Section: Notes */}
      <div className="glass-card rounded-xl p-4 space-y-3">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Notes</h3>
        <textarea {...register('notes')} disabled={isDisabled} rows={2} placeholder="Internal notes (not printed on invoice)" className="input-field w-full px-3 py-2 text-sm resize-none disabled:opacity-60" />
      </div>

      {/* Action bar */}
      {!isApproved && (
        <div className="fixed bottom-16 lg:bottom-0 left-0 right-0 lg:left-56 p-4 bg-card/95 backdrop-blur-xl border-t border-border flex items-center gap-3 z-40">
          <button type="button" onClick={onReset} className="btn-ghost px-4 py-2.5 rounded-lg text-sm font-medium">
            Discard
          </button>
          <button type="button" onClick={onRunMathCheck} className="btn-ghost px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2">
            <Icon name="CalculatorIcon" size={16} variant="outline" />
            Verify
          </button>
          <button
            type="button"
            onClick={onApproveClick}
            className={`btn-primary ml-auto px-6 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 ${isDuplicate ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={isDuplicate}
            title={isDuplicate ? 'Cannot approve a duplicate invoice' : 'Approve and save this invoice'}
          >
            <Icon name="CheckCircleIcon" size={16} variant="solid" className="text-background" />
            Approve & Save
          </button>
        </div>
      )}

      {/* Export bar (post-approval) */}
      {isApproved && (
        <div className="fixed bottom-16 lg:bottom-0 left-0 right-0 lg:left-56 p-4 bg-card/95 backdrop-blur-xl border-t border-border flex items-center gap-2 z-40 flex-wrap">
          <span className="text-xs text-muted-foreground mr-2">Export as:</span>
          {['PDF', 'Excel', 'Tally', 'WhatsApp'].map(fmt => (
            <button key={`export-${fmt}`} className="btn-ghost px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5">
              <Icon name="ArrowDownTrayIcon" size={14} variant="outline" />
              {fmt}
            </button>
          ))}
          <button onClick={onReset} className="ml-auto btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold">
            New Invoice
          </button>
        </div>
      )}
    </div>
  );
}