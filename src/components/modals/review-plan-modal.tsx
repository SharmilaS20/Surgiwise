'use client';

import React from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { RecoveryPlan } from '@/types/surgiwise';
import { X, FileHeart, ShieldCheck, AlertTriangle, Pill, Check } from 'lucide-react';

interface ReviewPlanModalProps {
  plan: RecoveryPlan | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ReviewPlanModal({ plan, isOpen, onClose }: ReviewPlanModalProps) {
  const { approvePlan } = useSurgiWise();

  if (!isOpen || !plan) return null;

  const handleApprove = () => {
    approvePlan(plan.id);
    onClose();
  };

  const isApproved = plan.status === 'approved';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-2xl transition-all">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
              <FileHeart className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{plan.procedure}</h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    isApproved
                      ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'
                      : 'bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  {isApproved ? 'Approved & Locked' : 'Awaiting Physician Approval'}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Patient: <span className="font-semibold text-slate-700 dark:text-slate-200">{plan.patientName}</span> • Version {plan.version}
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

        {/* Content Body */}
        <div className="mt-4 space-y-4 max-h-[60vh] overflow-y-auto pr-1 text-xs">
          {/* Medications Section */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 bg-slate-50/50 dark:bg-slate-800/40">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 mb-2">
              <Pill className="h-4 w-4 text-teal-600" />
              <span>Prescribed Post-Operative Medications</span>
            </div>
            <div className="space-y-2">
              {plan.medications.map((med, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between rounded-lg bg-white dark:bg-slate-900 p-2.5 border border-slate-200 dark:border-slate-700"
                >
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200">{med.name} — <span className="text-teal-600 font-semibold">{med.dosage}</span></div>
                    <div className="text-[11px] text-slate-500">{med.instructions}</div>
                  </div>
                  <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-300">
                    {med.frequency}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Precautions & Restrictions */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 bg-slate-50/50 dark:bg-slate-800/40">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 mb-2">
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              <span>Surgical Restrictions & Activity Precautions</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
              {plan.restrictions.map((res, idx) => (
                <li key={idx}>{res}</li>
              ))}
            </ul>
          </div>

          {/* Warning Signs & Red Flags */}
          <div className="rounded-xl border border-rose-200 dark:border-rose-900 p-3.5 bg-rose-50/40 dark:bg-rose-950/20">
            <div className="flex items-center gap-2 font-bold text-rose-800 dark:text-rose-300 mb-2">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              <span>Warning Signs Triggering Immediate Escalation</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-rose-700 dark:text-rose-300">
              {plan.warningSigns.map((ws, idx) => (
                <li key={idx}>{ws}</li>
              ))}
            </ul>
          </div>

          {/* Doctor Approval Metadata */}
          {isApproved && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/30 p-3 text-emerald-900 dark:text-emerald-200 flex items-center justify-between">
              <div>
                <span className="font-bold">Approved by:</span> {plan.approvedBy || 'Attending Surgeon'}
              </div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                Timestamp: {plan.approvedAt || '2026-10-30'}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Close
          </button>

          {!isApproved && (
            <button
              type="button"
              onClick={handleApprove}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-teal-700 transition-colors"
            >
              <Check className="h-4 w-4" />
              Approve & Publish Recovery Plan
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
