'use client';

import React, { useState } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import {
  Stethoscope,
  Phone,
  Mail,
  Building2,
  Calendar,
  MessageSquare,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function PatientCareTeamPage() {
  const { currentOrg, activePatient, staff, showToast } = useSurgiWise();
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null);

  const handleContact = (name: string, role: string) => {
    showToast(
      'Care Team Message Dispatched',
      `Your inquiry has been forwarded to ${name} (${role}). Hospital coordinator will respond via phone.`,
      'success'
    );
  };

  const handleCallClinic = (phone: string) => {
    showToast('Hospital Reception', `Dialing direct hospital desk: ${phone}`, 'info');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Stethoscope className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Your Hospital Care Team
              </h1>
              <p className="text-xs text-slate-500">
                Authorized clinical specialists overseeing recovery for <span className="font-semibold text-slate-800">{activePatient.name}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-bold text-teal-800">
              <Building2 className="h-3.5 w-3.5 text-teal-600" />
              <span>{currentOrg.name}</span>
            </span>
          </div>
        </div>

        {/* Hospital Info & Direct Lines */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              Treating Department
            </span>
            <span className="font-bold text-slate-900">{currentOrg.department}</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              OPD Reception Line
            </span>
            <a
              href={`tel:${currentOrg.receptionPhone}`}
              className="font-bold text-teal-700 hover:underline flex items-center gap-1.5"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{currentOrg.receptionPhone}</span>
            </a>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3">
            <span className="text-[10px] uppercase font-bold text-rose-500 block mb-1">
              24/7 Surgical Emergency
            </span>
            <a
              href={`tel:${currentOrg.emergencyPhone}`}
              className="font-extrabold text-rose-700 hover:underline flex items-center gap-1.5"
            >
              <Phone className="h-3.5 w-3.5 animate-pulse" />
              <span>{currentOrg.emergencyPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Primary Surgical Specialists Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            Assigned Clinical Specialists ({staff.length})
          </h2>
          <span className="text-xs text-slate-500">
            Available Monday through Saturday for surgical continuity
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {staff.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-teal-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 font-bold text-white text-xs shadow-xs">
                      {member.name
                        .replace('Dr. ', '')
                        .replace('Nurse ', '')
                        .replace('Physiotherapist ', '')
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{member.name}</h3>
                      <p className="text-xs text-teal-700 font-semibold">{member.role}</p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold">
                    <CheckCircle2 className="h-3 w-3 text-emerald-600" /> Verified
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100 mb-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span>{member.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span>Clinical Rounds: 9:00 AM – 4:00 PM</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
                    <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span>{member.email}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleContact(member.name, member.role)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold py-2 text-xs transition-colors border border-teal-200"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-teal-600" />
                  <span>Send Recovery Query</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCallClinic(member.phone)}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors"
                  title={`Direct Line: ${member.phone}`}
                >
                  <Phone className="h-3.5 w-3.5 text-slate-500" />
                  <span>Call</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Care Coordination Notice */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-bold text-slate-800">Hospital Institutional Boundary:</span> Your care team is strictly provisioned by{' '}
          <span className="font-bold text-slate-800">{currentOrg.name}</span>. Neither clinical staff from other institutions nor unverified third parties have access to your recovery timeline or clinical records.
        </div>
      </div>
    </div>
  );
}
