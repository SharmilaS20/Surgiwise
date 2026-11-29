'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSurgiWise } from '@/context/surgiwise-context';
import { SurgiWiseLogo } from '@/components/brand/surgiwise-logo';
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  FileHeart,
  Calendar,
  AlertTriangle,
  Stethoscope,
  Settings,
  Building2,
  ChevronRight,
  X,
  HeartHandshake,
  Activity,
  Pill,
  BookOpen,
  UserCheck,
  CheckCircle,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({ mobileOpen = false, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const {
    currentOrg,
    currentRole,
    currentUser,
    patients,
    episodes,
    plans,
    appointments,
    alerts,
    invitations,
    logout,
    t
  } = useSurgiWise();

  const pendingPlansCount = plans.filter((p) => p.status === 'draft').length;
  const activeAlertsCount = alerts.filter((a) => a.status === 'active').length;

  // Role-Specific Navigation Definitions
  const getNavItems = () => {
    switch (currentRole) {
      case 'hospital_admin':
        return [
          { name: t('navOverview'), href: '/dashboard', icon: LayoutDashboard },
          { name: 'Patient Recovery App', href: '/patient', icon: HeartHandshake, badge: 'Patient View', badgeColor: 'bg-teal-100 text-teal-800 font-bold' },
          { name: 'Doctors & Staff', href: '/care-team', icon: Stethoscope, count: 28 },
          { name: t('navPatients'), href: '/patients', icon: Users, count: patients.length },
          { name: t('navInvitations'), href: '/invitations', icon: UserCheck, count: invitations.length },
          { name: t('navSettings'), href: '/settings', icon: Settings }
        ];

      case 'patient':
        return [
          { name: 'Patient Home', href: '/patient', icon: Activity },
          { name: 'My Recovery Plan', href: '/patient/recovery', icon: FileHeart },
          { name: 'Medical Records', href: '/patient/records', icon: BookOpen },
          { name: 'Recovery Community', href: '/patient/community', icon: HeartHandshake },
          { name: t('navAppointments'), href: '/patient/appointments', icon: Calendar, count: appointments.length },
          { name: 'Profile & Caregivers', href: '/patient/profile', icon: Settings }
        ];

      case 'caregiver':
        return [
          { name: 'Patient Home', href: '/patient', icon: HeartHandshake },
          { name: 'Recovery Plan', href: '/patient/recovery', icon: FileHeart },
          { name: 'Medical Records', href: '/patient/records', icon: BookOpen },
          { name: 'Community', href: '/patient/community', icon: Activity },
          { name: t('navAppointments'), href: '/patient/appointments', icon: Calendar, count: appointments.length },
          { name: 'Caregiver Rights', href: '/patient/profile', icon: Settings }
        ];

      case 'therapist':
        return [
          { name: 'Therapy Overview', href: '/dashboard', icon: Activity },
          { name: 'Assigned Patients', href: '/patients', icon: Users, count: patients.length },
          { name: 'Rehab Plans', href: '/plans', icon: FileHeart },
          { name: 'Therapy Sessions', href: '/appointments', icon: Calendar, count: appointments.length },
          { name: 'Patient Portal View', href: '/patient', icon: HeartHandshake },
          { name: t('navSettings'), href: '/settings', icon: Settings }
        ];

      case 'super_admin':
        return [
          { name: 'Platform Overview', href: '/dashboard', icon: LayoutDashboard },
          { name: 'Hospital Tenants', href: '/organizations', icon: Building2, count: 3 },
          { name: 'Patient Experience', href: '/patient', icon: HeartHandshake, badge: 'Live App', badgeColor: 'bg-emerald-100 text-emerald-800 font-bold' },
          { name: 'All Patients', href: '/patients', icon: Users, count: patients.length },
          { name: 'Platform Alerts', href: '/alerts', icon: AlertTriangle, count: activeAlertsCount },
          { name: t('navSettings'), href: '/settings', icon: Settings }
        ];

      case 'doctor':
      default:
        return [
          { name: t('navOverview'), href: '/dashboard', icon: LayoutDashboard },
          { name: 'Patient Recovery App', href: '/patient', icon: HeartHandshake, badge: 'Patient View', badgeColor: 'bg-teal-100 text-teal-800 font-bold' },
          { name: t('navPatients'), href: '/patients', icon: Users, count: patients.length },
          { name: t('navEpisodes'), href: '/episodes', icon: ClipboardList, count: episodes.length },
          {
            name: t('navPlans'),
            href: '/plans',
            icon: FileHeart,
            badge: pendingPlansCount > 0 ? `${pendingPlansCount} Pending` : undefined,
            badgeColor: 'bg-amber-100 text-amber-800'
          },
          { name: t('navAppointments'), href: '/appointments', icon: Calendar, count: appointments.length },
          {
            name: t('navAlerts'),
            href: '/alerts',
            icon: AlertTriangle,
            badge: activeAlertsCount > 0 ? `${activeAlertsCount} Active` : undefined,
            badgeColor: 'bg-rose-100 text-rose-700 animate-pulse'
          },
          { name: t('navCareTeam'), href: '/care-team', icon: Stethoscope },
          { name: t('navSettings'), href: '/settings', icon: Settings }
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Official Brand Logo Header */}
        <div className="flex h-18 items-center justify-between border-b border-slate-100 dark:border-slate-800 px-5">
          <SurgiWiseLogo size="md" />
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Current Hospital Tenant Context Banner */}
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
              {t('currentOrg')}
            </span>
            <span className="inline-flex items-center rounded-full bg-emerald-50 dark:bg-emerald-950/50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              Isolated Tenant
            </span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <Building2 className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                {currentOrg.name}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {currentOrg.department}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <div className="px-3 pb-2 text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
            Menu • {currentRole.replace('_', ' ').toUpperCase()}
          </div>

          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onCloseMobile}
                className={`group flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-teal-50 dark:bg-teal-950/50 font-bold text-teal-900 dark:text-teal-200'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive
                        ? 'text-teal-600 dark:text-teal-400'
                        : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                    }`}
                  />
                  <span>{item.name}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {item.count !== undefined && !item.badge && (
                    <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                      {item.count}
                    </span>
                  )}
                  {isActive && <ChevronRight className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Authenticated User / Role Indicator & Quick Sign Out */}
        <div className="border-t border-slate-100 dark:border-slate-800 p-3">
          <div className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-800/60 p-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 font-bold text-white text-xs shadow-xs">
                {currentUser.avatarInitials || 'SW'}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                  {currentUser.name}
                </div>
                <div className="truncate text-[10px] text-teal-600 dark:text-teal-400 font-medium capitalize">
                  {currentRole.replace('_', ' ')}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              title="Sign Out of Session"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-rose-600 transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
