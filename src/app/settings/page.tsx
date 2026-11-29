'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { useSurgiWise } from '@/context/surgiwise-context';
import {
  Settings,
  Sun,
  Globe,
  Bell,
  Building2,
  Shield,
  LogOut,
  Save,
  Type
} from 'lucide-react';

export default function SettingsPage() {
  const {
    settings,
    updateSettings,
    updateOrgProfile,
    currentOrg,
    currentRole,
    currentUser,
    logout,
    showToast,
    t
  } = useSurgiWise();

  // Appearance Local State
  const [theme, setTheme] = useState(settings.appearance.theme);
  const [fontSize, setFontSize] = useState(settings.appearance.fontSize);

  // Language Local State
  const [language, setLanguage] = useState(settings.language);

  // Notifications Local State
  const [notifications, setNotifications] = useState(settings.notifications);

  // Organization Profile Local State
  const currentOrgProfile = settings.orgProfiles[currentOrg.id] || {
    name: currentOrg.name,
    department: currentOrg.department,
    emergencyPhone: currentOrg.emergencyPhone,
    receptionPhone: currentOrg.receptionPhone
  };

  const [orgName, setOrgName] = useState(currentOrgProfile.name);
  const [orgDepartment, setOrgDepartment] = useState(currentOrgProfile.department);
  const [orgEmergency, setOrgEmergency] = useState(currentOrgProfile.emergencyPhone);
  const [orgReception, setOrgReception] = useState(currentOrgProfile.receptionPhone);

  // Account Local State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Handle Save Organization Profile
  const handleSaveOrgProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentRole === 'patient' || currentRole === 'caregiver') {
      showToast('Access Restricted', 'Patients and caregivers cannot modify institutional hospital settings.', 'error');
      return;
    }
    updateOrgProfile(currentOrg.id, {
      name: orgName,
      department: orgDepartment,
      emergencyPhone: orgEmergency,
      receptionPhone: orgReception
    });
  };

  // Handle Password Change Simulation
  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      showToast('Validation Error', 'Please enter your current password.', 'error');
      return;
    }
    if (newPassword.length < 6) {
      showToast('Validation Error', 'New password must be at least 6 characters long.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('Validation Error', 'New passwords do not match.', 'error');
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    showToast('Password Updated', 'Your security credentials have been updated.', 'success');
  };

  return (
    <AppLayout
      title={t('navSettings')}
      subtitle={`System & Personal Configuration • ${currentOrg.name}`}
    >
      <div className="space-y-8 max-w-4xl pb-12">
        {/* ========================================================
            CATEGORY A: APPEARANCE & DISPLAY
           ======================================================== */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <Sun className="h-5 w-5 text-teal-600" />
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t('settingsAppearance')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Customize color theme and legibility font sizing across all screens
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-5 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                Color Theme & Display Mode
              </label>
              <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white shadow-xs">
                    <Sun className="h-5 w-5 text-amber-300" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">Permanent Clinical Light Theme</span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200">
                        Default & Active
                      </span>
                    </div>
                    <p className="text-slate-600 text-[11px] mt-0.5">
                      SurgiWise is standardized in high-contrast Light Theme across hospital workstations and patient recovery portals to ensure optimal visual acuity, safety, and regulatory display consistency.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {t('settingsFontSize')}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFontSize('normal');
                    updateSettings({ appearance: { theme, fontSize: 'normal' } });
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 font-bold transition-all ${
                    fontSize === 'normal'
                      ? 'border-teal-500 bg-teal-50 text-teal-900 shadow-xs ring-2 ring-teal-500/20'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Type className="h-4 w-4" />
                  <span>{t('settingsFontNormal')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFontSize('large');
                    updateSettings({ appearance: { theme, fontSize: 'large' } });
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 font-bold transition-all ${
                    fontSize === 'large'
                      ? 'border-teal-500 bg-teal-50 text-teal-900 shadow-xs ring-2 ring-teal-500/20'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Type className="h-5 w-5 font-extrabold" />
                  <span>{t('settingsFontLarge')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            CATEGORY B: LANGUAGE & LOCALIZATION
           ======================================================== */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <Globe className="h-5 w-5 text-teal-600" />
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t('settingsLanguage')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Select your preferred interface language
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <button
              type="button"
              onClick={() => {
                setLanguage('en');
                updateSettings({ language: 'en' });
              }}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                language === 'en'
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-950 dark:text-teal-100 font-bold shadow-xs ring-2 ring-teal-500/20'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white font-extrabold text-xs">
                EN
              </div>
              <div>
                <div className="font-bold text-sm">English (Global Healthcare Standard)</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Full English clinical terminology, labels, and documentation.
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setLanguage('ta');
                updateSettings({ language: 'ta' });
              }}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                language === 'ta'
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-950 dark:text-teal-100 font-bold shadow-xs ring-2 ring-teal-500/20'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white font-extrabold text-xs">
                த
              </div>
              <div>
                <div className="font-bold text-sm">தமிழ் (Tamil Localization)</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  தமிழ் மொழிபெயர்ப்பு: வழிசெலுத்தல் மற்றும் மருத்துவ பொத்தான்கள்.
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* ========================================================
            CATEGORY C: NOTIFICATIONS PREFERENCES
           ======================================================== */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <Bell className="h-5 w-5 text-teal-600" />
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t('settingsNotifications')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Control alerts and notification delivery channels for your role
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4 text-xs">
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div>
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  Post-Op Appointment Reminders
                </div>
                <div className="text-[11px] text-slate-500">
                  Receive SMS &amp; in-app notices 24 hours prior to scheduled surgical or rehab visits
                </div>
              </div>
              <input
                type="checkbox"
                checked={notifications.appointments}
                onChange={(e) => {
                  const updated = { ...notifications, appointments: e.target.checked };
                  setNotifications(updated);
                  updateSettings({ notifications: updated });
                }}
                className="h-4 w-4 rounded text-teal-600"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div>
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  Recovery Daily Check-in Prompts
                </div>
                <div className="text-[11px] text-slate-500">
                  Daily morning alerts prompting patient to record temperature, pain score, and mobility
                </div>
              </div>
              <input
                type="checkbox"
                checked={notifications.checkins}
                onChange={(e) => {
                  const updated = { ...notifications, checkins: e.target.checked };
                  setNotifications(updated);
                  updateSettings({ notifications: updated });
                }}
                className="h-4 w-4 rounded text-teal-600"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div>
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  Critical Clinical Alert Escalations
                </div>
                <div className="text-[11px] text-slate-500">
                  Instant high-priority alerts to attending clinicians when red-flag thresholds breach
                </div>
              </div>
              <input
                type="checkbox"
                checked={notifications.alerts}
                onChange={(e) => {
                  const updated = { ...notifications, alerts: e.target.checked };
                  setNotifications(updated);
                  updateSettings({ notifications: updated });
                }}
                className="h-4 w-4 rounded text-teal-600"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div>
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  Daily Email Continuity Digests
                </div>
                <div className="text-[11px] text-slate-500">
                  Summary email sent to hospital staff of all discharged patients and pending reviews
                </div>
              </div>
              <input
                type="checkbox"
                checked={notifications.email}
                onChange={(e) => {
                  const updated = { ...notifications, email: e.target.checked };
                  setNotifications(updated);
                  updateSettings({ notifications: updated });
                }}
                className="h-4 w-4 rounded text-teal-600"
              />
            </div>
          </div>
        </div>

        {/* ========================================================
            CATEGORY D: ORGANIZATION PROFILE (MULTI-TENANT SETTINGS)
           ======================================================== */}
        <form
          onSubmit={handleSaveOrgProfile}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <Building2 className="h-5 w-5 text-teal-600" />
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t('settingsOrgProfile')}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Institutional contact lines and surgical department details for{' '}
                  <span className="font-semibold text-teal-600">{currentOrg.name}</span>
                </p>
              </div>
            </div>
            <span className="rounded-full bg-teal-50 dark:bg-teal-950 px-2.5 py-0.5 text-[10px] font-bold text-teal-700 dark:text-teal-300">
              Multi-Tenant Isolation
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Hospital Name *
              </label>
              <input
                type="text"
                required
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100 font-semibold"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Active Department *
              </label>
              <input
                type="text"
                required
                value={orgDepartment}
                onChange={(e) => setOrgDepartment(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Emergency 24/7 Triage Line *
              </label>
              <input
                type="text"
                required
                value={orgEmergency}
                onChange={(e) => setOrgEmergency(e.target.value)}
                className="w-full rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-950/20 p-2.5 text-rose-900 dark:text-rose-200 font-bold"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">
                Displayed to patients during Red Flag alerts
              </span>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Main Reception Contact *
              </label>
              <input
                type="text"
                required
                value={orgReception}
                onChange={(e) => setOrgReception(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          {currentRole !== 'patient' && currentRole !== 'caregiver' ? (
            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-5 py-2 text-xs font-bold text-white shadow-xs hover:bg-teal-700 transition-colors"
              >
                <Save className="h-4 w-4" /> Save Organization Profile
              </button>
            </div>
          ) : (
            <div className="mt-6 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-xs">
              Institutional hospital settings are read-only for patients and caregivers.
            </div>
          )}
        </form>

        {/* ========================================================
            CATEGORY E: ACCOUNT & SECURITY
           ======================================================== */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <Shield className="h-5 w-5 text-teal-600" />
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t('settingsAccountSecurity')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage your credentials, active role, and authentication session
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-6 text-xs">
            {/* Active User Summary */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                  {currentUser.name}
                </div>
                <div className="text-slate-500 mt-0.5">{currentUser.email}</div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="rounded bg-teal-100 dark:bg-teal-950 px-2 py-0.5 text-[10px] font-bold text-teal-800 dark:text-teal-300 capitalize">
                    {currentRole.replace('_', ' ')}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Tenant: {currentOrg.name}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-2 font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100"
              >
                <LogOut className="h-4 w-4" /> Sign Out of Session
              </button>
            </div>

            {/* Change Password Form */}
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                Change Password Interface
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••••••"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    New Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2 font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100"
                >
                  Update Credentials
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
