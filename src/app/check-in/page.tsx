'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppLayout } from '@/components/layout/app-layout';
import { useSurgiWise } from '@/context/surgiwise-context';
import {
  Activity,
  Thermometer,
  ShieldAlert,
  CheckCircle2,
  Calendar,
  AlertTriangle,
  ArrowLeft
} from 'lucide-react';

export default function DailyCheckinPage() {
  const router = useRouter();
  const { currentUser, currentOrg, showToast, t } = useSurgiWise();

  const [painScore, setPainScore] = useState<number>(4);
  const [temperature, setTemperature] = useState<string>('37.2');
  const [swelling, setSwelling] = useState<'none' | 'mild' | 'severe'>('mild');
  const [drainage, setDrainage] = useState<'none' | 'serosanguinous' | 'purulent'>('none');
  const [mobilitySteps, setMobilitySteps] = useState<string>('450');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tempNum = parseFloat(temperature);
    const isFever = tempNum >= 38.5;
    const isCritical = isFever || swelling === 'severe' || drainage === 'purulent';

    setSubmitted(true);

    if (isCritical) {
      showToast(
        'Critical Symptom Breach Flagged',
        `High fever (${temperature}°C) recorded. Attending surgeon notified immediately.`,
        'error'
      );
    } else {
      showToast(
        'Daily Check-in Submitted',
        'Your daily recovery progress has been sent to your surgical team.',
        'success'
      );
    }

    setTimeout(() => {
      router.push('/');
    }, 2000);
  };

  return (
    <AppLayout
      title={t('navDailyCheckin')}
      subtitle={`Daily Post-Operative Symptom Log • ${currentOrg.name}`}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Daily Recovery Check-In
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Patient: <span className="font-semibold text-slate-700 dark:text-slate-200">{currentUser.name}</span> • Post-Op Day 4
                </p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
              Protocol Due Today
            </span>
          </div>

          {submitted ? (
            <div className="p-8 text-center space-y-3 animate-in fade-in">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Check-in Submitted Successfully
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Your symptom log has been received by Dr. Alice Alpha and your care navigation team. Returning to dashboard...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 text-xs">
              {/* Pain Score */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="font-bold text-slate-800 dark:text-slate-200">
                    Current Pain Score (0 - 10)
                  </label>
                  <span className="font-extrabold text-sm text-teal-600 dark:text-teal-400">
                    {painScore} / 10
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={painScore}
                  onChange={(e) => setPainScore(parseInt(e.target.value, 10))}
                  className="w-full accent-teal-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-medium">
                  <span>0 (No Pain)</span>
                  <span>5 (Moderate)</span>
                  <span>10 (Severe Intolerable)</span>
                </div>
              </div>

              {/* Body Temperature */}
              <div>
                <label className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Oral Body Temperature (°C) *
                </label>
                <div className="relative">
                  <Thermometer className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-2 pl-9 pr-4 text-slate-900 dark:text-slate-100 font-bold"
                  />
                </div>
                {parseFloat(temperature) >= 38.5 && (
                  <div className="mt-1.5 flex items-center gap-1.5 text-rose-600 dark:text-rose-400 text-[11px] font-bold">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Warning: Fever threshold exceeded (&gt;38.5°C). Requires attending triage.
                  </div>
                )}
              </div>

              {/* Swelling Assessment */}
              <div>
                <label className="block font-bold text-slate-800 dark:text-slate-200 mb-2">
                  Calf &amp; Surgical Site Swelling
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['none', 'mild', 'severe'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSwelling(s)}
                      className={`p-2.5 rounded-xl border capitalize font-semibold transition-all ${
                        swelling === s
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Wound Dressing Drainage */}
              <div>
                <label className="block font-bold text-slate-800 dark:text-slate-200 mb-2">
                  Dressing Appearance / Drainage
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['none', 'serosanguinous', 'purulent'] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDrainage(d)}
                      className={`p-2.5 rounded-xl border capitalize font-semibold transition-all ${
                        drainage === d
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {d === 'none' ? 'Clean & Dry' : d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ambulation Steps */}
              <div>
                <label className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Estimated Steps / Ambulation Today
                </label>
                <input
                  type="text"
                  value={mobilitySteps}
                  onChange={(e) => setMobilitySteps(e.target.value)}
                  placeholder="e.g. 500 steps"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
                />
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Additional Comments for Surgeon / Nurse
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Note any difficulty sleeping, medication side effects, or questions..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => router.push('/')}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 font-semibold text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-teal-600 px-6 py-2.5 font-bold text-white shadow-xs hover:bg-teal-700 transition-colors"
                >
                  Submit Recovery Check-in
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
