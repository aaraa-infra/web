import '../industrial-projects/industrial-projects.css';
import TrainingCentreView from '@/components/institutional-pages/TrainingCentreView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/training-centre-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/training-centre-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Training Centre Construction Company in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure provides training centre construction in Chennai, including skill development centres, vocational institutes, technical training facilities and turnkey civil, interior and MEP works.',
  keywords: [
    'Training Centre Construction Chennai',
    'Training centre construction company in Chennai',
    'Industrial training centre construction',
    'Skill development centre construction Chennai',
    'Vocational training institute construction',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Training Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Turnkey construction solutions for industrial training centres, vocational institutes, technical learning facilities and corporate training campuses.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Training Centre Construction Company in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Training Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Turnkey construction solutions for industrial training centres, vocational institutes, technical learning facilities and corporate training campuses.',
    images: [ogImageUrl],
  },
};

export default function TrainingCentreConstructionChennaiPage() {
  return <TrainingCentreView />;
}
