'use client';

import React from 'react';
import {
  CheckCircle2,
  FileCheck2,
  UploadCloud,
  Activity,
  AlertTriangle
} from 'lucide-react';
import { PatientActivity } from '@/types/surgiwise';
import { useSurgiWise } from '@/context/surgiwise-context';

interface RecentActivityProps {
  activities: PatientActivity[];
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const { t } = useSurgiWise();

  const getIcon = (type: PatientActivity['activityType']) => {
    switch (type) {
      case 'daily_checkin':
        return <Activity className="h-4 w-4 text-teal-600" />;
      case 'task_completed':
        return <CheckCircle2 className="h-4 w-4 text-emerald-600" />;
      case 'plan_approved':
        return <FileCheck2 className="h-4 w-4 text-sky-600" />;
      case 'discharge_uploaded':
        return <UploadCloud className="h-4 w-4 text-indigo-600" />;
      case 'alert_triaged':
      default:
        return <AlertTriangle className="h-4 w-4 text-amber-600" />;
    }
  };

  const getStatusBadge = (status: PatientActivity['status']) => {
    switch (status) {
      case 'normal':
        return (
          <span className="inline-flex items-center rounded-full bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            Normal
          </span>
        );
      case 'attention':
        return (
          <span className="inline-flex items-center rounded-full bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            Amber Alert
          </span>
        );
      case 'critical':
        return (
          <span className="inline-flex items-center rounded-full bg-rose-50 dark:bg-rose-950/50 px-2 py-0.5 text-[10px] font-semibold text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            Red Flag
          </span>
        );
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('sectionRecentActivity')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Continuous post-operative care event log
          </p>
        </div>
        <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50 px-2 py-0.5 rounded-full border border-teal-200 dark:border-teal-800">
          Live Timeline
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {activities.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 p-6 text-center text-xs text-slate-500">
            No recent activity recorded for this hospital.
          </div>
        ) : (
          activities.map((act) => (
            <div
              key={act.id}
              className="flex items-start gap-3 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-800/40 p-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 shadow-2xs mt-0.5">
                {getIcon(act.activityType)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {act.patientName}
                    </span>
                    <span className="rounded bg-slate-200/60 dark:bg-slate-700 px-1.5 py-0.2 text-[9px] font-semibold text-slate-700 dark:text-slate-300">
                      Day {act.postOpDay}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {getStatusBadge(act.status)}
                    <span className="text-[10px] text-slate-400">{act.timeAgo}</span>
                  </div>
                </div>

                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  {act.surgeryName}
                </div>

                <p className="mt-1 text-xs text-slate-700 dark:text-slate-300 leading-snug">
                  {act.description}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
