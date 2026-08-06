/**
 * CENTRALIZED ERROR DIAGNOSTICS & BUG FIXER
 * All runtime errors, state glitches, UI overflows, and calculation exceptions
 * are intercepted here. Patch any bug in this single file.
 */

export interface DiagnosticEvent {
  id: string;
  timestamp: string;
  component: string;
  errorType: 'math_mismatch' | 'invalid_image' | 'ocr_failure' | 'state_glitch' | 'network' | 'validation' | 'unknown';
  message: string;
  context?: Record<string, unknown>;
  handled: boolean;
}

const diagnosticLog: DiagnosticEvent[] = [];

/** Log a diagnostic event — call from any component */
export function logDiagnostic(
  component: string,
  errorType: DiagnosticEvent['errorType'],
  message: string,
  context?: Record<string, unknown>
): string {
  const id = `diag-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const event: DiagnosticEvent = {
    id,
    timestamp: new Date().toISOString(),
    component,
    errorType,
    message,
    context,
    handled: false,
  };
  diagnosticLog.push(event);
  if (process.env.NODE_ENV === 'development') {
    console.group(`[iloveinvoices:diagnostic] ${errorType} in ${component}`);
    console.error(message, context ?? '');
    console.groupEnd();
  }
  return id;
}

/** Mark an event as handled */
export function markHandled(id: string): void {
  const event = diagnosticLog.find(e => e.id === id);
  if (event) event.handled = true;
}

/** Retrieve all unhandled events */
export function getUnhandledEvents(): DiagnosticEvent[] {
  return diagnosticLog.filter(e => !e.handled);
}

/** Clear all events (call on session reset) */
export function clearDiagnostics(): void {
  diagnosticLog.length = 0;
}

/** Math cross-check: returns true if totals match within ₹0.01 tolerance */
export function validateInvoiceMath(
  lineItems: Array<{ qty: number; rate: number; amount: number }>,
  subtotal: number,
  taxAmount: number,
  grandTotal: number
): { valid: boolean; computedSubtotal: number; computedGrand: number; delta: number } {
  const computedSubtotal = lineItems.reduce((sum, item) => {
    const lineTotal = parseFloat((item.qty * item.rate).toFixed(2));
    return sum + lineTotal;
  }, 0);
  const computedGrand = parseFloat((computedSubtotal + taxAmount).toFixed(2));
  const delta = Math.abs(computedGrand - grandTotal);
  const valid = delta <= 0.01;
  if (!valid) {
    logDiagnostic('InvoiceForm', 'math_mismatch', `Grand total mismatch: expected ₹${computedGrand}, got ₹${grandTotal}`, {
      computedSubtotal,
      computedGrand,
      grandTotal,
      delta,
    });
  }
  return { valid, computedSubtotal, computedGrand, delta };
}

/** Image validity check — returns false for obviously non-document images */
export function isValidDocumentImage(filename: string, fileSize: number): { valid: boolean; reason?: string } {
  const ext = filename.split('.').pop()?.toLowerCase();
  const validExts = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'pdf', 'tiff'];
  if (!ext || !validExts.includes(ext)) {
    return { valid: false, reason: `Unsupported file type: .${ext}. Please upload JPG, PNG, WebP, HEIC, TIFF, or PDF.` };
  }
  if (fileSize > 50 * 1024 * 1024) {
    return { valid: false, reason: 'File too large (max 50MB). Please compress and retry.' };
  }
  return { valid: true };
}

/** Duplicate detection: compares bill number + vendor against existing history */
export function detectDuplicate(
  billNumber: string,
  vendorName: string,
  existingInvoices: Array<{ billNumber: string; vendorName: string }>
): boolean {
  if (!billNumber.trim()) return false;
  return existingInvoices.some(
    inv =>
      inv.billNumber.trim().toLowerCase() === billNumber.trim().toLowerCase() &&
      inv.vendorName.trim().toLowerCase() === vendorName.trim().toLowerCase()
  );
}

/** Safe number parse — never throws, returns 0 on invalid */
export function safeParse(value: string | number | undefined | null): number {
  if (value === undefined || value === null || value === '') return 0;
  const parsed = parseFloat(String(value).replace(/[^0-9.-]/g, ''));
  return isNaN(parsed) ? 0 : parsed;
}

/** Format INR currency */
export function formatINR(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(value);
}

/** Format date DD/MM/YYYY */
export function formatDateIN(date: Date): string {
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const y = date.getFullYear();
  return `${d}/${m}/${y}`;
}

/** Session reset: wipe all transient state keys from sessionStorage */
export function resetSession(): void {
  if (typeof window === 'undefined') return;
  const keysToWipe = ['currentInvoice', 'uploadedFiles', 'ocrResult', 'processingState'];
  keysToWipe.forEach(k => sessionStorage.removeItem(k));
  clearDiagnostics();
}