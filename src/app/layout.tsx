import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/providers';

export const metadata: Metadata = {
  title: 'SurgiWise — Multi-Hospital Post-Operative Continuity Platform',
  description:
    'SurgiWise is an enterprise clinical platform connecting surgical hospitals, attending surgeons, patients, and physical rehabilitation centers for post-operative continuity of care.',
  icons: {
    icon: '/surgiwise-logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-slate-50 antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
