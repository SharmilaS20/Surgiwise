'use client';

import React from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { ClinicalAlert } from '@/types/surgiwise';
import { X, AlertTriangle, Phone } from 'lucide-react';

interface AlertTriageModalProps {
  alert: ClinicalAlert | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenContact?: () => void;
}

export function AlertTriageModal({
  alert,
  isOpen,
  onClose,
  onOpenContact
}: AlertTriageModalProps) {
  const { acknowledgeAlert, resolveAlert, currentOrg } = useSurgiWise();

  if (!isOpen || !alert) return null;

  const handleAcknowledge = () => {
    acknowledgeAlert(alert.id);
    onClose();
  };

  const handleResolve = () => {
    resolveAlert(alert.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-2xl transition-all">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                alert.severity === 'red'
                  ? 'bg-rose-100 dark:bg-rose-950/50 text-rose-600'
                  : 'bg-amber-100 dark:bg-amber-950/50 text-amber-600'
              }`}
            >
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{alert.alertType}</h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    alert.severity === 'red'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  }`}
                >
                  {alert.severity} Flag
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Triggered {alert.timestamp} • Status: <span className="font-semibold capitalize">{alert.status}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="mt-4 space-y-4 text-xs">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3.5 space-y-2 border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Patient:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">
                {alert.patientName} ({alert.patientIdentifier})
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Procedure:</span>
              <span className="font-medium text-slate-700 dark:text-slate-300">{alert.surgeryName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Hospital:</span>
              <span className="font-medium text-teal-600 dark:text-teal-400">{currentOrg.name}</span>
            </div>
          </div>

          <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-950/20 p-3.5">
            <div className="font-bold text-rose-900 dark:text-rose-200 mb-1">Trigger Condition Breach</div>
            <p className="text-rose-800 dark:text-rose-300 leading-relaxed">{alert.triggerDetail}</p>
          </div>

          {alert.acknowledgedBy && (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3 text-emerald-900 dark:text-emerald-200 text-[11px]">
              <span className="font-bold">Acknowledged by:</span> {alert.acknowledgedBy} at {alert.acknowledgedAt || 'Recently'}
            </div>
          )}

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800 pt-4">
            {onOpenContact && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Phone className="h-3.5 w-3.5 text-teal-600" />
                Contact Patient Now
              </button>
            )}

            <div className="flex items-center gap-2 ml-auto">
              {alert.status === 'active' && (
                <button
                  type="button"
                  onClick={handleAcknowledge}
                  className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white shadow-sm hover:bg-teal-700 transition-colors"
                >
                  Acknowledge Alert
                </button>
              )}

              {alert.status !== 'resolved' && (
                <button
                  type="button"
                  onClick={handleResolve}
                  className="rounded-xl bg-emerald-600 px-4 py-2 font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
                >
                  Mark as Resolved
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
