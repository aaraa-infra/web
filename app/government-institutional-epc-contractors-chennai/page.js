import '../industrial-projects/industrial-projects.css';
import GovInstitutionalEpcView from '@/components/institutional-pages/GovInstitutionalEpcView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/government-institutional-epc-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/government-institutional-epc-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Government Institutional EPC Contractors in Chennai | AARAA' },
  description:
    'AARAA Infrastructure offers government institutional construction and EPC solutions in Chennai, including civil works, administrative buildings, educational facilities, healthcare infrastructure, interiors and MEP services.',
  keywords: [
    'Government Institutional EPC Contractors Chennai',
    'Government Institutional Contractors Chennai',
    'Government Building EPC Contractors Chennai',
    'Government Infrastructure Contractors Chennai',
    'Public Building Construction Contractors Chennai',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Government Institutional EPC Contractors in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior, MEP and construction execution capabilities for government and public institutional infrastructure.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Government Institutional EPC Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Government Institutional EPC Contractors in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior, MEP and construction execution capabilities for government and public institutional infrastructure.',
    images: [ogImageUrl],
  },
};

export default function GovernmentInstitutionalEpcContractorsChennaiPage() {
  return <GovInstitutionalEpcView />;
}
