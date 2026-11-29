'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSurgiWise } from '@/context/surgiwise-context';
import {
  ClipboardCheck,
  Activity,
  Thermometer,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Pill,
  Heart,
  Stethoscope,
  ArrowRight,
  Flame,
  Info
} from 'lucide-react';

export default function PatientDailyCheckinPage() {
  const {
    activePatient,
    currentOrg,
    submitPatientCheckin,
    showToast
  } = useSurgiWise();

  const [painScore, setPainScore] = useState<number>(3);
  const [temperature, setTemperature] = useState<string>('37.0');
  const [woundStatus, setWoundStatus] = useState<string>('Dry & intact, no abnormal drainage');
  const [dressingCondition, setDressingCondition] = useState<'clean' | 'minor_ooze' | 'redness_drainage'>('clean');
  const [tookMeds, setTookMeds] = useState<boolean>(true);
  const [mobilityCompleted, setMobilityCompleted] = useState<boolean>(true);
  const [notes, setNotes] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const isFever = parseFloat(temperature) >= 38.5;
  const isHighPain = painScore >= 7;
  const isAlertWorthy = isFever || isHighPain || dressingCondition === 'redness_drainage';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    submitPatientCheckin(
      painScore,
      temperature,
      dressingCondition === 'clean'
        ? 'Clean & Intact'
        : dressingCondition === 'minor_ooze'
        ? 'Minor Serous Ooze'
        : 'Redness / Purulent Exudate',
      notes
    );

    setIsSubmitted(true);
  };

  const resetForm = () => {
    setIsSubmitted(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <ClipboardCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Daily Recovery Check-In
              </h1>
              <p className="text-xs text-slate-500">
                Patient: <span className="font-semibold text-slate-800">{activePatient.name}</span> • Day {activePatient.postOpDay} Recovery ({activePatient.surgeryName})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
              Due Today
            </span>
          </div>
        </div>

        {/* Clinical Safety Protocol Alert */}
        <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50/60 p-3.5 text-xs text-teal-900 flex items-start gap-2.5">
          <Stethoscope className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-bold">Attending Team Notification:</span> Your daily report is reviewed by{' '}
            <span className="font-bold">{activePatient.attendingDoctorName}</span> and the surgical care team at{' '}
            <span className="font-bold">{currentOrg.name}</span>. If you report pain &ge; 7 or fever &ge; 38.5°C, a high-priority clinical triage alert is automatically dispatched.
          </div>
        </div>
      </div>

      {isSubmitted ? (
        <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-xs space-y-4 animate-in fade-in">
          <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            Check-In Received by Surgical Team
          </h2>

          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Thank you, {activePatient.name}. Your vitals (Pain {painScore}/10, Temp {temperature}°C) have been logged in your institutional health record at {currentOrg.name}.
          </p>

          {isAlertWorthy && (
            <div className="max-w-md mx-auto rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 text-left flex items-start gap-2.5">
              <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Clinical Flag Active:</span> Your elevated readings were routed to your attending surgeon. A recovery coordinator may call you shortly at {activePatient.phone}.
              </div>
            </div>
          )}

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/patient"
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold px-5 py-2.5 text-xs shadow-xs transition-colors"
            >
              <span>Return to Patient Home</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl border border-slate-300 bg-white hover:bg-slate-50 font-bold px-4 py-2.5 text-xs text-slate-700 transition-colors"
            >
              Submit Another Update
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Card 1: Pain Assessment */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">1. Pain Level Assessment</h3>
                <p className="text-xs text-slate-500">Rate your resting pain on a scale from 0 to 10</p>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`text-base font-black px-3 py-1 rounded-xl font-mono ${
                    painScore <= 3
                      ? 'bg-emerald-100 text-emerald-800'
                      : painScore <= 6
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {painScore} / 10
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  {painScore <= 3 ? 'Mild / Controlled' : painScore <= 6 ? 'Moderate' : 'Severe (Alert Trigger)'}
                </span>
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={10}
              value={painScore}
              onChange={(e) => setPainScore(parseInt(e.target.value, 10))}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />

            <div className="flex justify-between text-[10px] font-bold text-slate-400">
              <span>0 - No Pain</span>
              <span>5 - Moderate</span>
              <span>10 - Worst Possible</span>
            </div>
          </div>

          {/* Card 2: Temperature & Vitals */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">2. Body Temperature (°C)</h3>
              <p className="text-xs text-slate-500">Take an oral or axillary thermometer reading</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative w-40">
                <input
                  type="number"
                  step="0.1"
                  min="35.0"
                  max="42.0"
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono font-bold text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-hidden"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">°C</span>
              </div>

              <div className="text-xs">
                {isFever ? (
                  <span className="text-rose-600 font-bold flex items-center gap-1">
                    <Flame className="h-4 w-4" /> Fever Alert (&ge;38.5°C) — Clinicians will be notified
                  </span>
                ) : (
                  <span className="text-emerald-700 font-medium flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Normal range (36.5°C – 37.5°C)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Card 3: Surgical Wound Inspection */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">3. Incision & Dressing Status</h3>
              <p className="text-xs text-slate-500">Inspect the incision site or surgical dressing</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setDressingCondition('clean')}
                className={`p-3.5 rounded-xl border text-left text-xs transition-all ${
                  dressingCondition === 'clean'
                    ? 'border-teal-500 bg-teal-50 text-teal-950 font-bold'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="font-bold mb-1">Clean & Dry</div>
                <div className="text-[11px] text-slate-500">Dressing intact, no active oozing</div>
              </button>

              <button
                type="button"
                onClick={() => setDressingCondition('minor_ooze')}
                className={`p-3.5 rounded-xl border text-left text-xs transition-all ${
                  dressingCondition === 'minor_ooze'
                    ? 'border-amber-500 bg-amber-50 text-amber-950 font-bold'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="font-bold mb-1">Minor Serous Ooze</div>
                <div className="text-[11px] text-slate-500">Small clear or pinkish spot on gauze</div>
              </button>

              <button
                type="button"
                onClick={() => setDressingCondition('redness_drainage')}
                className={`p-3.5 rounded-xl border text-left text-xs transition-all ${
                  dressingCondition === 'redness_drainage'
                    ? 'border-rose-500 bg-rose-50 text-rose-950 font-bold'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="font-bold mb-1">Redness / Pus (Alert)</div>
                <div className="text-[11px] text-slate-500">Spreading heat, foul odor, or yellowish pus</div>
              </button>
            </div>
          </div>

          {/* Card 4: Daily Tasks Adherence */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">4. Recovery Tasks & Medications</h3>
              <p className="text-xs text-slate-500">Confirm your prescribed regimen for today</p>
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 cursor-pointer hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={tookMeds}
                  onChange={(e) => setTookMeds(e.target.checked)}
                  className="h-4 w-4 rounded-md border-slate-300 text-teal-600 focus:ring-teal-500"
                />
                <span className="text-xs text-slate-800 font-medium">
                  Took prescribed antibiotic and pain management medications on schedule
                </span>
              </label>

              <label className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 cursor-pointer hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={mobilityCompleted}
                  onChange={(e) => setMobilityCompleted(e.target.checked)}
                  className="h-4 w-4 rounded-md border-slate-300 text-teal-600 focus:ring-teal-500"
                />
                <span className="text-xs text-slate-800 font-medium">
                  Completed recommended physiotherapy exercises (e.g. ankle pumps, short ambulation)
                </span>
              </label>
            </div>
          </div>

          {/* Card 5: Additional Observations */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">5. Notes for Attending Doctor</h3>
              <p className="text-xs text-slate-500">Optional: describe any symptoms, nausea, or questions</p>
            </div>

            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Mild stiffness upon waking, but pain was relieved after ice application..."
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-hidden"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 text-sm shadow-md shadow-teal-600/20 transition-all cursor-pointer"
          >
            <CheckCircle2 className="h-5 w-5" />
            <span>Submit Daily Check-In to Care Team</span>
          </button>
        </form>
      )}
    </div>
  );
}
