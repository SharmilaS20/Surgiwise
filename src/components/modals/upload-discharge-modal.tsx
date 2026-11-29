'use client';

import React, { useState } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { X, FileUp, Sparkles, CheckCircle2 } from 'lucide-react';

interface UploadDischargeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ParsedSummaryPreview {
  medications: string[];
  precautions: string[];
  warningSigns: string[];
}

export function UploadDischargeModal({ isOpen, onClose }: UploadDischargeModalProps) {
  const { patients, uploadDischargeSummary } = useSurgiWise();

  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || '');
  const [summaryText, setSummaryText] = useState(
    `DISCHARGE SUMMARY — HOSPITAL OPERATIVE RECORD\nPatient underwent uncomplicated Total Knee Arthroplasty. Tolerated procedure well.\nDISCHARGE MEDICATIONS:\n1. Cefalexin 500mg PO TID x 7 days with food.\n2. Enoxaparin (Lovenox) 40mg SC daily at 0900 for DVT prophylaxis.\n3. Paracetamol 1000mg PO Q6H PRN for breakthrough pain.\n\nACTIVITY & RESTRICTIONS:\n- Bilateral support walker during ambulation.\n- Avoid soaking incision in water until Day 14 wound check.\n- Perform bedside ankle pumps 30 reps per waking hour.\n\nEMERGENCY RED FLAGS:\n- Sudden temperature > 38.5°C.\n- Calf tenderness, heat, or severe asymmetric swelling.\n- Active bleeding soaking surgical dressing.`
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedPreview, setParsedPreview] = useState<ParsedSummaryPreview | null>(null);

  if (!isOpen) return null;

  const handleSimulateAI = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setParsedPreview({
        medications: ['Cefalexin 500mg (Antibiotic)', 'Enoxaparin 40mg (DVT Prophylaxis)', 'Paracetamol 1000mg (Analgesic)'],
        precautions: ['Bilateral walker required', 'No incision soaking', 'Bedside ankle pumps x30/hr'],
        warningSigns: ['Temperature > 38.5°C', 'Calf heat/swelling', 'Dressing saturation bleeding']
      });
    }, 900);
  };

  const handleConfirmDraft = () => {
    uploadDischargeSummary(selectedPatientId, summaryText);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-2xl transition-all">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400">
              <FileUp className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Upload Discharge Summary</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                AI extraction generates draft recovery plan for physician approval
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

        <div className="mt-4 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Target Patient</label>
            <select
              value={selectedPatientId}
              onChange={(e) => setSelectedPatientId(e.target.value)}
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
            <div className="flex items-center justify-between mb-1">
              <label className="font-semibold text-slate-700 dark:text-slate-300">
                Hospital Operative / Discharge Summary Text
              </label>
              <span className="text-[10px] text-teal-600 font-medium">Demo Mock File Loaded</span>
            </div>
            <textarea
              rows={6}
              value={summaryText}
              onChange={(e) => setSummaryText(e.target.value)}
              className="w-full font-mono text-[11px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100 leading-relaxed"
            />
          </div>

          {/* AI Parse Button */}
          <div className="flex justify-start">
            <button
              type="button"
              disabled={isProcessing}
              onClick={handleSimulateAI}
              className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-purple-700 disabled:opacity-50 transition-all"
            >
              <Sparkles className="h-4 w-4" />
              {isProcessing ? 'Analyzing Clinical Entities...' : 'Run AI Clinical Extraction'}
            </button>
          </div>

          {/* Parsed Preview */}
          {parsedPreview && (
            <div className="rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-50/50 dark:bg-purple-950/30 p-3.5 space-y-2.5 animate-in fade-in">
              <div className="flex items-center gap-1.5 font-bold text-purple-900 dark:text-purple-300">
                <CheckCircle2 className="h-4 w-4 text-purple-600" />
                <span>AI Clinical Extraction Succeeded (Doctor Review Gated)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                <div className="rounded-lg bg-white dark:bg-slate-800 p-2 border border-purple-100 dark:border-purple-900/50">
                  <div className="font-bold text-slate-700 dark:text-slate-300 mb-1">Medications (3)</div>
                  {parsedPreview.medications.map((m: string, i: number) => (
                    <div key={i} className="text-slate-600 dark:text-slate-400">• {m}</div>
                  ))}
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-800 p-2 border border-purple-100 dark:border-purple-900/50">
                  <div className="font-bold text-slate-700 dark:text-slate-300 mb-1">Precautions (3)</div>
                  {parsedPreview.precautions.map((p: string, i: number) => (
                    <div key={i} className="text-slate-600 dark:text-slate-400">• {p}</div>
                  ))}
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-800 p-2 border border-purple-100 dark:border-purple-900/50">
                  <div className="font-bold text-rose-700 dark:text-rose-400 mb-1">Warning Signs (3)</div>
                  {parsedPreview.warningSigns.map((w: string, i: number) => (
                    <div key={i} className="text-rose-600 dark:text-rose-400">• {w}</div>
                  ))}
                </div>
              </div>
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
              type="button"
              onClick={handleConfirmDraft}
              className="rounded-xl bg-teal-600 px-5 py-2 font-bold text-white shadow-sm hover:bg-teal-700 transition-colors"
            >
              Generate Draft Recovery Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
