'use client';

import React, { useState } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import {
  Calendar,
  Clock,
  Pill,
  AlertTriangle,
  Activity,
  HeartPulse,
  PhoneCall,
  Info,
  ShieldAlert,
  Flame,
  Award,
  Plus
} from 'lucide-react';

export default function PatientRecoveryPage() {
  const { activePatient, plans, patientTasks, togglePatientTask, currentOrg, showToast } = useSurgiWise();
  const [activeTab, setActiveTab] = useState<'timeline' | 'meds' | 'restrictions' | 'warnings'>('timeline');
  const [personalNote, setPersonalNote] = useState('');
  const [recordedNotes, setRecordedNotes] = useState<Array<{ id: string; time: string; note: string }>>([
    { id: '1', time: 'Yesterday, 4:15 PM', note: 'Completed 15 min ankle pumps with ice wrap. Pain stayed at 3/10.' }
  ]);

  if (!activePatient) {
    return (
      <div className="py-12 text-center text-slate-500">
        No active patient profile loaded. Please select a hospital from the top bar.
      </div>
    );
  }

  // Find the recovery plan for this patient
  const plan = plans.find(p => p.patientId === activePatient.id) || plans[0];

  const phases = [
    {
      phaseNumber: 1,
      title: 'Phase 1: Acute Protection & Early Mobility',
      days: 'Days 1 - 7',
      isCurrent: (activePatient.postOpDay || 1) <= 7,
      isCompleted: (activePatient.postOpDay || 1) > 7,
      goals: ['Control postoperative pain & swelling', 'Achieve active ankle & knee mobility', 'Independent bed-to-chair transfers'],
      milestones: [
        { day: 1, text: 'First assisted ambulation (walker) with PT' },
        { day: 2, text: 'Quad sets and straight leg raises 3x daily' },
        { day: 4, text: 'Ascend/descend 3 practice stairs with handrail' },
        { day: 7, text: 'Wound inspection & clip/suture check' }
      ]
    },
    {
      phaseNumber: 2,
      title: 'Phase 2: Active Strengthening & ROM Expansion',
      days: 'Days 8 - 21',
      isCurrent: (activePatient.postOpDay || 1) > 7 && (activePatient.postOpDay || 1) <= 21,
      isCompleted: (activePatient.postOpDay || 1) > 21,
      goals: ['Knee flexion to 90 degrees or full abdominal core stability', 'Wean off prescription opioids to acetaminophen', 'Walk 300 meters unassisted'],
      milestones: [
        { day: 10, text: 'Transition from walker to single-point cane' },
        { day: 14, text: 'Formal 2-week surgical follow-up consultation' },
        { day: 21, text: 'Stationary cycle gentle pedaling without resistance' }
      ]
    },
    {
      phaseNumber: 3,
      title: 'Phase 3: Functional Independence & Conditioning',
      days: 'Days 22 - 45',
      isCurrent: (activePatient.postOpDay || 1) > 21,
      isCompleted: false,
      goals: ['Full range of motion and normalized gait', 'Return to light driving (if right-side surgery and off opioids)', 'Complete independent community walking'],
      milestones: [
        { day: 30, text: 'Resistance band exercises and balance progression' },
        { day: 42, text: 'Comprehensive 6-week clinical discharge clearance' }
      ]
    }
  ];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personalNote.trim()) return;
    setRecordedNotes(prev => [
      { id: String(Date.now()), time: 'Just now', note: personalNote.trim() },
      ...prev
    ]);
    setPersonalNote('');
    showToast('Journal Updated', 'Recovery log entry saved to your personal care history.', 'success');
  };

  const handleMedReminder = (medName: string) => {
    showToast('Reminder Scheduled', `Reminder alert scheduled for ${medName}. You will receive a notification.`, 'info');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-700 to-teal-900 rounded-2xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/30 text-teal-100 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <HeartPulse className="w-3.5 h-3.5 text-teal-300" />
            Clinical Protocol v{plan?.version || 1}.0 • Approved by {plan?.approvedBy || activePatient.attendingDoctorName}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
            Personalized Recovery Roadmap
          </h1>
          <p className="text-teal-100 text-sm sm:text-base leading-relaxed">
            Tailored rehabilitation schedule for <strong className="text-white font-semibold">{activePatient.surgeryName}</strong> at {currentOrg.name}.
            Today is <span className="bg-white/20 px-2 py-0.5 rounded text-white font-bold">Post-Op Day {activePatient.postOpDay}</span>.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-teal-100">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-teal-300" /> Surgery: {activePatient.surgeryDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-teal-300" /> Protocol Adherence: {activePatient.adherenceScore}%
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 overflow-x-auto gap-2 text-sm font-medium">
        <button
          onClick={() => setActiveTab('timeline')}
          className={`flex items-center gap-2 pb-3 px-3 border-b-2 whitespace-nowrap transition-colors ${
            activeTab === 'timeline'
              ? 'border-teal-600 text-teal-700 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Activity className="w-4 h-4" />
          Rehab Phases & Milestones
        </button>
        <button
          onClick={() => setActiveTab('meds')}
          className={`flex items-center gap-2 pb-3 px-3 border-b-2 whitespace-nowrap transition-colors ${
            activeTab === 'meds'
              ? 'border-teal-600 text-teal-700 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Pill className="w-4 h-4" />
          Prescribed Medications ({plan?.medications.length || 0})
        </button>
        <button
          onClick={() => setActiveTab('restrictions')}
          className={`flex items-center gap-2 pb-3 px-3 border-b-2 whitespace-nowrap transition-colors ${
            activeTab === 'restrictions'
              ? 'border-teal-600 text-teal-700 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          Activity Restrictions ({plan?.restrictions.length || 0})
        </button>
        <button
          onClick={() => setActiveTab('warnings')}
          className={`flex items-center gap-2 pb-3 px-3 border-b-2 whitespace-nowrap transition-colors ${
            activeTab === 'warnings'
              ? 'border-teal-600 text-teal-700 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShieldAlert className="w-4 h-4 text-rose-500" />
          Red Flag Warnings ({plan?.warningSigns.length || 0})
        </button>
      </div>

      {/* Tab 1: Timeline & Daily Tasks */}
      {activeTab === 'timeline' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Tasks Interactive Box */}
            <div className="bg-white rounded-2xl border border-teal-200 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse"></span>
                    Today&apos;s Active Prescription Tasks (Day {activePatient.postOpDay})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Tap to check off tasks as you complete them. Your clinical team reviews completion daily.
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-full">
                  {[
                    'task-med-morning',
                    'task-ice-elevate',
                    'task-ankle-pumps',
                    'task-temp-log',
                    'task-dressing-check'
                  ].filter(id => !!patientTasks[id]).length}/5 Done
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  { id: 'task-med-morning', task: 'Morning Post-Op Medication Regimen', day: activePatient.postOpDay || 1 },
                  { id: 'task-ice-elevate', task: 'Cryotherapy & Limb Elevation (20 Mins)', day: activePatient.postOpDay || 1 },
                  { id: 'task-ankle-pumps', task: 'DVT Prevention Ankle Pumps (3 Sets of 10 Reps)', day: activePatient.postOpDay || 1 },
                  { id: 'task-temp-log', task: 'Body Temperature & Incision Log', day: activePatient.postOpDay || 1 },
                  { id: 'task-dressing-check', task: 'Evening Deep Breathing & Spirometry', day: activePatient.postOpDay || 1 }
                ].map(task => {
                  const isDone = !!patientTasks[task.id];
                  return (
                    <label
                      key={task.id}
                      onClick={() => togglePatientTask(task.id)}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                        isDone
                          ? 'bg-emerald-50/70 border-emerald-200 text-slate-500'
                          : 'bg-slate-50 border-slate-200 hover:border-teal-300 hover:bg-teal-50/30'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => {}}
                        className="w-4 h-4 mt-0.5 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                      />
                      <div className="flex-1">
                        <span className={`text-sm font-medium ${isDone ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                          {task.task}
                        </span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[11px] text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Scheduled for Day {task.day}
                          </span>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Three Phases Progression */}
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-800">Surgical Recovery Phases</h2>
              {phases.map(phase => (
                <div
                  key={phase.phaseNumber}
                  className={`bg-white rounded-2xl border transition-all ${
                    phase.isCurrent
                      ? 'border-teal-500 ring-2 ring-teal-500/20 shadow-md'
                      : phase.isCompleted
                      ? 'border-emerald-200 bg-emerald-50/20'
                      : 'border-slate-200 opacity-80'
                  } p-5`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                          phase.isCurrent
                            ? 'bg-teal-600 text-white'
                            : phase.isCompleted
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {phase.isCompleted ? '✓' : phase.phaseNumber}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">{phase.title}</h3>
                        <p className="text-xs text-slate-500">{phase.days}</p>
                      </div>
                    </div>
                    {phase.isCurrent && (
                      <span className="px-2.5 py-1 bg-teal-100 text-teal-800 text-xs font-semibold rounded-full">
                        Current Phase
                      </span>
                    )}
                    {phase.isCompleted && (
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-full">
                        Completed
                      </span>
                    )}
                  </div>

                  <div className="mb-3">
                    <h4 className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Key Clinical Goals:</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
                      {phase.goals.map((g, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                          {g}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Milestone Checkpoints:</h4>
                    <div className="space-y-1.5">
                      {phase.milestones.map((m, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                          <span className="font-semibold text-teal-700 min-w-14">Day {m.day}:</span>
                          <span className="text-slate-700">{m.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Personal Recovery Log */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4 text-amber-500" />
                Personal Recovery Journal
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                Record subjective milestones, mobility sensations, or pain variations to discuss with your surgeon.
              </p>

              <form onSubmit={handleAddNote} className="space-y-3">
                <textarea
                  value={personalNote}
                  onChange={e => setPersonalNote(e.target.value)}
                  placeholder="e.g., Felt steady using cane for 10 minutes today; icing relieved swelling nicely..."
                  rows={3}
                  className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-slate-800 placeholder-slate-400"
                ></textarea>
                <button
                  type="submit"
                  className="w-full py-2 px-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Save Journal Entry
                </button>
              </form>

              <div className="mt-5 space-y-2.5">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Past Entries</h3>
                {recordedNotes.map(n => (
                  <div key={n.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs">
                    <p className="text-slate-800 leading-relaxed">{n.note}</p>
                    <span className="block mt-1 text-[11px] text-slate-400 font-medium">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Clinic Hotline Card */}
            <div className="bg-teal-50 border border-teal-200 rounded-2xl p-5">
              <h3 className="text-sm font-bold text-teal-900 flex items-center gap-2 mb-1">
                <PhoneCall className="w-4 h-4 text-teal-700" />
                Have Questions About Your Exercises?
              </h3>
              <p className="text-xs text-teal-800 leading-relaxed mb-3">
                Reach the {currentOrg.name} Physical Therapy coordination department directly.
              </p>
              <a
                href={`tel:${activePatient.emergencyContact}`}
                className="inline-flex items-center justify-center w-full py-2 px-3 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold gap-2 transition-colors"
              >
                Call Physical Therapy ({activePatient.emergencyContact})
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Prescribed Medications */}
      {activeTab === 'meds' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Post-Operative Medication Regimen</h2>
              <p className="text-xs text-slate-500">
                Prescribed by {activePatient.attendingDoctorName}. Always take exactly as directed.
              </p>
            </div>
            <span className="text-xs px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-full font-medium">
              Do not adjust dosages without clinical confirmation
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plan?.medications.map((med, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:border-teal-300 transition-all space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700">
                      <Pill className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{med.name}</h3>
                      <p className="text-xs font-semibold text-teal-700">{med.dosage}</p>
                    </div>
                  </div>
                  <span className="text-xs px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-slate-700 font-medium">
                    {med.frequency}
                  </span>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Instructions: </span>
                  {med.instructions}
                </div>

                <div className="pt-2 flex items-center justify-between text-xs">
                  <button
                    onClick={() => handleMedReminder(med.name)}
                    className="text-teal-700 hover:text-teal-900 font-medium flex items-center gap-1 hover:underline"
                  >
                    <Clock className="w-3.5 h-3.5" /> Set Reminders
                  </button>
                  <span className="text-slate-400">Prescription Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Activity Restrictions */}
      {activeTab === 'restrictions' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900">Activity Restrictions & Safety Precautions</h2>
            <p className="text-xs text-slate-500">
              Adhering to these restrictions protects surgical incisions and prevents reinjury.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plan?.restrictions.map((restriction, index) => (
              <div
                key={index}
                className="flex items-start gap-3.5 p-4 rounded-xl border border-amber-200 bg-amber-50/30"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700 shrink-0 mt-0.5">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Restriction #{index + 1}</h3>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed">{restriction}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs text-slate-600">
            <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-800">Clearance for Driving & Sports: </strong>
              Do not operate motor vehicles while taking prescription narcotic analgesics or until formally cleared at your post-operative consultation.
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Red Flag Warnings */}
      {activeTab === 'warnings' && (
        <div className="bg-white rounded-2xl border border-rose-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-600">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Post-Surgical Red Flag Warning Signs</h2>
              <p className="text-xs text-slate-500">
                If you experience any of the symptoms below, do not wait for your scheduled check-in.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {plan?.warningSigns.map((sign, index) => (
              <div
                key={index}
                className="p-4 rounded-xl border border-rose-200 bg-rose-50/50 flex items-start gap-3"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></div>
                <div>
                  <h3 className="text-xs font-bold text-rose-950 uppercase tracking-wide">Warning Sign #{index + 1}</h3>
                  <p className="text-xs text-rose-900 font-medium mt-1 leading-relaxed">{sign}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-rose-600 rounded-xl p-5 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-bold">Immediate Surgical Triage Hotline</h4>
              <p className="text-xs text-rose-100">
                24/7 dedicated surgical nursing line for {currentOrg.name} patients.
              </p>
            </div>
            <a
              href={`tel:${activePatient.emergencyContact}`}
              className="px-5 py-2.5 bg-white text-rose-700 font-bold rounded-xl text-xs hover:bg-rose-50 transition-colors shadow-sm flex items-center gap-2 whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" /> Call {activePatient.emergencyContact}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
