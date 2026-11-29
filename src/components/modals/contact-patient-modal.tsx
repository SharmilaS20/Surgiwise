'use client';

import React, { useState } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { Patient } from '@/types/surgiwise';
import { X, Phone, Send } from 'lucide-react';

interface ContactPatientModalProps {
  patient: Patient | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ContactPatientModal({ patient, isOpen, onClose }: ContactPatientModalProps) {
  const { contactPatient } = useSurgiWise();

  const [method, setMethod] = useState<'phone' | 'sms' | 'portal'>('phone');
  const [message, setMessage] = useState(
    'Attending surgeon reviewing your post-op check-in. Please ensure you are taking your prescribed medications and keeping your incision clean.'
  );

  if (!isOpen || !patient) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactPatient(patient.id, method, message);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-2xl transition-all">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Contact Patient</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {patient.name} ({patient.mrn})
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
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3 text-slate-700 dark:text-slate-300 space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-500">Phone:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{patient.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Emergency Contact:</span>
              <span className="font-medium text-slate-700 dark:text-slate-300">{patient.emergencyContact}</span>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Communication Channel</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setMethod('phone')}
                className={`rounded-xl border p-2.5 text-center transition-all ${
                  method === 'phone'
                    ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 font-bold'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                Direct Call
              </button>
              <button
                type="button"
                onClick={() => setMethod('sms')}
                className={`rounded-xl border p-2.5 text-center transition-all ${
                  method === 'sms'
                    ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 font-bold'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                SMS Alert
              </button>
              <button
                type="button"
                onClick={() => setMethod('portal')}
                className={`rounded-xl border p-2.5 text-center transition-all ${
                  method === 'portal'
                    ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 font-bold'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                Portal Message
              </button>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Care Message / Triage Notes</label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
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
              {method === 'phone' ? 'Initiate Call' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
