'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSurgiWise } from '@/context/surgiwise-context';
import {
  Activity,
  Calendar,
  Phone,
  Pill,
  AlertTriangle,
  FolderOpen,
  ArrowRight,
  ShieldAlert,
  ChevronRight,
  Smile,
  Meh,
  Frown,
  Check,
  Send
} from 'lucide-react';

export default function PatientHomePage() {
  const {
    currentOrg,
    activePatient,
    plans,
    appointments,
    patientTasks,
    togglePatientTask,
    submitPatientCheckin,
    showToast
  } = useSurgiWise();

  // Active recovery plan for this patient (if any)
  const currentPlan =
    plans.find((p) => p.patientId === activePatient.id || p.patientName === activePatient.name) ||
    plans[0];

  // Upcoming appointments for this patient
  const patientAppointments = appointments.filter(
    (a) => a.patientId === activePatient.id || a.patientName === activePatient.name
  );
  const nextAppointment = patientAppointments[0];

  // Daily symptom check-in local interactive state
  const [painScore, setPainScore] = useState<number>(activePatient.painScore || 4);
  const [temperature, setTemperature] = useState<string>('37.1');
  const [woundStatus, setWoundStatus] = useState<string>('Clean, dry, intact without active oozing');
  const [checkinNotes, setCheckinNotes] = useState<string>('');
  const [checkinSubmitted, setCheckinSubmitted] = useState<boolean>(false);

  // Medication confirmation state (today)
  const [takenMeds, setTakenMeds] = useState<Record<string, boolean>>({
    med_0: true,
    med_1: false
  });

  const toggleMedTaken = (index: number, medName: string) => {
    const key = `med_${index}`;
    const next = !takenMeds[key];
    setTakenMeds((prev) => ({ ...prev, [key]: next }));
    showToast(
      next ? 'Medication Logged' : 'Medication Marked Pending',
      `${medName} status recorded in recovery timeline.`,
      'info'
    );
  };

  const handleCheckinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitPatientCheckin(painScore, temperature, woundStatus, checkinNotes);
    setCheckinSubmitted(true);
  };

  // Recovery Progress Calculation
  const totalRecoveryDays = 30;
  const progressPercent = Math.min(100, Math.round((activePatient.postOpDay / totalRecoveryDays) * 100));

  // Today's Doctor-Approved Recovery Tasks
  const todayTasks = [
    {
      id: 'task-med-morning',
      title: 'Morning Post-Op Medication Regimen',
      detail: 'Take prescribed antibiotic with food and anticoagulant injection at 09:00',
      time: '09:00 AM',
      category: 'Medication'
    },
    {
      id: 'task-ice-elevate',
      title: 'Cryotherapy & Limb Elevation (20 Mins)',
      detail: 'Apply cold therapy wrap and keep operated limb elevated higher than heart level',
      time: '11:30 AM',
      category: 'Therapy'
    },
    {
      id: 'task-ankle-pumps',
      title: 'DVT Prevention Ankle Pumps (3 Sets of 10 Reps)',
      detail: 'Active bedside dorsiflexion and plantarflexion to maintain venous return',
      time: '02:00 PM',
      category: 'Physical Therapy'
    },
    {
      id: 'task-temp-log',
      title: 'Body Temperature & Incision Log',
      detail: 'Verify temperature is <38.0°C and check for dressing strike-through',
      time: '05:00 PM',
      category: 'Vitals'
    },
    {
      id: 'task-dressing-check',
      title: 'Evening Deep Breathing & Spirometry',
      detail: 'Complete 10 sustained maximal inspirations using incentive spirometer',
      time: '08:00 PM',
      category: 'Respiratory'
    }
  ];

  const completedTasksCount = todayTasks.filter((t) => patientTasks[t.id]).length;
  const taskProgressPercent = Math.round((completedTasksCount / todayTasks.length) * 100);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
        {/* ========================================================
            1. WELCOME & RECOVERY HERO BANNER
           ======================================================== */}
        <div className="rounded-3xl border border-teal-200/80 bg-gradient-to-br from-teal-50 via-white to-emerald-50/50 p-6 sm:p-8 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-6 -mr-6 w-56 h-56 bg-teal-200/20 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative z-10">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="rounded-full bg-teal-600 text-white px-3 py-1 text-xs font-extrabold tracking-wide shadow-xs">
                  Post-Op Day {activePatient.postOpDay}
                </span>
                <span className="rounded-full bg-white border border-teal-200 text-teal-800 px-3 py-1 text-xs font-bold">
                  {currentOrg.name}
                </span>
                <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[11px] font-semibold border border-emerald-200">
                  Care Continuum Active
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Welcome back, {activePatient.name}!
              </h1>

              <p className="text-sm text-slate-600 mt-1.5 max-w-2xl leading-relaxed">
                Procedure: <strong className="text-slate-900">{activePatient.surgeryName}</strong> • Attending Surgeon:{' '}
                <strong className="text-slate-900">{activePatient.attendingDoctorName}</strong>
              </p>
            </div>

            {/* Quick Actions Header */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <a
                href={`tel:${currentOrg.emergencyPhone}`}
                className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white px-5 py-3 text-xs font-bold shadow-md shadow-rose-600/20 transition-all"
              >
                <Phone className="h-4 w-4" />
                <span>Hospital Hotline ({currentOrg.emergencyPhone})</span>
              </a>

              <Link
                href="/patient/records"
                className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-5 py-3 text-xs font-bold shadow-xs transition-all"
              >
                <FolderOpen className="h-4 w-4 text-teal-600" />
                <span>My Records</span>
              </Link>
            </div>
          </div>

          {/* Recovery Progress Bar */}
          <div className="mt-6 pt-6 border-t border-teal-100/80">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="text-slate-700">Overall Recovery Progress (Phase 1: Early Mobilization)</span>
              <span className="text-teal-700 font-extrabold">{progressPercent}% (Day {activePatient.postOpDay} of 30)</span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden p-0.5 border border-slate-200/60">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[11px] text-slate-500 mt-2">
              <span>Discharged: {activePatient.dischargeDate}</span>
              <span>Next Checkpoint: Day 14 Wound Review</span>
              <span>Target Recovery: Day 30 Functional Independence</span>
            </div>
          </div>
        </div>

        {/* ========================================================
            2. PENDING ACTIONS CALLOUT BANNER
           ======================================================== */}
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-xs">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-amber-950 uppercase tracking-wide">
                Action Required Today
              </div>
              <p className="text-xs text-amber-800 mt-0.5">
                Complete your Day {activePatient.postOpDay} Symptom Check-in below and ensure your morning antibiotic dose is marked taken.
              </p>
            </div>
          </div>
          <a
            href="#daily-checkin"
            className="rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 text-xs font-bold shrink-0 transition-colors shadow-xs"
          >
            Jump to Check-in
          </a>
        </div>

        {/* ========================================================
            3. TWO-COLUMN GRID: DAILY TASKS & MEDICINE REMINDERS
           ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Doctor-Approved Recovery Tasks */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Today&apos;s Doctor-Approved Tasks
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Click each task as you complete it during the day
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-extrabold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                    {completedTasksCount} of {todayTasks.length} Completed
                  </span>
                </div>
              </div>

              {/* Progress Mini Bar */}
              <div className="mb-4">
                <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-teal-600 transition-all duration-300"
                    style={{ width: `${taskProgressPercent}%` }}
                  />
                </div>
              </div>

              {/* Task Items */}
              <div className="space-y-2.5">
                {todayTasks.map((task) => {
                  const isDone = !!patientTasks[task.id];
                  return (
                    <div
                      key={task.id}
                      onClick={() => togglePatientTask(task.id)}
                      className={`flex items-start justify-between gap-3 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        isDone
                          ? 'border-emerald-200 bg-emerald-50/50 text-slate-700'
                          : 'border-slate-200 hover:border-teal-300 hover:bg-slate-50/80 bg-white text-slate-900'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isDone
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {isDone && <Check className="h-3.5 w-3.5" />}
                        </div>
                        <div>
                          <div className={`text-xs font-bold leading-tight ${isDone ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                            {task.title}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                            {task.detail}
                          </div>
                          <span className="inline-block text-[10px] font-semibold text-teal-700 bg-teal-50/70 rounded px-1.5 py-0.2 mt-1">
                            {task.category}
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] font-medium text-slate-400 shrink-0">
                        {task.time}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-center">
              <Link
                href="/patient/recovery"
                className="text-xs font-bold text-teal-600 hover:underline inline-flex items-center gap-1"
              >
                <span>View Full Day 1–30 Recovery Plan</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Medicine Reminders Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Prescribed Medicine Reminders
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Authorized regimen from {activePatient.attendingDoctorName}
                  </p>
                </div>
                <Pill className="h-5 w-5 text-teal-600" />
              </div>

              {/* Medication items */}
              <div className="space-y-3">
                {currentPlan.medications.map((med, idx) => {
                  const isTaken = takenMeds[`med_${idx}`];
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3 hover:border-slate-300 transition-all"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-slate-900">{med.name}</span>
                          <span className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                            {med.dosage}
                          </span>
                        </div>
                        <div className="text-xs font-medium text-teal-700">{med.frequency}</div>
                        <div className="text-[11px] text-slate-500 leading-snug">{med.instructions}</div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleMedTaken(idx, med.name)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all shrink-0 ${
                          isTaken
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'bg-white border border-slate-300 text-slate-700 hover:border-teal-500 hover:text-teal-700'
                        }`}
                      >
                        {isTaken ? 'Dose Taken ✓' : 'Mark Taken'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Strict Prescription Adherence Notice */}
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-600 flex items-start gap-2">
                <ShieldAlert className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                <span>
                  Never skip or abruptly alter antibiotic courses without consulting your surgical team. For breakthrough pain, reference your discharge instructions.
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
              <span className="text-slate-500">Refills available through hospital pharmacy</span>
              <Link
                href="/patient/records"
                className="font-bold text-teal-600 hover:underline"
              >
                View Pharmacy Record →
              </Link>
            </div>
          </div>
        </div>

        {/* ========================================================
            4. DAILY SYMPTOM CHECK-IN INTERACTIVE CARD
           ======================================================== */}
        <div id="daily-checkin" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-teal-600" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  Daily Post-Operative Symptom Check-in
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Your reported pain level and symptoms are monitored by your care team at {currentOrg.name}.
              </p>
            </div>

            <span className="rounded-full bg-teal-50 text-teal-800 border border-teal-200 px-3 py-1 text-xs font-bold">
              Post-Op Day {activePatient.postOpDay} Checkpoint
            </span>
          </div>

          {checkinSubmitted ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-2 animate-in fade-in">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white mx-auto shadow-sm">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-emerald-950">
                Today&apos;s Symptom Check-in Successfully Recorded
              </h3>
              <p className="text-xs text-emerald-800 max-w-md mx-auto">
                Reported pain of {painScore}/10 and temperature of {temperature}°C have been securely logged in your hospital continuity record.
              </p>
              <button
                type="button"
                onClick={() => setCheckinSubmitted(false)}
                className="mt-2 text-xs font-bold text-emerald-700 underline"
              >
                Update Today&apos;s Values
              </button>
            </div>
          ) : (
            <form onSubmit={handleCheckinSubmit} className="space-y-6">
              {/* Pain Scale Slider */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-900">
                    Current Pain Level (0 = No Pain, 10 = Worst Imaginable)
                  </label>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-extrabold border ${
                      painScore <= 3
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : painScore <= 6
                        ? 'bg-amber-100 text-amber-800 border-amber-200'
                        : 'bg-rose-100 text-rose-800 border-rose-200'
                    }`}
                  >
                    Pain: {painScore} / 10
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="10"
                  step="1"
                  value={painScore}
                  onChange={(e) => setPainScore(parseInt(e.target.value, 10))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />

                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 mt-2">
                  <span className="flex items-center gap-1 text-emerald-600"><Smile className="h-3 w-3" /> 0 Mild / None</span>
                  <span className="flex items-center gap-1 text-amber-600"><Meh className="h-3 w-3" /> 5 Moderate</span>
                  <span className="flex items-center gap-1 text-rose-600"><Frown className="h-3 w-3" /> 10 Severe</span>
                </div>

                {painScore >= 7 && (
                  <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-xs text-rose-900 flex items-center gap-2 animate-in fade-in">
                    <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0" />
                    <span>
                      Scores of 7+ trigger a high-priority clinical review by {activePatient.attendingDoctorName}.
                    </span>
                  </div>
                )}
              </div>

              {/* Vitals & Dressing Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">
                    Morning Body Temperature (°C) *
                  </label>
                  <input
                    type="text"
                    required
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    placeholder="e.g. 37.1"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Normal is 36.5°C to 37.5°C. Report fever over 38.5°C immediately.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">
                    Surgical Wound & Dressing Status *
                  </label>
                  <select
                    value={woundStatus}
                    onChange={(e) => setWoundStatus(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  >
                    <option value="Clean, dry, intact without active oozing">Clean, dry, intact without active oozing</option>
                    <option value="Mild spotting / dressing edge discoloration">Mild spotting / dressing edge discoloration</option>
                    <option value="Slight erythema (redness) around incision border">Slight erythema (redness) around incision border</option>
                    <option value="Active discharge or dressing saturation (Urgent)">Active discharge or dressing saturation (Urgent)</option>
                  </select>
                  <p className="text-[10px] text-slate-500 mt-1">Inspect your dressing in good lighting before submitting.</p>
                </div>
              </div>

              {/* Patient Note */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1">
                  How are you feeling today? (Optional Note for Attending Nurse)
                </label>
                <textarea
                  rows={2}
                  value={checkinNotes}
                  onChange={(e) => setCheckinNotes(e.target.value)}
                  placeholder="e.g. Slept 6 hours, took medication with breakfast. Mild knee stiffness when standing up."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 text-xs font-bold shadow-md shadow-teal-600/20 transition-all flex items-center gap-2"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Submit Today&apos;s Symptom Check-in</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* ========================================================
            5. TWO-COLUMN: UPCOMING APPOINTMENT & EMERGENCY INFO
           ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Appointment Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-teal-600" />
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Next Clinical Follow-up Consultation
                  </h3>
                </div>
                <span className="rounded-full bg-teal-50 text-teal-800 text-[10px] font-bold px-2.5 py-0.5 border border-teal-200">
                  Confirmed
                </span>
              </div>

              {nextAppointment ? (
                <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-extrabold text-sm text-slate-900">{nextAppointment.type}</div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        With <strong>{nextAppointment.providerName}</strong> ({nextAppointment.providerRole})
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase rounded-md bg-white border border-slate-200 px-2 py-0.5 text-slate-700">
                      {nextAppointment.isTelehealth ? 'Telehealth Video' : 'In-Person Clinic'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-200/60 text-slate-700">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">Date</span>
                      <span className="font-bold text-slate-900">{nextAppointment.date}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">Time</span>
                      <span className="font-bold text-slate-900">{nextAppointment.time}</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-500 pt-1">
                    Location: <strong className="text-slate-700">{nextAppointment.location}</strong>
                  </div>
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-slate-500">
                  No upcoming appointments scheduled at this moment.
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <Link
                href="/patient/appointments"
                className="font-bold text-teal-600 hover:underline inline-flex items-center gap-1"
              >
                <span>Manage or Reschedule Appointments</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Emergency Contact & Red Flag Triage Hotline */}
          <div className="rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50/60 to-white p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 border-b border-rose-100 pb-3 mb-4">
                <ShieldAlert className="h-5 w-5 text-rose-600" />
                <h3 className="text-sm font-extrabold text-rose-950">
                  Emergency Triage & Surgical Warning Signs
                </h3>
              </div>

              <p className="text-xs text-rose-900 leading-relaxed mb-3">
                If you experience any of the following <strong>Red Flag Warning Signs</strong>, do not wait for your scheduled appointment:
              </p>

              <ul className="text-xs text-rose-800 space-y-1.5 list-disc list-inside">
                <li>Sudden fever &gt;38.5°C with severe chills or shaking</li>
                <li>Asymmetric calf warmth, tenderness, or swelling (DVT risk)</li>
                <li>Active bleeding soaking through your surgical dressing</li>
                <li>Sudden shortness of breath, chest tightness, or dizziness</li>
              </ul>

              <div className="mt-4 rounded-2xl bg-white border border-rose-200 p-3.5 flex items-center justify-between gap-3 shadow-xs">
                <div>
                  <div className="text-[10px] font-bold uppercase text-rose-600">Hospital 24/7 Hotline</div>
                  <div className="text-sm font-extrabold text-slate-900">{currentOrg.emergencyPhone}</div>
                  <div className="text-[10px] text-slate-500">{currentOrg.name} Triage</div>
                </div>

                <a
                  href={`tel:${currentOrg.emergencyPhone}`}
                  className="rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 text-xs font-bold shadow-xs transition-colors"
                >
                  Call Now
                </a>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-rose-100 text-[11px] text-slate-600">
              Personal Emergency Contact: <strong>{activePatient.emergencyContact}</strong>
            </div>
          </div>
        </div>
      </div>
  );
}
