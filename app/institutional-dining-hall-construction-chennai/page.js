import '../industrial-projects/industrial-projects.css';
import DiningHallView from '@/components/institutional-pages/DiningHallView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/institutional-dining-hall-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/institutional-dining-hall-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Institutional Dining Hall Construction Contractors in Chennai | AARAA' },
  description:
    'AARAA Infrastructure provides institutional dining hall construction in Chennai, including college cafeterias, school dining halls, hostel mess facilities, kitchen infrastructure, interiors and MEP works.',
  keywords: [
    'Institutional Dining Hall Construction Chennai',
    'Institutional Dining Hall Contractors Chennai',
    'College Dining Hall Construction Chennai',
    'School Dining Hall Contractors Chennai',
    'Hostel Mess Construction Chennai',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Institutional Dining Hall Construction Contractors in Chennai | AARAA',
    description:
      'AARAA Infrastructure provides institutional dining hall construction in Chennai, including college cafeterias, school dining halls, hostel mess facilities, kitchen infrastructure, interiors and MEP works.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Institutional Dining Hall Construction Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Dining Hall Construction Contractors in Chennai | AARAA',
    description:
      'AARAA Infrastructure provides institutional dining hall construction in Chennai, including college cafeterias, school dining halls, hostel mess facilities, kitchen infrastructure, interiors and MEP works.',
    images: [ogImageUrl],
  },
};

export default function InstitutionalDiningHallConstructionChennaiPage() {
  return <DiningHallView />;
}
