import { CaregiverPermission } from '@/types/surgiwise';

export const INITIAL_CAREGIVERS: CaregiverPermission[] = [
  // Sri Venkateswara Hospital — Karthik Raj Caregivers
  {
    id: 'cg-sv-01',
    patientId: 'pat-sv-1',
    name: 'K. Anandhi',
    relationship: 'Spouse',
    email: 'anandhi.k@family.surgiwise.in',
    phone: '+91 98401 23456',
    permissions: {
      viewRecoveryPlan: true,
      submitCheckins: true,
      viewAppointments: true,
      accessMedicalRecords: true
    },
    status: 'active',
    addedDate: '2026-10-30'
  },
  {
    id: 'cg-sv-02',
    patientId: 'pat-sv-1',
    name: 'R. Vignesh',
    relationship: 'Adult Child',
    email: 'vignesh.karthik@family.surgiwise.in',
    phone: '+91 98401 23457',
    permissions: {
      viewRecoveryPlan: true,
      submitCheckins: false,
      viewAppointments: true,
      accessMedicalRecords: false
    },
    status: 'active',
    addedDate: '2026-10-31'
  },

  // Kauvery Hospital — Meenakshi Sundaram Caregivers
  {
    id: 'cg-kauv-01',
    patientId: 'pat-kauv-1',
    name: 'R. Sundaram',
    relationship: 'Spouse',
    email: 'sundaram.r@family.surgiwise.in',
    phone: '+91 98402 34567',
    permissions: {
      viewRecoveryPlan: true,
      submitCheckins: true,
      viewAppointments: true,
      accessMedicalRecords: true
    },
    status: 'active',
    addedDate: '2026-10-30'
  },
  {
    id: 'cg-kauv-02',
    patientId: 'pat-kauv-1',
    name: 'S. Divya',
    relationship: 'Adult Child',
    email: 'divya.sundaram@family.surgiwise.in',
    phone: '+91 98402 34568',
    permissions: {
      viewRecoveryPlan: true,
      submitCheckins: true,
      viewAppointments: true,
      accessMedicalRecords: false
    },
    status: 'active',
    addedDate: '2026-10-31'
  },

  // Chennai Institute of Orthopaedics — Arjun Kumar Caregivers
  {
    id: 'cg-cio-01',
    patientId: 'pat-cio-1',
    name: 'Preethi Kumar',
    relationship: 'Sister',
    email: 'preethi.k@family.surgiwise.in',
    phone: '+91 98403 45678',
    permissions: {
      viewRecoveryPlan: true,
      submitCheckins: true,
      viewAppointments: true,
      accessMedicalRecords: true
    },
    status: 'active',
    addedDate: '2026-10-28'
  },
  {
    id: 'cg-cio-02',
    patientId: 'pat-cio-1',
    name: 'S. Kumar',
    relationship: 'Parent',
    email: 'kumar.s@family.surgiwise.in',
    phone: '+91 98403 45679',
    permissions: {
      viewRecoveryPlan: true,
      submitCheckins: false,
      viewAppointments: true,
      accessMedicalRecords: false
    },
    status: 'active',
    addedDate: '2026-10-28'
  }
];
