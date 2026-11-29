'use client';

import React from 'react';
import { AlertOctagon, AlertTriangle, PhoneCall, ChevronRight, Check } from 'lucide-react';
import { ClinicalAlert } from '@/types/surgiwise';
import { useSurgiWise } from '@/context/surgiwise-context';

interface AlertsFeedProps {
  alerts: ClinicalAlert[];
  onSelectAlert?: (alert: ClinicalAlert) => void;
  onContactAlertPatient?: (alert: ClinicalAlert) => void;
}

export function AlertsFeed({
  alerts,
  onSelectAlert,
  onContactAlertPatient
}: AlertsFeedProps) {
  const { acknowledgeAlert, t } = useSurgiWise();

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400">
            <AlertOctagon className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('sectionAlertsFeed')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Continuous symptom thresholds & real-time risk stratification
            </p>
          </div>
        </div>
        <span className="rounded-full bg-rose-100 dark:bg-rose-950/50 px-2.5 py-0.5 text-xs font-bold text-rose-700 dark:text-rose-300">
          {alerts.length} Requires Triage
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {alerts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 p-6 text-center text-xs text-slate-500">
            No active clinical alerts in this hospital organization.
          </div>
        ) : (
          alerts.map((alert) => {
            const isRed = alert.severity === 'red';
            return (
              <div
                key={alert.id}
                className={`rounded-xl border p-4 transition-all ${
                  isRed
                    ? 'border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 hover:bg-rose-50/70'
                    : 'border-amber-200 dark:border-amber-900/60 bg-amber-50/30 dark:bg-amber-950/20 hover:bg-amber-50/60'
                }`}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {isRed ? (
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                          <AlertOctagon className="h-3.5 w-3.5" />
                        </span>
                      ) : (
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                          <AlertTriangle className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {alert.patientName}
                        </span>
                        <span className="rounded bg-slate-200/60 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono font-medium text-slate-600 dark:text-slate-400">
                          {alert.patientIdentifier}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${
                            isRed
                              ? 'bg-rose-600 text-white'
                              : 'bg-amber-500 text-white'
                          }`}
                        >
                          {alert.severity} Flag
                        </span>
                      </div>
                      <div className="text-xs font-medium text-slate-700 dark:text-slate-300 mt-0.5">
                        {alert.surgeryName} • <span className="font-semibold text-slate-900 dark:text-slate-100">{alert.alertType}</span>
                      </div>
                      <p className="mt-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100 bg-white/80 dark:bg-slate-800/80 p-2 rounded-lg border border-slate-200/50 dark:border-slate-700">
                        ⚠️ Trigger: {alert.triggerDetail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:gap-1.5 shrink-0">
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {alert.timestamp}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onContactAlertPatient?.(alert)}
                        className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-2xs"
                      >
                        <PhoneCall className="h-3 w-3 text-teal-600" />
                        Contact
                      </button>
                      <button
                        type="button"
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-teal-50 dark:bg-teal-950/60 px-2.5 py-1 text-xs font-bold text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 hover:bg-teal-100"
                      >
                        <Check className="h-3 w-3" />
                        {t('btnAcknowledgeAlert')}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectAlert?.(alert)}
                        className={`inline-flex items-center gap-0.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-white shadow-2xs transition-colors ${
                          isRed
                            ? 'bg-rose-600 hover:bg-rose-700'
                            : 'bg-amber-600 hover:bg-amber-700'
                        }`}
                      >
                        Triage
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
