'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useSurgiWise } from '@/context/surgiwise-context';
import { Patient } from '@/types/surgiwise';
import { EnrollPatientModal } from '@/components/modals/enroll-patient-modal';
import { ContactPatientModal } from '@/components/modals/contact-patient-modal';
import { ClinicalNoteModal } from '@/components/modals/clinical-note-modal';
import {
  Search,
  Plus,
  Phone,
  FileText,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

export default function PatientsPage() {
  const { patients, currentOrg, t } = useSurgiWise();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'flagged'>('all');
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [selectedPatientForContact, setSelectedPatientForContact] = useState<Patient | null>(null);
  const [selectedPatientForNote, setSelectedPatientForNote] = useState<Patient | null>(null);

  const filteredPatients = patients.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.mrn.toLowerCase().includes(search.toLowerCase()) ||
      p.surgeryName.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' ? true : statusFilter === 'flagged' ? p.status === 'flagged' : p.status === 'active';

    return matchesSearch && matchesStatus;
  });

  return (
    <AppLayout
      title={t('navPatients')}
      subtitle={`Patient Directory • ${currentOrg.name}`}
    >
      <div className="space-y-6">
        {/* Top Controls Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, MRN, or procedure..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 pl-9 pr-4 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1 text-xs">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                  statusFilter === 'all'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                All ({patients.length})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('flagged')}
                className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                  statusFilter === 'flagged'
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                Flagged ({patients.filter((p) => p.status === 'flagged').length})
              </button>
            </div>

            <button
              type="button"
              onClick={() => setEnrollModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 shadow-xs transition-colors"
            >
              <Plus className="h-4 w-4" /> {t('btnEnrollPatient')}
            </button>
          </div>
        </div>

        {/* Patients Table Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-800/50 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">Patient Details</th>
                  <th className="px-5 py-3.5">Procedure & Attending</th>
                  <th className="px-5 py-3.5">Timeline & Phase</th>
                  <th className="px-5 py-3.5">Adherence</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-slate-400">
                      No patients matching criteria in {currentOrg.name}.
                    </td>
                  </tr>
                ) : (
                  filteredPatients.map((p) => (
                    <tr
                      key={p.id}
                      className="hover:bg-slate-50/60 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <div className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                          {p.name}
                        </div>
                        <div className="font-mono text-[10px] text-slate-400">
                          {p.mrn} • {p.age}y {p.gender}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{p.phone}</div>
                      </td>

                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-slate-800 dark:text-slate-200">
                          {p.surgeryName}
                        </div>
                        <div className="text-[11px] text-teal-600 dark:text-teal-400">
                          {p.attendingDoctorName}
                        </div>
                      </td>

                      <td className="px-5 py-3.5">
                        <span className="inline-block rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-bold text-slate-800 dark:text-slate-200 text-[11px]">
                          Post-Op Day {p.postOpDay}
                        </span>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          Surgery: {p.surgeryDate}
                        </div>
                      </td>

                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                p.adherenceScore > 85 ? 'bg-emerald-500' : 'bg-amber-500'
                              }`}
                              style={{ width: `${p.adherenceScore}%` }}
                            />
                          </div>
                          <span className="font-bold text-xs">{p.adherenceScore}%</span>
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">Pain: {p.painScore}/10</div>
                      </td>

                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                            p.status === 'flagged'
                              ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                              : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                          }`}
                        >
                          {p.status === 'flagged' ? <AlertTriangle className="h-3 w-3" /> : <CheckCircle className="h-3 w-3" />}
                          {p.status === 'flagged' ? 'Flagged Alert' : 'Active Recovery'}
                        </span>
                      </td>

                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedPatientForContact(p)}
                            title="Contact Patient"
                            className="rounded-lg p-1.5 text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-950/50"
                          >
                            <Phone className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedPatientForNote(p)}
                            title="Add Clinical Note"
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <FileText className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <EnrollPatientModal
        isOpen={enrollModalOpen}
        onClose={() => setEnrollModalOpen(false)}
      />

      <ContactPatientModal
        patient={selectedPatientForContact}
        isOpen={!!selectedPatientForContact}
        onClose={() => setSelectedPatientForContact(null)}
      />

      <ClinicalNoteModal
        isOpen={!!selectedPatientForNote}
        onClose={() => setSelectedPatientForNote(null)}
        preselectedPatientId={selectedPatientForNote?.id}
      />
    </AppLayout>
  );
}
