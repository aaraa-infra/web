import '../industrial-projects/industrial-projects.css';
import SkillDevelopmentView from '@/components/institutional-pages/SkillDevelopmentView';
import { SITE_URL } from '@/data/industrial-projects';

const canonicalUrl = `${SITE_URL}/skill-development-centre-construction-chennai/`;
const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/skill-development-centre-construction-chennai.webp`;

export const metadata = {
  title: { absolute: 'Skill Development Centre Construction in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure provides skill development centre construction in Chennai, including vocational training buildings, industrial workshops, technical laboratories and turnkey civil, interior and MEP works.',
  keywords: [
    'Skill Development Centre Construction Chennai',
    'Skill development centre construction company Chennai',
    'Vocational training centre construction Chennai',
    'Industrial skill development centre construction',
    'Multi-trade training centre construction',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Skill Development Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Construction solutions for vocational training centres, industrial skill development facilities, technical workshops and workforce training campuses.',
    url: canonicalUrl,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 675,
        alt: 'Skill Development Centre Construction in Chennai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skill Development Centre Construction in Chennai | AARAA Infrastructure',
    description:
      'Construction solutions for vocational training centres, industrial skill development facilities, technical workshops and workforce training campuses.',
    images: [ogImageUrl],
  },
};

export default function SkillDevelopmentCentreConstructionChennaiPage() {
  return <SkillDevelopmentView />;
}
