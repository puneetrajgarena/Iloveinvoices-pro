import React from 'react';
import AppSidebar from './AppSidebar';
import AppBottomNav from './AppBottomNav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <AppSidebar />
      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          {children}
        </main>
      </div>
      {/* Mobile Bottom Nav */}
      <AppBottomNav />
    </div>
  );
}