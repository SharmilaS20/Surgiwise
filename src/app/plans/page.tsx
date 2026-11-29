'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useSurgiWise } from '@/context/surgiwise-context';
import { RecoveryPlan } from '@/types/surgiwise';
import { ReviewPlanModal } from '@/components/modals/review-plan-modal';
import { UploadDischargeModal } from '@/components/modals/upload-discharge-modal';
import {
  UploadCloud,
  ShieldCheck,
  Search,
  Pill,
  ChevronRight
} from 'lucide-react';

export default function PlansPage() {
  const { plans, currentOrg, t } = useSurgiWise();

  const [search, setSearch] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<RecoveryPlan | null>(null);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  const filteredPlans = plans.filter(
    (p) =>
      p.patientName.toLowerCase().includes(search.toLowerCase()) ||
      p.procedure.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout
      title={t('navPlans')}
      subtitle={`Doctor-Gated AI Recovery Protocols • ${currentOrg.name}`}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search plans by patient or procedure..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 pl-9 pr-4 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>

          <button
            type="button"
            onClick={() => setUploadModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-xs transition-colors"
          >
            <UploadCloud className="h-4 w-4" /> {t('btnUploadDischarge')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPlans.length === 0 ? (
            <div className="col-span-2 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-8 text-center text-xs text-slate-400">
              No recovery plans created in {currentOrg.name}.
            </div>
          ) : (
            filteredPlans.map((plan) => {
              const isApproved = plan.status === 'approved';
              return (
                <div
                  key={plan.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        {plan.patientName}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          isApproved
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {isApproved ? 'Approved & Locked' : 'Pending Doctor Review'}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {plan.procedure}
                    </h4>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Version {plan.version} • Created: {plan.createdAt}
                    </div>

                    <div className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-2">
                        <Pill className="h-3.5 w-3.5 text-teal-600" />
                        <span>{plan.medications.length} Prescribed Medications</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
                        <span>{plan.restrictions.length} Clinical Precautions & Restrictions</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">
                      {isApproved ? `Approved by ${plan.approvedBy}` : 'Action Required'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPlan(plan)}
                      className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                        isApproved
                          ? 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                          : 'bg-amber-600 text-white hover:bg-amber-700'
                      }`}
                    >
                      {isApproved ? 'View Details' : 'Review & Approve Plan'}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <ReviewPlanModal
        plan={selectedPlan}
        isOpen={!!selectedPlan}
        onClose={() => setSelectedPlan(null)}
      />

      <UploadDischargeModal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
      />
    </AppLayout>
  );
}
