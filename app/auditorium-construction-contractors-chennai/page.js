import '../industrial-projects/industrial-projects.css';
import AuditoriumView from '@/components/institutional-pages/AuditoriumView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/auditorium-construction-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/auditorium-construction-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Auditorium Construction Contractors in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure provides auditorium construction, civil works, structural roofing, interior fit-outs and MEP solutions for educational, institutional and commercial auditoriums in Chennai.',
  keywords: [
    'Auditorium Construction Contractors in Chennai',
    'Auditorium Construction Company Chennai',
    'Auditorium Building Contractors Chennai',
    'Turnkey Auditorium Construction Chennai',
    'College Auditorium Construction Contractors',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Auditorium Construction Contractors in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, structural, interior and MEP construction solutions for educational, institutional, corporate and multipurpose auditoriums.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Auditorium Construction Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Auditorium Construction Contractors in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, structural, interior and MEP construction solutions for educational, institutional, corporate and multipurpose auditoriums.',
    images: [ogImageUrl],
  },
};

export default function AuditoriumConstructionContractorsChennaiPage() {
  return <AuditoriumView />;
}
