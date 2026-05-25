import type {Metadata} from 'next';
import { Urbanist } from 'next/font/google';
import './globals.css'; // Global styles

const urbanist = Urbanist({ 
  subsets: ['latin'],
  variable: '--font-urbanist',
});

export const metadata: Metadata = {
  title: 'Quick-Bite University',
  description: 'Pide y recoge sin hacer fila',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es" className={urbanist.variable}>
      <body suppressHydrationWarning className="font-sans antialiased text-gray-800 bg-surface">
        {children}
      </body>
    </html>
  );
}
