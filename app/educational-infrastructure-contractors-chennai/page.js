import '../industrial-projects/industrial-projects.css';
import EducationalInfraView from '@/components/institutional-pages/EducationalInfraView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/educational-infrastructure-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/educational-infrastructure-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Educational Infrastructure Contractors in Chennai | AARAA' },
  description:
    'AARAA Infrastructure provides educational infrastructure construction in Chennai, including school and college buildings, academic blocks, hostels, laboratories, auditoriums, interiors and MEP works.',
  keywords: [
    'Educational Infrastructure Contractors Chennai',
    'Educational Infrastructure Company Chennai',
    'Educational Construction Contractors Chennai',
    'School Infrastructure Contractors Chennai',
    'College Infrastructure Contractors Chennai',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Educational Infrastructure Contractors in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction solutions for schools, colleges, universities and educational campuses.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Educational Infrastructure Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Educational Infrastructure Contractors in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction solutions for schools, colleges, universities and educational campuses.',
    images: [ogImageUrl],
  },
};

export default function EducationalInfrastructureContractorsChennaiPage() {
  return <EducationalInfraView />;
}
