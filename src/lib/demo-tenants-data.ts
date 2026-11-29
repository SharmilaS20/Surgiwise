import {
  Organization,
  User,
  Patient,
  CareEpisode,
  RecoveryPlan,
  Appointment,
  ClinicalAlert,
  CareTeamMember,
  Invitation,
  PatientActivity,
  AppSettings
} from '@/types/surgiwise';

// ============================================================================
// 1. TAMIL NADU HOSPITAL ORGANIZATIONS (Multi-Tenant Demo)
// ============================================================================
export const INITIAL_ORGANIZATIONS: Organization[] = [
  {
    id: 'sv-hospital',
    name: 'Sri Venkateswara Multi-Speciality Hospital',
    tagline: 'Center of Excellence in Orthopaedics & Spine Surgery',
    type: 'hospital',
    department: 'Department of Orthopaedic Surgery & Spine Care',
    city: 'Chennai (Vadapalani)',
    emergencyPhone: '+91 44 2499 0100',
    receptionPhone: '+91 44 2499 1000',
    totalPatientsCount: 164,
    activeEpisodesCount: 42,
    openAlertsCount: 2,
    staffCount: 38,
    status: 'active'
  },
  {
    id: 'kauvery-hospital',
    name: 'Kauvery Medical Centre',
    tagline: 'Advanced Multi-Disciplinary Surgical & Cardiovascular Care',
    type: 'hospital',
    department: 'Department of General Surgery & Minimal Access Surgery',
    city: 'Chennai (Alwarpet)',
    emergencyPhone: '+91 44 4000 0100',
    receptionPhone: '+91 44 4000 6000',
    totalPatientsCount: 128,
    activeEpisodesCount: 31,
    openAlertsCount: 1,
    staffCount: 29,
    status: 'active'
  },
  {
    id: 'cio-ortho',
    name: 'Chennai Institute of Orthopaedics',
    tagline: 'Super-Specialty Institute for Sports Medicine & Joint Reconstruction',
    type: 'specialty_institute',
    department: 'Department of Arthroscopy & Sports Medicine',
    city: 'Chennai (Anna Nagar)',
    emergencyPhone: '+91 44 2626 0100',
    receptionPhone: '+91 44 2626 8000',
    totalPatientsCount: 94,
    activeEpisodesCount: 26,
    openAlertsCount: 1,
    staffCount: 24,
    status: 'active'
  }
];

// ============================================================================
// 2. DEMO USERS (With Realistic South Indian / Tamil Nadu Names & Roles)
// ============================================================================
export const INITIAL_USERS: User[] = [
  // Doctors / Clinicians
  {
    id: 'usr-dr-aravind',
    name: 'Dr. Aravind Kumar',
    email: 'aravind.kumar@svhospital.in',
    role: 'doctor',
    orgId: 'sv-hospital',
    title: 'Senior Consultant Joint Replacement Surgeon, MS Ortho, MCh',
    avatarInitials: 'AK'
  },
  {
    id: 'usr-dr-meenakshi',
    name: 'Dr. Meenakshi Rajan',
    email: 'meenakshi.rajan@kauvery.in',
    role: 'doctor',
    orgId: 'kauvery-hospital',
    title: 'Chief Consultant General & Laparoscopic Surgeon, MS, FRCS',
    avatarInitials: 'MR'
  },
  {
    id: 'usr-dr-pradeep',
    name: 'Dr. Pradeep Subramanian',
    email: 'pradeep.s@cioortho.in',
    role: 'doctor',
    orgId: 'cio-ortho',
    title: 'Chief of Arthroscopy & Sports Medicine, MS Ortho, DNB',
    avatarInitials: 'PS'
  },
  {
    id: 'usr-dr-divya',
    name: 'Dr. Divya Balaji',
    email: 'divya.balaji@svhospital.in',
    role: 'doctor',
    orgId: 'sv-hospital',
    title: 'Consultant Anaesthesiologist & Post-Op Pain Lead, MD',
    avatarInitials: 'DB'
  },

  // Nursing & Physiotherapy Staff
  {
    id: 'usr-nurse-revathi',
    name: 'Nurse Revathi',
    email: 'revathi.n@svhospital.in',
    role: 'therapist',
    orgId: 'sv-hospital',
    title: 'Senior Surgical Ward Sister & Triage Lead',
    avatarInitials: 'NR'
  },
  {
    id: 'usr-pt-suresh',
    name: 'Physiotherapist Suresh',
    email: 'suresh.pt@svhospital.in',
    role: 'therapist',
    orgId: 'sv-hospital',
    title: 'Senior Inpatient Physiotherapist, MPT Ortho',
    avatarInitials: 'PS'
  },
  {
    id: 'usr-pt-anitha',
    name: 'Physiotherapist Anitha',
    email: 'anitha.pt@kauvery.in',
    role: 'therapist',
    orgId: 'kauvery-hospital',
    title: 'Rehabilitation Specialist, MPT Sports',
    avatarInitials: 'PA'
  },

  // Hospital Administrators
  {
    id: 'usr-admin-sv',
    name: 'S. Ramanathan',
    email: 'ramanathan@svhospital.in',
    role: 'hospital_admin',
    orgId: 'sv-hospital',
    title: 'Hospital Operations Director',
    avatarInitials: 'SR'
  },
  {
    id: 'usr-admin-kauvery',
    name: 'V. Radhakrishnan',
    email: 'v.radhakrishnan@kauvery.in',
    role: 'hospital_admin',
    orgId: 'kauvery-hospital',
    title: 'Medical Superintendent & Admin',
    avatarInitials: 'VR'
  },
  {
    id: 'usr-admin-cio',
    name: 'T. Balasubramanian',
    email: 't.bala@cioortho.in',
    role: 'hospital_admin',
    orgId: 'cio-ortho',
    title: 'Administrator - Clinical Governance',
    avatarInitials: 'TB'
  },

  // Super Administrator (Platform-wide)
  {
    id: 'usr-super-admin',
    name: 'Dr. K. Soundararajan',
    email: 'soundararajan@surgiwise.in',
    role: 'super_admin',
    orgId: 'sv-hospital',
    title: 'State Clinical Director & Platform Super Admin',
    avatarInitials: 'KS'
  },
  {
    id: 'usr-super-admin-alias',
    name: 'Platform Super Admin',
    email: 'superadmin@surgiwise.health',
    role: 'super_admin',
    orgId: 'sv-hospital',
    title: 'Platform Super Admin',
    avatarInitials: 'SA'
  },
  {
    id: 'usr-admin-alias-sv',
    name: 'Dr. K. Soundararajan (Admin)',
    email: 'admin@svhospital.in',
    role: 'hospital_admin',
    orgId: 'sv-hospital',
    title: 'Medical Superintendent & Operations',
    avatarInitials: 'KS'
  },

  // Patients (Dedicated Patient Application Users)
  {
    id: 'usr-pat-karthik',
    name: 'Karthik Raj',
    email: 'karthik.raj@patient.surgiwise.in',
    role: 'patient',
    orgId: 'sv-hospital',
    title: 'Patient — Total Knee Arthroplasty (Day 4)',
    avatarInitials: 'KR'
  },
  {
    id: 'usr-pat-karthik-gmail',
    name: 'Karthik Raj',
    email: 'karthik.raj@gmail.com',
    role: 'patient',
    orgId: 'sv-hospital',
    title: 'Patient — Total Knee Arthroplasty (Day 4)',
    avatarInitials: 'KR'
  },
  {
    id: 'usr-pat-meenakshi',
    name: 'Meenakshi Sundaram',
    email: 'meenakshi.s@patient.surgiwise.in',
    role: 'patient',
    orgId: 'kauvery-hospital',
    title: 'Patient — Laparoscopic Cholecystectomy (Day 3)',
    avatarInitials: 'MS'
  },
  {
    id: 'usr-pat-meenakshi-gmail',
    name: 'Meenakshi Sundaram',
    email: 'meenakshi.s@gmail.com',
    role: 'patient',
    orgId: 'kauvery-hospital',
    title: 'Patient — Laparoscopic Cholecystectomy (Day 3)',
    avatarInitials: 'MS'
  },
  {
    id: 'usr-pat-arjun',
    name: 'Arjun Kumar',
    email: 'arjun.kumar@patient.surgiwise.in',
    role: 'patient',
    orgId: 'cio-ortho',
    title: 'Patient — Arthroscopic ACL Reconstruction (Day 6)',
    avatarInitials: 'AK'
  },
  {
    id: 'usr-pat-arjun-gmail',
    name: 'Arjun Kumar',
    email: 'arjun.k@gmail.com',
    role: 'patient',
    orgId: 'cio-ortho',
    title: 'Patient — Arthroscopic ACL Reconstruction (Day 6)',
    avatarInitials: 'AK'
  },

  // Family Caregiver
  {
    id: 'usr-cg-anandhi',
    name: 'K. Anandhi',
    email: 'anandhi.k@family.surgiwise.in',
    role: 'caregiver',
    orgId: 'sv-hospital',
    title: 'Family Caregiver for Karthik Raj',
    avatarInitials: 'KA',
    linkedPatientId: 'pat-sv-1',
    linkedPatientName: 'Karthik Raj'
  },
  {
    id: 'usr-cg-anandhi-gmail',
    name: 'K. Anandhi',
    email: 'anandhi.k@gmail.com',
    role: 'caregiver',
    orgId: 'sv-hospital',
    title: 'Family Caregiver for Karthik Raj',
    avatarInitials: 'KA',
    linkedPatientId: 'pat-sv-1',
    linkedPatientName: 'Karthik Raj'
  }
];

// ============================================================================
// 3. TAMIL NADU PATIENT DIRECTORY (Strict Multi-Tenant Scoping)
// ============================================================================
export const INITIAL_PATIENTS: Patient[] = [
  // Sri Venkateswara Multi-Speciality Hospital Patients
  {
    id: 'pat-sv-1',
    orgId: 'sv-hospital',
    mrn: 'MRN-SV-7429',
    name: 'Karthik Raj',
    age: 58,
    gender: 'Male',
    phone: '+91 98401 12345',
    email: 'karthik.raj@patient.surgiwise.in',
    diagnosis: 'Severe Tricompartmental Osteoarthritis of Right Knee',
    surgeryName: 'Total Knee Arthroplasty (Right)',
    surgeryDate: '2026-10-29',
    dischargeDate: '2026-10-31',
    postOpDay: 4,
    attendingDoctorId: 'usr-dr-aravind',
    attendingDoctorName: 'Dr. Aravind Kumar',
    status: 'flagged',
    riskLevel: 'high',
    adherenceScore: 88,
    painScore: 5,
    emergencyContact: 'K. Anandhi (Spouse) +91 98401 23456'
  },
  {
    id: 'pat-sv-2',
    orgId: 'sv-hospital',
    mrn: 'MRN-SV-8120',
    name: 'Priya Raman',
    age: 46,
    gender: 'Female',
    phone: '+91 98401 56789',
    email: 'priya.raman@patient.surgiwise.in',
    diagnosis: 'L4-L5 Lumbar Disc Herniation with Radiculopathy',
    surgeryName: 'Lumbar Microdiscectomy L4-L5',
    surgeryDate: '2026-10-31',
    dischargeDate: '2026-11-01',
    postOpDay: 2,
    attendingDoctorId: 'usr-dr-aravind',
    attendingDoctorName: 'Dr. Aravind Kumar',
    status: 'active',
    riskLevel: 'medium',
    adherenceScore: 94,
    painScore: 3,
    emergencyContact: 'R. Raman (Husband) +91 98401 67890'
  },
  {
    id: 'pat-sv-3',
    orgId: 'sv-hospital',
    mrn: 'MRN-SV-6301',
    name: 'Nandhini Krishnan',
    age: 38,
    gender: 'Female',
    phone: '+91 98401 78901',
    email: 'nandhini.k@patient.surgiwise.in',
    diagnosis: 'Full-Thickness Supraspinatus Tendon Tear',
    surgeryName: 'Arthroscopic Rotator Cuff Repair',
    surgeryDate: '2026-10-27',
    dischargeDate: '2026-10-28',
    postOpDay: 6,
    attendingDoctorId: 'usr-dr-aravind',
    attendingDoctorName: 'Dr. Aravind Kumar',
    status: 'active',
    riskLevel: 'low',
    adherenceScore: 96,
    painScore: 2,
    emergencyContact: 'K. Krishnan (Father) +91 98401 89012'
  },

  // Kauvery Medical Centre Patients
  {
    id: 'pat-kauv-1',
    orgId: 'kauvery-hospital',
    mrn: 'MRN-KAUV-3092',
    name: 'Meenakshi Sundaram',
    age: 52,
    gender: 'Female',
    phone: '+91 98402 12345',
    email: 'meenakshi.s@patient.surgiwise.in',
    diagnosis: 'Symptomatic Cholelithiasis with Biliary Colic',
    surgeryName: 'Laparoscopic Cholecystectomy',
    surgeryDate: '2026-10-30',
    dischargeDate: '2026-10-31',
    postOpDay: 3,
    attendingDoctorId: 'usr-dr-meenakshi',
    attendingDoctorName: 'Dr. Meenakshi Rajan',
    status: 'active',
    riskLevel: 'low',
    adherenceScore: 95,
    painScore: 3,
    emergencyContact: 'R. Sundaram (Spouse) +91 98402 34567'
  },
  {
    id: 'pat-kauv-2',
    orgId: 'kauvery-hospital',
    mrn: 'MRN-KAUV-4180',
    name: 'Saravanan M',
    age: 61,
    gender: 'Male',
    phone: '+91 98402 78901',
    email: 'saravanan.m@patient.surgiwise.in',
    diagnosis: 'Right Indirect Inguinal Hernia',
    surgeryName: 'Laparoscopic Inguinal TEP Mesh Hernioplasty',
    surgeryDate: '2026-10-28',
    dischargeDate: '2026-10-29',
    postOpDay: 5,
    attendingDoctorId: 'usr-dr-meenakshi',
    attendingDoctorName: 'Dr. Meenakshi Rajan',
    status: 'active',
    riskLevel: 'medium',
    adherenceScore: 91,
    painScore: 2,
    emergencyContact: 'S. Banumathi (Spouse) +91 98402 89012'
  },
  {
    id: 'pat-kauv-3',
    orgId: 'kauvery-hospital',
    mrn: 'MRN-KAUV-5219',
    name: 'Vigneshwaran S',
    age: 44,
    gender: 'Male',
    phone: '+91 98402 90123',
    email: 'vignesh.s@patient.surgiwise.in',
    diagnosis: 'Acute Uncomplicated Appendicitis',
    surgeryName: 'Laparoscopic Appendectomy',
    surgeryDate: '2026-10-31',
    dischargeDate: '2026-11-01',
    postOpDay: 2,
    attendingDoctorId: 'usr-dr-meenakshi',
    attendingDoctorName: 'Dr. Meenakshi Rajan',
    status: 'active',
    riskLevel: 'low',
    adherenceScore: 98,
    painScore: 3,
    emergencyContact: 'V. Jayanthi (Spouse) +91 98402 91234'
  },

  // Chennai Institute of Orthopaedics Patients
  {
    id: 'pat-cio-1',
    orgId: 'cio-ortho',
    mrn: 'MRN-CIO-1104',
    name: 'Arjun Kumar',
    age: 29,
    gender: 'Male',
    phone: '+91 98403 12345',
    email: 'arjun.kumar@patient.surgiwise.in',
    diagnosis: 'Complete Right Anterior Cruciate Ligament (ACL) Tear & Medial Meniscus Tear',
    surgeryName: 'Arthroscopic ACL Reconstruction & Partial Meniscectomy',
    surgeryDate: '2026-10-27',
    dischargeDate: '2026-10-28',
    postOpDay: 6,
    attendingDoctorId: 'usr-dr-pradeep',
    attendingDoctorName: 'Dr. Pradeep Subramanian',
    status: 'active',
    riskLevel: 'low',
    adherenceScore: 97,
    painScore: 2,
    emergencyContact: 'Preethi Kumar (Sister) +91 98403 45678'
  },
  {
    id: 'pat-cio-2',
    orgId: 'cio-ortho',
    mrn: 'MRN-CIO-2388',
    name: 'Kavitha Selvam',
    age: 64,
    gender: 'Female',
    phone: '+91 98403 67890',
    email: 'kavitha.selvam@patient.surgiwise.in',
    diagnosis: 'Severe Avascular Necrosis (AVN) of Left Femoral Head',
    surgeryName: 'Total Hip Arthroplasty (Left, Ceramic-on-Poly)',
    surgeryDate: '2026-10-30',
    dischargeDate: '2026-11-01',
    postOpDay: 3,
    attendingDoctorId: 'usr-dr-pradeep',
    attendingDoctorName: 'Dr. Pradeep Subramanian',
    status: 'active',
    riskLevel: 'medium',
    adherenceScore: 92,
    painScore: 4,
    emergencyContact: 'M. Selvam (Spouse) +91 98403 78901'
  }
];

// ============================================================================
// 4. CARE EPISODES (Multi-Tenant Scoped)
// ============================================================================
export const INITIAL_EPISODES: CareEpisode[] = [
  // Sri Venkateswara Episodes
  {
    id: 'epi-sv-1',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    mrn: 'MRN-SV-7429',
    procedureName: 'Total Knee Arthroplasty (Right)',
    surgeryDate: '2026-10-29',
    dischargeDate: '2026-10-31',
    status: 'active_recovery',
    attendingDoctorName: 'Dr. Aravind Kumar',
    adherenceScore: 88,
    primaryAlertCount: 1,
    currentPhase: 'Phase 1: Acute Protection & Early Mobility (Days 1–7)'
  },
  {
    id: 'epi-sv-2',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-2',
    patientName: 'Priya Raman',
    mrn: 'MRN-SV-8120',
    procedureName: 'Lumbar Microdiscectomy L4-L5',
    surgeryDate: '2026-10-31',
    dischargeDate: '2026-11-01',
    status: 'active_recovery',
    attendingDoctorName: 'Dr. Aravind Kumar',
    adherenceScore: 94,
    primaryAlertCount: 0,
    currentPhase: 'Phase 1: Spinal Protection & Neutral Spine Mobility (Days 1–7)'
  },
  {
    id: 'epi-sv-3',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-3',
    patientName: 'Nandhini Krishnan',
    mrn: 'MRN-SV-6301',
    procedureName: 'Arthroscopic Rotator Cuff Repair',
    surgeryDate: '2026-10-27',
    dischargeDate: '2026-10-28',
    status: 'active_recovery',
    attendingDoctorName: 'Dr. Aravind Kumar',
    adherenceScore: 96,
    primaryAlertCount: 0,
    currentPhase: 'Phase 1: Immobilizer Protection & Pendulum Mobility (Days 1–14)'
  },

  // Kauvery Medical Centre Episodes
  {
    id: 'epi-kauv-1',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-1',
    patientName: 'Meenakshi Sundaram',
    mrn: 'MRN-KAUV-3092',
    procedureName: 'Laparoscopic Cholecystectomy',
    surgeryDate: '2026-10-30',
    dischargeDate: '2026-10-31',
    status: 'active_recovery',
    attendingDoctorName: 'Dr. Meenakshi Rajan',
    adherenceScore: 95,
    primaryAlertCount: 0,
    currentPhase: 'Phase 1: Core Protection & Low-Fat Digestive Transition (Days 1–7)'
  },
  {
    id: 'epi-kauv-2',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-2',
    patientName: 'Saravanan M',
    mrn: 'MRN-KAUV-4180',
    procedureName: 'Laparoscopic Inguinal TEP Mesh Hernioplasty',
    surgeryDate: '2026-10-28',
    dischargeDate: '2026-10-29',
    status: 'active_recovery',
    attendingDoctorName: 'Dr. Meenakshi Rajan',
    adherenceScore: 91,
    primaryAlertCount: 0,
    currentPhase: 'Phase 1: Inguinal Wall De-loading & Gentle Ambulation (Days 1–7)'
  },

  // Chennai Institute of Orthopaedics Episodes
  {
    id: 'epi-cio-1',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-1',
    patientName: 'Arjun Kumar',
    mrn: 'MRN-CIO-1104',
    procedureName: 'Arthroscopic ACL Reconstruction & Partial Meniscectomy',
    surgeryDate: '2026-10-27',
    dischargeDate: '2026-10-28',
    status: 'in_rehab',
    attendingDoctorName: 'Dr. Pradeep Subramanian',
    adherenceScore: 97,
    primaryAlertCount: 0,
    currentPhase: 'Phase 1: Full Extension Lock & Quadriceps Activation (Days 1–14)'
  },
  {
    id: 'epi-cio-2',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-2',
    patientName: 'Kavitha Selvam',
    mrn: 'MRN-CIO-2388',
    procedureName: 'Total Hip Arthroplasty (Left)',
    surgeryDate: '2026-10-30',
    dischargeDate: '2026-11-01',
    status: 'active_recovery',
    attendingDoctorName: 'Dr. Pradeep Subramanian',
    adherenceScore: 92,
    primaryAlertCount: 1,
    currentPhase: 'Phase 1: Posterior Hip Precautions & Assisted Walking (Days 1–14)'
  }
];

// ============================================================================
// 5. RECOVERY PLANS (Prescriptions, Restrictions, Milestones)
// ============================================================================
export const INITIAL_PLANS: RecoveryPlan[] = [
  // Plan for Karthik Raj (Sri Venkateswara)
  {
    id: 'plan-sv-1',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    procedure: 'Total Knee Arthroplasty (Right)',
    version: 1,
    status: 'approved',
    createdAt: '2026-10-30',
    approvedBy: 'Dr. Aravind Kumar, MS Ortho',
    approvedAt: '2026-10-31 09:30 AM',
    medications: [
      { name: 'Cefuroxime Axetil', dosage: '500 mg', frequency: 'Twice daily after food', instructions: 'Complete full 7-day course without interruption' },
      { name: 'Enoxaparin (Clexane)', dosage: '40 mg / 0.4 mL', frequency: 'Subcutaneous injection at 09:00 AM', instructions: 'Inject in lower abdomen to prevent venous thromboembolism' },
      { name: 'Paracetamol', dosage: '1000 mg', frequency: 'Every 6 to 8 hours as needed', instructions: 'Maximum 4000 mg in 24 hours for baseline analgesia' },
      { name: 'Pantoprazole', dosage: '40 mg', frequency: 'Once daily before breakfast', instructions: 'Gastroprotective coverage' }
    ],
    restrictions: [
      'Strictly avoid cross-legged sitting (Sukhasana) and squatting',
      'No soaking wound or bathing in tub until skin clips removed at Day 14',
      'Always utilize front-wheeled walker for ambulation during first two weeks',
      'Do not place pillow or support roll directly under knee joint (under ankle only)'
    ],
    warningSigns: [
      'Temperature above 38.5°C with rigors or profuse chills',
      'Significant warmth, tightness, or pain in right calf muscle (DVT risk)',
      'Active serosanguinous oozing or spreading erythema around incision',
      'Sudden breathlessness or chest discomfort'
    ],
    dailyMilestones: [
      { day: 1, task: 'Bedside assisted standing with walker and deep breathing spirometry' },
      { day: 2, task: 'Active ankle pumps (3 sets of 15) and straight leg raises' },
      { day: 4, task: 'Independent room-to-bathroom walking with walker & cryotherapy wrap' },
      { day: 7, task: 'Achieve 75 degrees active knee flexion and wound inspection' },
      { day: 14, task: 'Hospital outpatient visit for surgical staple removal' },
      { day: 30, task: 'Transition to single-point walking cane and 90 degrees flexion' }
    ]
  },

  // Plan for Meenakshi Sundaram (Kauvery Hospital)
  {
    id: 'plan-kauv-1',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-1',
    patientName: 'Meenakshi Sundaram',
    procedure: 'Laparoscopic Cholecystectomy',
    version: 1,
    status: 'approved',
    createdAt: '2026-10-30',
    approvedBy: 'Dr. Meenakshi Rajan, MS, FRCS',
    approvedAt: '2026-10-31 08:45 AM',
    medications: [
      { name: 'Amoxicillin + Clavulanate', dosage: '625 mg', frequency: 'Twice daily with meals', instructions: 'Finish 5-day post-cholecystectomy antibiotic course' },
      { name: 'Aceclofenac + Paracetamol', dosage: '100mg / 325mg', frequency: 'Twice daily after food', instructions: 'Pain relief as needed for 3 days' },
      { name: 'Rabeprazole', dosage: '20 mg', frequency: 'Morning empty stomach', instructions: 'Take 30 minutes before first meal' }
    ],
    restrictions: [
      'No lifting weights greater than 5 kg for the first 3 weeks',
      'Avoid high-fat, oily, or heavily spiced foods; follow bland recovery diet',
      'Keep port-site waterproof dressings intact; brief showers permitted'
    ],
    warningSigns: [
      'Persistent fever >38.0°C or escalating abdominal distension',
      'Jaundice (yellowing of sclera or skin) or dark amber urine',
      'Severe intractable shoulder-tip pain lasting beyond 48 hours'
    ],
    dailyMilestones: [
      { day: 1, task: 'Early ambulation in corridor to dissipate residual laparoscopy gas' },
      { day: 3, task: 'Tolerating soft light diet (idli, kanji, vegetable soup)' },
      { day: 7, task: 'Wound inspection review and return to desk activities' },
      { day: 21, task: 'Full return to normal unrestricted domestic activity' }
    ]
  },

  // Plan for Arjun Kumar (Chennai Institute of Orthopaedics)
  {
    id: 'plan-cio-1',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-1',
    patientName: 'Arjun Kumar',
    procedure: 'Arthroscopic ACL Reconstruction',
    version: 1,
    status: 'approved',
    createdAt: '2026-10-28',
    approvedBy: 'Dr. Pradeep Subramanian, MS Ortho',
    approvedAt: '2026-10-28 05:00 PM',
    medications: [
      { name: 'Etoricoxib', dosage: '90 mg', frequency: 'Once daily after food', instructions: 'Anti-inflammatory and analgesia for 5 days' },
      { name: 'Tramadol + Paracetamol', dosage: '37.5mg / 325mg', frequency: 'Night time as needed for breakthrough pain', instructions: 'Maximum 2 tablets in 24 hours' },
      { name: 'Aspirin (Ecosprin)', dosage: '75 mg', frequency: 'Once daily with lunch', instructions: 'DVT prophylaxis for 14 days' }
    ],
    restrictions: [
      'Hinged knee brace locked in 0 degrees extension during all ambulation',
      'Flat-foot partial weight bearing with bilateral axillary crutches',
      'No active open-chain knee extension against resistance for 6 weeks'
    ],
    warningSigns: [
      'Inability to perform straight leg raise or sudden brace slippage',
      'Calf swelling or calf tenderness upon dorsiflexion',
      'Wound hematoma or copious drainage through dressing'
    ],
    dailyMilestones: [
      { day: 2, task: 'Isometric quadriceps sets (10 reps x 5 sets daily)' },
      { day: 7, task: 'Attain 90 degrees passive knee flexion with physical therapist' },
      { day: 14, task: 'Suture removal and progression to 50% weight bearing' },
      { day: 42, task: 'Wean off knee brace and initiate closed kinetic chain exercises' }
    ]
  }
];

// ============================================================================
// 6. APPOINTMENTS (Multi-Tenant Scoped)
// ============================================================================
export const INITIAL_APPOINTMENTS: Appointment[] = [
  // Sri Venkateswara Appointments
  {
    id: 'apt-sv-1',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    providerName: 'Dr. Aravind Kumar',
    providerRole: 'Senior Consultant Joint Replacement Surgeon',
    type: 'Post-Op Day 7 Wound & Mobility Review',
    date: '2026-11-05',
    time: '10:30 AM',
    location: 'Orthopaedic OPD Suite 204, Sri Venkateswara Hospital',
    isTelehealth: false,
    status: 'confirmed'
  },
  {
    id: 'apt-sv-2',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    providerName: 'Physiotherapist Suresh',
    providerRole: 'Senior Inpatient Physiotherapist',
    type: 'Rehabilitation Progression & Gait Correction',
    date: '2026-11-07',
    time: '03:00 PM',
    location: 'Encrypted Telehealth Room SV-1',
    isTelehealth: true,
    status: 'confirmed'
  },
  {
    id: 'apt-sv-3',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-2',
    patientName: 'Priya Raman',
    providerName: 'Dr. Aravind Kumar',
    providerRole: 'Spine Surgeon',
    type: 'Post-Spine Surgery Neurological Check-in',
    date: '2026-11-04',
    time: '11:15 AM',
    location: 'Spine Center Consultation Room 3',
    isTelehealth: false,
    status: 'confirmed'
  },

  // Kauvery Medical Centre Appointments
  {
    id: 'apt-kauv-1',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-1',
    patientName: 'Meenakshi Sundaram',
    providerName: 'Dr. Meenakshi Rajan',
    providerRole: 'Chief Laparoscopic Surgeon',
    type: '1-Week Post-Laparoscopy Suture & Diet Review',
    date: '2026-11-06',
    time: '11:00 AM',
    location: 'Kauvery Surgical Outpatient Clinic Room 102',
    isTelehealth: false,
    status: 'confirmed'
  },
  {
    id: 'apt-kauv-2',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-2',
    patientName: 'Saravanan M',
    providerName: 'Dr. Meenakshi Rajan',
    providerRole: 'General Surgeon',
    type: 'Hernia Recovery Virtual Check-in',
    date: '2026-11-05',
    time: '04:30 PM',
    location: 'Kauvery Telehealth Portal Room 2',
    isTelehealth: true,
    status: 'confirmed'
  },

  // Chennai Institute of Orthopaedics Appointments
  {
    id: 'apt-cio-1',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-1',
    patientName: 'Arjun Kumar',
    providerName: 'Dr. Pradeep Subramanian',
    providerRole: 'Chief Sports Medicine Surgeon',
    type: 'ACL Reconstruction Day 10 Graft Assessment',
    date: '2026-11-06',
    time: '09:30 AM',
    location: 'CIO Sports Rehab Center Room 1',
    isTelehealth: false,
    status: 'confirmed'
  },
  {
    id: 'apt-cio-2',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-2',
    patientName: 'Kavitha Selvam',
    providerName: 'Physiotherapist Vignesh',
    providerRole: 'Joint Rehabilitation Lead',
    type: 'Hip Arthroplasty Gait Analysis',
    date: '2026-11-04',
    time: '02:00 PM',
    location: 'Encrypted Telehealth Room CIO-A',
    isTelehealth: true,
    status: 'confirmed'
  }
];

// ============================================================================
// 7. CLINICAL ALERTS (Triage System)
// ============================================================================
export const INITIAL_ALERTS: ClinicalAlert[] = [
  {
    id: 'alt-sv-1',
    orgId: 'sv-hospital',
    patientId: 'pat-sv-1',
    patientName: 'Karthik Raj',
    patientIdentifier: 'MRN-SV-7429',
    surgeryName: 'Total Knee Arthroplasty (Right)',
    severity: 'red',
    alertType: 'Elevated Post-Op Temperature & Calf Tightness',
    triggerDetail: 'Patient reported temperature of 38.6°C on Day 4 with right calf soreness upon ankle dorsiflexion.',
    timestamp: 'Today at 08:30 AM',
    status: 'active'
  },
  {
    id: 'alt-kauv-1',
    orgId: 'kauvery-hospital',
    patientId: 'pat-kauv-1',
    patientName: 'Meenakshi Sundaram',
    patientIdentifier: 'MRN-KAUV-3092',
    surgeryName: 'Laparoscopic Cholecystectomy',
    severity: 'amber',
    alertType: 'Persistent Umbilical Trocar Soreness',
    triggerDetail: 'Reported pain score 5/10 with mild bruising around umbilical port on Day 3 check-in.',
    timestamp: 'Today at 09:15 AM',
    status: 'active'
  },
  {
    id: 'alt-cio-1',
    orgId: 'cio-ortho',
    patientId: 'pat-cio-2',
    patientName: 'Kavitha Selvam',
    patientIdentifier: 'MRN-CIO-2388',
    surgeryName: 'Total Hip Arthroplasty (Left)',
    severity: 'amber',
    alertType: 'Elevated Pain on Night Turning',
    triggerDetail: 'Reported pain score 6/10 during sleep position transition; dressing inspected dry and intact.',
    timestamp: 'Yesterday at 10:45 PM',
    status: 'active'
  }
];

// ============================================================================
// 8. CARE TEAM MEMBERS (Hospital Staff Directory)
// ============================================================================
export const INITIAL_STAFF: CareTeamMember[] = [
  // Sri Venkateswara Staff
  {
    id: 'staff-sv-1',
    orgId: 'sv-hospital',
    name: 'Dr. Aravind Kumar',
    role: 'Attending Orthopaedic Surgeon',
    specialty: 'Adult Reconstruction & Joint Replacement',
    department: 'Orthopaedic Surgery',
    email: 'aravind.kumar@svhospital.in',
    phone: '+91 98401 00001',
    status: 'active'
  },
  {
    id: 'staff-sv-2',
    orgId: 'sv-hospital',
    name: 'Dr. Divya Balaji',
    role: 'Consultant Anaesthesiologist',
    specialty: 'Perioperative Medicine & Regional Anaesthesia',
    department: 'Anaesthesiology & Pain Medicine',
    email: 'divya.balaji@svhospital.in',
    phone: '+91 98401 00002',
    status: 'active'
  },
  {
    id: 'staff-sv-3',
    orgId: 'sv-hospital',
    name: 'Nurse Revathi',
    role: 'Staff Nurse & Recovery Triage',
    specialty: 'Post-Surgical Nursing',
    department: 'Orthopaedic Ward 3B',
    email: 'revathi.n@svhospital.in',
    phone: '+91 98401 00003',
    status: 'on_call'
  },
  {
    id: 'staff-sv-4',
    orgId: 'sv-hospital',
    name: 'Physiotherapist Suresh',
    role: 'Senior Physical Rehabilitation Specialist',
    specialty: 'Musculoskeletal Rehabilitation',
    department: 'Physical Therapy & Rehab',
    email: 'suresh.pt@svhospital.in',
    phone: '+91 98401 00004',
    status: 'active'
  },

  // Kauvery Hospital Staff
  {
    id: 'staff-kauv-1',
    orgId: 'kauvery-hospital',
    name: 'Dr. Meenakshi Rajan',
    role: 'Senior Consultant Laparoscopic Surgeon',
    specialty: 'Gastrointestinal & Minimal Access Surgery',
    department: 'General Surgery',
    email: 'meenakshi.rajan@kauvery.in',
    phone: '+91 98402 00001',
    status: 'active'
  },
  {
    id: 'staff-kauv-2',
    orgId: 'kauvery-hospital',
    name: 'Nurse Lakshmi',
    role: 'Senior Clinical Care Coordinator',
    specialty: 'Day Care Surgery & Patient Transition',
    department: 'Surgical Day Care',
    email: 'lakshmi.n@kauvery.in',
    phone: '+91 98402 00002',
    status: 'active'
  },
  {
    id: 'staff-kauv-3',
    orgId: 'kauvery-hospital',
    name: 'Physiotherapist Anitha',
    role: 'Cardiopulmonary Physical Therapist',
    specialty: 'Early Post-Op Mobilization',
    department: 'Rehabilitation Medicine',
    email: 'anitha.pt@kauvery.in',
    phone: '+91 98402 00003',
    status: 'on_call'
  },

  // Chennai Institute of Orthopaedics Staff
  {
    id: 'staff-cio-1',
    orgId: 'cio-ortho',
    name: 'Dr. Pradeep Subramanian',
    role: 'Chief Sports Medicine & Arthroscopy Surgeon',
    specialty: 'Complex Knee & Shoulder Reconstruction',
    department: 'Sports Medicine & Arthroscopy',
    email: 'pradeep.s@cioortho.in',
    phone: '+91 98403 00001',
    status: 'active'
  },
  {
    id: 'staff-cio-2',
    orgId: 'cio-ortho',
    name: 'Nurse Stella',
    role: 'Surgical Ward In-Charge',
    specialty: 'Arthroplasty Post-Op Care',
    department: 'Surgical Inpatient Pavilion',
    email: 'stella.n@cioortho.in',
    phone: '+91 98403 00002',
    status: 'active'
  },
  {
    id: 'staff-cio-3',
    orgId: 'cio-ortho',
    name: 'Physiotherapist Vignesh',
    role: 'Sports Rehabilitation Lead',
    specialty: 'High-Performance Functional Rehab',
    department: 'Sports Performance & Therapy',
    email: 'vignesh.pt@cioortho.in',
    phone: '+91 98403 00003',
    status: 'active'
  }
];

// ============================================================================
// 9. INVITATIONS (Hospital-Issued Patient & Clinician Registration)
// ============================================================================
export const INITIAL_INVITATIONS: Invitation[] = [
  {
    id: 'inv-sv-01',
    orgId: 'sv-hospital',
    orgName: 'Sri Venkateswara Multi-Speciality Hospital',
    code: 'INV-SV-7429',
    email: 'karthik.raj@patient.surgiwise.in',
    name: 'Karthik Raj',
    role: 'patient',
    invitedBy: 'Dr. Aravind Kumar',
    createdAt: '2026-10-31',
    status: 'accepted'
  },
  {
    id: 'inv-sv-02',
    orgId: 'sv-hospital',
    orgName: 'Sri Venkateswara Multi-Speciality Hospital',
    code: 'INV-SV-8120',
    email: 'priya.raman@patient.surgiwise.in',
    name: 'Priya Raman',
    role: 'patient',
    invitedBy: 'Dr. Aravind Kumar',
    createdAt: '2026-11-01',
    status: 'pending'
  },
  {
    id: 'inv-kauv-01',
    orgId: 'kauvery-hospital',
    orgName: 'Kauvery Medical Centre',
    code: 'INV-KAUV-3092',
    email: 'meenakshi.s@patient.surgiwise.in',
    name: 'Meenakshi Sundaram',
    role: 'patient',
    invitedBy: 'Dr. Meenakshi Rajan',
    createdAt: '2026-10-31',
    status: 'accepted'
  },
  {
    id: 'inv-cio-01',
    orgId: 'cio-ortho',
    orgName: 'Chennai Institute of Orthopaedics',
    code: 'INV-CIO-1104',
    email: 'arjun.kumar@patient.surgiwise.in',
    name: 'Arjun Kumar',
    role: 'patient',
    invitedBy: 'Dr. Pradeep Subramanian',
    createdAt: '2026-10-28',
    status: 'accepted'
  }
];

// ============================================================================
// 10. RECENT PATIENT ACTIVITIES
// ============================================================================
export const INITIAL_ACTIVITIES: PatientActivity[] = [
  {
    id: 'act-sv-1',
    orgId: 'sv-hospital',
    patientName: 'Karthik Raj',
    surgeryName: 'Total Knee Arthroplasty (Right)',
    postOpDay: 4,
    activityType: 'daily_checkin',
    description: 'Submitted morning check-in: Pain 5/10, Temp 38.6°C. Clinical alert auto-triggered for Dr. Aravind Kumar.',
    status: 'critical',
    timeAgo: '15m ago'
  },
  {
    id: 'act-sv-2',
    orgId: 'sv-hospital',
    patientName: 'Priya Raman',
    surgeryName: 'Lumbar Microdiscectomy L4-L5',
    postOpDay: 2,
    activityType: 'task_completed',
    description: 'Completed morning walking task and logged cold therapy application. Recovery plan adherence 94%.',
    status: 'normal',
    timeAgo: '1h ago'
  },
  {
    id: 'act-kauv-1',
    orgId: 'kauvery-hospital',
    patientName: 'Meenakshi Sundaram',
    surgeryName: 'Laparoscopic Cholecystectomy',
    postOpDay: 3,
    activityType: 'daily_checkin',
    description: 'Logged Day 3 symptom report: Pain 3/10, Temp 37.1°C, incision dressings dry and intact.',
    status: 'normal',
    timeAgo: '2h ago'
  },
  {
    id: 'act-cio-1',
    orgId: 'cio-ortho',
    patientName: 'Arjun Kumar',
    surgeryName: 'Arthroscopic ACL Reconstruction',
    postOpDay: 6,
    activityType: 'task_completed',
    description: 'Physiotherapist Vignesh verified straight leg raise compliance in telemedicine review.',
    status: 'normal',
    timeAgo: '3h ago'
  }
];

// ============================================================================
// 11. INITIAL APPLICATION SETTINGS & INSTITUTIONAL PROFILES
// ============================================================================
export const INITIAL_SETTINGS: AppSettings = {
  appearance: {
    theme: 'light',
    fontSize: 'normal'
  },
  language: 'en',
  notifications: {
    appointments: true,
    checkins: true,
    alerts: true,
    email: true
  },
  orgProfiles: {
    'sv-hospital': {
      name: 'Sri Venkateswara Multi-Speciality Hospital',
      department: 'Department of Orthopaedic Surgery & Spine Care',
      emergencyPhone: '+91 44 2499 0100',
      receptionPhone: '+91 44 2499 1000'
    },
    'kauvery-hospital': {
      name: 'Kauvery Medical Centre',
      department: 'Department of General Surgery & Minimal Access Surgery',
      emergencyPhone: '+91 44 4000 0100',
      receptionPhone: '+91 44 4000 6000'
    },
    'cio-ortho': {
      name: 'Chennai Institute of Orthopaedics',
      department: 'Department of Arthroscopy & Sports Medicine',
      emergencyPhone: '+91 44 2626 0100',
      receptionPhone: '+91 44 2626 8000'
    },
    'metro-alpha': {
      name: 'Sri Venkateswara Multi-Speciality Hospital',
      department: 'Department of Orthopaedic Surgery & Spine Care',
      emergencyPhone: '+91 44 2499 0100',
      receptionPhone: '+91 44 2499 1000'
    },
    'green-valley': {
      name: 'Kauvery Medical Centre',
      department: 'Department of General Surgery & Minimal Access Surgery',
      emergencyPhone: '+91 44 4000 0100',
      receptionPhone: '+91 44 4000 6000'
    },
    'citycare': {
      name: 'Chennai Institute of Orthopaedics',
      department: 'Department of Arthroscopy & Sports Medicine',
      emergencyPhone: '+91 44 2626 0100',
      receptionPhone: '+91 44 2626 8000'
    }
  }
};
