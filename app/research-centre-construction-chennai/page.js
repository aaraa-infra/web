import '../industrial-projects/industrial-projects.css';
import ResearchCentreView from '@/components/institutional-pages/ResearchCentreView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/research-centre-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/research-centre-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Research Centre Construction Company in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure provides research centre construction, institutional civil works, MEP services and turnkey EPC solutions in Chennai and Tamil Nadu.',
  keywords: [
    'Research Centre Construction Company in Chennai',
    'Research Centre Construction Contractors Chennai',
    'R&D Centre Construction Company Chennai',
    'Research Facility Construction Tamil Nadu',
    'Scientific Research Building Contractors',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Research Centre Construction Company in Chennai | AARAA Infrastructure',
    description:
      'AARAA Infrastructure provides research centre construction, institutional civil works, MEP services and turnkey EPC solutions in Chennai and Tamil Nadu.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Research Centre Construction Company in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Research Centre Construction Company in Chennai | AARAA Infrastructure',
    description:
      'AARAA Infrastructure provides research centre construction, institutional civil works, MEP services and turnkey EPC solutions in Chennai and Tamil Nadu.',
    images: [ogImageUrl],
  },
};

export default function ResearchCentreConstructionChennaiPage() {
  return <ResearchCentreView />;
}
