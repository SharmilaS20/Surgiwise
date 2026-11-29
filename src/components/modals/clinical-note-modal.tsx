'use client';

import React, { useState } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { X, FileText, Send } from 'lucide-react';
import { ClinicalNote } from '@/types/surgiwise';

interface ClinicalNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedPatientId?: string;
}

export function ClinicalNoteModal({
  isOpen,
  onClose,
  preselectedPatientId
}: ClinicalNoteModalProps) {
  const { patients, currentUser, addClinicalNote } = useSurgiWise();

  const [patientId, setPatientId] = useState(preselectedPatientId || patients[0]?.id || '');
  const [category, setCategory] = useState<ClinicalNote['category']>('Post-Op Rounds');
  const [content, setContent] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    addClinicalNote(patientId, content.trim(), category);
    setContent('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-2xl transition-all">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Clinical Note</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Author: <span className="font-semibold">{currentUser.name}</span> ({currentUser.title})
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
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Patient</label>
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
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Note Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ClinicalNote['category'])}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-900"
            >
              <option value="Post-Op Rounds">Post-Op Rounds</option>
              <option value="Wound Inspection">Wound Inspection</option>
              <option value="Telephone Triage">Telephone Triage</option>
              <option value="General">General Medical Progress Note</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Clinical Observations & Plan *</label>
            <textarea
              rows={4}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Record incision appearance, vital signs, pain assessment, rehabilitation progress..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100 leading-relaxed"
            />
          </div>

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
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-5 py-2 font-bold text-white shadow-sm hover:bg-teal-700 transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
              Save Clinical Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
