'use client';
import React, { useState, useMemo } from 'react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';
import { mockInvoices } from '@/lib/mockData';
import type { Invoice, InvoiceStatus } from '@/lib/mockData';
import HistoryTable from './HistoryTable';
import HistoryFilters from './HistoryFilters';

type TabKey = 'all' | InvoiceStatus;

const TABS: { key: TabKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'approved', label: 'Approved' },
  { key: 'pending', label: 'Pending' },
  { key: 'rejected', label: 'Rejected' },
];

export default function HistoryHub() {
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [search, setSearch] = useState('');
  const [vendorFilter, setVendorFilter] = useState('');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sortField, setSortField] = useState<keyof Invoice>('uploadedAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const vendors = useMemo(() => Array.from(new Set(mockInvoices.map(i => i.vendorName))).sort(), []);

  const filtered = useMemo(() => {
    return mockInvoices
      .filter(inv => {
        if (activeTab !== 'all' && inv.status !== activeTab) return false;
        if (
          search &&
          !inv.billNumber.toLowerCase().includes(search.toLowerCase()) &&
          !inv.vendorName.toLowerCase().includes(search.toLowerCase())
        )
          return false;
        if (vendorFilter && inv.vendorName !== vendorFilter) return false;
        return true;
      })
      .sort((a, b) => {
        const av = String(a[sortField] ?? '');
        const bv = String(b[sortField] ?? '');
        return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      });
  }, [activeTab, search, vendorFilter, sortField, sortDir]);

  const counts = useMemo(
    () => ({
      all: mockInvoices.length,
      approved: mockInvoices.filter(i => i.status === 'approved').length,
      pending: mockInvoices.filter(i => i.status === 'pending').length,
      rejected: mockInvoices.filter(i => i.status === 'rejected').length,
      processing: mockInvoices.filter(i => i.status === 'processing').length,
    }),
    []
  );

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map(i => i.id)));
  };

  const handleSort = (field: keyof Invoice) => {
    if (sortField === field) setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const handleBulkExport = () => {
    toast.success(`Exporting ${selected.size} invoice(s) as PDF…`);
    setSelected(new Set());
  };

  const handleBulkDelete = () => {
    toast.error(`${selected.size} invoice(s) moved to trash.`);
    setSelected(new Set());
  };

  const totalApprovedValue = useMemo(
    () =>
      mockInvoices
        .filter(i => i.status === 'approved')
        .reduce((s, i) => s + i.grandTotal, 0),
    []
  );

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border bg-background/80 backdrop-blur-sm shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-lg font-semibold text-foreground">History Hub</h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Bills auto-purge after 30 days · {mockInvoices.length} total records
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => toast.info('Bulk export initiated — backend integration required')}
              className="btn-ghost px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5"
            >
              <Icon name="ArrowDownTrayIcon" size={14} variant="outline" />
              Export All
            </button>
          </div>
        </div>

        {/* Summary KPI row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          {[
            { key: 'kpi-total', label: 'Total Bills', value: String(mockInvoices.length), icon: 'DocumentTextIcon', color: 'text-foreground' },
            { key: 'kpi-approved', label: 'Approved', value: String(counts.approved), icon: 'CheckCircleIcon', color: 'text-success' },
            { key: 'kpi-pending', label: 'Pending Review', value: String(counts.pending), icon: 'ClockIcon', color: 'text-warning' },
            {
              key: 'kpi-value',
              label: 'Approved Value',
              value: `₹${(totalApprovedValue / 100000).toFixed(1)}L`,
              icon: 'CurrencyRupeeIcon',
              color: 'text-primary',
            },
          ].map(kpi => (
            <div key={kpi.key} className="glass-card rounded-xl px-4 py-3 flex items-center gap-3">
              <Icon name={kpi.icon as 'DocumentTextIcon'} size={18} variant="outline" className={kpi.color} />
              <div>
                <p className={`text-base font-bold text-mono ${kpi.color}`}>{kpi.value}</p>
                <p className="text-xs text-muted-foreground">{kpi.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-border -mb-4 pb-0">
          {TABS.map(tab => {
            const count = counts[tab.key] ?? 0;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={`tab-${tab.key}`}
                onClick={() => { setActiveTab(tab.key); setSelected(new Set()); }}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-all duration-150 -mb-px
                  ${isActive ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
              >
                {tab.label}
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold
                  ${isActive ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <HistoryFilters
        search={search}
        onSearchChange={setSearch}
        vendorFilter={vendorFilter}
        onVendorChange={setVendorFilter}
        vendors={vendors}
      />

      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className="flex items-center gap-3 px-6 py-2.5 bg-primary/5 border-b border-primary/20 animate-slide-up shrink-0">
          <span className="text-xs font-medium text-primary">{selected.size} selected</span>
          <div className="flex items-center gap-2 ml-2">
            <button
              onClick={handleBulkExport}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-medium"
            >
              <Icon name="ArrowDownTrayIcon" size={13} variant="outline" />
              Export PDF
            </button>
            <button
              onClick={() => { toast.info('Re-opening selected bills for edit…'); setSelected(new Set()); }}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors font-medium"
            >
              <Icon name="PencilSquareIcon" size={13} variant="outline" />
              Re-open
            </button>
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-danger/10 text-danger hover:bg-danger/20 transition-colors font-medium"
            >
              <Icon name="TrashIcon" size={13} variant="outline" />
              Delete
            </button>
          </div>
          <button
            onClick={() => setSelected(new Set())}
            className="ml-auto text-xs text-muted-foreground hover:text-foreground"
          >
            Clear
          </button>
        </div>
      )}

      {/* Table */}
      <div className="flex-1 overflow-hidden">
        <HistoryTable
          invoices={filtered}
          selected={selected}
          onToggleSelect={toggleSelect}
          onToggleSelectAll={toggleSelectAll}
          sortField={sortField}
          sortDir={sortDir}
          onSort={handleSort}
          allSelected={filtered.length > 0 && selected.size === filtered.length}
        />
      </div>
    </div>
  );
}