'use client';

import React, { useState } from 'react';
import { Sidebar } from './sidebar';
import { Header } from './header';
import { useSurgiWise } from '@/context/surgiwise-context';
import { Building2 } from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export function AppLayout({ children, title, subtitle }: AppLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { currentOrg, currentRole, t } = useSurgiWise();

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 transition-colors">
      {/* Sidebar Navigation */}
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-x-hidden min-w-0">
        <Header
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          title={title}
          subtitle={subtitle}
        />

        {/* Global Multi-Tenant Active Banner */}
        <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-teal-950 text-white px-4 sm:px-6 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-teal-800/40">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-teal-400 shrink-0" />
            <span>
              <strong className="text-teal-300 uppercase tracking-wide mr-1">
                {t('currentOrg')}:
              </strong>{' '}
              {currentOrg.name} — <span className="text-slate-300">{currentOrg.department}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-[11px] text-teal-200">
              Role: <strong className="capitalize">{currentRole.replace('_', ' ')}</strong>
            </span>
            <span className="rounded-full bg-teal-500/20 border border-teal-400/30 px-2 py-0.5 text-[10px] font-bold text-teal-300">
              Emergency: {currentOrg.emergencyPhone}
            </span>
          </div>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
