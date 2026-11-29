'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useSurgiWise } from '@/context/surgiwise-context';
import { UserRole, TenantId } from '@/types/surgiwise';
import {
  Eye,
  EyeOff,
  Building2,
  ShieldCheck,
  AlertCircle,
  Stethoscope,
  Users,
  Activity,
  HeartHandshake,
  CheckCircle2,
  Lock,
  Loader2,
  ArrowRight,
  KeyRound
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login, organizations, currentOrg, showToast } = useSurgiWise();

  const [email, setEmail] = useState('aravind.kumar@svhospital.in');
  const [password, setPassword] = useState('surgiwise-demo-2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [selectedOrgId, setSelectedOrgId] = useState<TenantId>('sv-hospital');
  const [selectedRole, setSelectedRole] = useState<UserRole>('doctor');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Quick Tamil Nadu Demo Personas
  const demoAccounts: {
    role: UserRole;
    name: string;
    email: string;
    label: string;
    orgId: TenantId;
    hospitalName: string;
    badgeColor: string;
  }[] = [
    {
      role: 'doctor',
      name: 'Dr. Aravind Kumar',
      email: 'aravind.kumar@svhospital.in',
      label: 'Doctor / Surgeon',
      orgId: 'sv-hospital',
      hospitalName: 'Sri Venkateswara Hospital',
      badgeColor: 'bg-teal-100 text-teal-800'
    },
    {
      role: 'doctor',
      name: 'Dr. Meenakshi Rajan',
      email: 'meenakshi.rajan@kauvery.in',
      label: 'Chief Surgeon',
      orgId: 'kauvery-hospital',
      hospitalName: 'Kauvery Medical Centre',
      badgeColor: 'bg-teal-100 text-teal-800'
    },
    {
      role: 'doctor',
      name: 'Dr. Pradeep Subramanian',
      email: 'pradeep.s@cioortho.in',
      label: 'Ortho Consultant',
      orgId: 'cio-ortho',
      hospitalName: 'Chennai Inst. of Orthopaedics',
      badgeColor: 'bg-teal-100 text-teal-800'
    },
    {
      role: 'patient',
      name: 'Karthik Raj',
      email: 'karthik.raj@gmail.com',
      label: 'Patient (Knee Arthroplasty)',
      orgId: 'sv-hospital',
      hospitalName: 'Sri Venkateswara Hospital',
      badgeColor: 'bg-blue-100 text-blue-800'
    },
    {
      role: 'patient',
      name: 'Meenakshi Sundaram',
      email: 'meenakshi.s@gmail.com',
      label: 'Patient (Laparoscopic Hernia)',
      orgId: 'kauvery-hospital',
      hospitalName: 'Kauvery Medical Centre',
      badgeColor: 'bg-blue-100 text-blue-800'
    },
    {
      role: 'patient',
      name: 'Arjun Kumar',
      email: 'arjun.k@gmail.com',
      label: 'Patient (ACL Reconstruction)',
      orgId: 'cio-ortho',
      hospitalName: 'Chennai Inst. of Orthopaedics',
      badgeColor: 'bg-blue-100 text-blue-800'
    },
    {
      role: 'caregiver',
      name: 'K. Anandhi',
      email: 'anandhi.k@gmail.com',
      label: 'Caregiver (Spouse)',
      orgId: 'sv-hospital',
      hospitalName: 'Sri Venkateswara Hospital',
      badgeColor: 'bg-emerald-100 text-emerald-800'
    },
    {
      role: 'hospital_admin',
      name: 'Dr. K. Soundararajan',
      email: 'admin@svhospital.in',
      label: 'Medical Superintendent',
      orgId: 'sv-hospital',
      hospitalName: 'Sri Venkateswara Hospital',
      badgeColor: 'bg-purple-100 text-purple-800'
    },
    {
      role: 'therapist',
      name: 'Nurse Revathi',
      email: 'revathi.n@svhospital.in',
      label: 'Surgical Ward Sister',
      orgId: 'sv-hospital',
      hospitalName: 'Sri Venkateswara Hospital',
      badgeColor: 'bg-amber-100 text-amber-800'
    }
  ];

  const handleQuickSelect = (item: (typeof demoAccounts)[0]) => {
    setEmail(item.email);
    setPassword('surgiwise-demo-2026');
    setSelectedRole(item.role);
    setSelectedOrgId(item.orgId);
    setError('');
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please provide an email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const success = login(email.trim(), password, selectedRole, selectedOrgId);
      setIsLoading(false);
      if (!success) {
        setError('Unable to authenticate with provided credentials.');
      }
    }, 600);
  };

  const handleForgotPassword = () => {
    showToast(
      'Demo Prototype Notification',
      'For demonstration purposes, password validation accepts any password for listed Tamil Nadu accounts.',
      'info'
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      {/* Demo Notification Notice */}
      <div className="mx-auto max-w-xl w-full mb-6">
        <div className="rounded-2xl border border-teal-200 bg-teal-50 p-4 text-xs text-teal-900 shadow-xs">
          <div className="flex items-center gap-2 font-bold mb-1">
            <ShieldCheck className="h-4 w-4 text-teal-700" />
            <span>DEMO HEALTHCARE AUTHENTICATION FLOW</span>
          </div>
          <p className="text-[11px] text-teal-800 leading-relaxed">
            This prototype demonstrates role-based routing and multi-tenant security across Tamil Nadu hospital partners.
            Patients register via hospital-issued invitation codes. Privileged accounts are pre-provisioned.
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
                  width={68}
                  height={68}
                  priority
                  className="object-contain aspect-square"
                />
              </div>
            </Link>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Sign In to SurgiWise
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Select your dedicated portal or use the unified sign-in below
            </p>
          </div>

          {/* Dedicated Portal Entry Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <Link
              href="/patient/login"
              className="rounded-2xl border border-teal-200 bg-teal-50/70 p-3.5 hover:bg-teal-100/70 transition-all flex items-start gap-3 group"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white shrink-0 shadow-xs">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-bold text-xs text-teal-950 flex items-center justify-between">
                  <span>Patient Portal</span>
                  <ArrowRight className="h-3 w-3 text-teal-600 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="text-[10px] text-teal-800 mt-0.5">Recovery plans &amp; check-ins</div>
              </div>
            </Link>

            <Link
              href="/doctor/login"
              className="rounded-2xl border border-slate-300 bg-slate-900 text-white p-3.5 hover:bg-slate-800 transition-all flex items-start gap-3 group"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-teal-400 shrink-0 border border-slate-700 shadow-xs">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-bold text-xs text-white flex items-center justify-between">
                  <span>Doctor Portal</span>
                  <ArrowRight className="h-3 w-3 text-teal-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="text-[10px] text-slate-300 mt-0.5">Clinical command center</div>
              </div>
            </Link>
          </div>

          {/* Quick Demo Persona Pickers */}
          <div className="mb-6 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Select Tamil Nadu Demo Account:
              </span>
              <span className="text-[10px] text-teal-700 font-bold">1-Click Sign-in</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
              {demoAccounts.map((item) => {
                const isSelected = email.toLowerCase() === item.email.toLowerCase();
                return (
                  <button
                    key={item.email}
                    type="button"
                    onClick={() => handleQuickSelect(item)}
                    className={`flex items-start gap-2 rounded-xl p-2 text-left text-xs transition-all border ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50 font-bold text-teal-950 shadow-xs'
                        : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold truncate text-[11px]">{item.name}</span>
                        <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${item.badgeColor}`}>
                          {item.role}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">{item.hospitalName}</div>
                    </div>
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

          {/* Login Form */}
          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                required
                placeholder="name@hospital.in"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-hidden"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700">
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-[11px] font-semibold text-teal-700 hover:text-teal-800"
                >
                  Forgot password?
                </button>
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
                <span className="text-xs text-slate-600 font-medium">Remember this browser</span>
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
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Links to Onboarding & Invitation Activation */}
          <div className="mt-6 pt-6 border-t border-slate-100 space-y-3 text-center">
            <p className="text-xs text-slate-600">
              Have a hospital invitation code?{' '}
              <Link
                href="/accept-invitation"
                className="font-bold text-teal-700 hover:text-teal-800 underline"
              >
                Activate Account Here
              </Link>
            </p>

            <p className="text-xs text-slate-600">
              New patient seeking registration?{' '}
              <Link
                href="/signup"
                className="font-bold text-teal-700 hover:text-teal-800 underline"
              >
                Create Account with Hospital Code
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
            ← Back to SurgiWise Public Home
          </Link>
        </div>
      </div>
    </div>
  );
}
