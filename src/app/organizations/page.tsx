'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppLayout } from '@/components/layout/app-layout';
import { useSurgiWise } from '@/context/surgiwise-context';
import {
  Building2,
  ShieldCheck,
  Users,
  ClipboardList,
  AlertTriangle,
  Phone,
  CheckCircle2,
  Lock
} from 'lucide-react';

export default function OrganizationsPage() {
  const router = useRouter();
  const { organizations, currentOrg, currentRole, switchOrganization, showToast, t } = useSurgiWise();

  // Strict Security Guard: Patients & Caregivers can NEVER access the organization directory!
  useEffect(() => {
    if (currentRole === 'patient' || currentRole === 'caregiver') {
      showToast(
        'Access Prohibited',
        'Hospital organization directory is restricted to authorized platform administrators.',
        'error'
      );
      router.replace('/patient');
    }
  }, [currentRole, router, showToast]);

  if (currentRole === 'patient' || currentRole === 'caregiver') {
    return null;
  }

  const isSuperAdmin = currentRole === 'super_admin';

  return (
    <AppLayout
      title={t('navOrganizations')}
      subtitle="Multi-Tenant Hospital Registry & Isolation Oversight"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="h-6 w-6 text-teal-600" />
            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-700">
              Platform Multi-Tenancy Architecture
            </span>
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            Registered Healthcare Hospital Tenants
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            SurgiWise enforces complete institutional data isolation across all partner hospitals in Tamil Nadu.
            Each hospital maintains its own patients, surgical care episodes, recovery plans, clinical alerts, and emergency contact numbers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {organizations.map((org) => {
            const isCurrent = org.id === currentOrg.id;
            const canSwitch = isSuperAdmin || isCurrent;

            return (
              <div
                key={org.id}
                className={`rounded-2xl border p-6 transition-all flex flex-col justify-between ${
                  isCurrent
                    ? 'border-teal-500 bg-teal-50/20 shadow-md ring-2 ring-teal-500/20'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5">
                      Isolated Tenant
                    </span>
                    {isCurrent && (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-teal-600">
                        <CheckCircle2 className="h-4 w-4" /> Active Context
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-slate-900">
                    {org.name}
                  </h3>
                  <div className="text-xs text-teal-600 font-medium mt-0.5">
                    {org.tagline}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-2">
                    {org.department} • {org.city}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Total Patients:</span>
                      <strong>{org.totalPatientsCount}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Active Episodes:</span>
                      <strong>{org.activeEpisodesCount}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Emergency Line:</span>
                      <strong className="text-rose-600">{org.emergencyPhone}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Reception Line:</span>
                      <strong>{org.receptionPhone}</strong>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-100">
                  {canSwitch ? (
                    <button
                      type="button"
                      onClick={() => switchOrganization(org.id)}
                      className={`w-full rounded-xl py-2.5 text-xs font-bold transition-all ${
                        isCurrent
                          ? 'bg-teal-600 text-white shadow-xs'
                          : 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-teal-50'
                      }`}
                    >
                      {isCurrent ? 'Current Hospital View' : `Switch Context to ${org.name}`}
                    </button>
                  ) : (
                    <div className="w-full rounded-xl py-2 px-3 text-center text-[11px] font-semibold text-slate-400 bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5">
                      <Lock className="h-3 w-3" />
                      <span>Tenant Boundary (Super Admin Only)</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
