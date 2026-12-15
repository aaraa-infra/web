import '../industrial-projects/industrial-projects.css';
import SportsComplexView from '@/components/institutional-pages/SportsComplexView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/sports-complex-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/sports-complex-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Sports Complex Construction Contractors in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure provides sports complex construction in Chennai, including civil works, indoor sports facilities, structural roofing, MEP services, interiors and turnkey project execution.',
  keywords: [
    'Sports Complex Construction Contractors in Chennai',
    'Indoor Sports Complex Construction Chennai',
    'Sports Hall Construction Contractors',
    'Institutional Sports Infrastructure Tamil Nadu',
    'PEB Sports Complex Construction',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Sports Complex Construction in Chennai | AARAA Infrastructure',
    description:
      'Turnkey construction solutions for sports complexes, indoor arenas, training facilities and institutional sports infrastructure in Chennai and Tamil Nadu.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Sports Complex Construction Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sports Complex Construction in Chennai | AARAA Infrastructure',
    description:
      'Turnkey construction solutions for sports complexes, indoor arenas, training facilities and institutional sports infrastructure in Chennai and Tamil Nadu.',
    images: [ogImageUrl],
  },
};

export default function SportsComplexConstructionChennaiPage() {
  return <SportsComplexView />;
}
