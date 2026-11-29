'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useSurgiWise } from '@/context/surgiwise-context';
import { InviteClinicianModal } from '@/components/modals/invite-clinician-modal';
import {
  Stethoscope,
  Plus,
  Mail,
  Phone,
  Search,
  CheckCircle2,
  Building2,
  ShieldCheck
} from 'lucide-react';

export default function CareTeamPage() {
  const { staff, currentOrg, showToast, t } = useSurgiWise();

  const [search, setSearch] = useState('');
  const [inviteModalOpen, setInviteModalOpen] = useState(false);

  const filteredStaff = staff.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.role.toLowerCase().includes(search.toLowerCase()) ||
      s.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout
      title={t('navCareTeam')}
      subtitle={`Cross-Functional Clinical Care Directory • ${currentOrg.name}`}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search clinicians by name, role, or specialty..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 pl-9 pr-4 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>

          <button
            type="button"
            onClick={() => setInviteModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-xs transition-colors"
          >
            <Plus className="h-4 w-4" /> {t('btnInviteClinician')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStaff.length === 0 ? (
            <div className="col-span-3 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-8 text-center text-xs text-slate-400">
              No staff records matching in {currentOrg.name}.
            </div>
          ) : (
            filteredStaff.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {member.name}
                      </h4>
                      <div className="text-xs font-semibold text-teal-600 dark:text-teal-400 mt-0.5">
                        {member.role}
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      {member.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                    <div>Specialty: <strong>{member.specialty}</strong></div>
                    <div className="text-slate-400 text-[11px] mt-0.5">Department: {member.department}</div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-slate-400" />
                      <span className="truncate">{member.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-slate-400" />
                      <span>{member.phone}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      `Contacting ${member.name}`,
                      `Clinical page or direct message dispatched to ${member.email}.`,
                      'info'
                    )
                  }
                  className="mt-4 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100"
                >
                  Send Clinical Note
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <InviteClinicianModal
        isOpen={inviteModalOpen}
        onClose={() => setInviteModalOpen(false)}
      />
    </AppLayout>
  );
}
