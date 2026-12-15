import '../industrial-projects/industrial-projects.css';
import AdminContractorsView from '@/components/institutional-pages/AdminContractorsView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/administrative-building-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/administrative-building-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Administrative Building Contractors in Chennai | AARAA Infrastructure' },
  description:
    'Looking for administrative building contractors in Chennai? AARAA Infrastructure delivers civil construction, interiors, MEP and turnkey office building solutions.',
  keywords: [
    'Administrative Building Contractors in Chennai',
    'Administrative Building Construction Company Chennai',
    'Office Building Contractors Chennai',
    'Government Administrative Building Contractors',
    'Corporate Office Building Construction Chennai',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Administrative Building Construction Contractors in Chennai',
    description:
      'Integrated civil, structural, interior and MEP construction solutions for administrative buildings and office infrastructure.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Administrative Building Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Administrative Building Construction Contractors in Chennai',
    description:
      'Integrated civil, structural, interior and MEP construction solutions for administrative buildings and office infrastructure.',
    images: [ogImageUrl],
  },
};

export default function AdministrativeBuildingContractorsChennaiPage() {
  return <AdminContractorsView />;
}
