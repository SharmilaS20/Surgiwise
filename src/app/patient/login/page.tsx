'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSurgiWise } from '@/context/surgiwise-context';
import { INITIAL_USERS } from '@/lib/demo-tenants-data';
import {
  HeartHandshake,
  AlertCircle,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  KeyRound,
  Stethoscope,
  Activity,
  CheckCircle2
} from 'lucide-react';

export default function PatientLoginPage() {
  const { login } = useSurgiWise();

  const [email, setEmail] = useState('karthik.raj@patient.surgiwise.in');
  const [password, setPassword] = useState('Recovery2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [doctorPortalRedirect, setDoctorPortalRedirect] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Fictional Tamil Nadu Demo Patients & Caregivers
  const demoPatients = [
    {
      name: 'Karthik Raj',
      email: 'karthik.raj@patient.surgiwise.in',
      procedure: 'Total Knee Arthroplasty (Day 4)',
      hospital: 'Sri Venkateswara Hospital',
      city: 'Chennai (Vadapalani)',
      type: 'Patient'
    },
    {
      name: 'Meenakshi Sundaram',
      email: 'meenakshi.s@patient.surgiwise.in',
      procedure: 'Laparoscopic Cholecystectomy (Day 3)',
      hospital: 'Kauvery Medical Centre',
      city: 'Chennai (Alwarpet)',
      type: 'Patient'
    },
    {
      name: 'Arjun Kumar',
      email: 'arjun.kumar@patient.surgiwise.in',
      procedure: 'Arthroscopic ACL Reconstruction (Day 6)',
      hospital: 'Chennai Inst. of Orthopaedics',
      city: 'Chennai (Anna Nagar)',
      type: 'Patient'
    },
    {
      name: 'K. Anandhi',
      email: 'anandhi.k@family.surgiwise.in',
      procedure: 'Caregiver for Karthik Raj',
      hospital: 'Sri Venkateswara Hospital',
      city: 'Chennai (Vadapalani)',
      type: 'Authorized Caregiver'
    }
  ];

  const handleSelectDemo = (item: (typeof demoPatients)[0]) => {
    setEmail(item.email);
    setPassword('Recovery2026!');
    setError('');
    setDoctorPortalRedirect(false);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setDoctorPortalRedirect(false);

    if (!email.trim()) {
      setError('Please provide your registered patient email address.');
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    const cleanEmail = email.trim().toLowerCase();

    // Role Guard: Check if email belongs to a doctor, nurse, or hospital admin
    const matchedUser = INITIAL_USERS.find((u) => u.email.toLowerCase() === cleanEmail);
    if (matchedUser && matchedUser.role !== 'patient' && matchedUser.role !== 'caregiver') {
      setError('Access Denied: Healthcare professional accounts cannot sign in through the Patient Portal. Please use the Doctor Portal.');
      setDoctorPortalRedirect(true);
      return;
    }

    // Patient Registration Guard: Block arbitrary unregistered emails
    if (!matchedUser) {
      setError('Patient account not found. Patients must be enrolled by their hospital and register using a valid invitation code.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const success = login(cleanEmail, password, 'patient', undefined, 'patient');
      setIsLoading(false);
      if (!success) {
        setError('Authentication failed. Please verify your credentials or invitation code.');
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      {/* Patient Portal Security Notice */}
      <div className="mx-auto max-w-xl w-full mb-6">
        <div className="rounded-2xl border border-teal-200 bg-teal-50/80 p-4 text-xs text-teal-900 shadow-xs flex items-start gap-3">
          <HeartHandshake className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-bold block text-teal-950 mb-0.5">PATIENT &amp; CAREGIVER PORTAL</span>
            This sign-in is exclusively for post-operative patients and authorized family caregivers.
            Access is securely tied to your hospital care episode.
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

            <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-bold text-teal-800 mb-2">
              <Activity className="h-3.5 w-3.5 text-teal-600" />
              <span>Patient Recovery Experience</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Patient Portal Sign In
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Follow your recovery plan, submit daily check-ins, and view medical records
            </p>
          </div>

          {/* Quick Demo Patient Pickers */}
          <div className="mb-6 rounded-2xl border border-teal-100 bg-teal-50/50 p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-800">
                Select Tamil Nadu Demo Patient:
              </span>
              <span className="text-[10px] text-teal-700 font-bold">1-Click Sign In</span>
            </div>

            <div className="space-y-2">
              {demoPatients.map((item) => {
                const isSelected = email.toLowerCase() === item.email.toLowerCase();
                return (
                  <button
                    key={item.email}
                    type="button"
                    onClick={() => handleSelectDemo(item)}
                    className={`w-full flex items-start justify-between gap-2 rounded-xl p-2.5 text-left text-xs transition-all border ${
                      isSelected
                        ? 'border-teal-500 bg-white font-bold text-teal-950 shadow-xs ring-2 ring-teal-500/20'
                        : 'border-teal-200/60 bg-white/80 hover:bg-white text-slate-700'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 text-[11px]">{item.name}</span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded-full font-bold bg-teal-100 text-teal-800">
                          {item.type}
                        </span>
                      </div>
                      <div className="text-[10px] text-teal-700 font-medium truncate mt-0.5">{item.procedure}</div>
                      <div className="text-[10px] text-slate-400 truncate">{item.hospital} • {item.city}</div>
                    </div>
                    {isSelected && <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />}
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
              {doctorPortalRedirect && (
                <div className="pt-1 border-t border-rose-200/60 flex justify-end">
                  <Link
                    href="/doctor/login"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-900 hover:underline"
                  >
                    <span>Go to Doctor Portal Sign In</span>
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
                Patient Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                  setDoctorPortalRedirect(false);
                }}
                required
                placeholder="patient@patient.surgiwise.in"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-hidden"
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-hidden font-mono"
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
                  className="h-4 w-4 rounded-md border-slate-300 text-teal-600 focus:ring-teal-500"
                />
                <span className="text-xs text-slate-600 font-medium">Remember on this device</span>
              </label>

              <Link
                href="/accept-invitation"
                className="text-[11px] font-semibold text-teal-700 hover:underline"
              >
                Have an invitation code?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 text-sm shadow-md shadow-teal-600/20 transition-all disabled:opacity-70 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verifying Patient Identity...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Patient Portal</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Links to Invitation Activation & Doctor Portal */}
          <div className="mt-6 pt-6 border-t border-slate-100 space-y-3 text-center">
            <p className="text-xs text-slate-600">
              Need to activate a new discharge code?{' '}
              <Link
                href="/accept-invitation"
                className="font-bold text-teal-700 hover:text-teal-800 underline inline-flex items-center gap-1"
              >
                <KeyRound className="h-3 w-3" />
                <span>Activate Discharge Invitation</span>
              </Link>
            </p>

            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs text-slate-500">
                Are you a Doctor, Nurse, or Hospital Admin?{' '}
                <Link
                  href="/doctor/login"
                  className="font-bold text-slate-800 hover:text-teal-700 underline inline-flex items-center gap-1"
                >
                  <Stethoscope className="h-3.5 w-3.5 text-teal-600" />
                  <span>Sign in to Doctor Portal</span>
                </Link>
              </p>
            </div>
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
