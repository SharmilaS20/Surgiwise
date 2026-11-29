'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useSurgiWise } from '@/context/surgiwise-context';
import { Appointment } from '@/types/surgiwise';
import { ScheduleAppointmentModal } from '@/components/modals/schedule-appointment-modal';
import { RescheduleAppointmentModal } from '@/components/modals/reschedule-appointment-modal';
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  Plus,
  Search,
  CheckCircle2,
  CalendarClock,
  XCircle
} from 'lucide-react';

export default function AppointmentsPage() {
  const { appointments, currentOrg, cancelAppointment, t } = useSurgiWise();

  const [search, setSearch] = useState('');
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [rescheduleAppointment, setRescheduleAppointment] = useState<Appointment | null>(null);

  const filteredAppointments = appointments.filter(
    (a) =>
      a.patientName.toLowerCase().includes(search.toLowerCase()) ||
      a.type.toLowerCase().includes(search.toLowerCase()) ||
      a.providerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout
      title={t('navAppointments')}
      subtitle={`Surgical Reviews & Rehab Telehealth • ${currentOrg.name}`}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by patient or provider..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 pl-9 pr-4 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>

          <button
            type="button"
            onClick={() => setScheduleModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-xs transition-colors"
          >
            <Plus className="h-4 w-4" /> {t('btnScheduleAppt')}
          </button>
        </div>

        <div className="space-y-3">
          {filteredAppointments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-8 text-center text-xs text-slate-400">
              No appointments scheduled in {currentOrg.name}.
            </div>
          ) : (
            filteredAppointments.map((app) => (
              <div
                key={app.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
                    {app.isTelehealth ? <Video className="h-5 w-5 text-blue-500" /> : <Calendar className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {app.patientName}
                      </h4>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          app.status === 'confirmed'
                            ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                            : app.status === 'rescheduled'
                            ? 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                            : 'bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                        }`}
                      >
                        {app.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-teal-700 dark:text-teal-300 mt-0.5">
                      {app.type}
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-200">
                        <Clock className="h-3.5 w-3.5 text-teal-600" />
                        {app.date} at {app.time}
                      </div>
                      <div>
                        Provider: <strong>{app.providerName}</strong> ({app.providerRole})
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        {app.location}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:self-center">
                  <button
                    type="button"
                    onClick={() => setRescheduleAppointment(app)}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                  >
                    Reschedule
                  </button>
                  {app.status !== 'cancelled' && (
                    <button
                      type="button"
                      onClick={() => cancelAppointment(app.id)}
                      className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-3 py-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100"
                    >
                      Cancel Visit
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <ScheduleAppointmentModal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
      />

      <RescheduleAppointmentModal
        appointment={rescheduleAppointment}
        isOpen={!!rescheduleAppointment}
        onClose={() => setRescheduleAppointment(null)}
      />
    </AppLayout>
  );
}
