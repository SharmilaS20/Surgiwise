export interface StatMetric {
  id: string;
  label: string;
  value: string | number;
  change: string;
  isPositive: boolean;
  accent: 'teal' | 'blue' | 'amber' | 'rose';
  subtitle: string;
}

export type AlertSeverity = 'red' | 'amber' | 'green';

export interface ClinicalAlert {
  id: string;
  patientName: string;
  patientIdentifier: string;
  surgeryName: string;
  severity: AlertSeverity;
  alertType: string;
  triggerDetail: string;
  timestamp: string;
  careEpisodeId: string;
  attendingDoctor: string;
}

export interface PatientActivity {
  id: string;
  patientName: string;
  surgeryName: string;
  postOpDay: number;
  activityType: 'daily_checkin' | 'task_completed' | 'rehab_session' | 'plan_approved' | 'discharge_uploaded';
  description: string;
  status: 'normal' | 'attention' | 'critical';
  timeAgo: string;
}

export interface UpcomingAppointment {
  id: string;
  patientName: string;
  doctorOrTherapist: string;
  role: 'Attending Surgeon' | 'Physiotherapist' | 'Care Coordinator';
  type: string;
  time: string;
  location: string;
  status: 'confirmed' | 'requested' | 'rescheduled';
}
