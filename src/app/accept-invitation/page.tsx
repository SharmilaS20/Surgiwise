'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useSurgiWise } from '@/context/surgiwise-context';
import {
  ShieldCheck,
  Building2,
  Lock,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff
} from 'lucide-react';

function AcceptInvitationContent() {
  const searchParams = useSearchParams();
  const { currentOrg, acceptInvitation } = useSurgiWise();

  const initialCode = searchParams.get('code') || 'INV-SV-7429';
  const initialRole = searchParams.get('role') || 'patient';
  const initialOrg = searchParams.get('org') || currentOrg.name;

  const [code, setCode] = useState(initialCode);
  const [name, setName] = useState('Karthik Raj');
  const [email, setEmail] = useState('karthik.raj@gmail.com');
  const [password, setPassword] = useState('DemoSecure123!');
  const [confirmPassword, setConfirmPassword] = useState('DemoSecure123!');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please provide your name and email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    acceptInvitation(code, name.trim(), email.trim());
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Notice Banner */}
      <div className="mx-auto max-w-lg w-full px-4 sm:px-0 mb-4">
        <div className="rounded-2xl border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/40 p-4 text-xs text-teal-900 dark:text-teal-200">
          <div className="flex items-center gap-2 font-bold mb-1">
            <ShieldCheck className="h-4 w-4 text-teal-600" />
            <span>HOSPITAL-GOVERNED INVITATION ENROLLMENT</span>
          </div>
          <p className="text-[11px] text-teal-800 dark:text-teal-300 leading-relaxed">
            SurgiWise enforces hospital-controlled enrollment. Unverified public self-registration is
            strictly disabled to safeguard protected health information (PHI). Patients and
            caregivers join through validated surgical invitations.
          </p>
        </div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-lg px-4 sm:px-0">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 py-8 px-6 shadow-xl rounded-3xl sm:px-10">
          {/* Official Brand Logo */}
          <div className="text-center flex flex-col items-center">
            <div className="relative mb-3 flex items-center justify-center rounded-2xl bg-white p-2 shadow-xs border border-slate-100 dark:border-slate-800">
              <Image
                src="/surgiwise-logo.png"
                alt="SurgiWise Official Logo"
                width={70}
                height={70}
                priority
                className="object-contain"
              />
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              Accept Hospital Invitation
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Activate your authenticated account in SurgiWise
            </p>
          </div>

          {/* Invitation Details Card */}
          <div className="mt-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Invitation Code:</span>
              <span className="font-mono font-bold text-teal-600 dark:text-teal-400 bg-white dark:bg-slate-900 px-2.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                {code}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Originating Hospital:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{initialOrg}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Assigned Privilege Role:</span>
              <span className="font-bold capitalize text-teal-700 dark:text-teal-300">
                {initialRole.replace('_', ' ')}
              </span>
            </div>
          </div>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-950/40 p-3 text-xs text-rose-700 dark:text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Registration Form */}
          <form className="mt-6 space-y-4 text-xs" onSubmit={handleSubmit}>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Legal Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Claudia Martinez"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Verified Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="claudia.martinez@samplemail.org"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Create Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 pr-8 text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-400"
                  >
                    {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Confirm Password *
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-teal-600 py-3 px-4 text-xs font-bold text-white shadow-md shadow-teal-600/20 hover:bg-teal-700 transition-all flex items-center justify-center gap-2 mt-4"
            >
              <CheckCircle2 className="h-4 w-4" />
              Accept Invitation & Create Account
            </button>
          </form>

          <div className="mt-6 border-t border-slate-100 dark:border-slate-800 pt-4 text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Already have an active account?{' '}
              <Link href="/login" className="font-bold text-teal-600 hover:underline">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AcceptInvitationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
          <div className="animate-pulse text-sm text-slate-500">Loading invitation details...</div>
        </div>
      }
    >
      <AcceptInvitationContent />
    </Suspense>
  );
}
