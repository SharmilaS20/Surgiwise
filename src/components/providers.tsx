'use client';

import React from 'react';
import { SurgiWiseProvider } from '@/context/surgiwise-context';
import { ToastContainer } from '@/components/common/toast-container';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SurgiWiseProvider>
      {children}
      <ToastContainer />
    </SurgiWiseProvider>
  );
}
