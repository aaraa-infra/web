import Link from 'next/link';
import IndustrialHeader from './IndustrialHeader';
import IndustrialEnquiryForm from './IndustrialEnquiryForm';
import {
  AARAA_CONTACT,
  CORE_SERVICE_LINKS,
  DELIVERY_APPROACH,
  LOCATION_PAGES,
  PORTFOLIO_LINKS,
  SECTOR_PAGES,
  SITE_URL,
  getLocationsForSector,
} from '@/data/industrial-projects';

function ResponsivePicture({ image, isHero = false }) {
  const smWidth = isHero ? 640 : 480;
  const sizes = isHero
    ? '(max-width: 992px) 100vw, 560px'
    : '(max-width: 992px) 100vw, 440px';

  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`${image.basePath}-sm.avif ${smWidth}w, ${image.basePath}.avif ${image.width}w`}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={`${image.basePath}-sm.webp ${smWidth}w, ${image.basePath}.webp ${image.width}w`}
        sizes={sizes}
      />
      <img
        src={`${image.basePath}.webp`}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={isHero ? 'eager' : 'lazy'}
        decoding={isHero ? 'sync' : 'async'}
        fetchPriority={isHero ? 'high' : undefined}
      />
    </picture>
  );
}

export function buildIndustrialMetadata(page) {
  const canonicalUrl = `${SITE_URL}${page.urlPath}`;
  const ogImageUrl = `${SITE_URL}${page.heroImage.basePath}.webp`;

  return {
    title: { absolute: page.seoTitle },
    description: page.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: Boolean(page.indexable),
      follow: true,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      siteName: 'AARAA Infrastructure',
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: page.heroImage.width,
          height: page.heroImage.height,
          alt: page.heroImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.seoTitle,
      description: page.metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default function IndustrialPageView({ page }) {
  const canonicalUrl = `${SITE_URL}${page.urlPath}`;
  const isHub = page.kind === 'hub';
  const isSector = page.kind === 'sector';
  const isLocation = page.kind === 'location';

  const parentSector = isLocation
    ? SECTOR_PAGES.find((s) => s.slug === page.sectorSlug) || null
    : null;

  const sectorLocations = isSector ? getLocationsForSector(page.slug) : [];
  const featuredLocations = isHub ? LOCATION_PAGES.filter((l) => l.indexable) : [];

  const breadcrumbItems = [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Industrial Projects', url: `${SITE_URL}/industrial-projects` },
  ];
  if (parentSector) {
    breadcrumbItems.push({
      name: parentSector.heroEyebrow,
      url: `${SITE_URL}${parentSector.urlPath}`,
    });
  }
  if (!isHub) {
    breadcrumbItems.push({ name: page.h1, url: canonicalUrl });
  }

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: AARAA_CONTACT.companyName,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      foundingDate: '2012',
      telephone: '+91-86810-03111',
      email: AARAA_CONTACT.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '#85, 4th Floor, Lotus Tower Anna Salai, Guindy',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600032',
        addressCountry: 'IN',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.seoTitle,
      description: page.metaDescription,
      inLanguage: 'en-IN',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'AARAA Infrastructure',
      },
      primaryImageOfPage: `${SITE_URL}${page.heroImage.basePath}.webp`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.h1,
      serviceType: 'Industrial Civil, Structural, PEB & MEP Construction Contracting',
      description: page.metaDescription,
      areaServed: {
        '@type': 'Place',
        name: page.locationTarget,
      },
      provider: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: b.url,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    },
  ];

  const contextHeading = isLocation
    ? page.projectContextTitle
    : page.overviewTitle;
  const contextParagraphs = isLocation
    ? page.projectContextParagraphs
    : page.overviewParagraphs;

  return (
    <div className="ip-shell">
      {schemas.map((schemaObj, idx) => (
        <script
          key={`schema-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaObj) }}
        />
      ))}

      <IndustrialHeader />

      <main id="main-content">
        {/* Hero */}
        <section className="ip-hero">
          <div className="ip-wrap">
            <nav className="ip-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              {isHub ? (
                <span aria-current="page">Industrial Projects</span>
              ) : (
                <>
                  <Link href="/industrial-projects">Industrial Projects</Link>
                  {parentSector && (
                    <>
                      <span aria-hidden="true">/</span>
                      <Link href={parentSector.urlPath}>{page.sectorLabel}</Link>
                    </>
                  )}
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{page.locationTarget}</span>
                </>
              )}
            </nav>

            <div className="ip-hero-grid">
              <div>
                <span className="ip-eyebrow">{page.heroEyebrow}</span>
                <h1>{page.h1}</h1>
                <p className="ip-hero-lead">{page.heroLead}</p>

                <div className="ip-meta-pills">
                  <span className="ip-pill ip-pill--accent">{page.statusBadge}</span>
                  <span className="ip-pill">Target: {page.locationTarget}</span>
                  <span className="ip-pill">Established 2012 · Chennai EPC</span>
                </div>

                <div className="ip-cta-row">
                  <a href="#project-enquiry" className="ip-btn ip-btn--primary">
                    Discuss Your Project
                  </a>
                  <a href="#work-packages" className="ip-btn ip-btn--secondary">
                    Review Contracting Scope
                  </a>
                </div>
              </div>

              <div className="ip-media-frame ip-media-frame--hero">
                <ResponsivePicture image={page.heroImage} isHero />
              </div>
            </div>
          </div>
        </section>

        {/* Sector / Project Context */}
        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-two-col">
              <div className="ip-prose">
                <div className="ip-sec-header" style={{ marginBottom: '20px' }}>
                  <h2>{contextHeading}</h2>
                  <div className="ip-rule" />
                </div>
                {contextParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                {isLocation && page.locationNotes && (
                  <div className="ip-notice-box">
                    <h3>Location &amp; Qualification Notice</h3>
                    <p>{page.locationNotes}</p>
                  </div>
                )}
                {isSector && page.consolidatedSummary && (
                  <div className="ip-notice-box">
                    <h3>Scope &amp; Corridor Alignment</h3>
                    <p>{page.consolidatedSummary}</p>
                  </div>
                )}
              </div>

              <div>
                <div className="ip-media-frame ip-media-frame--detail">
                  <ResponsivePicture image={page.supportingImage} />
                </div>
                <p style={{ margin: '10px 0 0', fontSize: '13px', color: '#555962' }}>
                  Illustrative industrial construction detail showing AARAA execution scope capabilities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Work Packages */}
        <section id="work-packages" className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <span className="ip-eyebrow">VERIFIED EXECUTION CAPABILITY</span>
              <h2>Construction &amp; EPC Work Packages</h2>
              <div className="ip-rule" />
              <p style={{ margin: 0, color: '#555962' }}>
                Actual package boundaries are established strictly from the approved project brief, structural/MEP drawings, BOQ, interface matrix and statutory approvals.
              </p>
            </div>

            <div className="ip-grid-2">
              {page.workPackages.map((pkg) => (
                <article key={pkg.title} className="ip-card">
                  <h3>{pkg.title}</h3>
                  <ul>
                    {pkg.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Hub Directory: 9 Sector Hubs + Validated District Corridors */}
        {isHub && (
          <>
            <section className="ip-section">
              <div className="ip-wrap">
                <div className="ip-sec-header">
                  <span className="ip-eyebrow">9 INDUSTRIAL SECTORS</span>
                  <h2>Explore Sector Construction Hubs</h2>
                  <div className="ip-rule" />
                  <p style={{ margin: 0, color: '#555962' }}>
                    Each sector guide details structural loads, flooring specifications, utility interfaces and building MEP scope tailored to that industry.
                  </p>
                </div>

                <div className="ip-grid-3">
                  {SECTOR_PAGES.map((sec) => (
                    <Link key={sec.slug} href={sec.urlPath} className="ip-link-card">
                      <div className="ip-link-card-thumb">
                        <ResponsivePicture image={sec.heroImage} />
                      </div>
                      <div className="ip-link-card-body">
                        <span className="ip-link-card-kicker">{sec.heroEyebrow}</span>
                        <h3>{sec.h1}</h3>
                        <p>{sec.metaDescription}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            <section className="ip-section ip-section--soft">
              <div className="ip-wrap">
                <div className="ip-sec-header">
                  <span className="ip-eyebrow">VALIDATED DISTRICT CORRIDORS</span>
                  <h2>Featured Tamil Nadu Industrial Locations</h2>
                  <div className="ip-rule" />
                  <p style={{ margin: 0, color: '#555962' }}>
                    District capability pages aligned with public-source industrial investment and development signals—strictly qualified by project stage.
                  </p>
                </div>

                <div className="ip-grid-3">
                  {featuredLocations.map((loc) => (
                    <Link key={loc.slug} href={loc.urlPath} className="ip-link-card">
                      <div className="ip-link-card-thumb">
                        <ResponsivePicture image={loc.heroImage} />
                      </div>
                      <div className="ip-link-card-body">
                        <span className="ip-link-card-kicker">{loc.statusBadge}</span>
                        <h3>{loc.h1}</h3>
                        <p>{loc.locationTarget}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Sector Page: Related District Corridors */}
        {isSector && sectorLocations.length > 0 && (
          <section className="ip-section">
            <div className="ip-wrap">
              <div className="ip-sec-header">
                <span className="ip-eyebrow">DISTRICT CORRIDOR GUIDES</span>
                <h2>Active &amp; Proposed District Corridors in This Sector</h2>
                <div className="ip-rule" />
              </div>

              <div className="ip-grid-3">
                {sectorLocations.map((loc) => (
                  <Link key={loc.slug} href={loc.urlPath} className="ip-link-card">
                    <div className="ip-link-card-thumb">
                      <ResponsivePicture image={loc.heroImage} />
                    </div>
                    <div className="ip-link-card-body">
                      <span className="ip-link-card-kicker">{loc.statusBadge}</span>
                      <h3>{loc.h1}</h3>
                      <p>{loc.locationTarget}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Delivery Approach */}
        <section className={`ip-section ${isHub || (isSector && sectorLocations.length > 0) ? 'ip-section--soft' : ''}`}>
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <span className="ip-eyebrow">HOW WE DELIVER</span>
              <h2>A Practical 5-Stage Contracting Workflow</h2>
              <div className="ip-rule" />
            </div>

            <div className="ip-steps">
              {DELIVERY_APPROACH.map((item) => (
                <div key={item.step} className="ip-step-card">
                  <span className="ip-step-num">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Links to Core AARAA Services & Approved Portfolio */}
        <section className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <span className="ip-eyebrow">AARAA CORE CAPABILITIES &amp; PORTFOLIO</span>
              <h2>Related Contracting Services &amp; Completed Works</h2>
              <div className="ip-rule" />
            </div>

            <div className="ip-service-pills">
              {CORE_SERVICE_LINKS.map((srv) => (
                <Link key={srv.href} href={srv.href} className="ip-service-pill">
                  <strong>{srv.label}</strong>
                  <span>{srv.desc}</span>
                </Link>
              ))}
            </div>

            <div style={{ marginTop: '28px', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 700, color: '#161719' }}>
                Approved Project Case Studies:
              </span>
              {PORTFOLIO_LINKS.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  style={{
                    fontSize: '13.5px',
                    fontWeight: 600,
                    color: '#b8140d',
                    textDecoration: 'underline',
                    textUnderlineOffset: '3px',
                  }}
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <span className="ip-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
              <h2>Technical &amp; Procurement Questions</h2>
              <div className="ip-rule" />
            </div>

            <div className="ip-faq-list">
              {page.faqs.map((faq, idx) => (
                <details key={idx} className="ip-faq-item">
                  <summary>
                    <span>{faq.q}</span>
                    <span aria-hidden="true" style={{ color: '#ed2f39', fontWeight: 800 }}>+</span>
                  </summary>
                  <div className="ip-faq-answer">
                    <p style={{ margin: '12px 0 0' }}>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Conversion Section */}
        <section id="project-enquiry" className="ip-conversion">
          <div className="ip-wrap">
            <div className="ip-conversion-grid">
              <div>
                <span className="ip-eyebrow" style={{ color: '#ff8a90' }}>
                  DISCUSS YOUR INDUSTRIAL PROJECT WITH AARAA
                </span>
                <h2 style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.3rem)', fontWeight: 800, marginBottom: '16px' }}>
                  Planning an Industrial Facility or Expansion in {page.locationTarget}?
                </h2>
                <p style={{ color: '#cbd5e1', margin: '0 0 16px', fontSize: '16px' }}>
                  Bring your project brief, architectural/structural drawings, or BOQ to AARAA Infrastructure. Based in Chennai since {AARAA_CONTACT.foundedYear}, we review package boundaries, specifications and schedules across civil, PEB, interior and MEP execution.
                </p>

                <ul className="ip-contact-list">
                  <li>
                    <strong>Call Engineering Desk:</strong>{' '}
                    <a href={AARAA_CONTACT.phoneHref}>{AARAA_CONTACT.phoneDisplay}</a>
                  </li>
                  <li>
                    <strong>Enquiry Email:</strong>{' '}
                    <a href={`mailto:${AARAA_CONTACT.email}`}>{AARAA_CONTACT.email}</a>
                  </li>
                  <li>
                    <strong>Website:</strong>{' '}
                    <a href={AARAA_CONTACT.website}>{AARAA_CONTACT.website}</a>
                  </li>
                  <li>
                    <strong>Corporate Office:</strong> {AARAA_CONTACT.corporateOffice}
                  </li>
                </ul>
              </div>

              <IndustrialEnquiryForm
                pageTitle={page.seoTitle}
                locationTarget={page.locationTarget}
                slug={page.slug || 'hub'}
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="ip-footer" role="contentinfo">
        <div className="ip-wrap">
          <div className="ip-footer-grid">
            <div>
              <Link href="/" aria-label="AARAA Infrastructure">
                <img
                  src="/image/logo/logo-white.png"
                  alt="AARAA Infrastructure Logo"
                  width={1024}
                  height={399}
                  loading="lazy"
                  decoding="async"
                  className="ip-footer-logo"
                />
              </Link>
              <p>
                Chennai-based EPC and turnkey contracting partner (Est. 2012) executing civil construction, PEB structures, industrial interiors, MEP fit-outs, and facility expansions.
              </p>
            </div>

            <div>
              <h4>Industrial Hubs</h4>
              <ul>
                <li><Link href="/industrial-projects">Tamil Nadu Industrial Hub</Link></li>
                <li><Link href="/industrial-projects/automotive">Automotive &amp; EV Manufacturing</Link></li>
                <li><Link href="/industrial-projects/food-processing">Food &amp; Agro Processing</Link></li>
                <li><Link href="/industrial-projects/logistics">Logistics &amp; Warehousing</Link></li>
                <li><Link href="/industrial-projects/renewable-energy">Renewable Energy &amp; Storage</Link></li>
                <li><Link href="/industrial-projects/chemicals">Chemicals &amp; Process Support</Link></li>
              </ul>
            </div>

            <div>
              <h4>Address &amp; Contact</h4>
              <p><strong>Corporate Office:</strong> {AARAA_CONTACT.corporateOffice}</p>
              <p><strong>Branch Office:</strong> {AARAA_CONTACT.branchOffice}</p>
              <p><strong>Phone:</strong> <a href={AARAA_CONTACT.phoneHref}>{AARAA_CONTACT.phoneDisplay}</a></p>
              <p><strong>Email:</strong> <a href={`mailto:${AARAA_CONTACT.email}`}>{AARAA_CONTACT.email}</a></p>
            </div>
          </div>

          <div className="ip-footer-bottom">
            <span>© 2026 AARAA INFRASTRUCTURE PRIVATE LIMITED. All rights reserved.</span>
            <div className="ip-footer-legal">
              <Link href="/aaraa-privacy-policy">Privacy Policy</Link>
              <Link href="/copyright-and-image-usage-policy">Copyright Policy</Link>
              <a href="/sitemap.xml">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
