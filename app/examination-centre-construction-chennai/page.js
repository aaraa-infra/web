import '../industrial-projects/industrial-projects.css';
import ExaminationCentreView from '@/components/institutional-pages/ExaminationCentreView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/examination-centre-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/examination-centre-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Examination Centre Construction Company in Chennai | AARAA' },
  description:
    'Looking for examination centre construction in Chennai? AARAA Infrastructure provides civil, structural, interior and MEP solutions for examination halls, CBT centres and assessment facilities.',
  keywords: [
    'Examination Centre Construction Chennai',
    'Examination centre construction company in Chennai',
    'Examination hall contractors Chennai',
    'Computer based testing centre construction Chennai',
    'CBT centre construction company',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Examination Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Construction and turnkey execution solutions for examination halls, computer-based testing centres, assessment facilities and institutional examination buildings.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Examination Centre Construction Company in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Examination Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Construction and turnkey execution solutions for examination halls, computer-based testing centres, assessment facilities and institutional examination buildings.',
    images: [ogImageUrl],
  },
};

export default function ExaminationCentreConstructionChennaiPage() {
  return <ExaminationCentreView />;
}
