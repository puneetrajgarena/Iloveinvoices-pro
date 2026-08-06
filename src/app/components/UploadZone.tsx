'use client';
import React, { useCallback, useState, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Props {
  onFileDrop: (files: File[]) => void;
  invalidReason: string;
}

export default function UploadZone({ onFileDrop, invalidReason }: Props) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(e.type === 'dragover' || e.type === 'dragenter');
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) onFileDrop(files);
  }, [onFileDrop]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length > 0) onFileDrop(files);
  }, [onFileDrop]);

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 lg:p-12">
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`w-full max-w-2xl cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 p-12 flex flex-col items-center gap-6
          ${isDragging
            ? 'border-primary bg-primary/5 glow-primary scale-[1.01]'
            : 'border-border hover:border-primary/50 hover:bg-muted/30'
          }`}
        role="button"
        tabIndex={0}
        aria-label="Upload invoice image"
        onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,.heic,.pdf,.tiff"
          multiple
          className="hidden"
          onChange={handleChange}
          aria-label="File upload input"
        />

        {/* Icon */}
        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300 ${isDragging ? 'bg-primary/20' : 'bg-muted'}`}>
          <Icon name="DocumentArrowUpIcon" size={36} variant="outline" className={isDragging ? 'text-primary' : 'text-muted-foreground'} />
        </div>

        <div className="text-center space-y-2">
          <h2 className="text-xl font-semibold text-foreground">
            {isDragging ? 'Release to upload' : 'Drop invoices here'}
          </h2>
          <p className="text-sm text-muted-foreground">
            Drag & drop or click to browse · JPG, PNG, WebP, HEIC, PDF, TIFF
          </p>
          <p className="text-xs text-muted-foreground/60">Up to 100 files · Max 50MB each</p>
        </div>

        <button
          type="button"
          className="btn-primary px-6 py-2.5 rounded-lg text-sm font-semibold"
          onClick={e => { e.stopPropagation(); inputRef.current?.click(); }}
        >
          Browse Files
        </button>
      </div>

      {/* Invalid image error */}
      {invalidReason && (
        <div className="mt-4 w-full max-w-2xl flex items-start gap-3 px-4 py-3 rounded-xl bg-danger/10 border border-danger/30 animate-slide-up">
          <Icon name="ExclamationTriangleIcon" size={18} variant="solid" className="text-danger shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-danger">Invalid Document</p>
            <p className="text-xs text-danger/80 mt-0.5">{invalidReason}</p>
            <p className="text-xs text-muted-foreground mt-1">Please upload a valid bill, slip, or transport invoice.</p>
          </div>
        </div>
      )}

      {/* Quick stats */}
      <div className="mt-8 grid grid-cols-3 gap-4 w-full max-w-2xl">
        {[
          { key: 'stat-processed', icon: 'DocumentCheckIcon', label: 'Processed Today', value: '14' },
          { key: 'stat-pending', icon: 'ClockIcon', label: 'Pending Approval', value: '4' },
          { key: 'stat-approved', icon: 'CheckCircleIcon', label: 'Approved This Month', value: '347' },
        ].map(stat => (
          <div key={stat.key} className="glass-card rounded-xl p-4 text-center">
            <Icon name={stat.icon as 'DocumentCheckIcon'} size={20} variant="outline" className="text-primary mx-auto mb-2" />
            <p className="text-xl font-bold text-mono text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}