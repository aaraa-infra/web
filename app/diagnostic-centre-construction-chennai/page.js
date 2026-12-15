import '../industrial-projects/industrial-projects.css';
import DiagnosticCentreView from '@/components/institutional-pages/DiagnosticCentreView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/diagnostic-centre-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/diagnostic-centre-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Diagnostic Centre Construction Company in Chennai | AARAA' },
  description:
    'AARAA Infrastructure provides diagnostic centre construction in Chennai, including pathology labs, imaging centres, radiology facilities, interiors, civil works and MEP execution.',
  keywords: [
    'Diagnostic Centre Construction Company in Chennai',
    'Diagnostic centre construction contractors in Chennai',
    'Diagnostic laboratory construction Chennai',
    'Medical imaging centre construction',
    'Radiology centre construction contractors',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Diagnostic Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction solutions for diagnostic centres, pathology laboratories, imaging facilities and healthcare diagnostic infrastructure.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Diagnostic Centre Construction Company in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Diagnostic Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction solutions for diagnostic centres, pathology laboratories, imaging facilities and healthcare diagnostic infrastructure.',
    images: [ogImageUrl],
  },
};

export default function DiagnosticCentreConstructionChennaiPage() {
  return <DiagnosticCentreView />;
}
