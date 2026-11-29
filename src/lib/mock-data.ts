import {
  StatMetric,
  ClinicalAlert,
  PatientActivity,
  UpcomingAppointment
} from '@/types/dashboard';

export const mockStats: StatMetric[] = [
  {
    id: 'total-patients',
    label: 'Total Patients',
    value: 142,
    change: '+12% this month',
    isPositive: true,
    accent: 'teal',
    subtitle: '118 actively enrolled in recovery'
  },
  {
    id: 'active-episodes',
    label: 'Active Care Episodes',
    value: 38,
    change: '+4 new this week',
    isPositive: true,
    accent: 'blue',
    subtitle: 'Across 6 surgical specialties'
  },
  {
    id: 'pending-reviews',
    label: 'Pending Plan Approvals',
    value: 5,
    change: 'Action required',
    isPositive: false,
    accent: 'amber',
    subtitle: 'Doctor-gated AI draft plans'
  },
  {
    id: 'open-alerts',
    label: 'Open Clinical Alerts',
    value: '2 Red / 4 Amber',
    change: 'Requires triage',
    isPositive: false,
    accent: 'rose',
    subtitle: 'Continuous symptom breaches'
  }
];

export const mockAlerts: ClinicalAlert[] = [
  {
    id: 'alt-1',
    patientName: 'Patient Alpha',
    patientIdentifier: 'PT-ALPHA-01',
    surgeryName: 'Total Knee Arthroplasty (Right)',
    severity: 'red',
    alertType: 'High Fever & Calf Tenderness',
    triggerDetail: 'Temperature 38.9°C (>38.5°C threshold) with severe calf soreness reported on Day 4.',
    timestamp: '18 mins ago',
    careEpisodeId: 'ca111111-1111-4111-8111-111111111111',
    attendingDoctor: 'Dr. Alice Alpha'
  },
  {
    id: 'alt-2',
    patientName: 'Patient Mark Stevens',
    patientIdentifier: 'PT-MARK-04',
    surgeryName: 'Anterior Cervical Discectomy & Fusion',
    severity: 'red',
    alertType: 'Respiratory & Swallowing Difficulty',
    triggerDetail: 'Reported mild difficulty swallowing and throat swelling on Day 2 post-op.',
    timestamp: '42 mins ago',
    careEpisodeId: 'ce888888-8888-4888-8888-888888888888',
    attendingDoctor: 'Dr. Alice Alpha'
  },
  {
    id: 'alt-3',
    patientName: 'Patient Charlie',
    patientIdentifier: 'PT-CHARLIE-03',
    surgeryName: 'Total Hip Arthroplasty (Left)',
    severity: 'amber',
    alertType: 'Moderate Wound Drainage',
    triggerDetail: 'Patient reported moderate serosanguinous dressing saturation on Day 5.',
    timestamp: '1 hour ago',
    careEpisodeId: 'cc333333-3333-4333-8333-333333333333',
    attendingDoctor: 'Dr. Alice Alpha'
  }
];

export const mockActivities: PatientActivity[] = [
  {
    id: 'act-1',
    patientName: 'Patient Alpha',
    surgeryName: 'Total Knee Arthroplasty',
    postOpDay: 4,
    activityType: 'daily_checkin',
    description: 'Submitted daily check-in with pain score 7/10 and temperature 38.9°C (Alert Triggered).',
    status: 'critical',
    timeAgo: '18m ago'
  },
  {
    id: 'act-2',
    patientName: 'Patient Beta',
    surgeryName: 'L4-L5 Spinal Fusion',
    postOpDay: 12,
    activityType: 'task_completed',
    description: 'Completed morning recovery tasks: Cefalexin 500mg, wound inspection, and gentle log roll.',
    status: 'normal',
    timeAgo: '45m ago'
  },
  {
    id: 'act-3',
    patientName: 'Patient Charlie',
    surgeryName: 'Total Hip Arthroplasty',
    postOpDay: 5,
    activityType: 'daily_checkin',
    description: 'Submitted check-in: Pain 4/10, moderate dressing drainage reported, mobility 400 steps.',
    status: 'attention',
    timeAgo: '1h ago'
  },
  {
    id: 'act-4',
    patientName: 'Patient David Miller',
    surgeryName: 'Rotator Cuff Arthroscopic Repair',
    postOpDay: 1,
    activityType: 'plan_approved',
    description: 'Dr. Alice Alpha approved clinical Recovery Plan v1. Plan is now active and visible to patient.',
    status: 'normal',
    timeAgo: '2h ago'
  },
  {
    id: 'act-5',
    patientName: 'Patient Elena Rostova',
    surgeryName: 'Lumbar Microdiscectomy',
    postOpDay: 0,
    activityType: 'discharge_uploaded',
    description: 'Discharge summary parsed by AI clinical extractor. 4 medications & 5 warning signs identified.',
    status: 'normal',
    timeAgo: '3h ago'
  }
];

export const mockAppointments: UpcomingAppointment[] = [
  {
    id: 'app-1',
    patientName: 'Patient Alpha',
    doctorOrTherapist: 'Dr. Alice Alpha',
    role: 'Attending Surgeon',
    type: 'Post-Op Wound & Infection Triage',
    time: 'Today • 2:30 PM',
    location: 'Surgical Clinic Suite 302',
    status: 'confirmed'
  },
  {
    id: 'app-2',
    patientName: 'Patient Charlie',
    doctorOrTherapist: 'Therapist Tom',
    role: 'Physiotherapist',
    type: 'Rehab Session 2: Hip Abduction & Gait',
    time: 'Tomorrow • 10:15 AM',
    location: 'Eastside Physical Therapy Center',
    status: 'confirmed'
  },
  {
    id: 'app-3',
    patientName: 'Patient Beta',
    doctorOrTherapist: 'Dr. Alice Alpha',
    role: 'Attending Surgeon',
    type: '2-Week Post-Op Telehealth Follow-up',
    time: 'Tomorrow • 1:30 PM',
    location: 'Encrypted Telehealth Room A',
    status: 'confirmed'
  },
  {
    id: 'app-4',
    patientName: 'Patient Sarah Jenkins',
    doctorOrTherapist: 'Care Coordinator',
    role: 'Care Coordinator',
    type: 'Medication Adherence & Home Safety',
    time: 'Nov 3 • 9:00 AM',
    location: 'Phone Consultation',
    status: 'requested'
  }
];
