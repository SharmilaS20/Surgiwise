'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Organization,
  TenantId,
  User,
  UserRole,
  Patient,
  CareEpisode,
  RecoveryPlan,
  Appointment,
  ClinicalAlert,
  ClinicalNote,
  CareTeamMember,
  Invitation,
  PatientActivity,
  AppSettings,
  MedicalRecord,
  CommunityPost,
  CommunityCategory,
  CaregiverPermission
} from '@/types/surgiwise';
import {
  INITIAL_ORGANIZATIONS,
  INITIAL_USERS,
  INITIAL_PATIENTS,
  INITIAL_EPISODES,
  INITIAL_PLANS,
  INITIAL_ALERTS,
  INITIAL_APPOINTMENTS,
  INITIAL_STAFF,
  INITIAL_INVITATIONS,
  INITIAL_ACTIVITIES,
  INITIAL_SETTINGS
} from '@/lib/demo-tenants-data';
import { INITIAL_MEDICAL_RECORDS } from '@/lib/medical-records-data';
import { INITIAL_COMMUNITY_POSTS } from '@/lib/community-data';
import { INITIAL_CAREGIVERS } from '@/lib/caregivers-data';
import { translations, SupportedLanguage } from '@/lib/translations';

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  type: 'success' | 'warning' | 'info' | 'error';
}

interface SurgiWiseContextType {
  // Authentication & Session
  isAuthenticated: boolean;
  currentUser: User;
  currentRole: UserRole;
  currentOrg: Organization;
  organizations: Organization[];
  login: (email: string, password?: string, role?: UserRole, orgId?: TenantId, portalType?: 'patient' | 'doctor') => boolean;
  logout: () => void;
  acceptInvitation: (code: string, name: string, email: string) => boolean;
  
  // Role & Tenant Switchers
  switchRole: (role: UserRole) => void;
  switchOrganization: (orgId: TenantId) => void;

  // Filtered Datasets (isolated to currentOrg, or all for super_admin)
  patients: Patient[];
  activePatient: Patient;
  episodes: CareEpisode[];
  plans: RecoveryPlan[];
  appointments: Appointment[];
  alerts: ClinicalAlert[];
  staff: CareTeamMember[];
  invitations: Invitation[];
  activities: PatientActivity[];
  clinicalNotes: ClinicalNote[];

  // Medical Records (isolated to active patient and tenant)
  medicalRecords: MedicalRecord[];
  allMedicalRecords: MedicalRecord[];
  addMedicalRecord: (data: Omit<MedicalRecord, 'id'>) => MedicalRecord;

  // Patient Community (Moderated)
  communityPosts: CommunityPost[];
  addCommunityPost: (title: string, content: string, category: CommunityCategory, isAnonymous?: boolean) => CommunityPost;
  addCommunityComment: (postId: string, content: string, isAnonymous?: boolean) => void;
  togglePostReaction: (postId: string, reactionType: 'helpful' | 'supportive' | 'celebrate') => void;
  reportCommunityPost: (postId: string, reason: string) => void;
  reportCommunityComment: (postId: string, commentId: string, reason: string) => void;

  // Caregivers & Family Permissions
  caregivers: CaregiverPermission[];
  allCaregivers: CaregiverPermission[];
  addCaregiver: (data: Omit<CaregiverPermission, 'id' | 'status' | 'addedDate'>) => CaregiverPermission;
  revokeCaregiver: (caregiverId: string) => void;
  updateCaregiverPermissions: (caregiverId: string, permissions: CaregiverPermission['permissions']) => void;

  // Patient Recovery Tasks & Check-ins
  patientTasks: Record<string, boolean>;
  togglePatientTask: (taskId: string) => void;
  submitPatientCheckin: (painScore: number, temperature: string, woundStatus: string, notes?: string) => void;

  // Interactive Clinical Actions
  addPatient: (data: Omit<Patient, 'id' | 'orgId' | 'status' | 'riskLevel' | 'adherenceScore' | 'painScore' | 'postOpDay'>) => Patient;
  addCareEpisode: (data: Omit<CareEpisode, 'id' | 'orgId' | 'primaryAlertCount'>) => CareEpisode;
  uploadDischargeSummary: (patientId: string, summaryText: string) => RecoveryPlan;
  approvePlan: (planId: string) => void;
  scheduleAppointment: (data: Omit<Appointment, 'id' | 'orgId' | 'status'>) => Appointment;
  rescheduleAppointment: (appointmentId: string, newDate: string, newTime: string) => void;
  cancelAppointment: (appointmentId: string) => void;
  acknowledgeAlert: (alertId: string) => void;
  resolveAlert: (alertId: string) => void;
  addClinicalNote: (patientId: string, content: string, category?: ClinicalNote['category']) => void;
  sendInvitation: (email: string, name: string, role: UserRole) => Invitation;
  contactPatient: (patientId: string, method: 'phone' | 'sms' | 'portal', message?: string) => void;

  // Settings & Localization
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  updateOrgProfile: (orgId: TenantId, profile: Partial<AppSettings['orgProfiles'][TenantId]>) => void;
  t: (key: keyof typeof translations['en']) => string;
  language: SupportedLanguage;

  // Feedback Notifications
  toasts: ToastMessage[];
  showToast: (title: string, message?: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const SurgiWiseContext = createContext<SurgiWiseContextType | null>(null);

const STORAGE_KEY = 'surgiwise_demo_state_v5';

export function SurgiWiseProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  // State initialized with defaults
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [currentOrgId, setCurrentOrgId] = useState<TenantId>('sv-hospital');
  const [currentRole, setCurrentRole] = useState<UserRole>('doctor');
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0]);
  
  const [organizations, setOrganizations] = useState<Organization[]>(INITIAL_ORGANIZATIONS);
  const [allPatients, setAllPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [allEpisodes, setAllEpisodes] = useState<CareEpisode[]>(INITIAL_EPISODES);
  const [allPlans, setAllPlans] = useState<RecoveryPlan[]>(INITIAL_PLANS);
  const [allAppointments, setAllAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [allAlerts, setAllAlerts] = useState<ClinicalAlert[]>(INITIAL_ALERTS);
  const [allStaff, setAllStaff] = useState<CareTeamMember[]>(INITIAL_STAFF);
  const [allInvitations, setAllInvitations] = useState<Invitation[]>(INITIAL_INVITATIONS);
  const [allActivities, setAllActivities] = useState<PatientActivity[]>(INITIAL_ACTIVITIES);
  const [allNotes, setAllNotes] = useState<ClinicalNote[]>([]);
  const [allMedicalRecords, setAllMedicalRecords] = useState<MedicalRecord[]>(INITIAL_MEDICAL_RECORDS);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(INITIAL_COMMUNITY_POSTS);
  const [allCaregivers, setAllCaregivers] = useState<CaregiverPermission[]>(INITIAL_CAREGIVERS);
  const [patientTasks, setPatientTasks] = useState<Record<string, boolean>>({
    'task-med-morning': true,
    'task-ice-elevate': true,
    'task-ankle-pumps': false,
    'task-temp-log': true,
    'task-dressing-check': false
  });
  const [settings, setSettings] = useState<AppSettings>({
    ...INITIAL_SETTINGS,
    appearance: {
      ...INITIAL_SETTINGS.appearance,
      theme: 'light'
    }
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load persisted demo state on mount safely
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        queueMicrotask(() => {
          if (parsed.currentOrgId) setCurrentOrgId(parsed.currentOrgId);
          if (parsed.currentRole) setCurrentRole(parsed.currentRole);
          if (parsed.currentUser) setCurrentUser(parsed.currentUser);
          if (parsed.isAuthenticated !== undefined) setIsAuthenticated(parsed.isAuthenticated);
          if (parsed.allPatients) setAllPatients(parsed.allPatients);
          if (parsed.allEpisodes) setAllEpisodes(parsed.allEpisodes);
          if (parsed.allPlans) setAllPlans(parsed.allPlans);
          if (parsed.allAppointments) setAllAppointments(parsed.allAppointments);
          if (parsed.allAlerts) setAllAlerts(parsed.allAlerts);
          if (parsed.allStaff) setAllStaff(parsed.allStaff);
          if (parsed.allInvitations) setAllInvitations(parsed.allInvitations);
          if (parsed.allActivities) setAllActivities(parsed.allActivities);
          if (parsed.allNotes) setAllNotes(parsed.allNotes);
          if (parsed.allMedicalRecords) setAllMedicalRecords(parsed.allMedicalRecords);
          if (parsed.communityPosts) setCommunityPosts(parsed.communityPosts);
          if (parsed.allCaregivers) setAllCaregivers(parsed.allCaregivers);
          if (parsed.patientTasks) setPatientTasks(parsed.patientTasks);
          if (parsed.settings) {
            setSettings({
              ...parsed.settings,
              appearance: {
                ...parsed.settings.appearance,
                theme: 'light' // Permanent Light Theme
              }
            });
          }
        });
      }
    } catch {
      // Fallback
    }
  }, []);

  // Save to localStorage on state changes
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentOrgId,
          currentRole,
          currentUser,
          isAuthenticated,
          allPatients,
          allEpisodes,
          allPlans,
          allAppointments,
          allAlerts,
          allStaff,
          allInvitations,
          allActivities,
          allNotes,
          allMedicalRecords,
          communityPosts,
          allCaregivers,
          patientTasks,
          settings: {
            ...settings,
            appearance: {
              ...settings.appearance,
              theme: 'light'
            }
          }
        })
      );
    } catch {
      // Storage error handling
    }
  }, [
    currentOrgId,
    currentRole,
    currentUser,
    isAuthenticated,
    allPatients,
    allEpisodes,
    allPlans,
    allAppointments,
    allAlerts,
    allStaff,
    allInvitations,
    allActivities,
    allNotes,
    allMedicalRecords,
    communityPosts,
    allCaregivers,
    patientTasks,
    settings
  ]);

  // Permanently enforce light mode globally
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark');

    if (settings.appearance.fontSize === 'large') {
      root.classList.add('font-large-active');
    } else {
      root.classList.remove('font-large-active');
    }
  }, [settings.appearance.fontSize]);

  // Show Toast Helper
  const showToast = useCallback((title: string, message?: string, type: ToastMessage['type'] = 'success') => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Translation helper
  const t = useCallback(
    (key: keyof typeof translations['en']): string => {
      const lang = settings.language;
      return translations[lang]?.[key] || translations['en'][key] || key;
    },
    [settings.language]
  );

  // Active Organization Resolution
  const currentOrg = organizations.find((o) => o.id === currentOrgId) || organizations[0];

  // Multi-tenant strict filtering
  // If super_admin, they can review all records or scoped by tenant; by default filter to currentOrg
  const patients = allPatients.filter((p) => p.orgId === currentOrgId);
  const episodes = allEpisodes.filter((e) => e.orgId === currentOrgId);
  const plans = allPlans.filter((p) => p.orgId === currentOrgId);
  const appointments = allAppointments.filter((a) => a.orgId === currentOrgId);
  const alerts = allAlerts.filter((a) => a.orgId === currentOrgId);
  const staff = allStaff.filter((s) => s.orgId === currentOrgId);
  const invitations = allInvitations.filter((i) => i.orgId === currentOrgId);
  const activities = allActivities.filter((a) => a.orgId === currentOrgId);
  const clinicalNotes = allNotes.filter((n) => n.orgId === currentOrgId);

  // Active Patient Resolution (Scoped strictly to current tenant)
  const activePatient: Patient =
    allPatients.find(
      (p) =>
        p.orgId === currentOrgId &&
        (p.email.toLowerCase() === currentUser.email.toLowerCase() ||
          p.name.toLowerCase() === currentUser.name.toLowerCase() ||
          (currentUser.linkedPatientId && p.id === currentUser.linkedPatientId))
    ) ||
    allPatients.find((p) => p.orgId === currentOrgId) ||
    allPatients[0];

  // Medical Records isolated strictly to currentOrg and activePatient
  const medicalRecords = allMedicalRecords.filter(
    (m) =>
      m.orgId === currentOrgId &&
      (m.patientId === activePatient.id || m.patientName.toLowerCase() === activePatient.name.toLowerCase())
  );

  // Caregivers isolated to activePatient
  const caregivers = allCaregivers.filter((c) => c.patientId === activePatient.id);

  // Switch Organization
  // Switch Organization with strict Role-Based Access Control
  const switchOrganization = useCallback(
    (orgId: TenantId) => {
      // 1. Strict Patient & Caregiver Isolation: NEVER allowed to switch organizations
      if (currentRole === 'patient') {
        showToast(
          'Security Violation: Action Prohibited',
          'Patients belong strictly to the hospital issuing their care episode. Hospital switching is disabled.',
          'error'
        );
        return;
      }
      if (currentRole === 'caregiver') {
        showToast(
          'Security Violation: Action Prohibited',
          'Caregivers are restricted to their authorized patient and associated hospital facility.',
          'error'
        );
        return;
      }

      // 2. Clinicians (Doctors, Nurses, Care Coordinators, Therapists): assigned hospital only
      if (currentRole === 'doctor' || currentRole === 'therapist') {
        if (currentUser.orgId && currentUser.orgId !== orgId) {
          showToast(
            'Institutional Boundary Restriction',
            'Clinicians cannot switch hospitals. You are only authorized to access records within your assigned hospital.',
            'error'
          );
          return;
        }
      }

      // 3. Hospital Admin: Can only access their assigned hospital (unless Super Admin)
      if (currentRole === 'hospital_admin') {
        if (currentUser.orgId && currentUser.orgId !== orgId) {
          showToast(
            'Institutional Boundary Restriction',
            'Hospital Administrators are restricted to their assigned facility.',
            'error'
          );
          return;
        }
      }

      // 4. Super Admin (or authorized switch within permissions)
      setCurrentOrgId(orgId);
      const targetOrg = organizations.find((o) => o.id === orgId);
      
      // Also adjust currentUser to appropriate user in that org
      const appropriateUser = INITIAL_USERS.find((u) => u.orgId === orgId && u.role === currentRole) || {
        ...currentUser,
        orgId
      };
      setCurrentUser(appropriateUser);

      showToast(
        `Hospital Context Switched`,
        `Now displaying isolated records for ${targetOrg?.name || orgId}.`,
        'info'
      );
    },
    [currentRole, currentUser, organizations, showToast]
  );

  // Switch Role
  const switchRole = useCallback(
    (role: UserRole) => {
      setCurrentRole(role);
      let sampleUser = INITIAL_USERS.find((u) => u.orgId === currentOrgId && u.role === role);
      if (!sampleUser) {
        sampleUser = INITIAL_USERS.find((u) => u.role === role);
      }
      if (sampleUser) {
        if (role === 'patient' || role === 'caregiver') {
          setCurrentOrgId(sampleUser.orgId);
          setCurrentUser({ ...sampleUser });
        } else {
          setCurrentUser({ ...sampleUser, orgId: currentOrgId });
        }
      } else {
        setCurrentUser((prev) => ({ ...prev, role }));
      }

      const roleLabels: Record<UserRole, string> = {
        doctor: 'Doctor / Surgeon',
        hospital_admin: 'Hospital Administrator',
        patient: 'Patient (Self-Recovery Portal)',
        caregiver: 'Authorized Caregiver',
        therapist: 'Rehab Physical Therapist',
        super_admin: 'Platform Super Admin'
      };

      showToast(`Active Role: ${roleLabels[role]}`, `Interface updated with ${role} permissions and views.`, 'info');
    },
    [currentOrgId, showToast]
  );

  // Authentication: Sign In
  const login = useCallback(
    (
      email: string,
      password?: string,
      role?: UserRole,
      orgId?: TenantId,
      portalType?: 'patient' | 'doctor'
    ): boolean => {
      const cleanEmail = email.trim().toLowerCase();
      const matchedUser = INITIAL_USERS.find(
        (u) => u.email.toLowerCase() === cleanEmail
      );

      // Portal Validation & Strict Separation:
      if (portalType === 'patient') {
        // Patient Portal ONLY accepts patient or caregiver accounts
        if (matchedUser && matchedUser.role !== 'patient' && matchedUser.role !== 'caregiver') {
          showToast(
            'Portal Access Restricted',
            'Healthcare professional accounts cannot sign in through the Patient Portal. Please use the Doctor Portal.',
            'error'
          );
          return false;
        }
      } else if (portalType === 'doctor') {
        // Doctor Portal ONLY accepts authorized clinical or hospital staff
        if (matchedUser && (matchedUser.role === 'patient' || matchedUser.role === 'caregiver')) {
          showToast(
            'Portal Access Restricted',
            'Patient accounts cannot sign in through the Doctor Portal. Please use the Patient Portal.',
            'error'
          );
          return false;
        }
      }

      const selectedOrgId = matchedUser?.orgId || orgId || currentOrgId;
      
      const userToSet: User = matchedUser
        ? { ...matchedUser }
        : {
            id: 'usr-custom-' + Date.now(),
            name: email.split('@')[0],
            email,
            role: role || (portalType === 'patient' ? 'patient' : 'doctor'),
            orgId: selectedOrgId,
            title: portalType === 'patient' ? 'Patient' : 'Medical Professional',
            avatarInitials: email.substring(0, 2).toUpperCase()
          };

      setIsAuthenticated(true);
      setCurrentUser(userToSet);
      setCurrentRole(userToSet.role);
      setCurrentOrgId(userToSet.orgId);
      
      const targetOrg = organizations.find((o) => o.id === userToSet.orgId) || currentOrg;
      showToast(`Signed In as ${userToSet.name}`, `Welcome to ${targetOrg.name}.`, 'success');
      if (userToSet.role === 'patient' || userToSet.role === 'caregiver') {
        router.push('/patient');
      } else {
        router.push('/dashboard');
      }
      return true;
    },
    [currentOrgId, currentOrg, organizations, router, showToast]
  );

  // Authentication: Logout
  const logout = useCallback(() => {
    setIsAuthenticated(false);
    showToast('Signed Out', 'You have been safely signed out of the demo session.', 'info');
    router.push('/login');
  }, [router, showToast]);

  // Authentication: Accept Invitation
  const acceptInvitation = useCallback(
    (code: string, name: string, email: string): boolean => {
      const inv = allInvitations.find((i) => i.code === code) || {
        id: 'inv-' + Date.now(),
        orgId: currentOrgId,
        orgName: currentOrg.name,
        code,
        email,
        name,
        role: 'patient' as UserRole,
        invitedBy: 'Hospital Onboarding Team',
        createdAt: new Date().toISOString(),
        status: 'pending' as const
      };

      const newUser: User = {
        id: 'usr-inv-' + Date.now(),
        name,
        email,
        role: inv.role,
        orgId: inv.orgId,
        title: inv.role === 'patient' ? 'Post-Op Patient' : 'Clinical Team Member',
        avatarInitials: name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()
      };

      // Mark invitation as accepted
      setAllInvitations((prev) =>
        prev.map((i) => (i.code === code ? { ...i, status: 'accepted' as const } : i))
      );

      setIsAuthenticated(true);
      setCurrentUser(newUser);
      setCurrentRole(newUser.role);
      setCurrentOrgId(inv.orgId);

      showToast(
        'Invitation Accepted!',
        `Account activated for ${inv.orgName} as ${inv.role}. Welcome to SurgiWise!`,
        'success'
      );
      router.push('/');
      return true;
    },
    [allInvitations, currentOrgId, currentOrg.name, router, showToast]
  );

  // Actions: Enroll Patient
  const addPatient = useCallback(
    (data: Omit<Patient, 'id' | 'orgId' | 'status' | 'riskLevel' | 'adherenceScore' | 'painScore' | 'postOpDay'>): Patient => {
      const newId = `pat-${Date.now().toString(36)}`;
      const newPatient: Patient = {
        ...data,
        id: newId,
        orgId: currentOrgId,
        status: 'active',
        riskLevel: 'low',
        adherenceScore: 100,
        painScore: 3,
        postOpDay: 0
      };

      setAllPatients((prev) => [newPatient, ...prev]);

      // Automatically create an initial episode for this patient
      const newEpisode: CareEpisode = {
        id: `epi-${Date.now().toString(36)}`,
        orgId: currentOrgId,
        patientId: newId,
        patientName: newPatient.name,
        mrn: newPatient.mrn,
        procedureName: newPatient.surgeryName,
        surgeryDate: newPatient.surgeryDate,
        dischargeDate: newPatient.dischargeDate || newPatient.surgeryDate,
        status: 'active_recovery',
        attendingDoctorName: newPatient.attendingDoctorName,
        adherenceScore: 100,
        primaryAlertCount: 0,
        currentPhase: 'Immediate Post-Op Monitoring (Days 1–7)'
      };
      setAllEpisodes((prev) => [newEpisode, ...prev]);

      // Log activity
      const newActivity: PatientActivity = {
        id: `act-${Date.now()}`,
        orgId: currentOrgId,
        patientName: newPatient.name,
        surgeryName: newPatient.surgeryName,
        postOpDay: 0,
        activityType: 'discharge_uploaded',
        description: `Enrolled new patient with procedure: ${newPatient.surgeryName}.`,
        status: 'normal',
        timeAgo: 'Just now'
      };
      setAllActivities((prev) => [newActivity, ...prev]);

      showToast('Patient Enrolled Successfully', `${newPatient.name} (${newPatient.mrn}) added to ${currentOrg.name}.`, 'success');
      return newPatient;
    },
    [currentOrgId, currentOrg.name, showToast]
  );

  // Actions: Create Care Episode
  const addCareEpisode = useCallback(
    (data: Omit<CareEpisode, 'id' | 'orgId' | 'primaryAlertCount'>): CareEpisode => {
      const newEpisode: CareEpisode = {
        ...data,
        id: `epi-${Date.now().toString(36)}`,
        orgId: currentOrgId,
        primaryAlertCount: 0
      };

      setAllEpisodes((prev) => [newEpisode, ...prev]);
      showToast('Care Episode Created', `${newEpisode.procedureName} registered for ${newEpisode.patientName}.`, 'success');
      return newEpisode;
    },
    [currentOrgId, showToast]
  );

  // Actions: Upload & AI Parse Discharge Summary
  const uploadDischargeSummary = useCallback(
    (patientId: string, summaryText: string): RecoveryPlan => {
      const patient = allPatients.find((p) => p.id === patientId) || allPatients[0];
      
      const newPlan: RecoveryPlan = {
        id: `plan-${Date.now().toString(36)}`,
        orgId: currentOrgId,
        patientId: patient?.id || 'pat-demo',
        patientName: patient?.name || 'Demo Patient',
        procedure: patient?.surgeryName || 'Surgical Procedure',
        version: 1,
        status: 'draft',
        createdAt: new Date().toISOString().split('T')[0],
        medications: [
          { name: 'Cefalexin Antibiotic', dosage: '500mg', frequency: 'Three times daily with meals', instructions: 'Finish full 7-day course' },
          { name: 'Enoxaparin (Lovenox)', dosage: '40mg', frequency: 'Once daily subcutaneous injection', instructions: 'Inject in abdomen at 9:00 AM' },
          { name: 'Paracetamol', dosage: '1000mg', frequency: 'Every 6 hours as needed', instructions: 'Max 4000mg in 24 hours' }
        ],
        restrictions: [
          'No submerging wound in water or soaking in bathtub',
          'Weight bearing as tolerated with bilateral crutches or walker',
          'Report any calf redness, chest tightness or fever over 38.5°C'
        ],
        warningSigns: [
          'Fever > 38.5°C or shaking chills',
          'Increasing wound drainage or purulent exudate',
          'Calf pain or asymmetric leg swelling'
        ],
        dailyMilestones: [
          { day: 1, task: 'Bedside ankle pumps 30 reps per waking hour' },
          { day: 3, task: 'Complete 50-meter ambulation with assistance' },
          { day: 7, task: 'Incision self-inspection and upload photo' }
        ]
      };

      setAllPlans((prev) => [newPlan, ...prev]);

      // Automatically generate a corresponding MedicalRecord for the Patient Portal
      const newRecord: MedicalRecord = {
        id: `rec-ext-${Date.now().toString(36)}`,
        orgId: currentOrgId,
        patientId: patient?.id || 'pat-demo',
        patientName: patient?.name || 'Demo Patient',
        title: `Clinical Discharge Record — ${newPlan.procedure}`,
        category: 'discharge_summary',
        date: new Date().toISOString().split('T')[0],
        issuingHospital: currentOrg.name,
        doctorName: patient?.attendingDoctorName || 'Attending Surgeon',
        isUploaded: true,
        fileType: 'pdf',
        fileSize: '348 KB',
        summary: summaryText.length > 180 ? summaryText.substring(0, 180) + '...' : summaryText,
        contentDetails: {
          diagnosis: patient?.diagnosis,
          procedure: newPlan.procedure,
          medications: newPlan.medications.map((m) => `${m.name} ${m.dosage} (${m.frequency})`),
          notes: summaryText
        }
      };
      setAllMedicalRecords((prev) => [newRecord, ...prev]);

      // Add activity
      setAllActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          orgId: currentOrgId,
          patientName: newPlan.patientName,
          surgeryName: newPlan.procedure,
          postOpDay: 1,
          activityType: 'discharge_uploaded',
          description: `Discharge summary uploaded. AI parsed 3 medications, 3 precautions and generated Draft Recovery Plan v1.`,
          status: 'normal',
          timeAgo: 'Just now'
        },
        ...prev
      ]);

      showToast(
        'Discharge Summary Parsed by AI',
        `Draft Recovery Plan generated for ${newPlan.patientName}. Awaiting attending doctor sign-off.`,
        'success'
      );
      return newPlan;
    },
    [allPatients, currentOrgId, currentOrg.name, showToast]
  );

  // Actions: Approve Recovery Plan (Gated to Attending Doctor)
  const approvePlan = useCallback(
    (planId: string) => {
      setAllPlans((prev) =>
        prev.map((plan) =>
          plan.id === planId
            ? {
                ...plan,
                status: 'approved' as const,
                approvedBy: currentUser.name,
                approvedAt: new Date().toLocaleString()
              }
            : plan
        )
      );

      const plan = allPlans.find((p) => p.id === planId);
      if (plan) {
        setAllActivities((prev) => [
          {
            id: `act-${Date.now()}`,
            orgId: currentOrgId,
            patientName: plan.patientName,
            surgeryName: plan.procedure,
            postOpDay: 2,
            activityType: 'plan_approved',
            description: `${currentUser.name} officially approved and published Recovery Plan v${plan.version}.`,
            status: 'normal',
            timeAgo: 'Just now'
          },
          ...prev
        ]);
      }

      showToast(
        'Recovery Plan Approved',
        `Plan is now locked, active, and accessible to the patient and their care team.`,
        'success'
      );
    },
    [allPlans, currentUser.name, currentOrgId, showToast]
  );

  // Actions: Schedule Appointment
  const scheduleAppointment = useCallback(
    (data: Omit<Appointment, 'id' | 'orgId' | 'status'>): Appointment => {
      const newAppt: Appointment = {
        ...data,
        id: `apt-${Date.now().toString(36)}`,
        orgId: currentOrgId,
        status: 'confirmed'
      };

      setAllAppointments((prev) => [newAppt, ...prev]);
      showToast('Appointment Scheduled', `${newAppt.type} booked for ${newAppt.patientName} on ${newAppt.date} at ${newAppt.time}.`, 'success');
      return newAppt;
    },
    [currentOrgId, showToast]
  );

  // Actions: Reschedule Appointment
  const rescheduleAppointment = useCallback(
    (appointmentId: string, newDate: string, newTime: string) => {
      setAllAppointments((prev) =>
        prev.map((apt) =>
          apt.id === appointmentId
            ? { ...apt, date: newDate, time: newTime, status: 'rescheduled' as const }
            : apt
        )
      );
      showToast('Appointment Rescheduled', `Updated to ${newDate} at ${newTime}. Notification sent to patient.`, 'info');
    },
    [showToast]
  );

  // Actions: Cancel Appointment
  const cancelAppointment = useCallback(
    (appointmentId: string) => {
      setAllAppointments((prev) =>
        prev.map((apt) =>
          apt.id === appointmentId ? { ...apt, status: 'cancelled' as const } : apt
        )
      );
      showToast('Appointment Cancelled', 'The visit has been marked cancelled.', 'warning');
    },
    [showToast]
  );

  // Actions: Acknowledge Clinical Alert
  const acknowledgeAlert = useCallback(
    (alertId: string) => {
      setAllAlerts((prev) =>
        prev.map((alt) =>
          alt.id === alertId
            ? {
                ...alt,
                status: 'acknowledged' as const,
                acknowledgedBy: currentUser.name,
                acknowledgedAt: new Date().toLocaleTimeString()
              }
            : alt
        )
      );

      const alt = allAlerts.find((a) => a.id === alertId);
      if (alt) {
        setAllActivities((prev) => [
          {
            id: `act-${Date.now()}`,
            orgId: currentOrgId,
            patientName: alt.patientName,
            surgeryName: alt.surgeryName,
            postOpDay: 3,
            activityType: 'alert_triaged',
            description: `${currentUser.name} acknowledged alert: ${alt.alertType}. Clinical triage initiated.`,
            status: 'attention',
            timeAgo: 'Just now'
          },
          ...prev
        ]);
      }

      showToast('Alert Acknowledged', 'Attending clinician assigned. Patient flagged for follow-up.', 'info');
    },
    [allAlerts, currentUser.name, currentOrgId, showToast]
  );

  // Actions: Resolve Clinical Alert
  const resolveAlert = useCallback(
    (alertId: string) => {
      setAllAlerts((prev) =>
        prev.map((alt) =>
          alt.id === alertId
            ? {
                ...alt,
                status: 'resolved' as const
              }
            : alt
        )
      );
      showToast('Alert Resolved', 'Clinical alert has been reviewed and closed.', 'success');
    },
    [showToast]
  );

  // Actions: Add Clinical Note
  const addClinicalNote = useCallback(
    (patientId: string, content: string, category: ClinicalNote['category'] = 'General') => {
      const patient = allPatients.find((p) => p.id === patientId) || allPatients[0];
      const newNote: ClinicalNote = {
        id: `note-${Date.now()}`,
        orgId: currentOrgId,
        patientId,
        patientName: patient?.name || 'Patient',
        author: currentUser.name,
        authorRole: currentUser.title,
        timestamp: new Date().toLocaleString(),
        content,
        category
      };

      setAllNotes((prev) => [newNote, ...prev]);
      showToast('Clinical Note Saved', `Saved to medical record by ${currentUser.name}.`, 'success');
    },
    [allPatients, currentOrgId, currentUser.name, currentUser.title, showToast]
  );

  // Actions: Send Hospital Invitation
  const sendInvitation = useCallback(
    (email: string, name: string, role: UserRole): Invitation => {
      const code = `SW-${currentOrgId.toUpperCase().slice(0, 3)}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newInv: Invitation = {
        id: `inv-${Date.now()}`,
        orgId: currentOrgId,
        orgName: currentOrg.name,
        code,
        email,
        name,
        role,
        invitedBy: `${currentUser.name} (${currentRole})`,
        createdAt: new Date().toISOString().split('T')[0],
        status: 'pending'
      };

      setAllInvitations((prev) => [newInv, ...prev]);
      showToast('Invitation Dispatched', `Invite code ${code} sent to ${email} for role: ${role}.`, 'success');
      return newInv;
    },
    [currentOrgId, currentOrg.name, currentUser.name, currentRole, showToast]
  );

  // Actions: Contact Patient (Simulated Telephone / SMS)
  const contactPatient = useCallback(
    (patientId: string, method: 'phone' | 'sms' | 'portal', message?: string) => {
      const patient = allPatients.find((p) => p.id === patientId) || allPatients[0];
      const methodLabels = {
        phone: 'Telephone Call initiated to ' + patient.phone,
        sms: 'SMS Alert dispatched to ' + patient.phone,
        portal: 'Secure In-App Notification sent'
      };

      setAllActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          orgId: currentOrgId,
          patientName: patient.name,
          surgeryName: patient.surgeryName,
          postOpDay: patient.postOpDay,
          activityType: 'alert_triaged',
          description: `${currentUser.name} contacted patient via ${method.toUpperCase()}: ${message || 'Follow-up regarding post-op check-in.'}`,
          status: 'normal',
          timeAgo: 'Just now'
        },
        ...prev
      ]);

      showToast(`Contact Dispatched: ${patient.name}`, methodLabels[method], 'info');
    },
    [allPatients, currentOrgId, currentUser.name, showToast]
  );

  // Settings: Update Application Settings
  const updateSettings = useCallback(
    (newSettings: Partial<AppSettings>) => {
      setSettings((prev) => ({
        ...prev,
        ...newSettings,
        appearance: { ...prev.appearance, ...(newSettings.appearance || {}) },
        notifications: { ...prev.notifications, ...(newSettings.notifications || {}) }
      }));
      showToast('Preferences Saved', 'Your appearance, language, and notification settings have been updated.', 'success');
    },
    [showToast]
  );

  // Settings: Update Organization Profile
  const updateOrgProfile = useCallback(
    (orgId: TenantId, profile: Partial<AppSettings['orgProfiles'][TenantId]>) => {
      setSettings((prev) => ({
        ...prev,
        orgProfiles: {
          ...prev.orgProfiles,
          [orgId]: {
            ...prev.orgProfiles[orgId],
            ...profile
          }
        }
      }));

      // Also update the organization name in the organizations list if changed
      if (profile.name) {
        setOrganizations((prev) =>
          prev.map((org) => (org.id === orgId ? { ...org, name: profile.name as string } : org))
        );
      }

      showToast('Hospital Profile Updated', `Institutional settings for ${orgId} saved successfully.`, 'success');
    },
    [showToast]
  );

  // Medical Record Upload Action
  const addMedicalRecord = useCallback(
    (data: Omit<MedicalRecord, 'id'>): MedicalRecord => {
      const newRec: MedicalRecord = {
        ...data,
        id: `rec-usr-${Date.now().toString(36)}`,
        isUploaded: true
      };
      setAllMedicalRecords((prev) => [newRec, ...prev]);
      showToast('Document Uploaded', `Record "${newRec.title}" has been saved to your clinical file.`, 'success');
      return newRec;
    },
    [showToast]
  );

  // Patient Community Actions
  const addCommunityPost = useCallback(
    (title: string, content: string, category: CommunityCategory, isAnonymous: boolean = false): CommunityPost => {
      const isClinician = currentRole === 'doctor' || currentRole === 'therapist';
      const newPost: CommunityPost = {
        id: `post-${Date.now().toString(36)}`,
        orgId: currentOrgId,
        title,
        content,
        category,
        authorName: isAnonymous ? 'Anonymous Patient' : (currentUser.name || 'Arthur P.'),
        isAnonymous,
        authorRole: isClinician ? 'clinician' : 'patient',
        isVerifiedClinician: isClinician,
        clinicianTitle: currentRole === 'doctor' ? 'Attending Surgeon, MD' : currentRole === 'therapist' ? 'Physical Therapist, PT' : undefined,
        timeAgo: 'Just now',
        reactions: { helpful: 1, supportive: 0, celebrate: 0 },
        userReactions: { helpful: true },
        comments: [],
        moderationStatus: 'approved'
      };
      setCommunityPosts((prev) => [newPost, ...prev]);
      showToast(
        'Post Submitted & Approved',
        'Thank you for contributing to the patient recovery community! Your post is live and moderated.',
        'success'
      );
      return newPost;
    },
    [currentUser.name, currentRole, currentOrgId, showToast]
  );

  const addCommunityComment = useCallback(
    (postId: string, content: string, isAnonymous: boolean = false) => {
      const isClinician = currentRole === 'doctor' || currentRole === 'therapist';
      const newComment = {
        id: `comm-${Date.now().toString(36)}`,
        authorName: isAnonymous ? 'Anonymous Member' : (currentUser.name || 'Community Member'),
        isAnonymous,
        authorRole: (isClinician ? 'clinician' : 'patient') as 'patient' | 'caregiver' | 'clinician',
        isVerifiedClinician: isClinician,
        clinicianTitle: isClinician ? (currentRole === 'doctor' ? 'Verified Attending Surgeon' : 'Verified Physical Therapist') : undefined,
        timeAgo: 'Just now',
        content,
        likesCount: 0,
        userLiked: false
      };
      setCommunityPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p))
      );
      showToast('Comment Posted', 'Your reply has been added to the discussion.', 'success');
    },
    [currentUser.name, currentRole, showToast]
  );

  const togglePostReaction = useCallback(
    (postId: string, reactionType: 'helpful' | 'supportive' | 'celebrate') => {
      setCommunityPosts((prev) =>
        prev.map((post) => {
          if (post.id !== postId) return post;
          const currentlyActive = post.userReactions[reactionType];
          const newCount = currentlyActive
            ? Math.max(0, post.reactions[reactionType] - 1)
            : post.reactions[reactionType] + 1;
          return {
            ...post,
            reactions: {
              ...post.reactions,
              [reactionType]: newCount
            },
            userReactions: {
              ...post.userReactions,
              [reactionType]: !currentlyActive
            }
          };
        })
      );
    },
    []
  );

  const reportCommunityPost = useCallback(
    (postId: string, reason: string) => {
      setCommunityPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, isReported: true, reportReason: reason } : p))
      );
      showToast(
        'Post Reported',
        'Thank you for keeping our community safe. Our clinical moderator team has been alerted.',
        'info'
      );
    },
    [showToast]
  );

  const reportCommunityComment = useCallback(
    (postId: string, commentId: string, reason: string) => {
      setCommunityPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          return {
            ...p,
            comments: p.comments.map((c) =>
              c.id === commentId ? { ...c, isReported: true } : c
            )
          };
        })
      );
      showToast('Comment Reported', `Comment flagged (${reason}). Thank you for safeguarding our community.`, 'info');
    },
    [showToast]
  );

  // Caregiver Permissions Actions
  const addCaregiver = useCallback(
    (data: Omit<CaregiverPermission, 'id' | 'status' | 'addedDate'>): CaregiverPermission => {
      const newCg: CaregiverPermission = {
        ...data,
        id: `cg-${Date.now().toString(36)}`,
        status: 'active',
        addedDate: new Date().toISOString().split('T')[0]
      };
      setAllCaregivers((prev) => [newCg, ...prev]);
      showToast('Caregiver Added', `${newCg.name} (${newCg.relationship}) has been granted recovery access.`, 'success');
      return newCg;
    },
    [showToast]
  );

  const revokeCaregiver = useCallback(
    (caregiverId: string) => {
      setAllCaregivers((prev) =>
        prev.map((c) => (c.id === caregiverId ? { ...c, status: 'revoked' as const } : c))
      );
      showToast('Permission Revoked', 'Caregiver access has been suspended.', 'info');
    },
    [showToast]
  );

  const updateCaregiverPermissions = useCallback(
    (caregiverId: string, permissions: CaregiverPermission['permissions']) => {
      setAllCaregivers((prev) =>
        prev.map((c) => (c.id === caregiverId ? { ...c, permissions } : c))
      );
      showToast('Permissions Updated', 'Caregiver delegation settings updated.', 'success');
    },
    [showToast]
  );

  // Daily Tasks & Check-ins
  const togglePatientTask = useCallback(
    (taskId: string) => {
      setPatientTasks((prev) => {
        const next = !prev[taskId];
        showToast(
          next ? 'Recovery Task Completed' : 'Task Marked Incomplete',
          'Your adherence progress is recorded.',
          'info'
        );
        return { ...prev, [taskId]: next };
      });
    },
    [showToast]
  );

  const submitPatientCheckin = useCallback(
    (painScore: number, temperature: string, woundStatus: string, notes?: string) => {
      setAllPatients((prev) =>
        prev.map((p) => (p.id === activePatient.id ? { ...p, painScore } : p))
      );

      const tempNum = parseFloat(temperature);
      if (painScore >= 7 || tempNum >= 38.5) {
        const newAlert: ClinicalAlert = {
          id: `alt-pt-${Date.now()}`,
          orgId: currentOrgId,
          patientId: activePatient.id,
          patientName: activePatient.name,
          patientIdentifier: activePatient.mrn,
          surgeryName: activePatient.surgeryName,
          severity: painScore >= 8 || tempNum >= 38.5 ? 'red' : 'amber',
          alertType: painScore >= 7 ? 'Acute Pain Threshold Flare' : 'Post-Op Fever Spiked (>38.5°C)',
          triggerDetail: `Patient reported pain score of ${painScore}/10, temp ${temperature}°C. Wound status: ${woundStatus}. Note: ${notes || 'None'}`,
          timestamp: 'Just now',
          status: 'active'
        };
        setAllAlerts((prev) => [newAlert, ...prev]);
        showToast(
          'Clinical Escalation Alerted',
          `Reported pain (${painScore}/10) or temp (${temperature}°C) flagged for attending surgical review.`,
          'warning'
        );
      } else {
        showToast(
          'Daily Check-in Submitted',
          `Pain level ${painScore}/10 and vitals logged. Thank you for staying consistent with your recovery!`,
          'success'
        );
      }

      setAllActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          orgId: currentOrgId,
          patientName: activePatient.name,
          surgeryName: activePatient.surgeryName,
          postOpDay: activePatient.postOpDay,
          activityType: 'daily_checkin',
          description: `Daily symptom report: Pain ${painScore}/10, Temp ${temperature}°C, Dressing ${woundStatus}.`,
          status: painScore >= 7 ? 'critical' : 'normal',
          timeAgo: 'Just now'
        },
        ...prev
      ]);
    },
    [activePatient, currentOrgId, showToast]
  );

  return (
    <SurgiWiseContext.Provider
      value={{
        isAuthenticated,
        currentUser,
        currentRole,
        currentOrg,
        organizations,
        login,
        logout,
        acceptInvitation,
        switchRole,
        switchOrganization,
        patients,
        activePatient,
        episodes,
        plans,
        appointments,
        alerts,
        staff,
        invitations,
        activities,
        clinicalNotes,
        medicalRecords,
        allMedicalRecords,
        addMedicalRecord,
        communityPosts: communityPosts.filter((p) => !p.orgId || p.orgId === currentOrgId),
        addCommunityPost,
        addCommunityComment,
        togglePostReaction,
        reportCommunityPost,
        reportCommunityComment,
        caregivers,
        allCaregivers,
        addCaregiver,
        revokeCaregiver,
        updateCaregiverPermissions,
        patientTasks,
        togglePatientTask,
        submitPatientCheckin,
        addPatient,
        addCareEpisode,
        uploadDischargeSummary,
        approvePlan,
        scheduleAppointment,
        rescheduleAppointment,
        cancelAppointment,
        acknowledgeAlert,
        resolveAlert,
        addClinicalNote,
        sendInvitation,
        contactPatient,
        settings,
        updateSettings,
        updateOrgProfile,
        t,
        language: settings.language,
        toasts,
        showToast,
        dismissToast
      }}
    >
      {children}
    </SurgiWiseContext.Provider>
  );
}

export function useSurgiWise() {
  const context = useContext(SurgiWiseContext);
  if (!context) {
    throw new Error('useSurgiWise must be used within a SurgiWiseProvider');
  }
  return context;
}
