import '../industrial-projects/industrial-projects.css';
import HospitalCompanyView from '@/components/institutional-pages/HospitalCompanyView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/hospital-construction-company-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/hospital-construction-company-chennai.webp`;

export const metadata = {
  title: { absolute: 'Hospital Construction Company in Chennai | AARAA Infrastructure' },
  description:
    'Looking for a hospital construction company in Chennai? AARAA Infrastructure undertakes hospital civil construction, interiors, MEP works, turnkey execution, renovation and expansion.',
  keywords: [
    'Hospital Construction Company in Chennai',
    'Hospital construction contractors in Chennai',
    'Hospital building contractors in Chennai',
    'Multispeciality hospital construction company',
    'Turnkey hospital construction',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Hospital Construction Company in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction solutions for hospitals, healthcare facilities and medical infrastructure across Chennai and Tamil Nadu.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Hospital Construction Company in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hospital Construction Company in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction solutions for hospitals, healthcare facilities and medical infrastructure across Chennai and Tamil Nadu.',
    images: [ogImageUrl],
  },
};

export default function HospitalConstructionCompanyChennaiPage() {
  return <HospitalCompanyView />;
}
