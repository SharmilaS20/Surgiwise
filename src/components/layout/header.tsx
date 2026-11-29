'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSurgiWise } from '@/context/surgiwise-context';
import { UserRole } from '@/types/surgiwise';
import {
  Bell,
  Menu,
  Building2,
  ChevronDown,
  UserCheck,
  CheckCircle2,
  LogOut,
  Settings,
  Globe,
  Activity
} from 'lucide-react';

interface HeaderProps {
  onOpenMobileSidebar?: () => void;
  title?: string;
  subtitle?: string;
}

export function Header({
  onOpenMobileSidebar,
  title = 'Clinical Command Center',
  subtitle = 'Multi-Hospital Continuity of Care'
}: HeaderProps) {
  const {
    currentOrg,
    organizations,
    switchOrganization,
    currentRole,
    currentUser,
    switchRole,
    alerts,
    acknowledgeAlert,
    logout,
    settings,
    updateSettings,
    t
  } = useSurgiWise();

  const [showOrgMenu, setShowOrgMenu] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const activeAlerts = alerts.filter((a) => a.status === 'active');

  const roleOptions: { role: UserRole; label: string; desc: string }[] = [
    { role: 'doctor', label: 'Doctor / Surgeon', desc: 'Clinical review & patient episodes' },
    { role: 'hospital_admin', label: 'Hospital Administrator', desc: 'Staff, invitations & reports' },
    { role: 'patient', label: 'Post-Op Patient', desc: 'Recovery plan, check-in & meds' },
    { role: 'caregiver', label: 'Authorized Caregiver', desc: 'Linked patient tasks & care' },
    { role: 'therapist', label: 'Rehab Physical Therapist', desc: 'Mobility & exercise regimens' },
    { role: 'super_admin', label: 'Platform Super Admin', desc: 'Multi-hospital tenant directory' }
  ];

  const toggleLanguage = () => {
    updateSettings({
      language: settings.language === 'en' ? 'ta' : 'en'
    });
  };

  return (
    <header className="sticky top-0 z-30 flex h-18 w-full items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 px-4 backdrop-blur-md sm:px-6">
      {/* Left: Mobile Toggle & Page Title */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base tracking-tight">
              {title}
            </h1>
            <span className="inline-flex items-center rounded-full bg-teal-50 dark:bg-teal-950/50 px-2 py-0.5 text-[10px] font-bold text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
              Demo Environment
            </span>
          </div>
          <p className="hidden text-[11px] text-slate-500 dark:text-slate-400 sm:block">
            {subtitle} • <span className="font-semibold text-slate-700 dark:text-slate-300">{currentOrg.name}</span>
          </p>
        </div>
      </div>

      {/* Center: Interactive Multi-Tenant Hospital Switcher */}
      <div className="hidden lg:flex items-center gap-3">
        {/* Organization View / Switcher: Super Admin can switch, others have read-only view */}
        {currentRole === 'super_admin' ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowOrgMenu(!showOrgMenu);
                setShowRoleMenu(false);
                setShowNotifications(false);
                setShowProfileMenu(false);
              }}
              className="flex items-center gap-2 rounded-xl border border-teal-200 dark:border-teal-800/80 bg-teal-50/60 dark:bg-teal-950/40 px-3 py-1.5 text-xs transition-all hover:bg-teal-100/70"
            >
              <Building2 className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <div className="text-left">
                <div className="text-[9px] font-extrabold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                  Tenant Switcher (Super Admin)
                </div>
                <div className="font-bold text-teal-950 dark:text-teal-100 text-xs truncate max-w-[170px]">
                  {currentOrg.name}
                </div>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0 ml-1" />
            </button>

            {showOrgMenu && (
              <div className="absolute left-0 mt-2 w-72 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-xl ring-1 ring-black/5 animate-in fade-in zoom-in-95 z-50">
                <div className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Switch Hospital Tenant
                </div>
                <div className="space-y-1">
                  {organizations.map((org) => {
                    const isSelected = org.id === currentOrg.id;
                    return (
                      <button
                        key={org.id}
                        type="button"
                        onClick={() => {
                          switchOrganization(org.id);
                          setShowOrgMenu(false);
                        }}
                        className={`w-full flex items-start gap-2.5 rounded-xl p-2.5 text-left text-xs transition-colors ${
                          isSelected
                            ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200 font-bold border border-teal-200 dark:border-teal-800'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <Building2
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            isSelected ? 'text-teal-600' : 'text-slate-400'
                          }`}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-bold truncate">{org.name}</div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {org.city} • {org.emergencyPhone}
                          </div>
                        </div>
                        {isSelected && <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50/60 px-3 py-1.5 text-xs">
            <Building2 className="h-4 w-4 text-teal-600 shrink-0" />
            <div className="text-left">
              <div className="text-[9px] font-extrabold uppercase tracking-wider text-teal-800">
                Assigned Hospital
              </div>
              <div className="font-bold text-teal-950 text-xs truncate max-w-[200px]">
                {currentOrg.name}
              </div>
            </div>
          </div>
        )}

        {/* Role Switcher Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowRoleMenu(!showRoleMenu);
              setShowOrgMenu(false);
              setShowNotifications(false);
              setShowProfileMenu(false);
            }}
            className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
          >
            <UserCheck className="h-4 w-4 text-slate-600 dark:text-slate-300" />
            <div className="text-left">
              <div className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                {t('activeRole')}
              </div>
              <div className="font-bold text-slate-900 dark:text-slate-100 text-xs capitalize truncate max-w-[130px]">
                {currentRole.replace('_', ' ')}
              </div>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 shrink-0" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-xl ring-1 ring-black/5 animate-in fade-in zoom-in-95 z-50">
              <div className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Demo Role Switcher (Simulated Views)
              </div>
              <div className="space-y-1">
                {roleOptions.map((opt) => {
                  const isCurrent = opt.role === currentRole;
                  return (
                    <button
                      key={opt.role}
                      type="button"
                      onClick={() => {
                        switchRole(opt.role);
                        setShowRoleMenu(false);
                      }}
                      className={`w-full flex items-start gap-2.5 rounded-xl p-2.5 text-left text-xs transition-colors ${
                        isCurrent
                          ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200 font-bold border border-teal-200 dark:border-teal-800'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="font-bold">{opt.label}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                          {opt.desc}
                        </div>
                      </div>
                      {isCurrent && <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Quick Utilities, Notifications, Profile */}
      <div className="flex items-center gap-2">
        {/* Language Toggle Quick Button */}
        <button
          type="button"
          onClick={toggleLanguage}
          title={settings.language === 'en' ? 'Switch to தமிழ் (Tamil)' : 'Switch to English'}
          className="flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 p-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Globe className="h-4 w-4 text-teal-600" />
          <span className="hidden sm:inline uppercase text-[10px]">
            {settings.language === 'en' ? 'English' : 'தமிழ்'}
          </span>
        </button>

        {/* Patient Portal Quick Switcher */}
        <Link
          href="/patient"
          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-50 px-3 py-2 text-xs font-bold text-teal-800 hover:bg-teal-100 border border-teal-200 transition-colors shadow-xs"
          title="Open Dedicated Patient Recovery Experience"
        >
          <Activity className="h-4 w-4 text-teal-600" />
          <span className="hidden md:inline">Patient Portal</span>
        </Link>

        {/* Notification Bell */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowOrgMenu(false);
              setShowRoleMenu(false);
              setShowProfileMenu(false);
            }}
            className="relative rounded-xl border border-slate-200 dark:border-slate-700 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Bell className="h-4 w-4" />
            {activeAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900 animate-pulse">
                {activeAlerts.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 shadow-xl ring-1 ring-black/5 animate-in fade-in zoom-in-95 z-50">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 mb-2">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Clinical Notifications ({activeAlerts.length})
                </span>
                <Link
                  href="/alerts"
                  onClick={() => setShowNotifications(false)}
                  className="text-[11px] font-semibold text-teal-600 hover:underline"
                >
                  View All
                </Link>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto">
                {activeAlerts.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-500">
                    No open alerts in {currentOrg.name}.
                  </div>
                ) : (
                  activeAlerts.map((alt) => (
                    <div
                      key={alt.id}
                      className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-2.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 dark:text-slate-100 truncate">
                          {alt.alertType}
                        </span>
                        <span className="text-[10px] text-slate-400">{alt.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                        {alt.triggerDetail}
                      </p>
                      <div className="flex justify-between items-center pt-1">
                        <span className="text-[10px] font-medium text-slate-500">{alt.patientName}</span>
                        <button
                          type="button"
                          onClick={() => {
                            acknowledgeAlert(alt.id);
                          }}
                          className="text-[10px] font-bold text-teal-600 hover:underline"
                        >
                          Acknowledge
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowOrgMenu(false);
              setShowRoleMenu(false);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-600 text-xs font-bold text-white shadow-xs">
              {currentUser.avatarInitials}
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 hidden sm:block" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-xl ring-1 ring-black/5 animate-in fade-in zoom-in-95 z-50 text-xs">
              <div className="border-b border-slate-100 dark:border-slate-800 p-2.5">
                <div className="font-bold text-slate-900 dark:text-slate-100">{currentUser.name}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{currentUser.email}</div>
                <div className="mt-1 inline-block rounded-md bg-teal-50 dark:bg-teal-950 px-2 py-0.5 text-[10px] font-bold text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 capitalize">
                  {currentRole.replace('_', ' ')}
                </div>
              </div>

              <div className="p-1 space-y-0.5">
                <Link
                  href="/settings"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Settings className="h-4 w-4 text-slate-400" />
                  <span>{t('navSettings')}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-left font-medium"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{t('navSignOut')}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
