import '../industrial-projects/industrial-projects.css';
import InstitutionalCompanyView from '@/components/institutional-pages/InstitutionalCompanyView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/institutional-construction-company-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/institutional-construction-company-chennai.webp`;

export const metadata = {
  title: { absolute: 'Institutional Construction Company in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure is an institutional construction company in Chennai offering civil construction, turnkey EPC, MEP, interiors and renovation solutions for educational, healthcare, government and commercial institutions.',
  keywords: [
    'Institutional Construction Company Chennai',
    'Institutional Construction Contractors Chennai',
    'Institutional Building Contractors Chennai',
    'Institutional EPC Contractors Chennai',
    'Institutional Turnkey Construction Chennai',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Institutional Construction Company in Chennai | AARAA',
    description:
      'Integrated civil, interior and MEP construction solutions for educational, healthcare, government and commercial institutional projects.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Institutional Construction Company in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Construction Company in Chennai | AARAA',
    description:
      'Integrated civil, interior and MEP construction solutions for educational, healthcare, government and commercial institutional projects.',
    images: [ogImageUrl],
  },
};

export default function InstitutionalConstructionCompanyChennaiPage() {
  return <InstitutionalCompanyView />;
}
