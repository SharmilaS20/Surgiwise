'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AppLayout } from '@/components/layout/app-layout';
import { useSurgiWise } from '@/context/surgiwise-context';
import { InviteClinicianModal } from '@/components/modals/invite-clinician-modal';
import {
  UserCheck,
  Plus,
  Mail,
  Copy,
  CheckCircle2,
  Clock,
  Search,
  Building2
} from 'lucide-react';

export default function InvitationsPage() {
  const { invitations, currentOrg, showToast, t } = useSurgiWise();

  const [search, setSearch] = useState('');
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filteredInvitations = invitations.filter(
    (i) =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.email.toLowerCase().includes(search.toLowerCase()) ||
      i.code.toLowerCase().includes(search.toLowerCase())
  );

  const handleCopyLink = (code: string, role: string) => {
    const link = `${window.location.origin}/accept-invitation?code=${code}&role=${role}&org=${currentOrg.name}`;
    navigator.clipboard.writeText(link);
    setCopiedCode(code);
    showToast('Link Copied', `Demo invite link for ${code} copied to clipboard.`, 'info');
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <AppLayout
      title={t('navInvitations')}
      subtitle={`Hospital Enrollment & Invitation Manager • ${currentOrg.name}`}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search invitations by name, email, or code..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 pl-9 pr-4 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>

          <button
            type="button"
            onClick={() => setInviteModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-xs transition-colors"
          >
            <Plus className="h-4 w-4" /> Issue New Invitation
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-800/50 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Recipient</th>
                <th className="px-5 py-3.5">Assigned Role</th>
                <th className="px-5 py-3.5">Invitation Code</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Issued By</th>
                <th className="px-5 py-3.5 text-right">Demo Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {filteredInvitations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-slate-400">
                    No invitations found for {currentOrg.name}.
                  </td>
                </tr>
              ) : (
                filteredInvitations.map((inv) => (
                  <tr
                    key={inv.id}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-slate-900 dark:text-slate-100">{inv.name}</div>
                      <div className="text-slate-400 text-[11px]">{inv.email}</div>
                    </td>

                    <td className="px-5 py-3.5">
                      <span className="capitalize font-semibold text-teal-700 dark:text-teal-300">
                        {inv.role.replace('_', ' ')}
                      </span>
                    </td>

                    <td className="px-5 py-3.5">
                      <span className="font-mono font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-[11px]">
                        {inv.code}
                      </span>
                    </td>

                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          inv.status === 'accepted'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {inv.status.toUpperCase()}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 text-slate-500">{inv.invitedBy}</td>

                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => handleCopyLink(inv.code, inv.role)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1 font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 text-[11px]"
                      >
                        <Copy className="h-3 w-3" />
                        {copiedCode === inv.code ? 'Copied!' : 'Copy Link'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <InviteClinicianModal
        isOpen={inviteModalOpen}
        onClose={() => setInviteModalOpen(false)}
      />
    </AppLayout>
  );
}
