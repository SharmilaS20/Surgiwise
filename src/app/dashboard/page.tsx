'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AppLayout } from '@/components/layout/app-layout';
import { StatCard } from '@/components/dashboard/stat-card';
import { AlertsFeed } from '@/components/dashboard/alerts-feed';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { UpcomingAppointments } from '@/components/dashboard/upcoming-appointments';
import { useSurgiWise } from '@/context/surgiwise-context';
import { ClinicalAlert, Appointment, Patient } from '@/types/surgiwise';

// Interactive Modals
import { EnrollPatientModal } from '@/components/modals/enroll-patient-modal';
import { CreateEpisodeModal } from '@/components/modals/create-episode-modal';
import { UploadDischargeModal } from '@/components/modals/upload-discharge-modal';
import { ScheduleAppointmentModal } from '@/components/modals/schedule-appointment-modal';
import { RescheduleAppointmentModal } from '@/components/modals/reschedule-appointment-modal';
import { AlertTriageModal } from '@/components/modals/alert-triage-modal';
import { ContactPatientModal } from '@/components/modals/contact-patient-modal';

import {
  Users,
  ClipboardList,
  FileHeart,
  AlertOctagon,
  FileUp,
  UserPlus,
  CalendarPlus,
  ShieldAlert,
  Building2,
  Stethoscope,
  Activity,
  CheckCircle2,
  Phone,
  HeartHandshake,
  Pill,
  Clock
} from 'lucide-react';

export default function DashboardPage() {
  const {
    currentOrg,
    currentRole,
    currentUser,
    patients,
    episodes,
    plans,
    appointments,
    alerts,
    activities,
    staff,
    organizations,
    switchOrganization,
    showToast,
    t
  } = useSurgiWise();

  // Modals state
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [episodeModalOpen, setEpisodeModalOpen] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);

  const [selectedAlert, setSelectedAlert] = useState<ClinicalAlert | null>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [contactPatient, setContactPatient] = useState<Patient | null>(null);

  // Patient recovery checklist state
  const [patientChecklist, setPatientChecklist] = useState({
    medicationMorning: true,
    woundCheck: false,
    anklePumps: true,
    temperatureLogged: false
  });

  const activeAlerts = alerts.filter((a) => a.status === 'active');
  const redAlerts = activeAlerts.filter((a) => a.severity === 'red');
  const pendingPlans = plans.filter((p) => p.status === 'draft');

  const handleOpenContactForAlert = (alert: ClinicalAlert) => {
    const patient = patients.find((p) => p.name === alert.patientName) || patients[0];
    if (patient) setContactPatient(patient);
  };

  const toggleChecklistItem = (key: keyof typeof patientChecklist) => {
    const nextVal = !patientChecklist[key];
    setPatientChecklist((prev) => ({ ...prev, [key]: nextVal }));
    showToast(
      nextVal ? 'Daily Task Completed' : 'Task Marked Incomplete',
      'Recovery progress tracked in medical continuity log.',
      'info'
    );
  };

  return (
    <AppLayout
      title={
        currentRole === 'doctor'
          ? 'Clinical Command Center'
          : currentRole === 'hospital_admin'
          ? 'Hospital Executive Overview'
          : currentRole === 'patient'
          ? 'My Recovery Care Portal'
          : currentRole === 'caregiver'
          ? 'Authorized Caregiver Dashboard'
          : currentRole === 'therapist'
          ? 'Physical Therapy Command'
          : 'Platform Control Center'
      }
      subtitle={`Continuity of Care • ${currentOrg.name}`}
    >
      <div className="space-y-6">
        {/* ========================================================
            ROLE VIEW 1: DOCTOR / CLINICIAN COMMAND CENTER
           ======================================================== */}
        {currentRole === 'doctor' && (
          <>
            {/* Top Action Toolbar */}
            <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {currentOrg.name} — Surgical Command
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Multi-tenant post-operative continuity, AI plan extraction & symptom escalation
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEnrollModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-teal-700 transition-colors"
                >
                  <UserPlus className="h-4 w-4" />
                  {t('btnEnrollPatient')}
                </button>

                <button
                  type="button"
                  onClick={() => setEpisodeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition-colors"
                >
                  <ClipboardList className="h-4 w-4" />
                  {t('btnCreateEpisode')}
                </button>

                <button
                  type="button"
                  onClick={() => setUploadModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <FileUp className="h-4 w-4 text-purple-600" />
                  {t('btnUploadDischarge')}
                </button>
              </div>
            </div>

            {/* Red Flag Escalation Banner */}
            {redAlerts.length > 0 && (
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl border border-rose-300 dark:border-rose-900 bg-rose-50/90 dark:bg-rose-950/40 p-4 shadow-xs animate-in fade-in">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm">
                    <ShieldAlert className="h-5 w-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-rose-950 dark:text-rose-200 uppercase tracking-wide">
                      URGENT: {redAlerts.length} Red Flag Breaches Requiring Immediate Attending Triage
                    </h3>
                    <p className="text-xs text-rose-800 dark:text-rose-300 mt-0.5">
                      {redAlerts.map((r) => `${r.patientName} (${r.alertType})`).join(', ')} reported threshold breaches.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAlert(redAlerts[0])}
                  className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-rose-700 transition-colors shrink-0"
                >
                  Triage Most Critical Alert Now
                </button>
              </div>
            )}

            {/* Dynamic Metric Stat Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label={t('statTotalPatients')}
                value={patients.length}
                change="+3 enrolled this week"
                isPositive={true}
                subtitle={`Enrolled under ${currentOrg.name}`}
                icon={Users}
                accent="teal"
                onClick={() => setEnrollModalOpen(true)}
              />
              <StatCard
                label={t('statActiveEpisodes')}
                value={episodes.length}
                change="96% protocol adherence"
                isPositive={true}
                subtitle="Active post-operative tracking"
                icon={ClipboardList}
                accent="blue"
                onClick={() => setEpisodeModalOpen(true)}
              />
              <StatCard
                label={t('statPendingApprovals')}
                value={pendingPlans.length}
                change={pendingPlans.length > 0 ? 'Requires sign-off' : 'All cleared'}
                isPositive={pendingPlans.length === 0}
                subtitle="Doctor-gated AI plans"
                icon={FileHeart}
                accent="amber"
                onClick={() => setUploadModalOpen(true)}
              />
              <StatCard
                label={t('statOpenAlerts')}
                value={`${redAlerts.length} Red / ${activeAlerts.length - redAlerts.length} Amber`}
                change={activeAlerts.length > 0 ? 'Action required' : 'Clear'}
                isPositive={activeAlerts.length === 0}
                subtitle="Continuous symptom triggers"
                icon={AlertOctagon}
                accent="rose"
              />
            </div>

            {/* Alerts Feed and Scheduled Visits */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <AlertsFeed
                alerts={activeAlerts}
                onSelectAlert={(alert) => setSelectedAlert(alert)}
                onContactAlertPatient={handleOpenContactForAlert}
              />
              <UpcomingAppointments
                appointments={appointments}
                onOpenSchedule={() => setScheduleModalOpen(true)}
                onOpenReschedule={(apt) => setSelectedAppointment(apt)}
              />
            </div>

            {/* Live Event Timeline Feed */}
            <RecentActivity activities={activities} />
          </>
        )}

        {/* ========================================================
            ROLE VIEW 2: HOSPITAL ADMINISTRATOR DASHBOARD
           ======================================================== */}
        {currentRole === 'hospital_admin' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {currentOrg.name} — Administrative Command
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Manage staff credentials, surgical invitations, departmental capacity, and patient intake
                </p>
              </div>
              <div className="flex gap-2">
                <Link
                  href="/invitations"
                  className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-teal-700"
                >
                  Manage Invitations
                </Link>
                <Link
                  href="/settings"
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Hospital Profile
                </Link>
              </div>
            </div>

            {/* Executive Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                label="Clinical Staff"
                value={staff.length}
                subtitle="Attending surgeons, nurses, PTs"
                icon={Stethoscope}
                accent="teal"
              />
              <StatCard
                label="Hospital Patients"
                value={patients.length}
                subtitle="Isolated tenant directory"
                icon={Users}
                accent="blue"
              />
              <StatCard
                label="Active Care Episodes"
                value={episodes.length}
                subtitle="Currently in acute recovery"
                icon={ClipboardList}
                accent="amber"
              />
              <StatCard
                label="Emergency Triage Line"
                value={currentOrg.emergencyPhone}
                subtitle="Verified 24/7 hotline"
                icon={Phone}
                accent="rose"
              />
            </div>

            {/* Staff Directory Preview */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Active Clinical Team Members ({staff.length})
                </h3>
                <Link href="/care-team" className="text-xs font-bold text-teal-600 hover:underline">
                  View Full Directory →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {staff.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3"
                  >
                    <div className="font-bold text-slate-900 dark:text-slate-100">{s.name}</div>
                    <div className="text-[11px] font-semibold text-teal-600 dark:text-teal-400">{s.role}</div>
                    <div className="text-[10px] text-slate-500 mt-1">{s.specialty}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{s.email}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            ROLE VIEW 3: PATIENT SELF-RECOVERY PORTAL
           ======================================================== */}
        {currentRole === 'patient' && (
          <div className="space-y-6">
            {/* Patient Header Card */}
            <div className="rounded-2xl border border-teal-200 dark:border-teal-800 bg-gradient-to-r from-teal-50 via-emerald-50 to-teal-50 dark:from-teal-950/40 dark:via-slate-900 dark:to-teal-950/40 p-6 shadow-xs">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="rounded-full bg-teal-100 dark:bg-teal-900/60 px-3 py-1 text-xs font-extrabold text-teal-800 dark:text-teal-200">
                    Post-Operative Recovery Day 4
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-2">
                    Welcome back, {currentUser.name}!
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    Procedure: <strong>Total Knee Arthroplasty (Right)</strong> • Hospital: <strong>{currentOrg.name}</strong>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <a
                    href={`tel:${currentOrg.emergencyPhone}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-rose-700 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Call Emergency Line ({currentOrg.emergencyPhone})
                  </a>
                  <Link
                    href="/check-in"
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-teal-700 transition-colors"
                  >
                    <Activity className="h-4 w-4" />
                    Submit Daily Check-in
                  </Link>
                </div>
              </div>
            </div>

            {/* Recovery Checklist & Milestones */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Daily Checklist */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Today&apos;s Post-Op Recovery Tasks
                  </h3>
                  <span className="text-xs font-semibold text-emerald-600">
                    3 of 4 Completed
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div
                    onClick={() => toggleChecklistItem('medicationMorning')}
                    className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 p-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={patientChecklist.medicationMorning}
                        onChange={() => {}}
                        className="h-4 w-4 rounded text-teal-600"
                      />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-slate-100">
                          Cefalexin 500mg Antibiotic
                        </div>
                        <div className="text-[11px] text-slate-500">Take with breakfast for 7 days</div>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400">09:00 AM</span>
                  </div>

                  <div
                    onClick={() => toggleChecklistItem('anklePumps')}
                    className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 p-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={patientChecklist.anklePumps}
                        onChange={() => {}}
                        className="h-4 w-4 rounded text-teal-600"
                      />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-slate-100">
                          Bedside Ankle Pumps (DVT Prevention)
                        </div>
                        <div className="text-[11px] text-slate-500">3 sets of 10 repetitions</div>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400">Morning & Noon</span>
                  </div>

                  <div
                    onClick={() => toggleChecklistItem('woundCheck')}
                    className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 p-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={patientChecklist.woundCheck}
                        onChange={() => {}}
                        className="h-4 w-4 rounded text-teal-600"
                      />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-slate-100">
                          Inspect Surgical Dressing
                        </div>
                        <div className="text-[11px] text-slate-500">Ensure dry, intact; report saturation</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-amber-600">Pending</span>
                  </div>
                </div>
              </div>

              {/* Attending Surgeon & Care Team Contact */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
                <div className="border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Your Assigned Care Team
                  </h3>
                  <p className="text-xs text-slate-500">Attending surgical staff and physical therapy coordinator</p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3.5 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-slate-100">Dr. Alice Alpha, MD</div>
                      <div className="text-[11px] text-teal-600 font-semibold">Attending Orthopedic Surgeon</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{currentOrg.name}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => showToast('Direct Message Sent', 'Message sent to Dr. Alice Alpha via secure portal.', 'success')}
                      className="rounded-xl border border-teal-200 dark:border-teal-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-teal-700 dark:text-teal-300"
                    >
                      Send Message
                    </button>
                  </div>

                  <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3.5 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-slate-100">Marcus Bell, PT, DPT</div>
                      <div className="text-[11px] text-teal-600 font-semibold">Senior Physical Therapist</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">Eastside Physical Therapy Pavilion</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => showToast('Session Requested', 'Rehab consultation request dispatched.', 'info')}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-300"
                    >
                      Request Visit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            ROLE VIEW 4: AUTHORIZED CAREGIVER DASHBOARD
           ======================================================== */}
        {currentRole === 'caregiver' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-teal-200 dark:border-teal-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
              <div className="flex items-center gap-3 mb-2">
                <HeartHandshake className="h-6 w-6 text-teal-600" />
                <span className="rounded-full bg-teal-50 dark:bg-teal-950 px-2.5 py-0.5 text-xs font-bold text-teal-700 dark:text-teal-300">
                  Authorized Patient Proxy
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Caregiver Portal for: Arthur Pendelton
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Post-Op Day 4 • Total Knee Arthroplasty • Hospital: {currentOrg.name}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3">
                  Shared Daily Care Tasks
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex justify-between items-center">
                    <span>Ensure 2.5L daily hydration & high-fiber diet</span>
                    <span className="text-emerald-600 font-bold">Done</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex justify-between items-center">
                    <span>Help administer Enoxaparin 40mg subcutaneous</span>
                    <span className="text-emerald-600 font-bold">Done</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex justify-between items-center">
                    <span>Assist with walker during living room walk</span>
                    <span className="text-amber-600 font-bold">Pending 04:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-rose-200 dark:border-rose-900 bg-rose-50/40 dark:bg-rose-950/20 p-5">
                <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200 mb-2">
                  Emergency Warning Signs to Watch
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-xs text-rose-800 dark:text-rose-300">
                  <li>Sudden fever &gt; 38.5°C or severe chills</li>
                  <li>Calf tenderness, heat, or deep pain when walking</li>
                  <li>Incision redness expanding rapidly</li>
                </ul>
                <div className="mt-4 pt-3 border-t border-rose-200 dark:border-rose-900 flex justify-between items-center">
                  <span className="text-xs text-rose-900 font-bold">Hospital Emergency Line:</span>
                  <a
                    href={`tel:${currentOrg.emergencyPhone}`}
                    className="font-bold text-rose-700 underline text-xs"
                  >
                    {currentOrg.emergencyPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            ROLE VIEW 5: REHAB THERAPIST DASHBOARD
           ======================================================== */}
        {currentRole === 'therapist' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Rehabilitation & Physical Therapy Registry
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Track mobility milestones, knee flexion degrees, and ambulation progress
                </p>
              </div>
              <button
                type="button"
                onClick={() => setScheduleModalOpen(true)}
                className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-teal-700"
              >
                Schedule Therapy Session
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {patients.map((pat) => (
                <div
                  key={pat.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900 dark:text-slate-100">{pat.name}</span>
                    <span className="rounded bg-teal-50 dark:bg-teal-950 px-2 py-0.5 text-[10px] font-bold text-teal-700">
                      Day {pat.postOpDay}
                    </span>
                  </div>
                  <div className="text-slate-500">{pat.surgeryName}</div>
                  <div className="flex justify-between text-[11px] pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span>Adherence: <strong>{pat.adherenceScore}%</strong></span>
                    <span>Pain Score: <strong>{pat.painScore}/10</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================
            ROLE VIEW 6: PLATFORM SUPER ADMIN DASHBOARD
           ======================================================== */}
        {currentRole === 'super_admin' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Multi-Tenant Platform Hospital Directory
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Active tenant isolation verification, database Row Level Security policy oversight, and cross-hospital metrics
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {organizations.map((org) => {
                const isSelected = org.id === currentOrg.id;
                return (
                  <div
                    key={org.id}
                    className={`rounded-2xl border p-5 transition-all ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50/30 dark:bg-teal-950/30 ring-2 ring-teal-500/20'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-bold px-2 py-0.5">
                        Active Tenant
                      </span>
                      {isSelected && (
                        <span className="text-[10px] font-bold text-teal-600 uppercase">
                          Currently Active
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{org.name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{org.tagline}</p>
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <div>Emergency: <strong>{org.emergencyPhone}</strong></div>
                      <div>Department: <strong>{org.department}</strong></div>
                      <div>Location: <strong>{org.city}</strong></div>
                    </div>

                    <button
                      type="button"
                      onClick={() => switchOrganization(org.id)}
                      className={`mt-4 w-full rounded-xl py-2 text-xs font-bold transition-all ${
                        isSelected
                          ? 'bg-teal-600 text-white'
                          : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-teal-50'
                      }`}
                    >
                      {isSelected ? 'Managing Current Tenant' : `Switch Context to ${org.name}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ========================================================
          INTERACTIVE MODAL DIALOGS
         ======================================================== */}
      <EnrollPatientModal
        isOpen={enrollModalOpen}
        onClose={() => setEnrollModalOpen(false)}
      />

      <CreateEpisodeModal
        isOpen={episodeModalOpen}
        onClose={() => setEpisodeModalOpen(false)}
      />

      <UploadDischargeModal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
      />

      <ScheduleAppointmentModal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
      />

      <RescheduleAppointmentModal
        appointment={selectedAppointment}
        isOpen={!!selectedAppointment}
        onClose={() => setSelectedAppointment(null)}
      />

      <AlertTriageModal
        alert={selectedAlert}
        isOpen={!!selectedAlert}
        onClose={() => setSelectedAlert(null)}
        onOpenContact={() => {
          if (selectedAlert) handleOpenContactForAlert(selectedAlert);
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
