import '../industrial-projects/industrial-projects.css';
import InstitutionalProjectContractorsView from '@/components/institutional-pages/InstitutionalProjectContractorsView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/institutional-project-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/institutional-project-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Institutional Project Contractors in Chennai | AARAA' },
  description:
    'Looking for institutional project contractors in Chennai? AARAA Infrastructure undertakes civil, structural, interior and MEP construction projects for educational, healthcare and public facilities.',
  keywords: [
    'Institutional Project Contractors Chennai',
    'Institutional project contractors in Chennai',
    'Institutional construction project contractors',
    'Institutional building project execution',
    'Institutional construction company Chennai',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Institutional Project Contractors in Chennai | AARAA Infrastructure',
    description:
      'Construction project execution for educational, healthcare, administrative and institutional facilities. Civil, interiors and MEP contracting by AARAA Infrastructure.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Institutional Project Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Project Contractors in Chennai | AARAA Infrastructure',
    description:
      'Construction project execution for educational, healthcare, administrative and institutional facilities. Civil, interiors and MEP contracting by AARAA Infrastructure.',
    images: [ogImageUrl],
  },
};

export default function InstitutionalProjectContractorsChennaiPage() {
  return <InstitutionalProjectContractorsView />;
}
