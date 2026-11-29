'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SurgiWiseLogo } from '@/components/brand/surgiwise-logo';
import {
  HeartHandshake,
  ShieldCheck,
  Activity,
  FileHeart,
  Calendar,
  Users,
  Building2,
  ArrowRight,
  CheckCircle2,
  Stethoscope,
  Lock,
  Sparkles,
  FileText,
  UserCheck,
  Menu,
  X
} from 'lucide-react';

export default function PublicLandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const partnerHospitals = [
    {
      name: 'Sri Venkateswara Multi-Speciality Hospital',
      city: 'Chennai (Vadapalani)',
      specialty: 'Orthopaedics & Joint Reconstruction',
      badge: 'Academic Medical Center'
    },
    {
      name: 'Kauvery Medical Centre',
      city: 'Chennai (Alwarpet)',
      specialty: 'Advanced Surgical & Critical Care',
      badge: 'Multi-Disciplinary'
    },
    {
      name: 'Chennai Institute of Orthopaedics',
      city: 'Chennai (Anna Nagar)',
      specialty: 'Sports Medicine & Arthroscopy',
      badge: 'Super-Specialty Institute'
    }
  ];

  const features = [
    {
      icon: FileHeart,
      title: 'Personalized Recovery Plans',
      description:
        'Digitized, doctor-approved daily milestones customized specifically to your procedure, medication regimen, and physical therapy progression.'
    },
    {
      icon: Activity,
      title: 'Daily Symptom Tracking',
      description:
        'Smart daily check-ins for pain scores, temperature, wound status, and mobility that instantly alert your attending surgical team if complications arise.'
    },
    {
      icon: FileText,
      title: 'Digital Medical Records',
      description:
        'Secure, immediate access to your hospital discharge summary, prescriptions, surgical notes, and laboratory results—all in one encrypted vault.'
    },
    {
      icon: Calendar,
      title: 'Appointment Coordination',
      description:
        'Direct follow-up scheduling with your surgeon, ward nurse, or physiotherapist, complete with automated reminders and tele-triage options.'
    },
    {
      icon: Users,
      title: 'Moderated Recovery Community',
      description:
        'A hospital-specific, verified community space where patients share recovery journeys, moderated by clinical staff to ensure safe and supportive peer engagement.'
    },
    {
      icon: Lock,
      title: 'Multi-Tenant Hospital Security',
      description:
        'Isolated clinical partitions ensuring patient data, clinical notes, and community interactions are strictly confined to your authorized hospital organization.'
    }
  ];

  const steps = [
    {
      step: '01',
      title: 'Hospital Creates Care Episode',
      description:
        'At discharge, your surgical team uploads your discharge summary and activates your personalized digital recovery roadmap.'
    },
    {
      step: '02',
      title: 'Follow Doctor-Approved Plan',
      description:
        'Access day-by-day medication reminders, activity allowances, dressing check alerts, and physical therapy exercises directly from your phone.'
    },
    {
      step: '03',
      title: 'Track Recovery & Stay Connected',
      description:
        'Submit daily check-ins. If your pain or vitals indicate risk, clinical triage alerts are automatically routed to your attending doctors.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-teal-100 selection:text-teal-900">
      {/* ========================================================
          1. NAVIGATION BAR
         ======================================================== */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-4 shrink-0">
              <SurgiWiseLogo size="md" />
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-6">
              <Link
                href="/"
                className="text-sm font-semibold text-slate-700 hover:text-teal-700 transition-colors"
              >
                Home
              </Link>

              {/* Patient Portal Entry */}
              <Link
                href="/patient/login"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-teal-50 text-teal-900 border border-teal-200 hover:bg-teal-100 transition-all shadow-xs"
              >
                <HeartHandshake className="h-4 w-4 text-teal-600" />
                <span>Patient Portal</span>
              </Link>

              {/* Doctor Portal Entry */}
              <Link
                href="/doctor/login"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-xs"
              >
                <Stethoscope className="h-4 w-4 text-teal-400" />
                <span>Doctor Portal</span>
              </Link>

              <a
                href="#features"
                className="text-sm font-semibold text-slate-600 hover:text-teal-700 transition-colors"
              >
                About / Features
              </a>
            </div>

            {/* Right CTAs Desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/login"
                className="text-sm font-bold text-slate-700 hover:text-teal-700 px-3 py-2 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 text-sm font-bold shadow-md shadow-teal-600/20 transition-all hover:shadow-lg hover:shadow-teal-600/30"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Mobile Header: Visible Quick Action Buttons + Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                href="/patient/login"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-teal-50 text-teal-900 border border-teal-200"
              >
                <HeartHandshake className="h-3.5 w-3.5 text-teal-600" />
                <span>Patient</span>
              </Link>

              <Link
                href="/doctor/login"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-900 text-white"
              >
                <Stethoscope className="h-3.5 w-3.5 text-teal-400" />
                <span>Doctor</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 focus:outline-hidden"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Home
            </Link>

            <Link
              href="/patient/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl p-3 bg-teal-50 text-teal-950 font-bold border border-teal-200 text-xs"
            >
              <div className="flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-teal-600" />
                <span>Patient Portal Entry</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-teal-600" />
            </Link>

            <Link
              href="/doctor/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl p-3 bg-slate-900 text-white font-bold text-xs"
            >
              <div className="flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-teal-400" />
                <span>Doctor Portal Entry</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-teal-400" />
            </Link>

            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              About / Features
            </a>

            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Sign In
            </Link>

            <div className="pt-2">
              <Link
                href="/onboarding"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 text-white py-2.5 text-xs font-bold shadow-xs"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* ========================================================
          2. HERO SECTION
         ======================================================== */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 bg-linear-to-b from-teal-50/40 via-white to-white">
        {/* Subtle Decorative Background Rings */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-teal-200/20 blur-3xl pointer-events-none rounded-full" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-xs font-bold text-teal-800 mb-6 shadow-xs">
            <Sparkles className="h-4 w-4 text-teal-600" />
            <span>Next-Generation Post-Operative Continuity Platform</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.15]">
            Your Recovery Journey,{' '}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Connected.
            </span>
          </h1>

          {/* Core Explanation */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed">
            SurgiWise connects <strong className="text-slate-800">patients</strong>,{' '}
            <strong className="text-slate-800">caregivers</strong>,{' '}
            <strong className="text-slate-800">doctors</strong>, and{' '}
            <strong className="text-slate-800">hospitals</strong> throughout post-operative recovery.
            Experience doctor-verified recovery milestones, proactive complication alerts, and seamless care continuity.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-7 py-3.5 text-base font-bold shadow-lg shadow-teal-600/25 transition-all hover:scale-[1.02]"
            >
              <span>Get Started</span>
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 px-7 py-3.5 text-base font-bold transition-all shadow-xs"
            >
              <span>Sign In</span>
            </Link>

            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3.5 text-base font-semibold transition-all"
            >
              <span>Explore Features</span>
            </a>
          </div>

          {/* Quick Demo Pathways */}
          <div className="mt-12 pt-8 border-t border-slate-100 max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
            <span className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">
              Explore Demo Portals:
            </span>
            <Link
              href="/patient/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 text-teal-800 font-bold px-3 py-1.5 border border-teal-200 hover:bg-teal-100 transition-colors"
            >
              <HeartHandshake className="h-4 w-4 text-teal-600" />
              <span>Patient Portal Entry</span>
            </Link>
            <Link
              href="/doctor/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 text-white font-bold px-3 py-1.5 border border-slate-800 hover:bg-slate-800 transition-colors"
            >
              <Stethoscope className="h-4 w-4 text-teal-400" />
              <span>Doctor Portal Entry</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. MULTI-TENANT HOSPITAL PARTNERS
         ======================================================== */}
      <section id="hospitals" className="py-16 bg-slate-50/70 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Multi-Tenant Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
              Empowering Leading Tamil Nadu Hospitals
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Each institution operates with strict data isolation, custom clinical protocols, and dedicated patient care pathways.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partnerHospitals.map((hosp, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-bold text-teal-800 border border-teal-200">
                    <Building2 className="h-3.5 w-3.5 text-teal-600" />
                    {hosp.badge}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">{hosp.city}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 leading-snug">{hosp.name}</h3>
                <p className="text-xs text-slate-500 mt-2">{hosp.specialty}</p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Active Tenant
                  </span>
                  <Link
                    href="/dashboard"
                    className="text-teal-700 font-bold hover:underline inline-flex items-center gap-1"
                  >
                    View Portal <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          4. KEY FEATURES GRID
         ======================================================== */}
      <section id="features" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Comprehensive Post-Op Continuity
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Everything You Need for a Safe, Supported Recovery
            </h2>
            <p className="text-base text-slate-600 mt-3">
              Closing the dangerous gap between hospital discharge and first clinical follow-up through intelligent automation and empathetic human care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs hover:border-teal-300 hover:shadow-lg transition-all group"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 group-hover:bg-teal-600 group-hover:text-white transition-colors mb-5">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feat.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. HOW IT WORKS (3 SIMPLE STEPS)
         ======================================================== */}
      <section id="how-it-works" className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Simple 3-Step Journey
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              How SurgiWise Transforms Recovery
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              From discharge to complete rehabilitation, every step is coordinated between you and your healthcare team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((st, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl bg-white border border-slate-200 p-8 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="text-4xl font-black text-teal-500/30 mb-4 block font-mono">
                    {st.step}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{st.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{st.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-teal-700">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  <span>Clinician Verified</span>
                </div>
              </div>
            ))}
          </div>

          {/* Onboarding Guide Link */}
          <div className="mt-12 text-center">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 text-sm font-bold shadow-md transition-all"
            >
              <span>Read Full Onboarding Guide</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. ROLE-SPECIFIC CTA SECTION
         ======================================================== */}
      <section className="py-20 bg-linear-to-r from-teal-900 to-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-800/60 px-3 py-1 text-xs font-bold text-teal-300 border border-teal-700">
                <ShieldCheck className="h-4 w-4 text-teal-400" />
                <span>Verified Hospital Access</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4">
                Ready to Join Your Care Network?
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Whether you are a recovering patient following your surgery plan or a clinical director supervising patient episodes, SurgiWise provides role-tailored access.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/accept-invitation"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-3.5 text-sm transition-all"
                >
                  <UserCheck className="h-4 w-4" />
                  <span>Have an Invitation Code?</span>
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 hover:bg-slate-800 text-white font-bold px-6 py-3.5 text-sm transition-all"
                >
                  <span>Clinician Sign In</span>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-800/50 p-8 backdrop-blur-xs">
              <h3 className="text-lg font-bold text-white mb-4">Institutional Security & Compliance</h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-teal-400 shrink-0 mt-0.5" />
                  <span>Strict multi-tenant cryptographic partitioning between medical institutions.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-teal-400 shrink-0 mt-0.5" />
                  <span>Indian DISHA & HIPAA-aligned medical privacy standard compliance.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-teal-400 shrink-0 mt-0.5" />
                  <span>Role-based access enforcement: patients and clinicians cannot breach hospital boundaries.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. FOOTER
         ======================================================== */}
      <footer className="border-t border-slate-200 bg-white py-12 text-slate-500 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <SurgiWiseLogo size="sm" />
            </div>

            <div className="flex flex-wrap items-center gap-6 font-semibold text-slate-600">
              <Link href="/onboarding" className="hover:text-teal-700">
                Onboarding
              </Link>
              <Link href="/login" className="hover:text-teal-700">
                Sign In
              </Link>
              <Link href="/signup" className="hover:text-teal-700">
                Patient Registration
              </Link>
              <Link href="/accept-invitation" className="hover:text-teal-700">
                Accept Invitation
              </Link>
              <Link href="/dashboard" className="hover:text-teal-700">
                Doctor Portal
              </Link>
              <Link href="/patient" className="hover:text-teal-700">
                Patient Portal
              </Link>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p>© 2026 SurgiWise Healthcare Systems. All rights reserved.</p>
            <p className="text-slate-400 text-[11px] text-center md:text-right">
              Emergency Notice: SurgiWise is a post-operative recovery coordination system, not an emergency response service. If you experience chest pain, severe dyspnea, or sudden bleeding, call your hospital hotline immediately.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
