import '../industrial-projects/industrial-projects.css';
import HostelBuildingView from '@/components/institutional-pages/HostelBuildingView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/hostel-building-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/hostel-building-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Hostel Building Contractors in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure provides hostel building construction in Chennai, including civil, structural, MEP, interiors and turnkey contracting for educational and institutional accommodation projects.',
  keywords: [
    'Hostel Building Contractors in Chennai',
    'Student Hostel Construction Chennai',
    "Boys' and Girls' Hostel Construction",
    'University Accommodation Construction',
    'Institutional Residential Building Contractors',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Hostel Building Contractors in Chennai | AARAA Infrastructure',
    description:
      "Construction solutions for student hostels, boys' and girls' hostels, university accommodation and institutional residential buildings.",
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Hostel Building Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hostel Building Contractors in Chennai | AARAA Infrastructure',
    description:
      "Construction solutions for student hostels, boys' and girls' hostels, university accommodation and institutional residential buildings.",
    images: [ogImageUrl],
  },
};

export default function HostelBuildingContractorsChennaiPage() {
  return <HostelBuildingView />;
}
