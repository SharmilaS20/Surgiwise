'use client';

import React from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';

export function ToastContainer() {
  const { toasts, dismissToast } = useSurgiWise();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />,
          warning: <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />,
          error: <XCircle className="h-5 w-5 text-rose-600 shrink-0" />,
          info: <Info className="h-5 w-5 text-teal-600 shrink-0" />
        };

        const borderStyles = {
          success: 'border-emerald-200 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100',
          warning: 'border-amber-200 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100',
          error: 'border-rose-200 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100',
          info: 'border-teal-200 bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-slate-100'
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-lg backdrop-blur-md transition-all animate-in slide-in-from-bottom-3 duration-300 ${borderStyles[toast.type]}`}
          >
            {icons[toast.type]}
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold leading-tight">{toast.title}</h4>
              {toast.message && (
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 leading-snug">
                  {toast.message}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded-lg transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
