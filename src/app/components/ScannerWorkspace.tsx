'use client';
import React, { useState, useCallback, useRef } from 'react';
import { toast } from 'sonner';
import UploadZone from './UploadZone';
import ProcessingOverlay from './ProcessingOverlay';
import SplitScreenEditor from './SplitScreenEditor';
import { resetSession, isValidDocumentImage, detectDuplicate, logDiagnostic } from '@/lib/errorDiagnostics';
import { mockInvoices } from '@/lib/mockData';
import type { Invoice } from '@/lib/mockData';

export type WorkspaceState = 'idle' | 'uploading' | 'processing' | 'editing' | 'approved';

// Mock OCR extraction — backend integration point
function mockExtractInvoice(file: File): Promise<Partial<Invoice>> {
  return new Promise(resolve => {
    setTimeout(() => {
      // Backend: replace with actual OCR API call
      resolve({
        id: `inv-new-${Date.now()}`,
        billNumber: 'INV-2026-0099',
        vendorName: 'New Vendor Pvt Ltd',
        vendorGSTIN: '27AABCN9999Z1ZA',
        vendorAddress: '101 Business Park, Mumbai 400001',
        vendorPhone: '+91 98000 00001',
        buyerName: 'Ravi Logistics Pvt Ltd',
        buyerGSTIN: '27AABCR5678B2ZY',
        date: '06/08/2026',
        dueDate: '20/08/2026',
        lineItems: [
          { id: 'li-new-1', description: 'Product A', hsn: '8471', qty: 10, unit: 'NOS', rate: 1500, amount: 15000, gstRate: 18, gstAmount: 2700 },
          { id: 'li-new-2', description: 'Product B', hsn: '8473', qty: 5, unit: 'NOS', rate: 2200, amount: 11000, gstRate: 18, gstAmount: 1980 },
        ],
        subtotal: 26000,
        taxAmount: 4680,
        grandTotal: 30680,
        status: 'pending' as const,
        hasMathMismatch: false,
        isDuplicate: false,
        uploadedAt: '06/08/2026',
        expiresAt: '05/09/2026',
        imageUrl: URL.createObjectURL(file),
        exportedFormats: [],
        notes: '',
        vehicleNumber: '',
        transportMode: '',
        poNumber: '',
      });
    }, 2800);
  });
}

export default function ScannerWorkspace() {
  const [state, setState] = useState<WorkspaceState>('idle');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [extractedInvoice, setExtractedInvoice] = useState<Partial<Invoice> | null>(null);
  const [invalidReason, setInvalidReason] = useState<string>('');
  const processingRef = useRef(false);

  const handleFileDrop = useCallback(async (files: File[]) => {
    if (processingRef.current) return;
    processingRef.current = true;

    // Session wipe on new upload
    resetSession();
    setExtractedInvoice(null);
    setInvalidReason('');

    const file = files[0];
    if (!file) { processingRef.current = false; return; }

    // Validate image
    const validation = isValidDocumentImage(file.name, file.size);
    if (!validation.valid) {
      setInvalidReason(validation.reason ?? 'Invalid file.');
      setState('idle');
      processingRef.current = false;
      toast.error(validation.reason ?? 'Invalid file.');
      return;
    }

    const url = URL.createObjectURL(file);
    setUploadedFile(file);
    setPreviewUrl(url);
    setState('processing');

    try {
      const result = await mockExtractInvoice(file);

      // Duplicate check
      const existingBills = mockInvoices.map(inv => ({ billNumber: inv.billNumber, vendorName: inv.vendorName }));
      const isDup = detectDuplicate(result.billNumber ?? '', result.vendorName ?? '', existingBills);
      if (isDup) {
        result.isDuplicate = true;
        logDiagnostic('ScannerWorkspace', 'validation', 'Duplicate invoice detected', { billNumber: result.billNumber });
        toast.warning('Duplicate detected: same bill number & vendor already exists.');
      }

      setExtractedInvoice(result);
      setState('editing');
      toast.success('Invoice extracted successfully. Review and approve.');
    } catch (err) {
      logDiagnostic('ScannerWorkspace', 'ocr_failure', 'OCR extraction failed', { err });
      toast.error('Extraction failed. Please retry or enter fields manually.');
      setState('idle');
    } finally {
      processingRef.current = false;
    }
  }, []);

  const handleApprove = useCallback(() => {
    setState('approved');
    toast.success('Invoice approved and saved successfully!');
  }, []);

  const handleReset = useCallback(() => {
    resetSession();
    setState('idle');
    setUploadedFile(null);
    setPreviewUrl('');
    setExtractedInvoice(null);
    setInvalidReason('');
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  return (
    <div className="h-full flex flex-col bg-background invoice-grid-bg">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background/80 backdrop-blur-sm shrink-0">
        <div>
          <h1 className="text-lg font-semibold text-foreground">Scanner Workspace</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Upload invoice photos for AI extraction</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-success/10 border border-success/20">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            <span className="text-xs font-medium text-success">AI Engine Active</span>
          </div>
          {state !== 'idle' && (
            <button
              onClick={handleReset}
              className="btn-ghost text-xs px-3 py-1.5 rounded-lg"
            >
              New Upload
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative">
        {state === 'idle' && (
          <UploadZone onFileDrop={handleFileDrop} invalidReason={invalidReason} />
        )}
        {state === 'processing' && (
          <ProcessingOverlay previewUrl={previewUrl} fileName={uploadedFile?.name ?? ''} />
        )}
        {(state === 'editing' || state === 'approved') && extractedInvoice && (
          <SplitScreenEditor
            invoice={extractedInvoice}
            imageUrl={previewUrl}
            isApproved={state === 'approved'}
            onApprove={handleApprove}
            onReset={handleReset}
          />
        )}
      </div>
    </div>
  );
}