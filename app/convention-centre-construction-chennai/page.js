import '../industrial-projects/industrial-projects.css';
import ConventionCentreView from '@/components/institutional-pages/ConventionCentreView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/convention-centre-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/convention-centre-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Convention Centre Construction Contractors in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure provides convention centre construction in Chennai, including civil, structural, PEB roofing, MEP, interiors, banquet halls and large-span event facilities.',
  keywords: [
    'Convention Centre Construction Contractors in Chennai',
    'Convention Hall Construction Chennai',
    'Banquet Hall Construction Contractors',
    'Marriage Hall Construction Chennai',
    'Large-Span Event Facility Construction',
    'PEB Roofing Convention Centre',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Convention Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Turnkey construction solutions for convention centres, banquet halls, event venues and multipurpose facilities across Chennai and Tamil Nadu.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Convention Centre Construction Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Convention Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Turnkey construction solutions for convention centres, banquet halls, event venues and multipurpose facilities across Chennai and Tamil Nadu.',
    images: [ogImageUrl],
  },
};

export default function ConventionCentreConstructionChennaiPage() {
  return <ConventionCentreView />;
}
