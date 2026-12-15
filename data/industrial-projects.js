import { HUB_PAGE, SECTOR_PAGES } from './industrial-projects-sectors';
import { LOCATION_PAGES } from './industrial-projects-locations';

export { AARAA_CONTACT, SITE_URL, CORE_SERVICE_LINKS, PORTFOLIO_LINKS, DELIVERY_APPROACH } from './industrial-projects-shared';
export { HUB_PAGE, SECTOR_PAGES, LOCATION_PAGES };

const ALL_SUB_PAGES = [...SECTOR_PAGES, ...LOCATION_PAGES];

export function getAllIndustrialSlugs() {
  return ALL_SUB_PAGES.map((p) => p.slug);
}

export function getIndustrialPageBySlug(slug) {
  if (!slug) return HUB_PAGE;
  return ALL_SUB_PAGES.find((p) => p.slug === slug) || null;
}

export function getLocationsForSector(sectorSlug) {
  return LOCATION_PAGES.filter((loc) => loc.sectorSlug === sectorSlug && loc.indexable);
}

export function getIndexableIndustrialPaths() {
  const pages = [HUB_PAGE, ...ALL_SUB_PAGES].filter((p) => p.indexable);
  return pages.map((p) => p.urlPath);
}
