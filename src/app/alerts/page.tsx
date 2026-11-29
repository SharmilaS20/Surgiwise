'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useSurgiWise } from '@/context/surgiwise-context';
import { ClinicalAlert, Patient } from '@/types/surgiwise';
import { AlertTriageModal } from '@/components/modals/alert-triage-modal';
import { ContactPatientModal } from '@/components/modals/contact-patient-modal';
import {
  AlertTriangle,
  AlertOctagon,
  Check,
  CheckCircle2,
  Phone,
  Search,
  ChevronRight
} from 'lucide-react';

export default function AlertsPage() {
  const { alerts, patients, acknowledgeAlert, resolveAlert, currentOrg, t } = useSurgiWise();

  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'acknowledged' | 'resolved'>('all');
  const [selectedAlert, setSelectedAlert] = useState<ClinicalAlert | null>(null);
  const [contactPatient, setContactPatient] = useState<Patient | null>(null);

  const filteredAlerts = alerts.filter((a) => {
    if (filterStatus === 'all') return true;
    return a.status === filterStatus;
  });

  const handleOpenContact = (alert: ClinicalAlert) => {
    const p = patients.find((pat) => pat.name === alert.patientName) || patients[0];
    if (p) setContactPatient(p);
  };

  return (
    <AppLayout
      title={t('navAlerts')}
      subtitle={`Clinical Risk Triage Engine • ${currentOrg.name}`}
    >
      <div className="space-y-6">
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex gap-2 text-xs">
            {(['all', 'active', 'acknowledged', 'resolved'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilterStatus(status)}
                className={`rounded-xl px-3.5 py-1.5 font-bold capitalize transition-colors ${
                  filterStatus === status
                    ? 'bg-teal-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                }`}
              >
                {status} ({alerts.filter((a) => (status === 'all' ? true : a.status === status)).length})
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-500 dark:text-slate-400">
            Hospital Emergency Escalation: <strong className="text-rose-600">{currentOrg.emergencyPhone}</strong>
          </span>
        </div>

        <div className="space-y-3">
          {filteredAlerts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-8 text-center text-xs text-slate-400">
              No clinical alerts matching &quot;{filterStatus}&quot; in {currentOrg.name}.
            </div>
          ) : (
            filteredAlerts.map((alert) => {
              const isRed = alert.severity === 'red';
              return (
                <div
                  key={alert.id}
                  className={`rounded-2xl border p-5 transition-all ${
                    alert.status === 'resolved'
                      ? 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 opacity-75'
                      : isRed
                      ? 'border-rose-200 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/20'
                      : 'border-amber-200 dark:border-amber-900/60 bg-amber-50/30 dark:bg-amber-950/20'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {isRed ? (
                          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-rose-600 text-white">
                            <AlertOctagon className="h-4 w-4" />
                          </span>
                        ) : (
                          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-amber-500 text-white">
                            <AlertTriangle className="h-4 w-4" />
                          </span>
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            {alert.patientName}
                          </h4>
                          <span className="font-mono text-[10px] text-slate-400">
                            {alert.patientIdentifier}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                              isRed ? 'bg-rose-600 text-white' : 'bg-amber-500 text-white'
                            }`}
                          >
                            {alert.severity} Flag
                          </span>
                          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300 capitalize">
                            Status: {alert.status}
                          </span>
                        </div>

                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1">
                          {alert.alertType} • <span className="font-normal text-slate-500">{alert.surgeryName}</span>
                        </div>

                        <p className="mt-2 text-xs font-medium text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-700">
                          ⚠️ {alert.triggerDetail}
                        </p>

                        {alert.acknowledgedBy && (
                          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-2 font-medium">
                            ✓ Acknowledged by {alert.acknowledgedBy}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:self-center">
                      <button
                        type="button"
                        onClick={() => handleOpenContact(alert)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50"
                      >
                        <Phone className="h-3.5 w-3.5 text-teal-600" />
                        Contact
                      </button>

                      {alert.status === 'active' && (
                        <button
                          type="button"
                          onClick={() => acknowledgeAlert(alert.id)}
                          className="rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700 shadow-xs"
                        >
                          Acknowledge
                        </button>
                      )}

                      {alert.status !== 'resolved' && (
                        <button
                          type="button"
                          onClick={() => resolveAlert(alert.id)}
                          className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 shadow-xs"
                        >
                          Resolve
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedAlert(alert)}
                        className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <AlertTriageModal
        alert={selectedAlert}
        isOpen={!!selectedAlert}
        onClose={() => setSelectedAlert(null)}
        onOpenContact={() => {
          if (selectedAlert) handleOpenContact(selectedAlert);
        }}
      />

      <ContactPatientModal
        patient={contactPatient}
        isOpen={!!contactPatient}
        onClose={() => setContactPatient(null)}
      />
    </AppLayout>
  );
}
