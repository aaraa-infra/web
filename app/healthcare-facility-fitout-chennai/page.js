import '../industrial-projects/industrial-projects.css';
import HealthcareFitoutView from '@/components/institutional-pages/HealthcareFitoutView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/healthcare-facility-fitout-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/healthcare-facility-fitout-chennai.webp`;

export const metadata = {
  title: { absolute: 'Healthcare Facility Fit-Out Contractors in Chennai | AARAA' },
  description:
    'AARAA Infrastructure provides healthcare facility fit-outs in Chennai, including hospital interiors, clinic fit-outs, diagnostic centres, civil works, MEP and renovation.',
  keywords: [
    'Healthcare Facility Fit-Out Contractors in Chennai',
    'Healthcare interior fit-out contractors in Chennai',
    'Hospital interior fit-out contractors',
    'Clinic interior contractors in Chennai',
    'Healthcare facility renovation contractors',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Healthcare Facility Fit-Out in Chennai | AARAA Infrastructure',
    description:
      'Integrated healthcare interior fit-outs, civil modifications, MEP execution and renovation solutions for hospitals, clinics, diagnostic centres and medical facilities.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Healthcare Facility Fit-Out Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Healthcare Facility Fit-Out in Chennai | AARAA Infrastructure',
    description:
      'Integrated healthcare interior fit-outs, civil modifications, MEP execution and renovation solutions for hospitals, clinics, diagnostic centres and medical facilities.',
    images: [ogImageUrl],
  },
};

export default function HealthcareFacilityFitoutChennaiPage() {
  return <HealthcareFitoutView />;
}
