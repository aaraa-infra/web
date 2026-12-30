import {notFound, redirect} from 'next/navigation';
import fs from 'node:fs/promises';
import path from 'node:path';
import LegacyDocument from '@/components/LegacyDocument';
import BlogPostDetail from '@/components/BlogPostDetail';
import {loadLegacyPage} from '@/lib/legacy-page';
import {parseBlogPost} from '@/lib/blog-parser';
import {getHomepageSeoTitle} from '@/lib/company-info';

const JUNK_FILES = new Set([
  'gpt.html',
  'chat.html',
  'admin-dashboard.html',
  'career_old.html',
  'careesr.html',
  '25m.html'
]);

const REDIRECTS_MAP = {
  'index': '/',
  '400-mld-swro-desalination-project-perur-chennai': '/blog/400-mld-swro-desalination-project-perur-chennai',
  'aaraa-infrastructure-180mwp-leap-green-project-thoothukudi': '/blog/aaraa-infrastructure-180mwp-leap-green-project-thoothukudi',
  'km-palace-marriage-hall-kundrathur-chennai': '/blog/km-palace-marriage-hall-kundrathur-chennai',
  'solar-epc-civil-infrastructure-kudligi-karnataka': '/blog/solar-epc-civil-infrastructure-kudligi-karnataka',
  'work-shed-construction-gummidipoondi-chennai': '/blog/work-shed-construction-gummidipoondi-chennai',
  'blog/reliance-civil-interior-works-pallikaranai-chennai': '/blog/reliance-civil-interior-mep-fitout-chennai',
  'BOAT_Announcement': '/blog/official-boat-apprenticeship-partnership-civil-engineering',
  'new-blog': '/blog/official-boat-apprenticeship-partnership-civil-engineering',
  'blog-details': '/blog',
  'blog-post': '/blog',

  'raje_signature': '/raje',
  'forms/subcontractor': '/subcontractor-empanelment',
  'forms/partnership': '/strategic-partnerships',
  'forms/vendor': '/vendor-registration',
  'forms/joint-venture': '/joint-ventures',
  'forms/careers': '/careers',
  'forms/quick-enquiry': '/contact-us',

  'mgr-adarsh-school-mogappair-chennai': '/blog/mgr-adarsh-school-renovation-structural-repair-mogappair',
  'blog/mgr-adarsh-school-mogappair-chennai': '/blog/mgr-adarsh-school-renovation-structural-repair-mogappair',

  'KRC-Project': '/blog/external-development-krc-project-chennai',
  'blog/KRC-Project': '/blog/external-development-krc-project-chennai',

  'RCC-Precast-Drain': '/blog/construction-rcc-precast-drain-285-meters-chennai',
  'blog/RCC-Precast-Drain': '/blog/construction-rcc-precast-drain-285-meters-chennai',

  'blog-post-1': '/blog/gmit-students-practical-training-junior-site-engineers',
  'blog-post-2': '/blog/campus-recruitment-internship-program-gmit-davangere',
  'blog-post-3': '/blog/aaraa-infrastructure-180mwp-leap-green-project-thoothukudi',
  'blog-post-4': '/blog/solar-epc-civil-infrastructure-kudligi-karnataka',
  'blog-post-5': '/blog/reliance-civil-interior-mep-fitout-chennai',
  'blog/reliance-civil-interior-mep-fitout': '/blog/reliance-civil-interior-mep-fitout-chennai',
  'reliance-civil-interior-mep-fitout': '/blog/reliance-civil-interior-mep-fitout-chennai',
  'blog-post-6': '/blog/institutional-development-vibgyor-group-hinjewadi',
  'blog-post-7': '/blog/srm-green-pearl-research-block-andhra-pradesh',
  'institutional-development-precast-works-srm-university-andhra-pradesh': '/blog/srm-green-pearl-research-block-andhra-pradesh',
  'blog/institutional-development-precast-works-srm-university-andhra-pradesh': '/blog/srm-green-pearl-research-block-andhra-pradesh',
  'blog-post-8': '/blog/engineering-site-construction-internship-training-programme',
  'blog-post-9': '/blog/official-boat-apprenticeship-partnership-civil-engineering',
  'boat-apprenticeship-partner': '/blog/official-boat-apprenticeship-partnership-civil-engineering',
  'blog-post-10': '/blog/140-6-mw-wind-solar-hybrid-project-karnataka',
  'onam-celebration-at-our-office': '/blog/onam-celebration-at-our-office',
  'potluck-celebration-2026': '/blog/potluck-celebration-2026',
  'aaraa-mens-day-celebration-2026': '/blog/aaraa-mens-day-celebration-2026',
  'celebrating-the-men-of-aaraa': '/blog/aaraa-mens-day-celebration-2026',
  '140.6_MW_Capacity_Wind–Solar_Hybrid_Power_Project': '/blog/140-6-mw-wind-solar-hybrid-project-karnataka',
  '140.6_MW_Capacity_Wind-Solar_Hybrid_Power_Project': '/blog/140-6-mw-wind-solar-hybrid-project-karnataka',
  '140-6-mw-wind-solar-hybrid-power-project': '/blog/140-6-mw-wind-solar-hybrid-project-karnataka',
  'icr-civil-foundation-solar-project-toravi-karnataka': '/blog/icr-civil-foundation-solar-project-toravi-karnataka',
  'icr-civil-foundation-solar-project-toravi-karnataka.html': '/blog/icr-civil-foundation-solar-project-toravi-karnataka',
  'blog/icr-civil-foundation-solar-project-toravi-karnataka.html': '/blog/icr-civil-foundation-solar-project-toravi-karnataka',
  'shell-projet': '/blog/shell-petrol-bunk-wagholi-pune',
  'blog/shell-projet': '/blog/shell-petrol-bunk-wagholi-pune',
  'work_shed': '/blog/work-shed-construction-gummidipoondi-chennai',
  'rmk-tn': '/blog/ramky-industrial-construction-dobbaspet-karnataka',
  'marriage-hall-details': '/blog/km-palace-marriage-hall-kundrathur-chennai',
  '180-MWp-Solar-Power-Project-Tuticorin-TamilNadu': '/blog/aaraa-infrastructure-180mwp-leap-green-project-thoothukudi',
  '180-mwp-solar-power-project-tuticorin': '/blog/aaraa-infrastructure-180mwp-leap-green-project-thoothukudi',
  'blog/180-mwp-solar-power-project-tuticorin': '/blog/aaraa-infrastructure-180mwp-leap-green-project-thoothukudi',
  '400-MLD-SWRO-Desalination-Project-Perur-TamilNadu': '/blog/400-mld-swro-desalination-project-perur-chennai',
  'project-details-perur': '/blog/400-mld-swro-desalination-project-perur-chennai',
  'blog/rmky-industrial-construction-dobbaspet-karnataka': '/blog/ramky-industrial-construction-dobbaspet-karnataka',
  'rmky-industrial-construction-dobbaspet-karnataka': '/blog/ramky-industrial-construction-dobbaspet-karnataka',
  'industrial-development-blue-star-uthukottai': '/blog/industrial-development-blue-star-uthukottai',
  'vibgyor-institutional-development-hinjewadi': '/blog/institutional-development-vibgyor-group-hinjewadi',
  'blog/vibgyor-institutional-development-hinjewadi': '/blog/institutional-development-vibgyor-group-hinjewadi',
  'Institutional-Development-VIBGYOR-Group-Hinjewadi-Pune': '/blog/institutional-development-vibgyor-group-hinjewadi',
  'institutional-development-vibgyor-group-hinjewadi': '/blog/institutional-development-vibgyor-group-hinjewadi',
  'projects-details': '/completed-projects',
  'ongoingorchid-project': '/project-details-orchid',
  'orchid-project': '/project-details-orchid',
  'contact': '/contact-us',
  'privacy-policy': '/aaraa-privacy-policy',
  'copyright-policy': '/copyright-and-image-usage-policy',
  'copyright-image-usage-policy': '/copyright-and-image-usage-policy',
  'about-us': '/about',
  'our-services': '/services',
  'careers': '/careers',
  'leadership': '/about',
  'leadership-details': '/about',
  'home-2': '/',
  'home-3': '/',
  'home-4': '/',
  'home-5': '/',
  'why-choose-us': '/about',
  'core-values': '/about',
  'what-we-do': '/services',
  'what-we-do-detail': '/services',
  'working-process': '/about',
  'testimonials': '/about',
  'pricing': '/contact-us',
  'shop': '/services',
  'shop-detail': '/services',
  'epc-contractor-chennai': '/construction/epc-contractor-chennai',
  'peb-company-chennai': '/construction/peb-company-chennai',
  'solar-epc-company-chennai': '/construction/solar-epc-company-chennai',
  'mep-contractor-chennai': '/construction/mep-contractor-chennai',
  'steel-structure-contractor-chennai': '/construction/steel-structure-contractor-chennai',
  'warehouse-construction-chennai': '/construction/warehouse-construction-chennai',
  'industrial-construction-chennai': '/construction/industrial-construction-chennai',
  'institutional-construction-chennai': '/construction/institutional-construction-chennai',
  'infrastructure-construction-chennai': '/construction/infrastructure-construction-chennai',
  'interior-fit-out-contractor-chennai': '/construction/interior-fit-out-contractor-chennai',
  'renovation-contractor-chennai': '/construction/renovation-contractor-chennai',
  'commercial-construction-chennai': '/construction/commercial-construction-chennai',
  'renewable-energy-contractor-chennai': '/construction/renewable-energy-contractor-chennai',
  'location/tuticorin/solar-epc-contractor': '/location/thoothukudi/solar-epc-contractor',
  'location/tuticorin/commercial-contractor': '/location/thoothukudi/commercial-contractor',
  'location/tuticorin/construction-companies': '/location/thoothukudi/construction-companies',
  'location/tuticorin/institutional-contractor': '/location/thoothukudi/institutional-contractor'
};

function isJunkOrUtility(sourcePath = '') {
  const norm = sourcePath.replace(/\\/g, '/');
  if (JUNK_FILES.has(norm)) return true;
  if (norm.startsWith('gemini-code-') || norm.startsWith('ai_studio_code')) return true;
  if (norm.startsWith('e-mail-sign/') || norm.startsWith('aaraa-forms/') || norm.startsWith('forms/')) return true;
  return false;
}

function isBlogPostPath(sourcePath = '') {
  if (!sourcePath) return false;
  const norm = sourcePath.replace(/\\/g, '/');
  return (
    norm.startsWith('blog/') ||
    norm.startsWith('blog-post-') ||
    norm.startsWith('potluck-celebration-') ||
    norm.startsWith('onam-celebration-') ||
    norm.startsWith('aaraa-mens-day-celebration-') ||
    norm.includes('project-details-orchid') ||
    norm.includes('orchid-project') ||
    norm.includes('400-MLD-') ||
    norm.includes('400-mld-') ||
    norm.includes('140.6_MW_') ||
    norm.includes('180-MWp-') ||
    norm.includes('180-mwp-') ||
    norm.includes('industrial-development-blue-star') ||
    norm.includes('solar-epc-civil-infrastructure') ||
    norm.includes('institutional-development-vibgyor') ||
    norm.includes('vibgyor-institutional-development') ||
    norm.includes('ramky-industrial-construction-dobbaspet-karnataka') ||
    norm.includes('rmky-industrial-construction-dobbaspet-karnataka')
  );
}

export async function generateStaticParams() {
  const ROOT = path.join(process.cwd(), 'legacy-pages');
  const params = [];

  async function walkDir(dir) {
    let entries = [];
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walkDir(fullPath);
      } else if (entry.name.endsWith('.html')) {
        const rel = path.relative(ROOT, fullPath).replace(/\\/g, '/');
        if (isJunkOrUtility(rel)) continue;
        
        let clean = rel.replace(/\.html$/, '');
        if (clean.endsWith('/index')) clean = clean.replace(/\/index$/, '');
        if (clean === 'index') {
          params.push({ slug: [] });
          continue;
        }

        params.push({ slug: clean.split('/') });
      }
    }
  }

  await walkDir(ROOT);
  return params;
}

export async function generateMetadata({params}){
  const {slug=[]}=await params;
  
  // If slug has .html extension, redirect to clean slug
  const fullSlugStr = slug.join('/');
  if (fullSlugStr.endsWith('.html')) {
    const cleanSlugStr = fullSlugStr.replace(/\.html$/, '');
    redirect(`/${cleanSlugStr}`);
  }

  const p=await loadLegacyPage(slug);
  if(!p)return{};
  
  if (isJunkOrUtility(p.sourcePath)) {
    return {
      robots: { index: false, follow: false }
    };
  }

  const pathName = slug.join('/');
  let ogImage = '/image-watermarked/project-item/project-item-12.jpg';
  
  if (p.sourcePath && isBlogPostPath(p.sourcePath)) {
    try {
      const ROOT = path.join(process.cwd(), 'legacy-pages');
      const file = path.resolve(ROOT, p.sourcePath);
      const rawHtml = await fs.readFile(file, 'utf8');
      const blogData = parseBlogPost(rawHtml, p.sourcePath);
      if (blogData.heroImage && !blogData.heroImage.includes('logo')) {
        ogImage = blogData.heroImage;
      }
    } catch (err) {
      console.error("Failed to parse blog post image for metadata", err);
    }
  }

  // Ensure clean canonical URL without .html and with proper domain
  let canonicalUrl = p.canonical;
  let cleanPath = pathName.replace(/\.html$/, '');
  if (REDIRECTS_MAP[cleanPath]) {
    cleanPath = REDIRECTS_MAP[cleanPath].replace(/^\//, '');
  }
  canonicalUrl = `https://www.aaraainfrastructure.com${cleanPath ? '/' + cleanPath : ''}`;

  const fullOgImage = ogImage.startsWith('http') ? ogImage : `https://www.aaraainfrastructure.com${ogImage.startsWith('/') ? '' : '/'}${ogImage}`;

  const isLocationPage = pathName.startsWith('location/') || (p.sourcePath && p.sourcePath.startsWith('location/'));
  const isHomepage = slug.length === 0 || p.sourcePath === 'index.html' || cleanPath === '';
  const pageTitle = isHomepage ? getHomepageSeoTitle() : p.title;

  return {
    title: { absolute: pageTitle },
    description: p.description || undefined,
    alternates: { canonical: canonicalUrl },
    robots: isLocationPage ? { index: false, follow: true } : { index: true, follow: true },
    icons: {
      icon: [
        { url: '/favicon.ico' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image-watermarked/png' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image-watermarked/png' },
        { url: '/image/logo/favicon.png', type: 'image-watermarked/png' },
      ],
      shortcut: '/image/logo/favicon.png',
      apple: '/apple-touch-icon.png',
    },
    openGraph: {
      title: pageTitle,
      description: p.description || undefined,
      url: canonicalUrl,
      siteName: 'AARAA Infrastructure',
      images: [
        {
          url: fullOgImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        }
      ],
      type: isHomepage ? 'website' : 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: p.description || undefined,
      images: [fullOgImage],
    }
  };
}

export default async function Page({params}){
  const {slug=[]}=await params;
  
  const fullSlugStr = slug.join('/');
  if (fullSlugStr.endsWith('.html')) {
    const cleanSlugStr = fullSlugStr.replace(/\.html$/, '');
    redirect(`/${cleanSlugStr}`);
  }

  if (REDIRECTS_MAP[fullSlugStr]) {
    redirect(REDIRECTS_MAP[fullSlugStr]);
  }

  const p=await loadLegacyPage(slug);
  if(!p)notFound();

  if (isJunkOrUtility(p.sourcePath)) {
    notFound();
  }

  // Intercept blog posts and render the redesigned premium layout
  if (p.sourcePath && isBlogPostPath(p.sourcePath)) {
    try {
      const ROOT = path.join(process.cwd(), 'legacy-pages');
      const file = path.resolve(ROOT, p.sourcePath);
      const rawHtml = await fs.readFile(file, 'utf8');
      const blogData = parseBlogPost(rawHtml, p.sourcePath);
      
      return (
        <>
          <link rel="stylesheet" href="/css/blog-premium.css" />
          <BlogPostDetail page={blogData} />
        </>
      );
    } catch (err) {
      console.error("Failed to render premium blog layout, falling back to legacy", err);
    }
  }

  return (
    <>
      {p.preloadLinks?.map((l, i) => (
        <link
          key={`preload-${i}`}
          rel={l.rel}
          href={l.href}
          as={l.as}
          type={l.type}
          media={l.media}
          crossOrigin={l.crossOrigin === '' ? 'anonymous' : l.crossOrigin}
          fetchPriority={l.fetchPriority}
        />
      ))}
      {p.stylesheets.map((s,i)=><link key={`${s.href}-${i}`} rel="stylesheet" href={s.href} media={s.media}/>)}
      {p.inlineStyles.map((css,i)=><style key={i} dangerouslySetInnerHTML={{__html:css}}/>)}
      <LegacyDocument page={p}/>
    </>
  );
}
