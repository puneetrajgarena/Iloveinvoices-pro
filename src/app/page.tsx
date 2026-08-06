import React from 'react';
import AppLayout from '@/components/AppLayout';
import ScannerWorkspace from './components/ScannerWorkspace';

export default function HomePage() {
  return (
    <AppLayout>
      <ScannerWorkspace />
    </AppLayout>
  );
}