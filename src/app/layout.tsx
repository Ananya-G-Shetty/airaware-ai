import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AirAware AI — Smarter choices for cleaner air',
  description: 'GenAI-powered Urban Air Quality Assistant helping families and communities navigate severe winter smog with personalized low-emission routines, indoor air hacks, and sustainable swaps.',
  keywords: ['Air Quality', 'Urban Smog', 'AQI Assistant', 'Sustainability', 'Indoor Air Quality', 'Clean Air'],
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-teal-100 selection:text-teal-900">
        {children}
      </body>
    </html>
  );
}
