import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://scoutsignal.akshays-feb15.chatgpt.site'),
  title: 'ScoutSignal — Football Market Intelligence',
  description: 'Forecast football player values, performance trajectories, and likely next clubs.',
  openGraph: {
    title: 'ScoutSignal — Football Market Intelligence',
    description: 'Football market intelligence.',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ScoutSignal — Football Market Intelligence',
    description: 'Football market intelligence.',
    images: ['/og.png'],
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
