import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import UcaasPartnerPage from '@/components/ucaas/UcaasPartnerPage';

// Served at ucaas.uponai.com/ (see src/middleware.ts) and reachable at /ucaas
// on the main and staging hosts for previews.
const sans = Geist({ subsets: ['latin'], variable: '--uc-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--uc-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { absolute: 'White-label phone system for UCaaS providers | UponAi Partners' },
  description:
    'Add a second white-label platform with an AI receptionist built in. No upfront cost, no long-term contract and no seats to buy. Refer, resell or white label UponAi.',
  alternates: { canonical: 'https://ucaas.uponai.com/' },
  // Not indexed until ucaas.uponai.com is live.
  robots: { index: false, follow: false },
};

export default function UcaasPage() {
  return (
    <div className={`${sans.variable} ${mono.variable}`}>
      <UcaasPartnerPage />
    </div>
  );
}
