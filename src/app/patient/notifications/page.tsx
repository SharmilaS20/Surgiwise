'use client';

import React, { useState } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import {
  Bell,
  CheckCircle2,
  Calendar,
  Pill,
  Activity,
  HeartHandshake,
  ShieldCheck,
  Clock,
  Trash2,
  Stethoscope
} from 'lucide-react';

interface PatientNotification {
  id: string;
  type: 'medication' | 'appointment' | 'checkin' | 'caregiver' | 'clinical';
  title: string;
  description: string;
  timeAgo: string;
  isRead: boolean;
  priority?: 'normal' | 'high';
}

export default function PatientNotificationsPage() {
  const { activePatient, currentOrg, showToast } = useSurgiWise();

  const [notifications, setNotifications] = useState<PatientNotification[]>([
    {
      id: 'notif-1',
      type: 'clinical',
      title: 'Daily Symptom Log Reviewed',
      description: `${activePatient.attendingDoctorName} reviewed your Day ${activePatient.postOpDay} recovery vitals. Pain management protocol verified.`,
      timeAgo: '15 mins ago',
      isRead: false,
      priority: 'high'
    },
    {
      id: 'notif-2',
      type: 'medication',
      title: 'Afternoon Medication Due',
      description: 'Prescription reminder: Take Paracetamol 1000mg with water after lunch.',
      timeAgo: '1 hour ago',
      isRead: false,
      priority: 'normal'
    },
    {
      id: 'notif-3',
      type: 'appointment',
      title: 'Upcoming Post-Op Surgical Follow-Up',
      description: `In-person suture removal and wound review scheduled for next Tuesday at ${currentOrg.name} OPD Room 204.`,
      timeAgo: '3 hours ago',
      isRead: false,
      priority: 'high'
    },
    {
      id: 'notif-4',
      type: 'caregiver',
      title: 'Family Caregiver Synced',
      description: 'Authorized caregiver (K. Anandhi) viewed your recovery tasks checklist.',
      timeAgo: 'Yesterday',
      isRead: true,
      priority: 'normal'
    },
    {
      id: 'notif-5',
      type: 'checkin',
      title: 'Daily Mobility Task Completed',
      description: 'You completed your 30-rep bedside ankle pumps goal. Great job maintaining circulation!',
      timeAgo: 'Yesterday',
      isRead: true,
      priority: 'normal'
    }
  ]);

  const [activeFilter, setActiveFilter] = useState<'all' | 'unread' | 'medication' | 'clinical'>('all');

  const filteredNotifications = notifications.filter((n) => {
    if (activeFilter === 'unread') return !n.isRead;
    if (activeFilter === 'medication') return n.type === 'medication';
    if (activeFilter === 'clinical') return n.type === 'clinical' || n.type === 'appointment';
    return true;
  });

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast('All Notifications Marked as Read', 'Your notification feed is up to date.', 'info');
  };

  const clearAll = () => {
    setNotifications([]);
    showToast('Notifications Cleared', 'All alerts have been cleared from this device.', 'info');
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: !n.isRead } : n))
    );
  };

  const getIcon = (type: PatientNotification['type']) => {
    switch (type) {
      case 'medication':
        return <Pill className="h-5 w-5 text-amber-600" />;
      case 'appointment':
        return <Calendar className="h-5 w-5 text-teal-600" />;
      case 'clinical':
        return <Stethoscope className="h-5 w-5 text-blue-600" />;
      case 'caregiver':
        return <HeartHandshake className="h-5 w-5 text-purple-600" />;
      case 'checkin':
      default:
        return <Activity className="h-5 w-5 text-emerald-600" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Bell className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Recovery Notifications
              </h1>
              <p className="text-xs text-slate-500">
                Live alerts, clinical acknowledgments, and medication reminders from <span className="font-semibold text-slate-800">{currentOrg.name}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={markAllRead}
              className="rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
            >
              Mark All as Read
            </button>
            <button
              type="button"
              onClick={clearAll}
              className="rounded-xl border border-slate-200 hover:bg-rose-50 hover:text-rose-600 p-2 text-slate-400 transition-colors"
              title="Clear All Notifications"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: 'All Alerts' },
              { id: 'unread', label: 'Unread Only' },
              { id: 'clinical', label: 'Clinical & Visits' },
              { id: 'medication', label: 'Medications' }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                activeFilter === tab.id
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-xs">
            <CheckCircle2 className="mx-auto h-12 w-12 text-slate-300 mb-3" />
            <h3 className="text-base font-bold text-slate-900">No Notifications</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
              You are all caught up! New reminders for medication doses and clinical triage reviews will appear here.
            </p>
          </div>
        ) : (
          filteredNotifications.map((n) => (
            <div
              key={n.id}
              onClick={() => toggleRead(n.id)}
              className={`rounded-2xl border p-4.5 transition-all cursor-pointer flex items-start gap-4 ${
                n.isRead
                  ? 'bg-white border-slate-200 hover:border-slate-300'
                  : 'bg-teal-50/40 border-teal-200 hover:border-teal-300 shadow-xs'
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 shadow-xs">
                {getIcon(n.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <h3 className={`text-sm ${n.isRead ? 'font-semibold text-slate-800' : 'font-bold text-slate-950'}`}>
                      {n.title}
                    </h3>
                    {!n.isRead && (
                      <span className="h-2 w-2 rounded-full bg-teal-600" />
                    )}
                  </div>

                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{n.timeAgo}</span>
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{n.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
