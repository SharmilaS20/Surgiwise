export type UserRole =
  | 'doctor'
  | 'hospital_admin'
  | 'patient'
  | 'caregiver'
  | 'therapist'
  | 'super_admin';

export type TenantId =
  | 'sv-hospital'
  | 'kauvery-hospital'
  | 'cio-ortho'
  | 'metro-alpha'
  | 'green-valley'
  | 'citycare';

export interface Organization {
  id: TenantId;
  name: string;
  tagline: string;
  type: 'hospital' | 'specialty_institute';
  department: string;
  city: string;
  emergencyPhone: string;
  receptionPhone: string;
  totalPatientsCount: number;
  activeEpisodesCount: number;
  openAlertsCount: number;
  staffCount: number;
  status: 'active' | 'review_pending' | 'suspended';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  orgId: TenantId;
  title: string;
  avatarInitials: string;
  linkedPatientId?: string; // For caregiver
  linkedPatientName?: string;
}

export interface Patient {
  id: string;
  orgId: TenantId;
  mrn: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  diagnosis: string;
  surgeryName: string;
  surgeryDate: string;
  dischargeDate: string;
  postOpDay: number;
  attendingDoctorId: string;
  attendingDoctorName: string;
  status: 'active' | 'completed' | 'flagged';
  riskLevel: 'high' | 'medium' | 'low';
  adherenceScore: number;
  painScore: number;
  emergencyContact: string;
}

export interface CareEpisode {
  id: string;
  orgId: TenantId;
  patientId: string;
  patientName: string;
  mrn: string;
  procedureName: string;
  surgeryDate: string;
  dischargeDate: string;
  status: 'pre_op' | 'active_recovery' | 'in_rehab' | 'completed';
  attendingDoctorName: string;
  adherenceScore: number;
  primaryAlertCount: number;
  currentPhase: string;
}

export interface RecoveryPlan {
  id: string;
  orgId: TenantId;
  patientId: string;
  patientName: string;
  procedure: string;
  version: number;
  status: 'draft' | 'approved' | 'superseded';
  createdAt: string;
  approvedBy?: string;
  approvedAt?: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    instructions: string;
  }[];
  restrictions: string[];
  warningSigns: string[];
  dailyMilestones: { day: number; task: string }[];
}

export interface Appointment {
  id: string;
  orgId: TenantId;
  patientId: string;
  patientName: string;
  providerName: string;
  providerRole: string;
  type: string;
  date: string;
  time: string;
  location: string;
  isTelehealth: boolean;
  status: 'confirmed' | 'requested' | 'rescheduled' | 'cancelled';
}

export interface ClinicalAlert {
  id: string;
  orgId: TenantId;
  patientId: string;
  patientName: string;
  patientIdentifier: string;
  surgeryName: string;
  severity: 'red' | 'amber';
  alertType: string;
  triggerDetail: string;
  timestamp: string;
  status: 'active' | 'acknowledged' | 'resolved';
  acknowledgedBy?: string;
  acknowledgedAt?: string;
}

export interface ClinicalNote {
  id: string;
  orgId: TenantId;
  patientId: string;
  patientName: string;
  author: string;
  authorRole: string;
  timestamp: string;
  content: string;
  category: 'General' | 'Post-Op Rounds' | 'Wound Inspection' | 'Telephone Triage';
}

export interface CareTeamMember {
  id: string;
  orgId: TenantId;
  name: string;
  role: string;
  specialty: string;
  department: string;
  email: string;
  phone: string;
  status: 'active' | 'on_call' | 'off_duty';
}

export interface Invitation {
  id: string;
  orgId: TenantId;
  orgName: string;
  code: string;
  email: string;
  name: string;
  role: UserRole;
  invitedBy: string;
  createdAt: string;
  status: 'pending' | 'accepted';
}

export interface PatientActivity {
  id: string;
  orgId: TenantId;
  patientName: string;
  surgeryName: string;
  postOpDay: number;
  activityType: 'daily_checkin' | 'task_completed' | 'plan_approved' | 'discharge_uploaded' | 'alert_triaged';
  description: string;
  status: 'critical' | 'attention' | 'normal';
  timeAgo: string;
}

export interface AppSettings {
  appearance: {
    theme: 'light' | 'dark' | 'system';
    fontSize: 'normal' | 'large';
  };
  language: 'en' | 'ta';
  notifications: {
    appointments: boolean;
    checkins: boolean;
    alerts: boolean;
    email: boolean;
  };
  orgProfiles: Record<
    TenantId,
    {
      name: string;
      department: string;
      emergencyPhone: string;
      receptionPhone: string;
    }
  >;
}

export type MedicalRecordCategory =
  | 'discharge_summary'
  | 'prescription'
  | 'lab_report'
  | 'scan_imaging'
  | 'consultation_note'
  | 'physiotherapy'
  | 'surgery_details';

export interface MedicalRecord {
  id: string;
  orgId: TenantId;
  patientId: string;
  patientName: string;
  title: string;
  category: MedicalRecordCategory;
  date: string;
  issuingHospital: string;
  doctorName: string;
  isUploaded?: boolean;
  fileType: 'pdf' | 'doc' | 'dicom' | 'img';
  fileSize: string;
  summary: string;
  contentDetails: {
    diagnosis?: string;
    procedure?: string;
    findings?: string;
    impression?: string;
    medications?: string[];
    labValues?: {
      test: string;
      result: string;
      unit: string;
      reference: string;
      flag?: 'normal' | 'high' | 'low';
    }[];
    notes?: string;
  };
}

export type CommunityCategory =
  | 'recovery_stories'
  | 'exercise_rehab'
  | 'nutrition_healing'
  | 'emotional_support'
  | 'general_questions';

export interface CommunityComment {
  id: string;
  authorName: string;
  isAnonymous?: boolean;
  authorRole: 'patient' | 'caregiver' | 'clinician';
  isVerifiedClinician?: boolean;
  clinicianTitle?: string;
  timeAgo: string;
  content: string;
  likesCount: number;
  userLiked?: boolean;
  isReported?: boolean;
}

export interface CommunityPost {
  id: string;
  orgId: TenantId;
  title: string;
  content: string;
  category: CommunityCategory;
  authorName: string;
  isAnonymous?: boolean;
  authorRole: 'patient' | 'caregiver' | 'clinician';
  isVerifiedClinician?: boolean;
  clinicianTitle?: string;
  timeAgo: string;
  reactions: {
    helpful: number;
    supportive: number;
    celebrate: number;
  };
  userReactions: {
    helpful?: boolean;
    supportive?: boolean;
    celebrate?: boolean;
  };
  comments: CommunityComment[];
  moderationStatus: 'approved' | 'under_review' | 'flagged';
  isReported?: boolean;
  reportReason?: string;
}

export interface CaregiverPermission {
  id: string;
  patientId: string;
  name: string;
  relationship: string;
  email: string;
  phone: string;
  permissions: {
    viewRecoveryPlan: boolean;
    submitCheckins: boolean;
    viewAppointments: boolean;
    accessMedicalRecords: boolean;
  };
  status: 'active' | 'pending' | 'revoked';
  addedDate: string;
}

