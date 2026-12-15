import '../industrial-projects/industrial-projects.css';
import HealthcareInfraView from '@/components/institutional-pages/HealthcareInfraView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/healthcare-infrastructure-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/healthcare-infrastructure-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Healthcare Infrastructure Contractors in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure provides healthcare infrastructure construction, civil works, interiors, MEP services and turnkey project execution in Chennai and Tamil Nadu.',
  keywords: [
    'Healthcare Infrastructure Contractors in Chennai',
    'Healthcare Infrastructure Construction Company Chennai',
    'Healthcare Construction Contractors Chennai',
    'Hospital Infrastructure Contractors Chennai',
    'Medical Infrastructure Development Chennai',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Healthcare Infrastructure Contractors in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, structural, interior and MEP construction solutions for hospitals, medical institutions and healthcare infrastructure.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Healthcare Infrastructure Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Healthcare Infrastructure Contractors in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, structural, interior and MEP construction solutions for hospitals, medical institutions and healthcare infrastructure.',
    images: [ogImageUrl],
  },
};

export default function HealthcareInfrastructureContractorsChennaiPage() {
  return <HealthcareInfraView />;
}
