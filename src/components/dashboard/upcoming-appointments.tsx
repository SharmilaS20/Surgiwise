'use client';

import React from 'react';
import { Calendar, MapPin, Stethoscope, Clock, Plus, Video } from 'lucide-react';
import { Appointment } from '@/types/surgiwise';
import { useSurgiWise } from '@/context/surgiwise-context';

interface UpcomingAppointmentsProps {
  appointments: Appointment[];
  onOpenSchedule?: () => void;
  onOpenReschedule?: (appointment: Appointment) => void;
}

export function UpcomingAppointments({
  appointments,
  onOpenSchedule,
  onOpenReschedule
}: UpcomingAppointmentsProps) {
  const { t } = useSurgiWise();

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
            <Calendar className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('sectionUpcomingAppts')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Scheduled clinical, surgical, and physical therapy visits
            </p>
          </div>
        </div>
        {onOpenSchedule && (
          <button
            type="button"
            onClick={onOpenSchedule}
            className="inline-flex items-center gap-1 rounded-xl bg-teal-50 dark:bg-teal-950/50 px-2.5 py-1 text-xs font-bold text-teal-700 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            {t('btnScheduleAppt')}
          </button>
        )}
      </div>

      <div className="mt-4 space-y-3">
        {appointments.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 p-6 text-center text-xs text-slate-500">
            No upcoming appointments scheduled for this hospital.
          </div>
        ) : (
          appointments.map((app) => (
            <div
              key={app.id}
              className="flex flex-col gap-2 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-3.5 transition-all hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-200 dark:hover:border-slate-700"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {app.patientName}
                  </div>
                  <div className="text-[11px] font-semibold text-teal-700 dark:text-teal-300 mt-0.5">
                    {app.type}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      app.status === 'confirmed'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : app.status === 'rescheduled'
                        ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                        : 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                    }`}
                  >
                    {app.status === 'confirmed'
                      ? 'Confirmed'
                      : app.status === 'rescheduled'
                      ? 'Rescheduled'
                      : 'Pending'}
                  </span>
                  {onOpenReschedule && (
                    <button
                      type="button"
                      onClick={() => onOpenReschedule(app)}
                      className="text-[10px] font-bold text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-300"
                    >
                      {t('btnReschedule')}
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
                  <Clock className="h-3 w-3 text-teal-600" />
                  {app.date} • {app.time}
                </div>
                <div className="flex items-center gap-1">
                  <Stethoscope className="h-3 w-3 text-slate-400" />
                  {app.providerName} ({app.providerRole})
                </div>
                <div className="flex items-center gap-1">
                  {app.isTelehealth ? (
                    <Video className="h-3 w-3 text-blue-500" />
                  ) : (
                    <MapPin className="h-3 w-3 text-slate-400" />
                  )}
                  {app.location}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
