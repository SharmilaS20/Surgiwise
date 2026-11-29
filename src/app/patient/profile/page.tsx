'use client';

import React, { useState } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { CaregiverPermission } from '@/types/surgiwise';
import {
  User,
  Users,
  Phone,
  Mail,
  Plus,
  X,
  CheckCircle2,
  Bell,
  HeartPulse,
  Building2,
  Edit2
} from 'lucide-react';

export default function PatientProfilePage() {
  const {
    activePatient,
    caregivers,
    addCaregiver,
    revokeCaregiver,
    updateCaregiverPermissions,
    currentOrg,
    showToast
  } = useSurgiWise();

  // Modals state
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [editingCaregiver, setEditingCaregiver] = useState<CaregiverPermission | null>(null);

  // Invite Form
  const [inviteName, setInviteName] = useState('');
  const [inviteRelationship, setInviteRelationship] = useState('Spouse');
  const [inviteEmail, setInviteEmail] = useState('');
  const [invitePhone, setInvitePhone] = useState('');
  const [invitePerms, setInvitePerms] = useState({
    viewRecoveryPlan: true,
    submitCheckins: true,
    viewAppointments: true,
    accessMedicalRecords: false
  });

  // Notification Preferences State (Interactive Demo)
  const [notifications, setNotifications] = useState({
    smsCheckin: true,
    medicationAlerts: true,
    caregiverSync: true,
    emailSummaries: false
  });

  if (!activePatient) {
    return (
      <div className="py-12 text-center text-slate-500">
        No active patient profile loaded. Please select a hospital from the top bar.
      </div>
    );
  }

  // Filter caregivers for active patient
  const patientCaregivers = caregivers.filter(c => c.patientId === activePatient.id);

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) {
      showToast('Validation Error', 'Please enter the caregiver name and email.', 'error');
      return;
    }

    addCaregiver({
      patientId: activePatient.id,
      name: inviteName.trim(),
      relationship: inviteRelationship,
      email: inviteEmail.trim(),
      phone: invitePhone.trim() || '+1 (555) 000-0000',
      permissions: invitePerms
    });

    setIsInviteModalOpen(false);
    setInviteName('');
    setInviteEmail('');
    setInvitePhone('');
  };

  const handleSaveEditedPermissions = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCaregiver) return;
    updateCaregiverPermissions(editingCaregiver.id, editingCaregiver.permissions);
    setEditingCaregiver(null);
  };

  const handleToggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => {
      const next = { ...prev, [key]: !prev[key] };
      showToast('Preferences Saved', 'Notification preferences updated.', 'success');
      return next;
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Profile Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-teal-600 text-white flex items-center justify-center text-2xl font-bold shadow-md shrink-0">
            {activePatient.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">{activePatient.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
                MRN: {activePatient.mrn}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                Post-Op Day {activePatient.postOpDay}
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-1">
              Registered Patient at <strong className="text-slate-800">{currentOrg.name}</strong> • Attending: {activePatient.attendingDoctorName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <a
            href={`tel:${activePatient.emergencyContact}`}
            className="px-4 py-2.5 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-teal-600" /> Surgical Nurse Hotline
          </a>
        </div>
      </div>

      {/* Patient Demographics & Surgical Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Demographics Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <User className="w-4 h-4 text-teal-600" />
            Patient Demographics &amp; Contact
          </h2>
          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400">Patient Age</span>
              <span className="font-semibold text-slate-700">{activePatient.age} years old</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400">Gender</span>
              <span className="font-semibold text-slate-700 capitalize">{activePatient.gender}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400">Emergency Phone</span>
              <span className="font-semibold text-slate-700">{activePatient.emergencyContact}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400">Primary Hospital Facility</span>
              <span className="font-semibold text-slate-700">{currentOrg.name}</span>
            </div>
          </div>
        </div>

        {/* Surgical Procedure Details */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-teal-600" />
            Surgical Procedure Information
          </h2>
          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400">Surgery Name</span>
              <span className="font-semibold text-slate-700">{activePatient.surgeryName}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400">Surgery Date</span>
              <span className="font-semibold text-slate-700">{activePatient.surgeryDate}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400">Hospital Discharge Date</span>
              <span className="font-semibold text-slate-700">{activePatient.dischargeDate || 'Inpatient'}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-400">Protocol Adherence Score</span>
              <span className="font-bold text-teal-700">{activePatient.adherenceScore}% (On Schedule)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Authorized Caregiver Permissions Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-teal-600" />
              Family &amp; In-Home Caregiver Permissions
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Authorize trusted family members or nurses to view your rehabilitation plan and help complete daily check-ins.
            </p>
          </div>

          <button
            onClick={() => setIsInviteModalOpen(true)}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" /> Add Caregiver
          </button>
        </div>

        {patientCaregivers.length === 0 ? (
          <div className="p-8 border border-dashed border-slate-300 rounded-2xl text-center text-slate-500 text-xs">
            No family caregivers currently authorized. Use the &quot;Add Caregiver&quot; button to delegate access.
          </div>
        ) : (
          <div className="space-y-4">
            {patientCaregivers.map(cg => (
              <div
                key={cg.id}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:border-teal-300 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-bold text-slate-900">{cg.name}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 font-medium border border-teal-200">
                      {cg.relationship}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        cg.status === 'active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {cg.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-500 flex-wrap">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-slate-400" /> {cg.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> {cg.phone}
                    </span>
                    <span className="text-slate-400">Added: {cg.addedDate}</span>
                  </div>

                  {/* Permissions Chips */}
                  <div className="pt-2 flex flex-wrap gap-1.5 text-[11px]">
                    <span
                      className={`px-2 py-0.5 rounded-md border font-medium ${
                        cg.permissions.viewRecoveryPlan
                          ? 'bg-teal-50 text-teal-800 border-teal-200'
                          : 'bg-slate-100 text-slate-400 border-slate-200 line-through'
                      }`}
                    >
                      Recovery Plan
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md border font-medium ${
                        cg.permissions.submitCheckins
                          ? 'bg-teal-50 text-teal-800 border-teal-200'
                          : 'bg-slate-100 text-slate-400 border-slate-200 line-through'
                      }`}
                    >
                      Submit Check-ins
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md border font-medium ${
                        cg.permissions.viewAppointments
                          ? 'bg-teal-50 text-teal-800 border-teal-200'
                          : 'bg-slate-100 text-slate-400 border-slate-200 line-through'
                      }`}
                    >
                      Appointments
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md border font-medium ${
                        cg.permissions.accessMedicalRecords
                          ? 'bg-teal-50 text-teal-800 border-teal-200'
                          : 'bg-slate-100 text-slate-400 border-slate-200 line-through'
                      }`}
                    >
                      Medical Records
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 self-start lg:self-auto text-xs">
                  <button
                    onClick={() => setEditingCaregiver(cg)}
                    className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 rounded-xl border border-slate-200 font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <Edit2 className="w-3 h-3 text-slate-500" /> Permissions
                  </button>

                  {cg.status === 'active' ? (
                    <button
                      onClick={() => revokeCaregiver(cg.id)}
                      className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl border border-rose-200 font-semibold transition-colors"
                    >
                      Revoke Access
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        updateCaregiverPermissions(cg.id, cg.permissions);
                        showToast('Access Restored', `Caregiver access restored for ${cg.name}.`, 'success');
                      }}
                      className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl border border-emerald-200 font-semibold transition-colors"
                    >
                      Restore Access
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Notification Preferences Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Bell className="w-4 h-4 text-teal-600" />
          Recovery Notification Preferences
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <label className="flex items-start justify-between p-4 rounded-xl border border-slate-200 bg-slate-50/50 cursor-pointer">
            <div className="space-y-0.5 pr-4">
              <span className="font-bold text-slate-900 block">Daily Symptom Check-in Reminders</span>
              <span className="text-slate-500">Receive an SMS alert every morning at 09:00 AM to log pain and temperature.</span>
            </div>
            <input
              type="checkbox"
              checked={notifications.smsCheckin}
              onChange={() => handleToggleNotification('smsCheckin')}
              className="w-4 h-4 mt-1 rounded text-teal-600 focus:ring-teal-500"
            />
          </label>

          <label className="flex items-start justify-between p-4 rounded-xl border border-slate-200 bg-slate-50/50 cursor-pointer">
            <div className="space-y-0.5 pr-4">
              <span className="font-bold text-slate-900 block">Medication Push Alerts</span>
              <span className="text-slate-500">Scheduled reminders for antibiotics and anticoagulant injections.</span>
            </div>
            <input
              type="checkbox"
              checked={notifications.medicationAlerts}
              onChange={() => handleToggleNotification('medicationAlerts')}
              className="w-4 h-4 mt-1 rounded text-teal-600 focus:ring-teal-500"
            />
          </label>

          <label className="flex items-start justify-between p-4 rounded-xl border border-slate-200 bg-slate-50/50 cursor-pointer">
            <div className="space-y-0.5 pr-4">
              <span className="font-bold text-slate-900 block">Caregiver Status Sync</span>
              <span className="text-slate-500">Notify authorized family members when daily tasks or check-ins are completed.</span>
            </div>
            <input
              type="checkbox"
              checked={notifications.caregiverSync}
              onChange={() => handleToggleNotification('caregiverSync')}
              className="w-4 h-4 mt-1 rounded text-teal-600 focus:ring-teal-500"
            />
          </label>

          <label className="flex items-start justify-between p-4 rounded-xl border border-slate-200 bg-slate-50/50 cursor-pointer">
            <div className="space-y-0.5 pr-4">
              <span className="font-bold text-slate-900 block">Doctor Consultation Email Summaries</span>
              <span className="text-slate-500">Receive a PDF summary following every telehealth or in-person consultation.</span>
            </div>
            <input
              type="checkbox"
              checked={notifications.emailSummaries}
              onChange={() => handleToggleNotification('emailSummaries')}
              className="w-4 h-4 mt-1 rounded text-teal-600 focus:ring-teal-500"
            />
          </label>
        </div>
      </div>

      {/* Institutional Care Network Notice */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex items-start gap-3.5 text-xs text-slate-600">
        <Building2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-slate-900 font-bold block mb-0.5">{currentOrg.name} Institutional Affiliation:</strong>
          Your medical records, recovery timelines, and caregiver credentials are authenticated under{' '}
          <span className="font-medium">{currentOrg.name}</span>. If you need to transfer care or modify your designated
          attending surgeon, contact the patient advocacy team at <span className="font-mono text-slate-800">{activePatient.emergencyContact}</span>.
        </div>
      </div>

      {/* Modal 1: Add Caregiver */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-base font-bold text-slate-900">Authorize Caregiver Access</h3>
                <p className="text-xs text-slate-500">Delegate recovery management to a family member or nurse</p>
              </div>
              <button
                onClick={() => setIsInviteModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleInviteSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Caregiver Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Pendelton"
                  value={inviteName}
                  onChange={e => setInviteName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Relationship *</label>
                  <select
                    value={inviteRelationship}
                    onChange={e => setInviteRelationship(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 bg-white"
                  >
                    <option value="Spouse">Spouse / Partner</option>
                    <option value="Child">Adult Child</option>
                    <option value="Parent">Parent</option>
                    <option value="Sibling">Sibling</option>
                    <option value="Home Health Nurse">Home Health Nurse</option>
                    <option value="Primary Caregiver">Primary Caregiver</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 234-5678"
                    value={invitePhone}
                    onChange={e => setInvitePhone(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="caregiver@example.com"
                  value={inviteEmail}
                  onChange={e => setInviteEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                />
              </div>

              {/* Granular Permission Toggles */}
              <div>
                <label className="block font-semibold text-slate-700 mb-2">Delegated Permissions</label>
                <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={invitePerms.viewRecoveryPlan}
                      onChange={e =>
                        setInvitePerms(p => ({ ...p, viewRecoveryPlan: e.target.checked }))
                      }
                      className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-slate-800 font-medium">View Recovery Plan &amp; Daily Schedule</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={invitePerms.submitCheckins}
                      onChange={e =>
                        setInvitePerms(p => ({ ...p, submitCheckins: e.target.checked }))
                      }
                      className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-slate-800 font-medium">Submit Daily Symptom Check-ins</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={invitePerms.viewAppointments}
                      onChange={e =>
                        setInvitePerms(p => ({ ...p, viewAppointments: e.target.checked }))
                      }
                      className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-slate-800 font-medium">View &amp; Reschedule Appointments</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={invitePerms.accessMedicalRecords}
                      onChange={e =>
                        setInvitePerms(p => ({ ...p, accessMedicalRecords: e.target.checked }))
                      }
                      className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-slate-800 font-medium">Access Clinical Medical Records</span>
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsInviteModalOpen(false)}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 flex items-center gap-1.5 shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Edit Permissions */}
      {editingCaregiver && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-base font-bold text-slate-900">Edit Caregiver Permissions</h3>
                <p className="text-xs text-slate-500">{editingCaregiver.name} ({editingCaregiver.relationship})</p>
              </div>
              <button
                onClick={() => setEditingCaregiver(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditedPermissions} className="p-6 space-y-4 text-xs">
              <p className="text-slate-600">
                Adjust the specific actions <strong className="text-slate-900">{editingCaregiver.name}</strong> is permitted to perform on your behalf:
              </p>

              <div className="space-y-2.5 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingCaregiver.permissions.viewRecoveryPlan}
                    onChange={e =>
                      setEditingCaregiver(prev =>
                        prev ? { ...prev, permissions: { ...prev.permissions, viewRecoveryPlan: e.target.checked } } : null
                      )
                    }
                    className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-slate-800 font-medium">View Recovery Plan &amp; Tasks</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingCaregiver.permissions.submitCheckins}
                    onChange={e =>
                      setEditingCaregiver(prev =>
                        prev ? { ...prev, permissions: { ...prev.permissions, submitCheckins: e.target.checked } } : null
                      )
                    }
                    className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-slate-800 font-medium">Submit Daily Symptom Check-ins</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingCaregiver.permissions.viewAppointments}
                    onChange={e =>
                      setEditingCaregiver(prev =>
                        prev ? { ...prev, permissions: { ...prev.permissions, viewAppointments: e.target.checked } } : null
                      )
                    }
                    className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-slate-800 font-medium">View &amp; Reschedule Appointments</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingCaregiver.permissions.accessMedicalRecords}
                    onChange={e =>
                      setEditingCaregiver(prev =>
                        prev ? { ...prev, permissions: { ...prev.permissions, accessMedicalRecords: e.target.checked } } : null
                      )
                    }
                    className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-slate-800 font-medium">Access Clinical Medical Records</span>
                </label>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingCaregiver(null)}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 flex items-center gap-1.5 shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
