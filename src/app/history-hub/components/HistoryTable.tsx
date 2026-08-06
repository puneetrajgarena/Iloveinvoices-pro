'use client';
import React, { useState } from 'react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';
import type { Invoice } from '@/lib/mockData';

interface Props {
  invoices: Invoice[];
  selected: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  sortField: keyof Invoice;
  sortDir: 'asc' | 'desc';
  onSort: (field: keyof Invoice) => void;
  allSelected: boolean;
}

function StatusBadge({ status }: { status: Invoice['status'] }) {
  const map: Record<Invoice['status'], { cls: string; label: string }> = {
    approved: { cls: 'status-approved', label: 'Approved' },
    pending: { cls: 'status-pending', label: 'Pending' },
    rejected: { cls: 'status-rejected', label: 'Rejected' },
    processing: { cls: 'status-processing', label: 'Processing' },
  };
  const { cls, label } = map[status];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold ${cls}`}>
      {label}
    </span>
  );
}

function SortIcon({ field, sortField, sortDir }: { field: keyof Invoice; sortField: keyof Invoice; sortDir: 'asc' | 'desc' }) {
  if (sortField !== field) return <Icon name="ChevronUpDownIcon" size={12} variant="outline" className="text-muted-foreground/40" />;
  return sortDir === 'asc'
    ? <Icon name="ChevronUpIcon" size={12} variant="outline" className="text-primary" />
    : <Icon name="ChevronDownIcon" size={12} variant="outline" className="text-primary" />;
}

function PurgeCountdown({ expiresAt }: { expiresAt: string }) {
  // Static calculation based on mock data
  const parts = expiresAt.split('/');
  if (parts.length !== 3) return null;
  const expDate = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
  const now = new Date('2026-08-06');
  const diff = Math.ceil((expDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diff > 7) return null;
  return (
    <span className="ml-1.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-medium bg-warning/10 text-warning border border-warning/20">
      <Icon name="ClockIcon" size={10} variant="outline" />
      {diff}d
    </span>
  );
}

export default function HistoryTable({
  invoices,
  selected,
  onToggleSelect,
  onToggleSelectAll,
  sortField,
  sortDir,
  onSort,
  allSelected,
}: Props) {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const perPage = 8;
  const totalPages = Math.ceil(invoices.length / perPage);
  const pageInvoices = invoices.slice((page - 1) * perPage, page * perPage);

  if (invoices.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 p-12">
        <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
          <Icon name="DocumentTextIcon" size={28} variant="outline" className="text-muted-foreground" />
        </div>
        <div className="text-center">
          <p className="text-base font-semibold text-foreground">No invoices found</p>
          <p className="text-sm text-muted-foreground mt-1">
            Try adjusting your search or filter criteria, or upload a new invoice from the Scanner.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto scrollbar-thin">
        <table className="w-full text-sm border-collapse min-w-[900px]">
          <thead className="sticky top-0 bg-card/95 backdrop-blur-sm z-10">
            <tr className="border-b border-border">
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleSelectAll}
                  className="w-3.5 h-3.5 rounded accent-primary cursor-pointer"
                  aria-label="Select all invoices"
                />
              </th>
              {[
                { key: 'col-bill', label: 'Bill No.', field: 'billNumber' as keyof Invoice },
                { key: 'col-vendor', label: 'Vendor', field: 'vendorName' as keyof Invoice },
                { key: 'col-date', label: 'Date', field: 'date' as keyof Invoice },
                { key: 'col-total', label: 'Amount', field: 'grandTotal' as keyof Invoice },
                { key: 'col-status', label: 'Status', field: 'status' as keyof Invoice },
                { key: 'col-flags', label: 'Flags', field: 'hasMathMismatch' as keyof Invoice },
                { key: 'col-expires', label: 'Expires', field: 'expiresAt' as keyof Invoice },
                { key: 'col-export', label: 'Exported', field: 'exportedFormats' as keyof Invoice },
              ].map(col => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-left text-xs font-medium text-muted-foreground tracking-wide cursor-pointer select-none hover:text-foreground transition-colors"
                  onClick={() => onSort(col.field)}
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    <SortIcon field={col.field} sortField={sortField} sortDir={sortDir} />
                  </span>
                </th>
              ))}
              <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground tracking-wide w-24">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {pageInvoices.map(inv => {
              const isSelected = selected.has(inv.id);
              const isHovered = hoveredRow === inv.id;
              return (
                <tr
                  key={inv.id}
                  className={`border-b border-border/50 transition-colors duration-100 cursor-pointer
                    ${isSelected ? 'bg-primary/5' : isHovered ? 'bg-muted/40' : 'bg-transparent'}`}
                  onMouseEnter={() => setHoveredRow(inv.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  {/* Checkbox */}
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelect(inv.id)}
                      className="w-3.5 h-3.5 rounded accent-primary cursor-pointer"
                      aria-label={`Select invoice ${inv.billNumber}`}
                    />
                  </td>

                  {/* Bill Number */}
                  <td className="px-4 py-3">
                    <span className="text-xs font-semibold text-mono text-foreground">{inv.billNumber}</span>
                  </td>

                  {/* Vendor */}
                  <td className="px-4 py-3 max-w-[160px]">
                    <p className="text-sm font-medium text-foreground truncate">{inv.vendorName}</p>
                    {inv.vehicleNumber && (
                      <p className="text-xs text-muted-foreground text-mono">{inv.vehicleNumber}</p>
                    )}
                  </td>

                  {/* Date */}
                  <td className="px-4 py-3">
                    <span className="text-xs text-mono text-muted-foreground">{inv.date}</span>
                  </td>

                  {/* Amount */}
                  <td className="px-4 py-3">
                    <span className="text-sm font-semibold text-mono text-foreground">
                      ₹{inv.grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 0 })}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <StatusBadge status={inv.status} />
                  </td>

                  {/* Flags */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {inv.hasMathMismatch && (
                        <span title="Math mismatch detected" className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium bg-danger/10 text-danger border border-danger/20">
                          <Icon name="ExclamationTriangleIcon" size={10} variant="solid" />
                          Math
                        </span>
                      )}
                      {inv.isDuplicate && (
                        <span title="Duplicate invoice" className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium bg-warning/10 text-warning border border-warning/20">
                          <Icon name="DocumentDuplicateIcon" size={10} variant="outline" />
                          Dup
                        </span>
                      )}
                      {!inv.hasMathMismatch && !inv.isDuplicate && (
                        <span className="text-xs text-muted-foreground/40">—</span>
                      )}
                    </div>
                  </td>

                  {/* Expires */}
                  <td className="px-4 py-3">
                    <span className="text-xs text-mono text-muted-foreground">{inv.expiresAt}</span>
                    <PurgeCountdown expiresAt={inv.expiresAt} />
                  </td>

                  {/* Exported */}
                  <td className="px-4 py-3">
                    {inv.exportedFormats.length > 0 ? (
                      <div className="flex items-center gap-1 flex-wrap">
                        {inv.exportedFormats.map(fmt => (
                          <span key={`fmt-${inv.id}-${fmt}`} className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                            {fmt}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground/40">Not exported</span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className={`flex items-center justify-end gap-1 transition-opacity duration-150 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                      <button
                        onClick={() => toast.info(`Opening ${inv.billNumber} for review…`)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                        title="View invoice details"
                        aria-label="View invoice"
                      >
                        <Icon name="EyeIcon" size={14} variant="outline" />
                      </button>
                      <button
                        onClick={() => toast.success(`Exporting ${inv.billNumber} as PDF…`)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-success/10 text-muted-foreground hover:text-success transition-colors"
                        title="Export as PDF"
                        aria-label="Export invoice"
                      >
                        <Icon name="ArrowDownTrayIcon" size={14} variant="outline" />
                      </button>
                      <button
                        onClick={() => toast.error(`Invoice ${inv.billNumber} deleted — this cannot be undone`)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-danger/10 text-muted-foreground hover:text-danger transition-colors"
                        title="Delete this invoice — this cannot be undone"
                        aria-label="Delete invoice"
                      >
                        <Icon name="TrashIcon" size={14} variant="outline" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-6 py-3 border-t border-border shrink-0 bg-card/50">
        <p className="text-xs text-muted-foreground">
          Showing {Math.min((page - 1) * perPage + 1, invoices.length)}–{Math.min(page * perPage, invoices.length)} of {invoices.length} invoices
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <Icon name="ChevronLeftIcon" size={14} variant="outline" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={`page-${p}`}
              onClick={() => setPage(p)}
              className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors
                ${page === p ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            <Icon name="ChevronRightIcon" size={14} variant="outline" />
          </button>
        </div>
      </div>
    </div>
  );
}