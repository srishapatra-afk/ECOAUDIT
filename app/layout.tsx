import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'EcoAudit — Community Waste Logger',
  description:
    'Track and audit community waste disposal with verified geolocation. Log waste entries and view live aggregated metrics on the EcoAudit dashboard.',
  keywords: ['waste management', 'eco audit', 'community', 'recycling', 'geolocation'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
