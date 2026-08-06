'use client';
import React from 'react';
import AppImage from '@/components/ui/AppImage';

interface Props {
  previewUrl: string;
  fileName: string;
}

const processingSteps = [
  { key: 'step-enhance', label: 'Enhancing image quality…', done: true },
  { key: 'step-detect', label: 'Detecting document boundaries…', done: true },
  { key: 'step-ocr', label: 'Running OCR extraction…', done: false },
  { key: 'step-map', label: 'Smart field mapping…', done: false },
  { key: 'step-validate', label: 'Validating math & GSTIN…', done: false },
];

export default function ProcessingOverlay({ previewUrl, fileName }: Props) {
  return (
    <div className="h-full flex items-center justify-center p-6 animate-fade-in">
      <div className="w-full max-w-3xl grid lg:grid-cols-2 gap-6">
        {/* Image preview */}
        <div className="relative rounded-2xl overflow-hidden bg-muted border border-border aspect-[3/4] max-h-96">
          {previewUrl && (
            <AppImage
              src={previewUrl}
              alt="Uploaded invoice being processed by AI OCR engine"
              fill
              className="object-cover opacity-60"
              unoptimized
            />
          )}
          {/* Scan line animation */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent animate-scan-line opacity-80"
              style={{ top: '0%' }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-xs text-muted-foreground truncate">{fileName}</p>
          </div>
        </div>

        {/* Steps */}
        <div className="flex flex-col justify-center gap-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">AI Processing</h2>
            <p className="text-sm text-muted-foreground mt-1">Extracting invoice data with precision OCR…</p>
          </div>

          <div className="space-y-3">
            {processingSteps.map((step, i) => (
              <div key={step.key} className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ${step.done ? 'bg-success/20' : i === 2 ? 'bg-primary/20 animate-pulse-glow' : 'bg-muted'}`}>
                  {step.done ? (
                    <svg className="w-3.5 h-3.5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : i === 2 ? (
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                  )}
                </div>
                <p className={`text-sm transition-colors duration-300 ${step.done ? 'text-success' : i === 2 ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                  {step.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
            <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-primary to-accent shimmer-loading" />
          </div>
          <p className="text-xs text-muted-foreground">This usually takes 2–5 seconds</p>
        </div>
      </div>
    </div>
  );
}