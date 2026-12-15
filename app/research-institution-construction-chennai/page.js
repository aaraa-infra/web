import '../industrial-projects/industrial-projects.css';
import ResearchInstitutionView from '@/components/institutional-pages/ResearchInstitutionView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/research-institution-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/research-institution-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Research Institution Construction Company in Chennai | AARAA' },
  description:
    'AARAA Infrastructure provides research institution construction in Chennai, including R&D buildings, research campuses, laboratories, technical facilities and turnkey civil, interior and MEP works.',
  keywords: [
    'Research Institution Construction Chennai',
    'Research institution construction company Chennai',
    'Research building contractors Chennai',
    'R&D centre construction company',
    'Scientific research facility construction',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Research Institution Construction in Chennai | AARAA Infrastructure',
    description:
      'Construction and turnkey execution solutions for research institutions, R&D centres, scientific facilities and technical research campuses.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Research Institution Construction Company in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Research Institution Construction in Chennai | AARAA Infrastructure',
    description:
      'Construction and turnkey execution solutions for research institutions, R&D centres, scientific facilities and technical research campuses.',
    images: [ogImageUrl],
  },
};

export default function ResearchInstitutionConstructionChennaiPage() {
  return <ResearchInstitutionView />;
}
