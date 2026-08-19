import type { Metadata } from 'next';
import {
  Playfair_Display,
  Inter,
  Space_Grotesk,
  IBM_Plex_Sans,
  Source_Serif_4,
} from 'next/font/google';
import './globals.css';
import MouseTrailer from '@/components/MouseTrailer';
import { LicenseProvider } from '@/components/license-provider';
import { ChromeGate } from '@/components/chrome-gate';
import { LICENSE_CONFIG } from '@/lib/license-config';

// Still the serif on the content routes (/blog, /calculators, /calendar, /library).
// Italic was declared but never paired with font-serif anywhere, and Google no longer
// serves those variant files — loading it broke the production build.
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
});

// 300 carries the Stripe language on `/`, 900 carries Wise on `/home3`.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

// Linear's geometric display face on /home2, reused for Mastercard on /home10.
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

// Carbon's own face, for the IBM language on /home9.
const plex = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-plex',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

// Closest open substitute for Copernicus/Tiempos — the Claude language on /home7.
const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif',
  weight: ['300', '400', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Agrawal Mathur & Associates | Chartered Accountants',
  description:
    'Trusted Chartered Accounting & financial advisory services in Roorkee, Uttarakhand — tax planning, GST compliance, audits, and business incorporation.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${spaceGrotesk.variable} ${plex.variable} ${sourceSerif.variable}`}
    >
      <body className="font-sans antialiased">
        <LicenseProvider licenseKey={LICENSE_CONFIG.LICENSE_KEY}>
          <MouseTrailer />
          <ChromeGate>{children}</ChromeGate>
        </LicenseProvider>
      </body>
    </html>
  );
}
