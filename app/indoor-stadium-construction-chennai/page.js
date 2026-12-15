import '../industrial-projects/industrial-projects.css';
import IndoorStadiumView from '@/components/institutional-pages/IndoorStadiumView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/indoor-stadium-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/indoor-stadium-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Indoor Stadium Construction Contractors in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure provides indoor stadium construction solutions in Chennai, covering civil works, structural roofing, large-span buildings, MEP services and turnkey execution.',
  keywords: [
    'Indoor Stadium Construction Contractors in Chennai',
    'Indoor Sports Arena Construction Chennai',
    'Large-Span Sports Hall Construction',
    'PEB Indoor Stadium Roofing',
    'Institutional Indoor Stadium Tamil Nadu',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Indoor Stadium Construction in Chennai | AARAA Infrastructure',
    description:
      'Construction solutions for indoor stadiums, multi-purpose sports arenas, covered sports halls and institutional sports facilities.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Indoor Stadium Construction Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Indoor Stadium Construction in Chennai | AARAA Infrastructure',
    description:
      'Construction solutions for indoor stadiums, multi-purpose sports arenas, covered sports halls and institutional sports facilities.',
    images: [ogImageUrl],
  },
};

export default function IndoorStadiumConstructionChennaiPage() {
  return <IndoorStadiumView />;
}
