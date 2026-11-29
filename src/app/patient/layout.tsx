import { PatientLayout } from '@/components/patient/patient-layout';

export const metadata = {
  title: 'Patient Recovery Portal | SurgiWise',
  description: 'Personalized post-operative recovery roadmap, clinical records, doctor consultations, and peer support community.'
};

export default function PatientAppLayout({ children }: { children: React.ReactNode }) {
  return <PatientLayout>{children}</PatientLayout>;
}
