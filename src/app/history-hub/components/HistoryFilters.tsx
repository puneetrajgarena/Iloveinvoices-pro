'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Props {
  search: string;
  onSearchChange: (v: string) => void;
  vendorFilter: string;
  onVendorChange: (v: string) => void;
  vendors: string[];
}

export default function HistoryFilters({ search, onSearchChange, vendorFilter, onVendorChange, vendors }: Props) {
  return (
    <div className="flex items-center gap-3 px-6 py-3 border-b border-border shrink-0 flex-wrap">
      {/* Search */}
      <div className="relative flex-1 min-w-48">
        <Icon
          name="MagnifyingGlassIcon"
          size={15}
          variant="outline"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        />
        <input
          type="text"
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search bill number or vendor…"
          className="input-field w-full pl-9 pr-3 py-2 text-sm"
        />
        {search && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label="Clear search"
          >
            <Icon name="XMarkIcon" size={14} variant="outline" />
          </button>
        )}
      </div>

      {/* Vendor filter */}
      <div className="relative min-w-40">
        <select
          value={vendorFilter}
          onChange={e => onVendorChange(e.target.value)}
          className="input-field w-full pl-3 pr-8 py-2 text-sm appearance-none"
        >
          <option value="">All Vendors</option>
          {vendors.map(v => (
            <option key={`vendor-opt-${v}`} value={v}>
              {v}
            </option>
          ))}
        </select>
        <Icon
          name="ChevronDownIcon"
          size={13}
          variant="outline"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        />
      </div>

      {/* Math mismatch filter chip */}
      <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs text-muted-foreground hover:border-danger/40 hover:text-danger hover:bg-danger/5 transition-colors font-medium">
        <Icon name="ExclamationTriangleIcon" size={13} variant="outline" />
        Math Alerts
      </button>

      {/* Duplicate filter chip */}
      <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs text-muted-foreground hover:border-warning/40 hover:text-warning hover:bg-warning/5 transition-colors font-medium">
        <Icon name="DocumentDuplicateIcon" size={13} variant="outline" />
        Duplicates
      </button>
    </div>
  );
}