'use client';

import React from 'react';
import Link from 'next/link';
import { SurgiWiseLogo } from '@/components/brand/surgiwise-logo';
import {
  FileText,
  ClipboardCheck,
  Activity,
  HeartHandshake,
  Stethoscope,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Lock,
  Calendar,
  AlertTriangle,
  HelpCircle,
  KeyRound
} from 'lucide-react';

export default function OnboardingPage() {
  const threeSteps = [
    {
      number: '1',
      title: 'Your hospital creates your care episode',
      subtitle: 'Doctor-Issued Digital Enrollment',
      description:
        'Upon surgical discharge or pre-op planning, your attending surgical team securely issues your digital care episode. Your clinical team enters your surgical details, discharge instructions, and specialized medications directly into the SurgiWise hospital partition.',
      highlights: [
        'Issued exclusively by authorized hospital staff',
        'Secure 8-digit verification invitation code',
        'Automated prescription & wound care protocol digitization'
      ],
      icon: Building2
    },
    {
      number: '2',
      title: 'Follow your doctor-approved recovery plan',
      subtitle: 'Tailored Daily Milestones & Medications',
      description:
        'Log in to view your day-by-day roadmap tailored to your specific surgery. Access precise medication schedules, mobility exercises, dietary guidelines, and wound dressing instructions vetted by your surgeon and physical therapist.',
      highlights: [
        'Step-by-step post-op day tracking',
        'Physical therapy video exercise routines',
        'Medication reminders with food and dosage instructions'
      ],
      icon: ClipboardCheck
    },
    {
      number: '3',
      title: 'Track recovery and stay connected with your care team',
      subtitle: 'Daily Check-ins & Automatic Clinical Triage',
      description:
        'Submit quick daily check-ins on pain level, temperature, and incision healing. If pain spikes or warning signs appear, the platform immediately flags your record and routes an escalation alert to your hospital’s surgical triage team.',
      highlights: [
        'Instant clinical alert triggering for fever or abnormal pain',
        'Direct appointment scheduling with your surgeon',
        'Moderated recovery community with peer and clinician support'
      ],
      icon: Activity
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-18 items-center justify-between">
            <SurgiWiseLogo size="md" />

            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-xs font-bold text-slate-700 hover:text-teal-700 px-3 py-2 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/accept-invitation"
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-3.5 py-2 text-xs font-bold shadow-xs transition-colors"
              >
                <span>Enter Invitation Code</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Introduction */}
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-bold text-teal-800 mb-4 shadow-xs">
            <ShieldCheck className="h-3.5 w-3.5 text-teal-600" />
            <span>Post-Operative Continuity Guide</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            How SurgiWise Works
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            SurgiWise bridges hospital discharge and complete post-surgical healing.
            Discover how our 3-step connected care continuum keeps you safe and supported.
          </p>
        </div>

        {/* 3 Step Walkthrough Cards */}
        <div className="space-y-8 mb-16">
          {threeSteps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.number}
                className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-white font-extrabold text-xl shadow-md shadow-teal-600/20">
                    {st.number}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">
                        {st.subtitle}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                      {st.title}
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                      {st.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-100">
                      {st.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dual Entry Points: Patients vs Healthcare Professionals */}
        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Select Your Entry Point
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Access is strictly role-scoped based on verified healthcare credentials or hospital invitations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Entry Point 1: Patients & Caregivers */}
            <div className="rounded-2xl border-2 border-teal-200 bg-teal-50/50 p-6 flex flex-col justify-between hover:bg-teal-50 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs">
                    <HeartHandshake className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-800 bg-teal-100 px-2.5 py-0.5 rounded-full">
                    Patient & Family
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  Patients & Caregivers
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Received an invitation code on your hospital discharge sheet? Activate your recovery roadmap and medical records vault.
                </p>

                <ul className="text-xs text-slate-600 space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                    <span>Requires hospital-issued invitation code</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                    <span>Permanently tied to your treating hospital</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <Link
                  href="/accept-invitation"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 text-xs sm:text-sm shadow-xs transition-colors"
                >
                  <KeyRound className="h-4 w-4" />
                  <span>Activate Invitation Code</span>
                </Link>

                <Link
                  href="/patient/login"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-teal-300 bg-white hover:bg-teal-50 text-teal-900 font-bold py-2.5 text-xs transition-colors"
                >
                  <span>Already Registered? Patient Portal Sign In</span>
                </Link>
              </div>
            </div>

            {/* Entry Point 2: Healthcare Professionals */}
            <div className="rounded-2xl border-2 border-slate-200 bg-slate-50/60 p-6 flex flex-col justify-between hover:bg-slate-50 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-white shadow-xs">
                    <Stethoscope className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-200 px-2.5 py-0.5 rounded-full">
                    Clinical Staff
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  Healthcare Professionals
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  For Surgeons, Consultants, Surgical Ward Sisters, and Physiotherapists managing surgical episodes and alert triage.
                </p>

                <ul className="text-xs text-slate-600 space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-slate-600" />
                    <span>Requires hospital administrator authorization</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-slate-600" />
                    <span>Role-based clinical command center access</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <Link
                  href="/doctor/login"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 text-xs sm:text-sm shadow-xs transition-colors"
                >
                  <span>Doctor / Clinician Portal Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/dashboard"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-bold py-2.5 text-xs transition-colors"
                >
                  <span>Quick Demo Access (Doctor Dashboard)</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Security & Multi-Tenant Isolation Reminder */}
        <div className="mt-12 text-center text-xs text-slate-500">
          <p className="flex items-center justify-center gap-1.5 font-semibold text-slate-600">
            <Lock className="h-3.5 w-3.5 text-teal-600" />
            <span>Institutional Multi-Tenant Partitioning Active</span>
          </p>
          <p className="mt-1">
            Sri Venkateswara Multi-Speciality Hospital • Kauvery Medical Centre • Chennai Institute of Orthopaedics
          </p>
        </div>
      </main>
    </div>
  );
}
