import '../industrial-projects/industrial-projects.css';
import InstitutionalEpcView from '@/components/institutional-pages/InstitutionalEpcView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/institutional-epc-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/institutional-epc-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Institutional EPC Contractors in Chennai | AARAA Infrastructure' },
  description:
    'Looking for institutional EPC contractors in Chennai? AARAA Infrastructure delivers turnkey civil construction, interiors, MEP and institutional infrastructure solutions across Tamil Nadu.',
  keywords: [
    'Institutional EPC Contractors in Chennai',
    'Institutional Construction Company in Chennai',
    'Turnkey Institutional Contractors in Tamil Nadu',
    'Institutional Building Contractors',
    'Institutional Infrastructure Development',
    'Institutional Civil and MEP Contractors',
    'Educational Infrastructure EPC Contractors',
    'Institutional Design and Build Contractors',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Institutional EPC Contractors in Chennai | AARAA Infrastructure',
    description:
      'Looking for institutional EPC contractors in Chennai? AARAA Infrastructure delivers turnkey civil construction, interiors, MEP and institutional infrastructure solutions across Tamil Nadu.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Institutional EPC Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional EPC Contractors in Chennai | AARAA Infrastructure',
    description:
      'Looking for institutional EPC contractors in Chennai? AARAA Infrastructure delivers turnkey civil construction, interiors, MEP and institutional infrastructure solutions across Tamil Nadu.',
    images: [ogImageUrl],
  },
};

export default function InstitutionalEpcContractorsChennaiPage() {
  return <InstitutionalEpcView />;
}
