import '../industrial-projects/industrial-projects.css';
import InstitutionalHealthcareView from '@/components/institutional-pages/InstitutionalHealthcareView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/institutional-healthcare-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/institutional-healthcare-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Institutional Healthcare Construction Company in Chennai | AARAA' },
  description:
    'AARAA Infrastructure undertakes institutional healthcare construction in Chennai, including hospital buildings, medical colleges, healthcare campuses, civil, interiors and MEP execution.',
  keywords: [
    'Institutional Healthcare Construction in Chennai',
    'Institutional healthcare construction company Chennai',
    'Healthcare infrastructure contractors Chennai',
    'Hospital building construction contractors',
    'Medical institution construction company',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Institutional Healthcare Construction in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction execution for hospitals, medical colleges, healthcare campuses and institutional medical facilities.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Institutional Healthcare Construction Company in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Healthcare Construction in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction execution for hospitals, medical colleges, healthcare campuses and institutional medical facilities.',
    images: [ogImageUrl],
  },
};

export default function InstitutionalHealthcareConstructionChennaiPage() {
  return <InstitutionalHealthcareView />;
}
