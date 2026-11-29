'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSurgiWise } from '@/context/surgiwise-context';
import { INITIAL_USERS } from '@/lib/demo-tenants-data';
import {
  Stethoscope,
  AlertCircle,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';

export default function DoctorLoginPage() {
  const { login } = useSurgiWise();

  const [email, setEmail] = useState('aravind.kumar@svhospital.in');
  const [password, setPassword] = useState('DoctorSecret2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [patientPortalRedirect, setPatientPortalRedirect] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Fictional Tamil Nadu Demo Healthcare Professionals
  const demoClinicians = [
    {
      name: 'Dr. Aravind Kumar',
      email: 'aravind.kumar@svhospital.in',
      role: 'Senior Consultant Joint Replacement Surgeon',
      hospital: 'Sri Venkateswara Hospital',
      tag: 'Doctor / Surgeon'
    },
    {
      name: 'Dr. Meenakshi Rajan',
      email: 'meenakshi.rajan@kauvery.in',
      role: 'Chief Laparoscopic Surgeon',
      hospital: 'Kauvery Medical Centre',
      tag: 'Doctor / Surgeon'
    },
    {
      name: 'Dr. Pradeep Subramanian',
      email: 'pradeep.s@cioortho.in',
      role: 'Chief of Arthroscopy & Sports Medicine',
      hospital: 'Chennai Inst. of Orthopaedics',
      tag: 'Doctor / Surgeon'
    },
    {
      name: 'Nurse Revathi',
      email: 'revathi.n@svhospital.in',
      role: 'Senior Surgical Ward Sister & Triage Lead',
      hospital: 'Sri Venkateswara Hospital',
      tag: 'Ward Sister / Triage'
    },
    {
      name: 'Dr. K. Soundararajan (Admin)',
      email: 'admin@svhospital.in',
      role: 'Medical Superintendent & Admin',
      hospital: 'Sri Venkateswara Hospital',
      tag: 'Hospital Admin'
    },
    {
      name: 'Platform Super Admin',
      email: 'superadmin@surgiwise.health',
      role: 'State Clinical Director & Multi-Tenant Lead',
      hospital: 'All Tamil Nadu Hospitals',
      tag: 'Super Admin'
    }
  ];

  const handleSelectDemo = (item: (typeof demoClinicians)[0]) => {
    setEmail(item.email);
    setPassword('DoctorSecret2026!');
    setError('');
    setPatientPortalRedirect(false);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setPatientPortalRedirect(false);

    if (!email.trim()) {
      setError('Please provide your authorized clinical email address.');
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    const cleanEmail = email.trim().toLowerCase();

    // Role Guard: Check if email belongs to a patient or caregiver
    const matchedUser = INITIAL_USERS.find((u) => u.email.toLowerCase() === cleanEmail);
    if (matchedUser && (matchedUser.role === 'patient' || matchedUser.role === 'caregiver')) {
      setError('Access Denied: Patient accounts cannot sign in through the Doctor Portal. Please use the Patient Portal.');
      setPatientPortalRedirect(true);
      return;
    }

    // Clinician Authorization Guard: Block arbitrary unregistered emails
    if (!matchedUser) {
      setError('Clinical account not found. Healthcare professionals must be invited and provisioned by an authorized hospital administrator.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const success = login(cleanEmail, password, matchedUser.role, matchedUser.orgId, 'doctor');
      setIsLoading(false);
      if (!success) {
        setError('Authentication failed. Please verify your clinical credentials.');
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      {/* Doctor Portal Clinical Security Notice */}
      <div className="mx-auto max-w-xl w-full mb-6">
        <div className="rounded-2xl border border-slate-300 bg-slate-900 text-white p-4 text-xs shadow-md flex items-start gap-3">
          <Stethoscope className="h-5 w-5 text-teal-400 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-bold block text-teal-300 mb-0.5">CLINICAL COMMAND CENTER • HEALTHCARE PROFESSIONALS ONLY</span>
            Authorized access for Surgeons, Consultants, Surgical Ward Sisters, and Hospital Administrators.
            Multi-tenant data isolation and audit logging actively enforced.
          </div>
        </div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="bg-white border border-slate-200 py-8 px-6 shadow-xl rounded-3xl sm:px-10">
          {/* Logo Header */}
          <div className="text-center flex flex-col items-center mb-6">
            <Link href="/" className="inline-block mb-3 hover:opacity-90 transition-opacity">
              <div className="relative flex items-center justify-center rounded-2xl bg-white p-2 shadow-xs border border-slate-100">
                <Image
                  src="/surgiwise-logo.png"
                  alt="SurgiWise Official Logo"
                  width={68}
                  height={68}
                  priority
                  className="object-contain aspect-square"
                />
              </div>
            </Link>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 text-white px-3 py-1 text-xs font-bold mb-2">
              <Stethoscope className="h-3.5 w-3.5 text-teal-400" />
              <span>Doctor &amp; Hospital Staff Portal</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Clinician Sign In
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Access surgical command center, patient episodes, recovery plans, and triage feeds
            </p>
          </div>

          {/* Quick Demo Clinician Pickers */}
          <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                Select Tamil Nadu Demo Clinician / Admin:
              </span>
              <span className="text-[10px] text-teal-700 font-bold">1-Click Sign In</span>
            </div>

            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {demoClinicians.map((item) => {
                const isSelected = email.toLowerCase() === item.email.toLowerCase();
                return (
                  <button
                    key={item.email}
                    type="button"
                    onClick={() => handleSelectDemo(item)}
                    className={`w-full flex items-start justify-between gap-2 rounded-xl p-2.5 text-left text-xs transition-all border ${
                      isSelected
                        ? 'border-slate-800 bg-slate-900 text-white font-bold shadow-xs'
                        : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[11px] font-bold ${isSelected ? 'text-white' : 'text-slate-900'}`}>{item.name}</span>
                        <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                          isSelected ? 'bg-teal-500 text-slate-950' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {item.tag}
                        </span>
                      </div>
                      <div className={`text-[10px] truncate mt-0.5 ${isSelected ? 'text-teal-300 font-medium' : 'text-slate-600'}`}>{item.role}</div>
                      <div className={`text-[10px] truncate ${isSelected ? 'text-slate-400' : 'text-slate-400'}`}>{item.hospital}</div>
                    </div>
                    {isSelected && <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 space-y-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                <span className="leading-snug">{error}</span>
              </div>
              {patientPortalRedirect && (
                <div className="pt-1 border-t border-rose-200/60 flex justify-end">
                  <Link
                    href="/patient/login"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-900 hover:underline"
                  >
                    <span>Go to Patient Portal Sign In</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Institutional Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                  setPatientPortalRedirect(false);
                }}
                required
                placeholder="doctor@hospital.in"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-800 focus:ring-2 focus:ring-slate-800/20 outline-hidden"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700">
                  Password
                </label>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  required
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-800 focus:ring-2 focus:ring-slate-800/20 outline-hidden font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded-md border-slate-300 text-slate-900 focus:ring-slate-800"
                />
                <span className="text-xs text-slate-600 font-medium">Keep session active</span>
              </label>

              <span className="text-[11px] text-slate-400">
                Hospital Network SSO Ready
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 text-sm shadow-md transition-all disabled:opacity-70 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Authenticating Clinical Session...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Clinical Command Center</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Links to Patient Portal */}
          <div className="mt-6 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-600">
              Are you a patient or family caregiver?{' '}
              <Link
                href="/patient/login"
                className="font-bold text-teal-700 hover:text-teal-800 underline inline-flex items-center gap-1"
              >
                <HeartHandshake className="h-3.5 w-3.5 text-teal-600" />
                <span>Go to Patient Portal Sign In</span>
              </Link>
            </p>
          </div>
        </div>

        {/* Back to Home Link */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            ← Return to SurgiWise Public Home
          </Link>
        </div>
      </div>
    </div>
  );
}
