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

// Real Gemini API extraction function
async function extractInvoiceWithGemini(file: File): Promise<Partial<Invoice>> {
  const base64Data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const response = await fetch('/api/extract-invoice', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: base64Data }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Failed to extract invoice via Gemini');
  }
  return data;
}

export default function ScannerWorkspace() {
  const [state, setState] = useState<WorkspaceState>('idle');
  const [extractedInvoice, setExtractedInvoice] = useState<Partial<Invoice> | null>(null);
  const processingRef = useRef(false);

  const handleFileSelect = useCallback(async (file: File) => {
    if (processingRef.current) return;
    processingRef.current = true;

    if (!isValidDocumentImage(file)) {
      toast.error('Invalid document format. Please upload an image or PDF.');
      processingRef.current = false;
      return;
    }

    setState('processing');

    try {
      const result = await extractInvoiceWithGemini(file);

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
      toast.success('Invoice extracted via Gemini successfully. Review and approve.');
    } catch (err: any) {
      logDiagnostic('ScannerWorkspace', 'ocr_failure', 'OCR extraction failed', { err });
      toast.error(err.message || 'Extraction failed. Please retry or enter fields manually.');
      setState('idle');
    } finally {
      processingRef.current = false;
    }
  }, []);

  const handleReset = () => {
    resetSession();
    setExtractedInvoice(null);
    setState('idle');
  };

  return (
    <div className="flex flex-col h-full w-full">
      {state === 'idle' && <UploadZone onFileSelect={handleFileSelect} />}
      {state === 'processing' && <ProcessingOverlay />}
      {(state === 'editing' || state === 'approved') && extractedInvoice && (
        <SplitScreenEditor
          initialInvoice={extractedInvoice}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
