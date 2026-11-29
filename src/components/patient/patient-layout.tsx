'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSurgiWise } from '@/context/surgiwise-context';
import { SurgiWiseLogo } from '@/components/brand/surgiwise-logo';
import {
  Home,
  FileHeart,
  ClipboardCheck,
  FolderOpen,
  Calendar,
  Stethoscope,
  Users,
  Bell,
  User,
  Phone,
  Building2,
  LogOut,
  ArrowRight
} from 'lucide-react';

interface PatientLayoutProps {
  children: React.ReactNode;
  activeTab?: string;
}

export function PatientLayout({ children, activeTab }: PatientLayoutProps) {
  const pathname = usePathname();
  const {
    currentOrg,
    activePatient,
    logout
  } = useSurgiWise();

  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // All 9 Patient-Facing Navigation Tabs
  const navItems = [
    { id: 'home', name: 'Home', href: '/patient', icon: Home },
    { id: 'recovery', name: 'My Recovery Plan', href: '/patient/recovery', icon: FileHeart },
    { id: 'checkin', name: 'Daily Check-in', href: '/patient/checkin', icon: ClipboardCheck },
    { id: 'records', name: 'Medical Records', href: '/patient/records', icon: FolderOpen },
    { id: 'appointments', name: 'Appointments', href: '/patient/appointments', icon: Calendar },
    { id: 'care-team', name: 'Care Team', href: '/patient/care-team', icon: Stethoscope },
    { id: 'community', name: 'Community', href: '/patient/community', icon: Users },
    { id: 'notifications', name: 'Notifications', href: '/patient/notifications', icon: Bell },
    { id: 'profile', name: 'My Profile', href: '/patient/profile', icon: User }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* ========================================================
          1. TOP CLINICAL & TENANT HEADER
         ======================================================== */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-xs">
        {/* Upper Utility Bar: Hospital Context & Emergency Call */}
        <div className="bg-slate-900 text-white px-4 sm:px-6 py-1.5 text-xs flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-300">
              <Building2 className="h-3.5 w-3.5 text-teal-400" />
              <span>Assigned Hospital:</span>
            </span>
            <span className="font-bold text-slate-100">{currentOrg.name}</span>
            <span className="hidden sm:inline text-slate-400 text-[10px]">({currentOrg.department})</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Direct Switch to Doctor / Hospital Dashboard */}
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-300 hover:text-white transition-colors"
            >
              <Stethoscope className="h-3 w-3" />
              <span>Doctor View</span>
              <ArrowRight className="h-3 w-3" />
            </Link>

            <span className="text-slate-600">|</span>

            {/* Direct Emergency Line */}
            <a
              href={`tel:${currentOrg.emergencyPhone}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white px-2.5 py-0.5 text-[11px] font-extrabold transition-colors shadow-xs"
            >
              <Phone className="h-3 w-3 animate-pulse" />
              <span>24/7 Hotline: {currentOrg.emergencyPhone}</span>
            </a>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo & Navigation */}
            <div className="flex items-center gap-6">
              <SurgiWiseLogo size="md" subtitle="Patient Recovery Portal" href="/patient" />

              {/* Desktop Nav Tabs (All 9 Tabs) */}
              <nav className="hidden xl:flex items-center gap-1">
                {navItems.map((item) => {
                  const isActive = activeTab === item.id || pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-teal-50 text-teal-800 shadow-xs border border-teal-200/80'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                      }`}
                    >
                      <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                      <span className="whitespace-nowrap">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Right Controls: READ-ONLY Hospital Badge & Patient Profile */}
            <div className="flex items-center gap-3">
              {/* READ-ONLY Hospital Information (Patients CANNOT switch hospitals!) */}
              <div
                className="flex items-center gap-2 rounded-xl border border-teal-200/80 bg-teal-50/70 px-3 py-1.5 text-xs"
                title={`Your recovery plan is authorized by ${currentOrg.name}.`}
              >
                <Building2 className="h-4 w-4 text-teal-600 shrink-0" />
                <div className="text-left hidden sm:block">
                  <div className="text-[9px] uppercase font-bold text-teal-800 leading-none">Treating Hospital</div>
                  <div className="font-bold text-teal-950 truncate max-w-[150px] leading-tight">{currentOrg.name}</div>
                </div>
              </div>

              {/* Patient Profile Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center gap-2 rounded-xl p-1 hover:bg-slate-100 transition-colors"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 font-bold text-white shadow-xs text-xs">
                    {activePatient.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div className="text-left hidden sm:block">
                    <div className="text-xs font-bold text-slate-900 leading-none">{activePatient.name}</div>
                    <div className="text-[10px] font-medium text-emerald-600 leading-none mt-1">Day {activePatient.postOpDay} Recovery</div>
                  </div>
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-black/5 z-50 animate-in fade-in zoom-in-95 text-xs">
                    <div className="px-3 py-2.5 border-b border-slate-100">
                      <div className="font-bold text-slate-900 text-sm">{activePatient.name}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{activePatient.mrn}</div>
                      <div className="mt-1 text-[11px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md inline-block font-semibold">
                        {activePatient.surgeryName}
                      </div>
                      <div className="mt-1 text-[10px] text-slate-500">
                        Hospital: <span className="font-semibold text-slate-700">{currentOrg.name}</span>
                      </div>
                    </div>

                    <div className="p-1 space-y-0.5">
                      <Link
                        href="/patient/profile"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-slate-700 hover:bg-slate-50 font-medium"
                      >
                        <User className="h-4 w-4 text-slate-400" />
                        <span>Profile & Caregiver Rights</span>
                      </Link>

                      <Link
                        href="/dashboard"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-slate-700 hover:bg-slate-50 font-medium"
                      >
                        <Stethoscope className="h-4 w-4 text-slate-400" />
                        <span>Doctor Clinical Dashboard</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-rose-600 hover:bg-rose-50 text-left font-medium"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out of Portal</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================
          2. MAIN CONTENT BODY
         ======================================================== */}
      <main className="flex-1 pb-24 lg:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6">{children}</div>
      </main>

      {/* ========================================================
          3. MOBILE BOTTOM NAVIGATION DOCK
         ======================================================== */}
      <div className="xl:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-lg flex items-center gap-3 overflow-x-auto no-scrollbar">
        {navItems.map((item) => {
          const isActive = activeTab === item.id || pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex shrink-0 flex-col items-center justify-center px-2 py-1 rounded-xl transition-all ${
                isActive ? 'text-teal-600 font-extrabold bg-teal-50' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
              <span className="text-[10px] mt-0.5 whitespace-nowrap">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
