import '../industrial-projects/industrial-projects.css';
import pages from '@/data/institutional-pages.json';
import InstitutionalPageView, { buildInstitutionalMetadata } from '@/components/institutional-pages/InstitutionalPageView';

const page = pages.find((p) => p.slug === 'academic-block-auditorium-construction-chennai');

export const metadata = buildInstitutionalMetadata(page);

export default function Page() {
  return <InstitutionalPageView page={page} />;
}
