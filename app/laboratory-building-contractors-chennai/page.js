import '../industrial-projects/industrial-projects.css';
import LaboratoryBuildingView from '@/components/institutional-pages/LaboratoryBuildingView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/laboratory-building-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/laboratory-building-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Laboratory Building Contractors in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure provides laboratory building construction in Chennai for educational, research, healthcare and industrial facilities, including civil, interior and MEP works.',
  keywords: [
    'Laboratory Building Contractors Chennai',
    'Laboratory construction company in Chennai',
    'Educational laboratory construction',
    'Industrial testing laboratory construction',
    'Research laboratory building contractors',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Laboratory Building Contractors in Chennai | AARAA Infrastructure',
    description:
      'Construction and turnkey execution solutions for educational laboratories, research facilities, engineering labs and industrial testing buildings.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Laboratory Building Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Laboratory Building Contractors in Chennai | AARAA Infrastructure',
    description:
      'Construction and turnkey execution solutions for educational laboratories, research facilities, engineering labs and industrial testing buildings.',
    images: [ogImageUrl],
  },
};

export default function LaboratoryBuildingContractorsChennaiPage() {
  return <LaboratoryBuildingView />;
}
