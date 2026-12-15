import '../industrial-projects/industrial-projects.css';
import InstitutionalRenovationView from '@/components/institutional-pages/InstitutionalRenovationView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/institutional-renovation-contractors-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/institutional-renovation-contractors-chennai.webp`;

export const metadata = {
  title: { absolute: 'Institutional Renovation Contractors in Chennai | AARAA' },
  description:
    'AARAA Infrastructure provides institutional renovation in Chennai, including civil repairs, structural upgrades, interior refurbishment and MEP modernisation for schools, colleges and hospitals.',
  keywords: [
    'Institutional Renovation Contractors Chennai',
    'Institutional renovation contractors in Chennai',
    'Institutional building renovation Chennai',
    'Educational building renovation contractors',
    'Hospital renovation contractors Chennai',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Institutional Renovation Contractors in Chennai | AARAA Infrastructure',
    description:
      'Civil repairs, structural refurbishment, interior upgrades and MEP modernisation for educational, healthcare and institutional buildings.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Institutional Renovation Contractors in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Renovation Contractors in Chennai | AARAA Infrastructure',
    description:
      'Civil repairs, structural refurbishment, interior upgrades and MEP modernisation for educational, healthcare and institutional buildings.',
    images: [ogImageUrl],
  },
};

export default function InstitutionalRenovationContractorsChennaiPage() {
  return <InstitutionalRenovationView />;
}
