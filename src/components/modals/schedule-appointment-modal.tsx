'use client';

import React, { useState } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { X, Calendar } from 'lucide-react';

interface ScheduleAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ScheduleAppointmentModal({ isOpen, onClose }: ScheduleAppointmentModalProps) {
  const { patients, staff, currentOrg, scheduleAppointment } = useSurgiWise();

  const [patientId, setPatientId] = useState(patients[0]?.id || '');
  const [providerName, setProviderName] = useState(staff[0]?.name || 'Dr. Alice Alpha');
  const [type, setType] = useState('Post-Op Wound & Suture Inspection');
  const [date, setDate] = useState('2026-11-05');
  const [time, setTime] = useState('10:00 AM');
  const [location, setLocation] = useState('Surgical Clinic Suite 302');
  const [isTelehealth, setIsTelehealth] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === patientId) || patients[0];
    const provider = staff.find((s) => s.name === providerName) || staff[0];

    scheduleAppointment({
      patientId: patient?.id || 'pat-1',
      patientName: patient?.name || 'Patient',
      providerName,
      providerRole: provider?.role || 'Clinician',
      type,
      date,
      time,
      location: isTelehealth ? 'Encrypted SurgiWise Telehealth Room' : location,
      isTelehealth
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-2xl transition-all">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Schedule Post-Op Appointment</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Book visit for patient at <span className="font-semibold text-teal-600">{currentOrg.name}</span>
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

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Patient *</label>
            <select
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.mrn}) — {p.surgeryName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Appointment Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
            >
              <option value="Post-Op Wound & Suture Inspection">Post-Op Wound & Suture Inspection</option>
              <option value="Rehabilitation Session: Range of Motion & Gait">Rehabilitation Session: Range of Motion & Gait</option>
              <option value="2-Week Post-Op Telehealth Follow-up">2-Week Post-Op Telehealth Follow-up</option>
              <option value="Infection & Symptom Escalation Triage">Infection & Symptom Escalation Triage</option>
              <option value="Medication Review & Pain Management">Medication Review & Pain Management</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Provider / Attending Clinician</label>
            <select
              value={providerName}
              onChange={(e) => setProviderName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
            >
              {staff.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} ({s.role})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Time</label>
              <input
                type="text"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="10:30 AM"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="telehealth-toggle"
              checked={isTelehealth}
              onChange={(e) => setIsTelehealth(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
            <label htmlFor="telehealth-toggle" className="text-slate-700 dark:text-slate-300 font-medium cursor-pointer">
              Virtual / Telehealth Consultation (HIPAA-Encrypted Video Call)
            </label>
          </div>

          {!isTelehealth && (
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Clinical Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
              />
            </div>
          )}

          <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-teal-600 px-5 py-2 font-bold text-white shadow-sm hover:bg-teal-700 transition-colors"
            >
              Confirm Appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
