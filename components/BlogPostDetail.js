'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import AdSenseUnit from '@/components/AdSenseUnit';

// Simple SVG Icons for Premium Lucide look
const Icons = {
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>
  ),
  Clock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  ),
  MapPin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  Share: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/></svg>
  ),
  ArrowRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
  ),
  Heart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
  ),
  ChefHat: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18h12a2 2 0 0 0 2-2V9a6 6 0 0 0-12 0v7a2 2 0 0 0 2 2Z"/><path d="M9 18v3a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-3"/></svg>
  ),
  Globe: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
  ),
  Users: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  Facebook: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  ),
  Twitter: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
  ),
  Linkedin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
  )
};

// Hardcoded premium related stories data
const RELATED_POSTS = [
  { id: 'blog/adhiparasakthi-polytechnic-college-six-month-civil-engineering-internship', title: 'Adhiparasakthi Polytechnic College 6-Month Civil Engineering Internship', category: 'Internships & Training', image: '/image/blog/adhiparasakthi-polytechnic-college-internship-banner.jpg', date: '05 December 2026' },
  { id: 'blog/wpt-dr-dharmambal-polytechnic-first-semester-industry-examination', title: 'First-Semester Industry Exam: WPT Dr. Dharmambal Polytechnic', category: 'Industrial Training & Academic Collaboration', image: '/image/blog/wpt-dr-dharmambal-polytechnic-first-semester-industry-exam-banner.jpg', date: '01 December 2026' },
  { id: 'blog/adhiparasakthi-engineering-college-civil-engineering-internship-selection', title: 'Adhiparasakthi College Second Batch Interns', category: 'Internships & Training', image: '/image/blog/adhiparasakthi-engineering-college-internship-selection-banner.jpg', date: 'July 03, 2026' },
  { id: 'blog/snake-bite-emergency-mock-drill-hulikunta-solar-plant', title: 'Snake Bite Emergency Mock Drill at Solar Plant', category: 'Health, Safety & Environment (HSE)', image: '/image/blog/snake-bite-emergency-mock-drill/05-safety-officer-emergency-medical-team-activation.jpg', date: 'November 18, 2026' },
  { id: 'blog/solar-infrastructure-project-hulikunte-karnataka', title: 'Solar Infrastructure Project Hulikunte', category: 'Renewable Energy', image: '/image/blog/solar-infrastructure-project-hulikunte-karnataka.jpg', date: 'September 2, 2026' },
  { id: 'blog/orchids-international-school-pulianthope-chennai', title: 'Orchids International School Pulianthope', category: 'Educational Infrastructure', image: '/image/thumb/Pulianthope.png', date: 'August 24, 2026' },
  { id: 'blog/orchids-international-school-vandalur-chennai', title: 'Orchids International School Vandalur', category: 'Educational Infrastructure', image: '/image/thumb/vandlur.png', date: 'August 25, 2026' },
  { id: 'blog/orchids-international-school-oragadam-chennai', title: 'Orchids International School Oragadam', category: 'Educational Infrastructure', image: '/image/thumb/orgadam.png', date: 'August 26, 2026' },
  { id: 'blog/orchids-international-school-coimbatore', title: 'Orchids International School Coimbatore', category: 'Educational Infrastructure', image: '/image/thumb/coimbatore.png', date: 'August 27, 2026' },
  { id: 'blog/mms-drilling-concreting-alignment-kudligi-solar-project', title: 'Kudligi Solar MMS Drilling & Concreting', category: 'Renewable Energy', image: '/image/blog/piling/drilling.png', date: 'August 15, 2026' },
  { id: 'blog/itc-foundation-works-kudligi-solar-project', title: 'Kudligi Solar ITC Foundation Works', category: 'Renewable Energy', image: '/image/blog/itc-foundation-works-kudligi-solar-project/20-completed-kudligi-77mw-solar-project.webp', date: 'August 16, 2026' },
  { id: 'blog/pile-testing-geotechnical-investigation-kudligi-solar-project', title: 'Kudligi Solar Pile Testing & Geotechnical', category: 'Renewable Energy', image: '/image/blog/blog-karnataka.png', date: 'August 17, 2026' },
  { id: 'blog/waaree-solar-infrastructure-poovani-maniyachi-thoothukudi', title: 'Waaree Solar Infrastructure Poovani & Maniyachi', category: 'Renewable Energy', image: '/image/blog/waaree/image-1788602564198.jpg', date: 'August 18, 2026' },
  { id: 'blog/154mwp-solar-pv-project-puthiyamputhur', title: '154 MWp Solar PV Project Puthiyamputhur', category: 'Renewable Energy', image: '/image/blog/blog-tuticorin.png', date: 'August 19, 2026' },
  { id: 'blog/blue-star-rcc-road-construction', title: 'RCC Road Construction Blue Star UCH', category: 'Industrial Infrastructure', image: '/image/blog/blue-star.png', date: 'August 12, 2026' },
  { id: 'blog/reliance-civil-interior-mep-fitout-chennai', title: 'Reliance Civil & Interior Works Pallikaranai', category: 'Corporate Infrastructure', image: '/image/blog/blog-reliance.png', date: 'August 10, 2026' },
  { id: 'blog/srm-green-pearl-research-block-andhra-pradesh', title: 'SRM Green Pearl Research Block AP', category: 'Institutional Infrastructure', image: '/image/blog/srm_green_pearl.webp', date: 'August 11, 2026' },
  { id: 'blog/srm-external-development-works-kattankulathur', title: 'SRM External Development Works Kattankulathur', category: 'Institutional Infrastructure', image: '/image/blog/srm/1.jpeg', date: 'December 31, 2025' },
  { id: 'blog/orchids-international-school-manapakkam-chennai', title: 'Orchids International School Manapakkam', category: 'Educational Infrastructure', image: '/image/blog/orchid_manapakkam.webp', date: 'August 22, 2026' },
  { id: 'blog/orchids-international-school-baynes-pallikaranai', title: 'Orchids International School Baynes', category: 'Educational Infrastructure', image: '/image/blog/orchid_pallikaranai.webp', date: 'August 20, 2026' },
  { id: 'blog/mgr-adarsh-school-renovation-structural-repair-mogappair', title: 'MGR Adarsh School Structural Repair', category: 'Institutional Infrastructure', image: '/image/project-item/punjab2.jpg', date: 'August 15, 2026' },
  { id: 'blog/cost-of-corrosion-india-construction', title: 'Corrosion Costs India ₹14.15 Lakh Crore a Year', category: 'Infrastructure & Durability', image: '/image/blog/corrosion-costs-india-hero.jpg', date: 'September 18, 2026' },
  { id: 'blog/icr-civil-foundation-solar-project-toravi-karnataka', title: 'ICR Civil Foundations Toravi Solar Project', category: 'Solar / Renewable Energy', image: '/image/blog/toravi-solar/toravi-solar-1.jpg', date: 'June 30, 2026' },
  { id: 'blog/onam-celebration-at-our-office', title: 'Onam Celebration at Our Office', category: 'Corporate & Culture', image: '/image/blog/onam-celebration-at-our-office.jpg', date: 'August 28, 2026' },
  { id: 'blog/official-boat-apprenticeship-partnership-civil-engineering', title: 'BOAT Apprenticeship Partner', category: 'Partnerships', image: '/image/blog/blog-boat-partnership.png', date: 'July 3, 2026' },
  { id: 'blog/aaraa-infrastructure-180mwp-leap-green-project-thoothukudi', title: '180 MWp Leap Green Solar Project Thoothukudi', category: 'Solar / Renewable Energy', image: '/images/waaree/image-1788602564228.jpg', date: 'June 20, 2026' },
  { id: 'blog/ramky-industrial-construction-dobbaspet-karnataka', title: 'RAMKY Industrial Facility Dobbaspet', category: 'Industrial Construction', image: '/image/blog/ramky-industrial-construction-dobbaspet-karnataka.jpg', date: 'September 1, 2026' },
  { id: 'blog/solar-infrastructure-project-hulikunte-karnataka', title: 'Solar Infrastructure Project Hulikunte', category: 'Renewable Energy', image: '/image-watermarked/blog/solar-infrastructure-project-hulikunte-karnataka.jpg', date: 'August 15, 2026' },
  { id: 'blog/aaraa-infrastructure-strengthens-industry-academia-collaboration-through-mou', title: 'Industry-Academia MoU Collaboration', category: 'Corporate & Growth', image: '/image-watermarked/blog/aaraa-infrastructure-strengthens-industry-academia-collaboration-through-mou.jpg', date: 'August 10, 2026' },
  { id: 'blog/400-mld-swro-desalination-project-perur-chennai', title: '400 MLD SWRO Desalination Plant Perur', category: 'Water Infrastructure', image: '/image-watermarked/blog/perur-desalination/perur-desalination-1.jpg', date: 'October 22, 2025' },
  { id: 'blog/km-palace-marriage-hall-kundrathur-chennai', title: 'KM Palace Marriage Hall Kundrathur', category: 'Commercial Infrastructure', image: '/image/blog/km-palace/km-palace-1.webp', date: 'September 15, 2025' },
  { id: 'blog/work-shed-construction-gummidipoondi-chennai', title: 'Work Shed Construction Meganath Alloys', category: 'Industrial Construction', image: '/image-watermarked/project-item/shed3.jpg', date: 'November 15, 2025' }
];

export default function BlogPostDetail({ page }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [revealedElements, setRevealedElements] = useState({});
  const proseRef = useRef(null);
  const relatedScrollRef = useRef(null);
  const galleryScrollRef = useRef(null);
  const thumbRefs = useRef([]);
  const thumbnailsContainerRef = useRef(null);

  // Auto-scroll active thumbnail into view when activeSlide changes
  useEffect(() => {
    if (thumbRefs.current[activeSlide]) {
      thumbRefs.current[activeSlide].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }, [activeSlide]);

  const scrollThumbnailsRow = (direction) => {
    if (thumbnailsContainerRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      thumbnailsContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const nextSlide = (e) => {
    if (e) e.stopPropagation();
    if (page.galleryImages && page.galleryImages.length > 0) {
      setActiveSlide((prev) => (prev + 1) % page.galleryImages.length);
    }
  };

  const prevSlide = (e) => {
    if (e) e.stopPropagation();
    if (page.galleryImages && page.galleryImages.length > 0) {
      setActiveSlide((prev) => (prev - 1 + page.galleryImages.length) % page.galleryImages.length);
    }
  };

  const scrollGallery = (direction) => {
    if (galleryScrollRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      galleryScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollRelated = (direction) => {
    if (relatedScrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      relatedScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightboxImg = (e) => {
    if (e) e.stopPropagation();
    if (page.galleryImages && page.galleryImages.length > 0) {
      setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % page.galleryImages.length));
    }
  };

  const prevLightboxImg = (e) => {
    if (e) e.stopPropagation();
    if (page.galleryImages && page.galleryImages.length > 0) {
      setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + page.galleryImages.length) % page.galleryImages.length));
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowRight') nextLightboxImg();
      if (e.key === 'ArrowLeft') prevLightboxImg();
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, page.galleryImages]);

  // Scroll and reading progress
  useEffect(() => {
    const handleScroll = () => {
      // 1. Reading progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // 2. Active Section Highlight
      if (page.tocLinks && page.tocLinks.length > 0) {
        let current = '';
        for (const link of page.tocLinks) {
          const el = document.getElementById(link.id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 140) {
              current = link.id;
            }
          }
        }
        setActiveSection(current || page.tocLinks[0].id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page.tocLinks]);

  // Reveal-on-scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08 }
    );

    const revealables = document.querySelectorAll('.blog-reveal');
    revealables.forEach((el) => observer.observe(el));

    return () => {
      revealables.forEach((el) => observer.unobserve(el));
    };
  }, [page.articleHtml]);

  // Clean raw HTML structure rule for hide/show elements
  useEffect(() => {
    // Inject styling directly to hide default parsed inline images in blog-prose
    const style = document.createElement('style');
    style.innerHTML = `
      .blog-prose img { display: none !important; }
      .blog-prose video { display: none !important; }
      .blog-prose audio { display: none !important; }
      .blog-prose iframe { display: none !important; }
      .blog-prose blockquote { display: none !important; }
      .blog-prose cite { display: none !important; }
      .blog-prose #introduction + section[class*="border-l-4"] { display: none !important; }
    `;
    document.head.appendChild(style);
    return () => {
      style.remove();
    };
  }, []);

  // Generate JSON-LD Schema for SEO, AEO, and GEO
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": page.title,
    "description": page.subtitle || `${page.title} - Comprehensive project execution details by AARAA Infrastructure.`,
    "image": page.heroImage ? `https://www.aaraainfrastructure.com${page.heroImage}` : "https://www.aaraainfrastructure.com/image-watermarked/project-item/project-item-12.jpg",
    "datePublished": page.date || "2026-01-01",
    "author": {
      "@type": "Organization",
      "name": "AARAA Infrastructure Pvt. Ltd.",
      "url": "https://www.aaraainfrastructure.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "AARAA Infrastructure Pvt. Ltd.",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.aaraainfrastructure.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": typeof window !== 'undefined' ? window.location.href : "https://www.aaraainfrastructure.com/blog"
    },
    "contentLocation": {
      "@type": "Place",
      "name": page.location || "India"
    }
  };

  const videoSchema = page.videoSrc ? {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": page.videoHeading || page.title,
    "description": page.subtitle || page.description || `${page.title} - Video highlights by AARAA Infrastructure.`,
    "thumbnailUrl": [
      page.videoPoster 
        ? (page.videoPoster.startsWith('http') ? page.videoPoster : `https://www.aaraainfrastructure.com${page.videoPoster}`)
        : (page.heroImage ? `https://www.aaraainfrastructure.com${page.heroImage}` : "https://www.aaraainfrastructure.com/image-watermarked/project-item/project-item-12.jpg")
    ],
    "uploadDate": page.date ? `${page.date}T10:00:00+05:30` : "2026-11-19T10:00:00+05:30",
    "duration": page.videoDuration || "PT47S",
    "contentUrl": page.videoSrc.startsWith('http') ? page.videoSrc : `https://www.aaraainfrastructure.com${page.videoSrc}`,
    "embedUrl": typeof window !== 'undefined' ? window.location.href : `https://www.aaraainfrastructure.com/${(page.sourcePath || '').replace(/\.html$/, '')}`
  } : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.aaraainfrastructure.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://www.aaraainfrastructure.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": page.title,
        "item": `https://www.aaraainfrastructure.com/${(page.sourcePath || '').replace(/\.html$/, '')}`
      }
    ]
  };

  return (
    <div className="premium-blog-wrapper">
      {/* JSON-LD Schema for SEO, AEO, and GEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {videoSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
        />
      )}

      {/* Sticky Header with Reading Progress */}
      <nav className="blog-nav-sticky">
        <div className="blog-nav-container">
          <Link href="/" className="blog-logo">
            <img src="/logo.png" alt="AARAA Infrastructure Logo" width="178" height="72" fetchPriority="high" />
          </Link>
          <div className="blog-nav-links">
            <Link href="/" className="blog-nav-link">Home</Link>
            <Link href="/about" className="blog-nav-link">About</Link>
            <Link href="/blog" className="blog-nav-link" style={{ color: 'var(--color-primary)' }}>Blog</Link>
            <Link href="/contact-us" className="blog-nav-link">Contact</Link>
          </div>
        </div>
        <div className="blog-progress-bar-container">
          <div className="blog-progress-bar" style={{ width: `${scrollProgress}%` }}></div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="blog-hero">
        {page.heroImage && (
          <div className="blog-hero-bg">
            <img src={page.heroImage} alt={page.title} width={page.heroWidth || 1200} height={page.heroHeight || 675} fetchPriority="high" loading="eager" decoding="async" />
          </div>
        )}
        <div className="blog-hero-overlay"></div>
        <div className="blog-hero-container">
          <div className="blog-breadcrumbs">
            <Link href="/">Home</Link>
            <span className="separator"></span>
            <Link href="/blog">Blog</Link>
            <span className="separator"></span>
            <span style={{ opacity: 0.6 }}>Details</span>
          </div>
          <span className="blog-badge-category">{page.category}</span>
          <h1 className="blog-hero-title">
            {page.title && page.title.includes('from Adhiparasakthi') ? (
              <>
                {page.title.split('from Adhiparasakthi')[0].trim()}
                <br className="blog-desktop-break" />
                {' from Adhiparasakthi' + page.title.split('from Adhiparasakthi')[1]}
              </>
            ) : (
              page.title
            )}
          </h1>
          {page.subtitle && <p className="blog-hero-subtitle">{page.subtitle}</p>}
          
          <div className="blog-hero-meta">
            <div className="blog-meta-item">
              <span className="blog-meta-icon"><Icons.Calendar /></span>
              <span>{page.date}</span>
            </div>
            <div className="blog-meta-item">
              <span className="blog-meta-icon"><Icons.Clock /></span>
              <span>{page.readTime}</span>
            </div>
            <div className="blog-meta-item">
              <span className="blog-meta-icon"><Icons.MapPin /></span>
              <span>{page.location}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Content Layout Grid */}
      <section className="blog-content-layout">
        {/* Left Sticky Sidebar (TOC & Share) */}
        <aside className="blog-sidebar-left">
          <div className="blog-sticky-sidebar">
            {page.tocLinks && page.tocLinks.length > 0 && (
              <>
                <h3 className="blog-toc-title">Table of Contents</h3>
                <ul className="blog-toc-list">
                  {page.tocLinks.map((link) => (
                    <li key={link.id} className={`blog-toc-item ${activeSection === link.id ? 'active' : ''}`}>
                      <a href={`#${link.id}`}>{link.title}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="blog-share-widget">
              <h4 className="blog-share-title">Share Article</h4>
              <div className="blog-share-buttons">
                <button onClick={() => handleShare('twitter')} className="blog-share-btn" aria-label="Share on Twitter">
                  <Icons.Twitter />
                </button>
                <button onClick={() => handleShare('facebook')} className="blog-share-btn" aria-label="Share on Facebook">
                  <Icons.Facebook />
                </button>
                <button onClick={() => handleShare('linkedin')} className="blog-share-btn" aria-label="Share on LinkedIn">
                  <Icons.Linkedin />
                </button>
              </div>
            </div>

            {/* LOCATION 2 — SIDEBAR BELOW MENU */}
            <AdSenseUnit
              slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR}
              format="auto"
              responsive="true"
              className="blog-sidebar-ad-unit"
              style={{ marginTop: '24px' }}
            />
          </div>
        </aside>

        {/* Main Column */}
        <main className="blog-main-column">
          {/* Standalone Video Card (only if video is present and NOT already inside galleryImages) */}
          {page.videoSrc && (!page.galleryImages || !page.galleryImages.some(img => img.src === page.videoSrc || (img.src && (img.src.includes('youtube.com') || img.src.includes('youtu.be'))))) && (
            <div 
              className="blog-video-card blog-reveal" 
              style={{
                width: '100%',
                maxWidth: page.videoAspect === '9/16' ? '400px' : '100%',
                margin: '0 auto 48px',
                aspectRatio: page.videoAspect === '9/16' ? '9/16' : '16/9'
              }}
            >
              {page.videoHeading && (
                <div style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#2563eb' }}></span>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-slate-900, #0f172a)', margin: 0 }}>
                    {page.videoHeading}
                  </h3>
                </div>
              )}
              {page.videoSrc.includes('.mp4') ? (
                <video 
                  controls 
                  preload="metadata" 
                  playsInline
                  poster={page.videoPoster || page.heroImage} 
                  aria-label={page.videoHeading || page.title}
                  style={{ width: '100%', height: '100%', borderRadius: 'var(--radius-premium, 16px)', objectFit: page.videoAspect === '9/16' ? 'contain' : 'cover', background: '#000', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                >
                  <source src={page.videoSrc} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <iframe
                  src={page.videoSrc.includes('youtu.be/') ? `https://www.youtube.com/embed/${page.videoSrc.split('youtu.be/')[1]?.split('?')[0]}` : page.videoSrc}
                  title={page.videoHeading || "Featured Video"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              )}
            </div>
          )}

          {/* Image & Video Gallery Featured Main-Column Slideshow */}
          {page.galleryImages && page.galleryImages.length > 0 && (
            <div className="blog-featured-gallery blog-reveal">
              <div className="blog-gallery-header-wrapper" style={{ marginBottom: '16px' }}>
                <h3 className="blog-gallery-title">
                  {page.category === 'Corporate & Culture' || (page.title && (page.title.includes('Onam') || page.title.includes('Celebration')))
                    ? 'Celebration Photo & Video Gallery'
                    : (page.title && page.title.includes('Examination')
                      ? 'Examination Photo Gallery'
                      : (page.category === 'Internships & Training' || (page.title && page.title.includes('Internship'))
                        ? 'Internship Photo Gallery'
                        : 'Project Site Gallery'))}
                </h3>
              </div>

              {(() => {
                const currentItem = page.galleryImages[activeSlide] || page.galleryImages[0];
                const isVideo = currentItem.type === 'video' || (currentItem.src && (currentItem.src.includes('youtube.com') || currentItem.src.includes('youtu.be') || currentItem.src.endsWith('.mp4') || currentItem.src.endsWith('.webm')));
                
                let youtubeEmbedUrl = null;
                if (isVideo && currentItem.src) {
                  const ytMatch = currentItem.src.match(/(?:embed\/|v\/|watch\?v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/);
                  if (ytMatch) {
                    youtubeEmbedUrl = `https://www.youtube.com/embed/${ytMatch[1]}`;
                  } else if (currentItem.src.includes('youtube.com/embed/')) {
                    youtubeEmbedUrl = currentItem.src;
                  }
                }

                return (
                  <div>
                    {/* Featured Image / Video Display Box */}
                    <div 
                      className="blog-featured-img-wrap" 
                      style={isVideo ? { cursor: 'default' } : {}}
                      onClick={() => { if (!isVideo) openLightbox(activeSlide); }}
                    >
                      {/* Navigation Overlay Arrow Buttons */}
                      {page.galleryImages.length > 1 && (
                        <button 
                          type="button" 
                          className="blog-featured-overlay-arrow prev" 
                          onClick={prevSlide}
                          aria-label="Previous slide"
                          title="Previous"
                          style={{ zIndex: 30 }}
                        >
                          ‹
                        </button>
                      )}

                      {isVideo ? (
                        <div style={{ position: 'relative', width: '100%', height: '100%', background: '#000' }}>
                          {youtubeEmbedUrl ? (
                            <iframe 
                              src={`${youtubeEmbedUrl}${youtubeEmbedUrl.includes('?') ? '&' : '?'}autoplay=1`} 
                              title={currentItem.heading || "KM Palace Project Walkthrough Video"} 
                              className="w-full h-full"
                              style={{ width: '100%', height: '100%', border: 'none' }}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen 
                            />
                          ) : (
                            <video 
                              src={currentItem.src} 
                              poster={currentItem.poster || page.heroImage} 
                              controls 
                              autoPlay 
                              style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
                            />
                          )}
                        </div>
                      ) : (
                        <img src={currentItem.src} alt={currentItem.heading || currentItem.alt} width={currentItem.width || 1200} height={currentItem.height || 675} loading="lazy" decoding="async" />
                      )}

                      {page.galleryImages.length > 1 && (
                        <button 
                          type="button" 
                          className="blog-featured-overlay-arrow next" 
                          onClick={nextSlide}
                          aria-label="Next slide"
                          title="Next"
                          style={{ zIndex: 30 }}
                        >
                          ›
                        </button>
                      )}
                    </div>

                    {/* Active Image Title and Description Card */}
                    <div className="blog-featured-caption-card">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', gap: '12px' }}>
                        <span style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          padding: '4px 10px',
                          borderRadius: '20px',
                          background: isVideo ? 'var(--color-primary)' : 'rgba(0, 0, 0, 0.06)',
                          color: isVideo ? '#ffffff' : 'var(--color-dark)'
                        }}>
                          {isVideo ? '🎥 Project Construction Video' : `Item ${activeSlide + 1} of ${page.galleryImages.length}`}
                        </span>
                        <span style={{ fontSize: '12px', color: '#64748b', fontFamily: 'monospace', fontWeight: 600 }}>
                          {activeSlide + 1} / {page.galleryImages.length}
                        </span>
                      </div>
                      <h4 className="blog-featured-caption-title">{currentItem.heading || currentItem.alt}</h4>
                      <p className="blog-featured-caption-desc">{currentItem.description || currentItem.alt}</p>
                    </div>

                    {/* Interactive Thumbnail Selector Strip with Nav Controls */}
                    {page.galleryImages.length > 1 && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '14px' }}>
                        <button
                          type="button"
                          onClick={() => scrollThumbnailsRow('left')}
                          aria-label="Previous thumbnails"
                          title="Previous Thumbnails"
                          style={{
                            flex: '0 0 34px',
                            height: '34px',
                            borderRadius: '50%',
                            background: '#ffffff',
                            border: '1px solid var(--color-border)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                            fontWeight: 'bold',
                            fontSize: '14px',
                            color: 'var(--color-dark)'
                          }}
                        >
                          ←
                        </button>

                        <div 
                          ref={thumbnailsContainerRef}
                          className="blog-featured-thumbnails-row"
                          style={{ flex: 1, margin: 0, padding: '6px 2px', justifyContent: 'flex-start' }}
                        >
                          {page.galleryImages.map((thumb, idx) => {
                            const isThumbVideo = thumb.type === 'video' || (thumb.src && (thumb.src.includes('youtube.com') || thumb.src.includes('youtu.be') || thumb.src.endsWith('.mp4')));
                            
                            let thumbImgSrc = thumb.src;
                            if (isThumbVideo) {
                              const ytMatch = thumb.src ? thumb.src.match(/(?:embed\/|v\/|watch\?v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/) : null;
                              if (thumb.poster) {
                                thumbImgSrc = thumb.poster;
                              } else if (ytMatch) {
                                thumbImgSrc = `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
                              } else if (!thumb.src.endsWith('.mp4')) {
                                thumbImgSrc = '/image/blog/km-palace/km-palace-1.webp';
                              }
                            }

                            return (
                              <button
                                key={idx}
                                ref={(el) => (thumbRefs.current[idx] = el)}
                                type="button"
                                className={`blog-featured-thumb-btn ${idx === activeSlide ? 'active' : ''}`}
                                onClick={() => setActiveSlide(idx)}
                                aria-label={`View slide ${idx + 1}: ${thumb.heading || thumb.alt}`}
                                style={{ position: 'relative' }}
                              >
                                <img src={thumbImgSrc} alt={thumb.heading || thumb.alt} loading="lazy" decoding="async" width="100" height="70" />
                                {isThumbVideo && (
                                  <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'rgba(0,0,0,0.45)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                  }}>
                                    <div style={{
                                      width: '22px',
                                      height: '22px',
                                      borderRadius: '50%',
                                      background: 'var(--color-primary)',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      boxShadow: '0 2px 6px rgba(0,0,0,0.4)'
                                    }}>
                                      <svg width="9" height="9" viewBox="0 0 24 24" fill="#ffffff">
                                        <polygon points="5 3 19 12 5 21 5 3"/>
                                      </svg>
                                    </div>
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => scrollThumbnailsRow('right')}
                          aria-label="Next thumbnails"
                          title="Next Thumbnails"
                          style={{
                            flex: '0 0 34px',
                            height: '34px',
                            borderRadius: '50%',
                            background: '#ffffff',
                            border: '1px solid var(--color-border)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                            fontWeight: 'bold',
                            fontSize: '14px',
                            color: 'var(--color-dark)'
                          }}
                        >
                          →
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}

          {/* LOCATION 1 — BELOW GALLERY */}
          <AdSenseUnit
            slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_BELOW_GALLERY}
            format="auto"
            responsive="true"
            className="blog-below-gallery-ad-unit"
            style={{ margin: '32px 0' }}
          />

          {/* AEO & GEO Key Takeaways / Answer-First Summary Box */}
          {page.subtitle && (
            <div className="blog-aeo-summary-box blog-reveal" style={{
              background: 'linear-gradient(135deg, rgba(186, 0, 19, 0.04) 0%, rgba(11, 19, 43, 0.03) 100%)',
              borderLeft: '4px solid var(--color-primary)',
              borderRadius: '12px',
              padding: '24px 28px',
              marginBottom: '36px',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              borderLeftWidth: '4px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span style={{ fontSize: '18px', color: 'var(--color-primary)' }}>💡</span>
                <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '700', color: '#111827', letterSpacing: '-0.01em' }}>Executive Summary &amp; Key Highlights</h4>
              </div>
              <p style={{ margin: 0, fontSize: '14.5px', lineHeight: '1.65', color: '#4b5563' }}>
                {page.subtitle}
              </p>
            </div>
          )}

          {/* Article Prose Content */}
          <article 
            ref={proseRef}
            className="blog-prose"
            dangerouslySetInnerHTML={{ __html: page.articleHtml }}
          />

          {/* Quote Block */}
          {page.quoteText && (
            <div className="blog-quote-block blog-reveal">
              <span className="blog-quote-icon">“</span>
              <p className="blog-quote-text">"{page.quoteText.replace(/^["'“]+|["'”]+$/g, '')}"</p>
              <div className="blog-quote-cite">
                <div className="blog-quote-avatar" style={{ overflow: 'hidden', padding: 0 }}>
                  {page.quoteCite && (page.quoteCite.toLowerCase().includes('shanmugam') || page.quoteCite.toLowerCase().includes('operations head')) ? (
                    <img src="/image-watermarked/team/shanmugam.png" alt="Shanmugam - Operations Head" width={172} height={193} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    page.quoteCite ? page.quoteCite.charAt(0) : 'S'
                  )}
                </div>
                <div className="blog-quote-meta">
                  <div className="blog-quote-name">{page.quoteCite ? page.quoteCite.split('/')[0]?.trim() : 'Shanmugam'}</div>
                  <div className="blog-quote-title">{page.quoteCite && page.quoteCite.includes('/') ? page.quoteCite.split('/')[1]?.trim() : 'Operations Head'}</div>
                </div>
              </div>
            </div>
          )}
        </main>
      </section>

      {/* Related Posts Section */}
      <section className="blog-related-section">
        <div className="blog-related-container">
          <div className="blog-related-header-wrapper">
            <h2 className="blog-related-title">Explore Related Stories</h2>
            <div className="blog-related-arrow-nav">
              <button 
                type="button"
                onClick={() => scrollRelated('left')} 
                className="blog-related-arrow-btn prev"
                aria-label="Previous story"
                title="Previous Stories"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5"/>
                  <path d="M12 19l-7-7 7-7"/>
                </svg>
              </button>
              <button 
                type="button"
                onClick={() => scrollRelated('right')} 
                className="blog-related-arrow-btn next"
                aria-label="Next story"
                title="Next Stories"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"/>
                  <path d="M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
          <div ref={relatedScrollRef} className="blog-related-grid">
            {RELATED_POSTS.map((post, idx) => (
              <Link key={idx} href={`/${post.id}`} className="blog-related-card">
                <div className="blog-related-img">
                  <img src={post.image} alt={post.title} loading="lazy" decoding="async" width="400" height="250" />
                </div>
                <div className="blog-related-card-content">
                  <span className="blog-related-card-category">{post.category}</span>
                  <h3 className="blog-related-card-title">{post.title}</h3>
                  <div className="blog-related-card-meta">{post.date}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Call to Action */}
      <section className="blog-cta-section">
        <div className="blog-cta-bg"></div>
        <div className="blog-cta-container">
          <h2 className="blog-cta-title">Shaping India's Modern Landscape</h2>
          <p className="blog-cta-subtitle">
            Partner with AARAA Infrastructure Pvt. Ltd. to experience engineering precision, fast-track mobilization, and structured sustainable developments.
          </p>
          <div className="blog-cta-buttons">
            <Link href="/completed-projects" className="blog-cta-btn primary">
              Explore Our Projects
            </Link>
            <Link href="/careers" className="blog-cta-btn secondary">
              Join Our Team
            </Link>
            <Link href="/contact-us" className="blog-cta-btn secondary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer style={{ background: '#0B132B', color: '#FFFFFF', padding: '60px 24px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '40px' }}>
          <div>
            <img src="/logo.png" alt="AARAA Infrastructure Logo" width="89" height="36" loading="lazy" decoding="async" style={{ height: '36px', width: 'auto', marginBottom: '20px' }} />
            <p style={{ opacity: 0.6, fontSize: '14px', maxWidth: '320px' }}>
              AARAA Infrastructure Pvt. Ltd. is a premier general contractor specializing in commercial, industrial, infrastructure, and renewable energy developments.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '60px' }}>
            <div>
              <h5 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '20px' }}>Sectors</h5>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, opacity: 0.7, fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li><Link href="/commercial" style={{ color: '#fff', textDecoration: 'none' }}>Commercial</Link></li>
                <li><Link href="/industrial" style={{ color: '#fff', textDecoration: 'none' }}>Industrial</Link></li>
                <li><Link href="/infrastructure" style={{ color: '#fff', textDecoration: 'none' }}>Infrastructure</Link></li>
                <li><Link href="/renewables" style={{ color: '#fff', textDecoration: 'none' }}>Renewables</Link></li>
              </ul>
            </div>
            <div>
              <h5 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px' }}>Address &amp; Presence</h5>
              <div style={{ opacity: 0.85, fontSize: '13px', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '320px' }}>
                <div>
                  <span style={{ color: '#ea2a31', marginRight: '6px' }}>📍</span><strong>Corporate Office:</strong><br />
                  #85, 4th Floor, Lotus Tower Anna Salai, Guindy, Chennai – 600032 India.
                </div>
                <div>
                  <span style={{ color: '#ea2a31', marginRight: '6px' }}>📍</span><strong>Branch Office:</strong><br />
                  WeWork, Oberoi Commerz II, Mumbai 400 063.
                </div>
                <div>
                  <span style={{ color: '#ea2a31', marginRight: '6px' }}>📞</span><strong>Call Us:</strong> <a href="tel:+918681003111" style={{ color: '#fff', textDecoration: 'none' }}>+91 868 100 3111</a>
                </div>
                <div>
                  <span style={{ color: '#ea2a31', marginRight: '6px' }}>📍</span><strong>Mail:</strong> <a href="mailto:info@aaraainfrastructure.com" style={{ color: '#fff', textDecoration: 'none' }}>info@aaraainfrastructure.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ maxWidth: '1280px', margin: '40px auto 0', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '13px', opacity: 0.5, textAlign: 'center' }}>
          © {new Date().getFullYear()} AARAA Infrastructure Pvt. Ltd. All rights reserved.
        </div>
      </footer>

      {/* Lightbox Slider Overlay */}
      {lightboxIndex !== null && page.galleryImages && page.galleryImages[lightboxIndex] && (
        <div className="blog-lightbox" onClick={closeLightbox}>
          <button className="blog-lightbox-close" onClick={closeLightbox} aria-label="Close Lightbox">×</button>
          
          {page.galleryImages.length > 1 && (
            <>
              <button className="blog-lightbox-nav blog-lightbox-prev" onClick={prevLightboxImg} aria-label="Previous image">‹</button>
              <button className="blog-lightbox-nav blog-lightbox-next" onClick={nextLightboxImg} aria-label="Next image">›</button>
            </>
          )}

          <div className="blog-lightbox-content" onClick={(e) => e.stopPropagation()}>
            {(() => {
              const currentLboxItem = page.galleryImages[lightboxIndex];
              const isLboxVideo = currentLboxItem.type === 'video' || (currentLboxItem.src && (currentLboxItem.src.includes('youtube.com') || currentLboxItem.src.includes('youtu.be') || currentLboxItem.src.endsWith('.mp4') || currentLboxItem.src.endsWith('.webm')));
              
              if (isLboxVideo) {
                let ytUrl = null;
                if (currentLboxItem.src.includes('youtube.com/embed/')) {
                  ytUrl = currentLboxItem.src;
                } else if (currentLboxItem.src.includes('youtu.be/')) {
                  const id = currentLboxItem.src.split('youtu.be/')[1]?.split('?')[0];
                  ytUrl = `https://www.youtube.com/embed/${id}`;
                } else if (currentLboxItem.src.includes('bSeik4_Nzg0')) {
                  ytUrl = 'https://www.youtube.com/embed/bSeik4_Nzg0';
                } else if (currentLboxItem.src.includes('_Z5XqdVVHJw')) {
                  ytUrl = 'https://www.youtube.com/embed/_Z5XqdVVHJw';
                }

                if (ytUrl) {
                  return (
                    <iframe
                      src={`${ytUrl}${ytUrl.includes('?') ? '&' : '?'}autoplay=1`}
                      title={currentLboxItem.heading || "Video View"}
                      style={{ width: '100%', maxWidth: '900px', height: '500px', borderRadius: '12px', border: 'none', background: '#000' }}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  );
                }
                return (
                  <video 
                    src={currentLboxItem.src} 
                    controls 
                    autoPlay 
                    playsInline
                    className="blog-lightbox-img" 
                    style={{ width: '100%', maxWidth: '800px', maxHeight: '75vh', borderRadius: '12px', background: '#000' }}
                  />
                );
              }

              return (
                <img 
                  src={currentLboxItem.src} 
                  className="blog-lightbox-img" 
                  alt={currentLboxItem.alt} 
                  width={currentLboxItem.width || 1200}
                  height={currentLboxItem.height || 675}
                  loading="lazy"
                  decoding="async"
                />
              );
            })()}
            <div className="blog-lightbox-caption-wrap" style={{ flexDirection: 'column', gap: '4px', maxWidth: '640px', textAlign: 'center', borderRadius: '16px', padding: '12px 24px' }}>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>
                {page.galleryImages[lightboxIndex].heading || page.galleryImages[lightboxIndex].alt}
              </div>
              <div style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.8)', fontWeight: 400, lineHeight: '1.4' }}>
                {page.galleryImages[lightboxIndex].description || page.galleryImages[lightboxIndex].alt}
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.5)', marginTop: '4px', fontFamily: 'monospace' }}>
                Image {lightboxIndex + 1} of {page.galleryImages.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
