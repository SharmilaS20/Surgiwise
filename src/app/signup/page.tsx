'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useSurgiWise } from '@/context/surgiwise-context';
import {
  ShieldAlert,
  ShieldCheck,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  ArrowRight,
  KeyRound,
  FileText
} from 'lucide-react';

export default function SignUpPage() {
  const router = useRouter();
  const { acceptInvitation, invitations, showToast } = useSurgiWise();

  const [invitationCode, setInvitationCode] = useState('INV-SV-7429');
  const [name, setName] = useState('Karthik Raj');
  const [email, setEmail] = useState('karthik.raj@gmail.com');
  const [password, setPassword] = useState('SecurePass2026!');
  const [confirmPassword, setConfirmPassword] = useState('SecurePass2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Available demo hospital invitation codes for testing
  const demoCodes = [
    { code: 'INV-SV-7429', hospital: 'Sri Venkateswara Hospital', patient: 'Karthik Raj (Total Knee Arthroplasty)' },
    { code: 'INV-KAUV-3092', hospital: 'Kauvery Medical Centre', patient: 'Meenakshi Sundaram (Laparoscopic Repair)' },
    { code: 'INV-CIO-1104', hospital: 'Chennai Inst. of Orthopaedics', patient: 'Arjun Kumar (ACL Reconstruction)' }
  ];

  const handleSelectCode = (item: (typeof demoCodes)[0]) => {
    setInvitationCode(item.code);
    setName(item.patient.split(' (')[0]);
    setEmail(`${item.patient.split(' (')[0].toLowerCase().replace(' ', '.')}@gmail.com`);
    setError('');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Rule 1: Invitation code is strictly mandatory. Unrestricted registration is forbidden!
    if (!invitationCode.trim()) {
      setError('A valid hospital-issued invitation code is strictly required. Unrestricted public registration is prohibited.');
      return;
    }

    const cleanCode = invitationCode.trim().toUpperCase();

    // Check code validity
    const matchedInv = invitations.find((i) => i.code.toUpperCase() === cleanCode);
    const isMockValid = cleanCode.startsWith('INV-');

    if (!matchedInv && !isMockValid) {
      setError('Invalid or unrecognized invitation code. Please check your hospital discharge sheet.');
      return;
    }

    if (!name.trim()) {
      setError('Please enter your full legal name.');
      return;
    }

    if (!email.trim() || !email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters in length.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!agreeTerms) {
      setError('You must accept the HIPAA / India DISHA clinical consent terms.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const success = acceptInvitation(cleanCode, name.trim(), email.trim());
      setIsLoading(false);

      if (success) {
        showToast(
          'Registration Successful',
          `Welcome to SurgiWise! Your patient account is activated.`,
          'success'
        );
        router.push('/patient');
      } else {
        setError('Failed to process registration. Please recheck your invitation code.');
      }
    }, 700);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      {/* Registration Policy Banner */}
      <div className="mx-auto max-w-xl w-full mb-6">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 shadow-xs">
          <div className="flex items-center gap-2 font-bold mb-1">
            <ShieldAlert className="h-4 w-4 text-amber-700" />
            <span>HOSPITAL-VERIFIED REGISTRATION POLICY</span>
          </div>
          <p className="text-[11px] text-amber-800 leading-relaxed">
            In accordance with hospital continuity guidelines and clinical privacy laws, patients cannot register
            without a hospital-issued invitation code. Public self-registration into clinical networks is restricted.
          </p>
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
                  width={64}
                  height={64}
                  priority
                  className="object-contain aspect-square"
                />
              </div>
            </Link>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Patient Account Registration
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Verify your hospital discharge code to activate your recovery plan
            </p>
          </div>

          {/* Quick Demo Invitation Codes */}
          <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Quick Test Invitation Codes:
              </span>
              <span className="text-[10px] text-teal-700 font-bold">Tamil Nadu Hospitals</span>
            </div>

            <div className="space-y-1.5">
              {demoCodes.map((item) => {
                const isSelected = invitationCode.toUpperCase() === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => handleSelectCode(item)}
                    className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-all border ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50 font-bold text-teal-950'
                        : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <div>
                      <span className="font-mono font-bold text-teal-800">{item.code}</span>
                      <span className="text-slate-400 mx-1.5">•</span>
                      <span className="text-slate-600">{item.patient}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 hidden sm:inline">{item.hospital}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Hospital Invitation Code <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={invitationCode}
                  onChange={(e) => {
                    setInvitationCode(e.target.value.toUpperCase());
                    setError('');
                  }}
                  required
                  placeholder="INV-SV-7429"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-hidden font-mono uppercase tracking-wider"
                />
                <KeyRound className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Provided on your surgical discharge summary or sent via hospital SMS.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Legal Name <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                required
                placeholder="e.g. Karthik Raj"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address <span className="text-rose-600">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                required
                placeholder="name@example.com"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-hidden"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Create Password <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    required
                    placeholder="Min. 8 characters"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-xs text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-hidden font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Confirm Password <span className="text-rose-600">*</span>
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setError('');
                  }}
                  required
                  placeholder="Re-enter password"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-hidden font-mono"
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="h-4 w-4 mt-0.5 rounded-md border-slate-300 text-teal-600 focus:ring-teal-500"
                />
                <span className="text-[11px] text-slate-600 leading-snug">
                  I consent to sharing my daily post-operative recovery scores with my authorized hospital surgical team under healthcare continuity protocols.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 text-sm shadow-md shadow-teal-600/20 transition-all disabled:opacity-70 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verifying Hospital Enrollment...</span>
                </>
              ) : (
                <>
                  <span>Complete Registration</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Links */}
          <div className="mt-6 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-600">
              Already have a registered account?{' '}
              <Link href="/login" className="font-bold text-teal-700 hover:text-teal-800 underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            ← Back to SurgiWise Public Home
          </Link>
        </div>
      </div>
    </div>
  );
}
