import '../industrial-projects/industrial-projects.css';
import NursingCollegeView from '@/components/institutional-pages/NursingCollegeView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/nursing-college-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/nursing-college-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Nursing College Construction Company in Chennai | AARAA' },
  description:
    'AARAA Infrastructure provides nursing college construction in Chennai, including academic blocks, nursing laboratories, skill labs, hostels, interiors and MEP works.',
  keywords: [
    'Nursing College Construction Company in Chennai',
    'Nursing college construction contractors in Chennai',
    'B.Sc Nursing college construction',
    'Nursing laboratory construction',
    'Nursing college hostel construction',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Nursing College Construction in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction solutions for nursing colleges, nursing laboratories, academic blocks and healthcare education campuses.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Nursing College Construction Company in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nursing College Construction in Chennai | AARAA Infrastructure',
    description:
      'Integrated civil, interior and MEP construction solutions for nursing colleges, nursing laboratories, academic blocks and healthcare education campuses.',
    images: [ogImageUrl],
  },
};

export default function NursingCollegeConstructionChennaiPage() {
  return <NursingCollegeView />;
}
