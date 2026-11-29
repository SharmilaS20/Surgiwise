'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useSurgiWise } from '@/context/surgiwise-context';
import { CreateEpisodeModal } from '@/components/modals/create-episode-modal';
import {
  ClipboardList,
  Search,
  Plus,
  Activity,
  CheckCircle2,
  Clock,
  ChevronRight
} from 'lucide-react';

export default function EpisodesPage() {
  const { episodes, currentOrg, t } = useSurgiWise();

  const [search, setSearch] = useState('');
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const filteredEpisodes = episodes.filter(
    (e) =>
      e.patientName.toLowerCase().includes(search.toLowerCase()) ||
      e.procedureName.toLowerCase().includes(search.toLowerCase()) ||
      e.mrn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout
      title={t('navEpisodes')}
      subtitle={`Continuity of Care Lifecycle Tracking • ${currentOrg.name}`}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search episodes by patient, procedure, or MRN..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 pl-9 pr-4 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>

          <button
            type="button"
            onClick={() => setCreateModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 shadow-xs transition-colors"
          >
            <Plus className="h-4 w-4" /> {t('btnCreateEpisode')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEpisodes.length === 0 ? (
            <div className="col-span-2 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-8 text-center text-xs text-slate-400">
              No care episodes registered in {currentOrg.name}.
            </div>
          ) : (
            filteredEpisodes.map((ep) => (
              <div
                key={ep.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-slate-400">
                      {ep.mrn}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {ep.patientName}
                    </h3>
                  </div>
                  <span className="rounded-full bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 text-[10px] font-bold text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    {ep.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>

                <div className="mt-3 text-xs font-bold text-slate-800 dark:text-slate-200">
                  {ep.procedureName}
                </div>
                <div className="text-[11px] text-teal-600 dark:text-teal-400 font-medium mt-0.5">
                  Surgeon: {ep.attendingDoctorName}
                </div>

                <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 text-xs space-y-1 border border-slate-100 dark:border-slate-800">
                  <div className="flex justify-between text-slate-500 dark:text-slate-400 text-[11px]">
                    <span>Current Phase:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {ep.currentPhase}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-500 dark:text-slate-400 text-[11px]">
                    <span>Surgery Date:</span>
                    <span>{ep.surgeryDate}</span>
                  </div>
                  <div className="flex justify-between text-slate-500 dark:text-slate-400 text-[11px]">
                    <span>Adherence Score:</span>
                    <span className="font-bold text-emerald-600">{ep.adherenceScore}%</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <CreateEpisodeModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
      />
    </AppLayout>
  );
}
