import './industrial-projects.css';
import { HUB_PAGE } from '@/data/industrial-projects';
import IndustrialPageView, { buildIndustrialMetadata } from '@/components/industrial-projects/IndustrialPageView';

export const metadata = buildIndustrialMetadata(HUB_PAGE);

export default function IndustrialProjectsHubPage() {
  return <IndustrialPageView page={HUB_PAGE} />;
}
