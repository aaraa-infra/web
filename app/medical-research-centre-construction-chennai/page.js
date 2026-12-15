import '../industrial-projects/industrial-projects.css';
import MedicalResearchView from '@/components/institutional-pages/MedicalResearchView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/medical-research-centre-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/medical-research-centre-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Medical Research Centre Construction Company in Chennai | AARAA' },
  description:
    'AARAA Infrastructure provides medical research centre construction in Chennai, including research laboratories, clinical research facilities, biomedical infrastructure, interiors and MEP works.',
  keywords: [
    'Medical Research Centre Construction Company in Chennai',
    'Medical research centre construction contractors in Chennai',
    'Biomedical research facility construction',
    'Clinical research centre construction',
    'Medical college research infrastructure',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Medical Research Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction solutions for medical research centres, biomedical laboratories, clinical research facilities and healthcare research infrastructure.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Medical Research Centre Construction Company in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical Research Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction solutions for medical research centres, biomedical laboratories, clinical research facilities and healthcare research infrastructure.',
    images: [ogImageUrl],
  },
};

export default function MedicalResearchCentreConstructionChennaiPage() {
  return <MedicalResearchView />;
}
