import { notFound } from 'next/navigation';
import '../industrial-projects.css';
import { getAllIndustrialSlugs, getIndustrialPageBySlug } from '@/data/industrial-projects';
import IndustrialPageView, { buildIndustrialMetadata } from '@/components/industrial-projects/IndustrialPageView';

export function generateStaticParams() {
  return getAllIndustrialSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getIndustrialPageBySlug(slug);
  if (!page) return {};
  return buildIndustrialMetadata(page);
}

export default async function IndustrialProjectDetailPage({ params }) {
  const { slug } = await params;
  const page = getIndustrialPageBySlug(slug);
  if (!page) {
    notFound();
  }
  return <IndustrialPageView page={page} />;
}
