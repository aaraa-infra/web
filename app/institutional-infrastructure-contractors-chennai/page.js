import '../industrial-projects/industrial-projects.css';
import InstitutionalInfraContractorsView from '@/components/institutional-pages/InstitutionalInfraContractorsView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/institutional-infrastructure-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/institutional-infrastructure-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Institutional Infrastructure Contractors in Chennai | AARAA' },
  description:
    'AARAA Infrastructure provides institutional infrastructure contracting in Chennai, including campus development, educational and healthcare buildings, civil works, interiors, MEP and renovation.',
  keywords: [
    'Institutional Infrastructure Contractors in Chennai',
    'Institutional infrastructure company Chennai',
    'Institutional construction contractors Chennai',
    'Institutional EPC contractors Chennai',
    'Institutional campus development contractors',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Institutional Infrastructure Contractors in Chennai | AARAA Infrastructure',
    description:
      'Integrated institutional infrastructure construction, campus development, civil, interiors and MEP contracting services across Chennai and Tamil Nadu.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Institutional Infrastructure Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Infrastructure Contractors in Chennai | AARAA Infrastructure',
    description:
      'Integrated institutional infrastructure construction, campus development, civil, interiors and MEP contracting services across Chennai and Tamil Nadu.',
    images: [ogImageUrl],
  },
};

export default function InstitutionalInfrastructureContractorsChennaiPage() {
  return <InstitutionalInfraContractorsView />;
}
