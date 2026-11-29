'use client';

import React, { useState } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { UserRole, Invitation } from '@/types/surgiwise';
import { X, Mail, Copy, CheckCircle2 } from 'lucide-react';

interface InviteClinicianModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InviteClinicianModal({ isOpen, onClose }: InviteClinicianModalProps) {
  const { currentOrg, sendInvitation } = useSurgiWise();

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('doctor');
  const [generatedInvite, setGeneratedInvite] = useState<Invitation | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !name.trim()) return;

    const inv = sendInvitation(email.trim(), name.trim(), role);
    setGeneratedInvite(inv);
  };

  const copyInviteLink = () => {
    if (!generatedInvite) return;
    const link = `${window.location.origin}/accept-invitation?code=${generatedInvite.code}&role=${generatedInvite.role}&org=${generatedInvite.orgId}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-2xl transition-all">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Invite Clinical Staff / Patient</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Hospital: <span className="font-semibold text-teal-600">{currentOrg.name}</span>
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

        {!generatedInvite ? (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Dr. Jennifer Wu, MD"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address *</label>
              <input
                type="email"
                required
                placeholder="name@hospital.health"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Assigned Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100 font-medium"
              >
                <option value="doctor">Doctor / Surgeon</option>
                <option value="hospital_admin">Hospital Administrator</option>
                <option value="therapist">Rehabilitation Therapist</option>
                <option value="patient">Post-Operative Patient</option>
                <option value="caregiver">Authorized Caregiver</option>
              </select>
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
                className="rounded-xl bg-teal-600 px-5 py-2 font-bold text-white shadow-sm hover:bg-teal-700 transition-colors"
              >
                Generate & Dispatch Invitation
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-4 space-y-4 text-xs animate-in fade-in">
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600 mb-2" />
              <h4 className="font-bold text-emerald-900 dark:text-emerald-200 text-sm">
                Invitation Generated
              </h4>
              <p className="text-emerald-700 dark:text-emerald-300 mt-1">
                Dispatched to <span className="font-semibold">{generatedInvite.email}</span>
              </p>
              <div className="mt-3 inline-block rounded-lg bg-white dark:bg-slate-800 px-3 py-1 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs border border-emerald-200 dark:border-emerald-800">
                Code: {generatedInvite.code}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 bg-slate-50 dark:bg-slate-800/50">
              <div className="text-slate-500 mb-1 font-medium">Demo Registration Link:</div>
              <div className="font-mono text-[11px] text-teal-600 dark:text-teal-400 break-all select-all">
                /accept-invitation?code={generatedInvite.code}&role={generatedInvite.role}&org={generatedInvite.orgId}
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <button
                type="button"
                onClick={copyInviteLink}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/50 px-4 py-2 font-bold text-teal-700 dark:text-teal-300 hover:bg-teal-100"
              >
                <Copy className="h-3.5 w-3.5" />
                {copied ? 'Copied to Clipboard!' : 'Copy Demo Link'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-slate-900 dark:bg-slate-100 px-4 py-2 font-bold text-white dark:text-slate-900 hover:bg-slate-800"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
