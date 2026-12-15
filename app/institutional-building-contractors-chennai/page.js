import '../industrial-projects/industrial-projects.css';
import InstitutionalBuildingView from '@/components/institutional-pages/InstitutionalBuildingView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/institutional-building-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/institutional-building-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Institutional Building Contractors in Chennai | AARAA Infrastructure' },
  description:
    'Looking for institutional building contractors in Chennai? AARAA Infrastructure undertakes civil, structural, interior and MEP construction for educational, healthcare and public institutional buildings.',
  keywords: [
    'Institutional Building Contractors in Chennai',
    'Institutional construction contractors Chennai',
    'Institutional building construction company Chennai',
    'Institutional civil contractors Chennai',
    'Institutional EPC contractors Chennai',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Institutional Building Contractors in Chennai | AARAA',
    description:
      'Civil, structural, interior and MEP construction services for institutional buildings, educational campuses, healthcare facilities and public infrastructure.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Institutional Building Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Building Contractors in Chennai | AARAA',
    description:
      'Civil, structural, interior and MEP construction services for institutional buildings, educational campuses, healthcare facilities and public infrastructure.',
    images: [ogImageUrl],
  },
};

export default function InstitutionalBuildingContractorsChennaiPage() {
  return <InstitutionalBuildingView />;
}
