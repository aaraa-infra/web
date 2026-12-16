import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import IndustrialEnquiryForm from '@/components/industrial-projects/IndustrialEnquiryForm';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

export function buildInstitutionalMetadata(page) {
  const canonicalUrl = page.canonical || `${SITE_URL}/${page.slug}/`;
  const ogImageUrl = `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/${page.slug}.webp`;

  return {
    title: { absolute: page.seoTitle },
    description: page.metaDescription,
    keywords: [page.primaryKeyword, ...page.supportingKeywords].filter(Boolean),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: page.ogTitle || page.seoTitle,
      description: page.ogDescription || page.metaDescription,
      url: canonicalUrl,
      siteName: 'AARAA Infrastructure',
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 675,
          alt: page.h1,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.ogTitle || page.seoTitle,
      description: page.ogDescription || page.metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default function InstitutionalPageView({ page }) {
  const canonicalUrl = page.canonical || `${SITE_URL}/${page.slug}/`;
  const relatedStories = getEducationalStories();

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: AARAA_CONTACT.companyName,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      foundingDate: '2012',
      telephone: AARAA_CONTACT.phoneHref,
      email: 'info@aaraainfrastructure.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: AARAA_CONTACT.addressLine,
        addressLocality: 'Guindy, Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600032',
        addressCountry: 'IN',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.h1,
      serviceType: `${page.primaryKeyword} — Civil, Structural, Interior & MEP Execution`,
      provider: {
        '@id': `${SITE_URL}/#organization`,
      },
      areaServed: ['Chennai', 'Tamil Nadu', 'India'],
      url: canonicalUrl,
      description: page.metaDescription,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.h1,
          item: canonicalUrl,
        },
      ],
    },
    ...(page.faqs?.length
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: page.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <div className="ip-shell">
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <IndustrialHeader />

      <main>
        <section className="ip-hero">
          <div className="ip-wrap">
            <nav className="ip-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>{page.h1}</span>
            </nav>

            <div className="ip-hero-grid">
              <div>
                <p className="ip-eyebrow">Institutional &amp; Public Infrastructure • Chennai &amp; Tamil Nadu</p>
                <h1>{page.h1}</h1>
                <p className="ip-hero-lead">{page.lead}</p>
                <p className="ip-hero-lead" style={{ marginTop: '12px' }}>
                  <strong>Plan your institutional construction project with AARAA Infrastructure.</strong>{' '}
                  We coordinate civil, structural, interior and MEP execution in line with your
                  approved drawings, BOQ, specifications and project programme.
                </p>

                <div
                  className="ip-cta-row"
                  style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}
                >
                  <a href="#enquiry-form" className="ip-btn ip-btn--primary">
                    Request a Project Discussion
                  </a>
                  <a
                    href={AARAA_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ip-btn ip-btn--secondary"
                  >
                    Call / WhatsApp +91 86810 03111
                  </a>
                </div>

                <div
                  style={{
                    marginTop: '18px',
                    paddingTop: '14px',
                    borderTop: '1px solid var(--ip-border)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px 24px',
                    fontSize: '0.92rem',
                    color: 'var(--ip-muted)',
                  }}
                >
                  <span>
                    <strong style={{ color: 'var(--ip-ink)' }}>Phone:</strong>{' '}
                    <a
                      href={`tel:${AARAA_CONTACT.phoneHref}`}
                      style={{ color: 'var(--ip-red)', fontWeight: 600, textDecoration: 'none' }}
                    >
                      {AARAA_CONTACT.phoneDisplay}
                    </a>
                  </span>
                  <span>
                    <strong style={{ color: 'var(--ip-ink)' }}>Email:</strong>{' '}
                    <a
                      href="mailto:info@aaraainfrastructure.com"
                      style={{ color: 'var(--ip-ink)', fontWeight: 600, textDecoration: 'none' }}
                    >
                      info@aaraainfrastructure.com
                    </a>
                  </span>
                  <span>
                    <strong style={{ color: 'var(--ip-ink)' }}>Location:</strong> Guindy, Chennai,
                    Tamil Nadu
                  </span>
                </div>
              </div>

              <div className="ip-media-frame ip-media-frame--hero">
                <img
                  src={
                    page.heroImage ||
                    '/image/blog/AARAA_Institutional_Images_16x9/academic-block-auditorium-construction-chennai.webp'
                  }
                  alt={`${page.h1} - AARAA Infrastructure`}
                  width="1200"
                  height="675"
                  loading="eager"
                  decoding="sync"
                />
              </div>
            </div>
          </div>
        </section>

        {page.expertiseParagraphs?.length > 0 && (
          <section className="ip-section">
            <div className="ip-wrap">
              <div className="ip-sec-header">
                <p className="ip-eyebrow">Construction Expertise</p>
                <h2>Construction expertise for {page.h1.toLowerCase()}</h2>
                {page.expertiseParagraphs.map((para, idx) => (
                  <p key={idx} style={idx > 0 ? { marginTop: '12px' } : undefined}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </section>
        )}

        {page.scopeItems?.length > 0 && (
          <section className="ip-section ip-section--soft">
            <div className="ip-wrap">
              <div className="ip-sec-header">
                <p className="ip-eyebrow">Capabilities</p>
                <h2>Scope of services</h2>
                <p>
                  Our exact scope is finalised after reviewing the site, project brief, drawings,
                  BOQ, specifications, interfaces and contract conditions. Specialist design,
                  statutory certification, approvals and third-party testing remain with the
                  appropriately appointed and authorised professionals unless expressly included in
                  the contract.
                </p>
              </div>

              <div className="ip-grid-3">
                {page.scopeItems.map((item, idx) => (
                  <div key={idx} className="ip-card">
                    <span className="ip-step-num">{String(idx + 1).padStart(2, '0')}</span>
                    <p style={{ marginTop: '8px', fontWeight: 600, color: 'var(--ip-ink)' }}>
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {page.approachSteps?.length > 0 && (
          <section className="ip-section">
            <div className="ip-wrap">
              <div className="ip-sec-header">
                <p className="ip-eyebrow">Execution Process</p>
                <h2>How we approach project delivery</h2>
              </div>

              <div className="ip-steps">
                {page.approachSteps.map((step) => (
                  <article key={step.number} className="ip-step-card">
                    <span className="ip-step-num">{step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {page.whyPoints?.length > 0 && (
          <section className="ip-section ip-section--soft">
            <div className="ip-wrap">
              <div className="ip-sec-header">
                <p className="ip-eyebrow">Why AARAA</p>
                <h2>Why engage AARAA Infrastructure</h2>
              </div>

              <div className="ip-grid-3">
                {page.whyPoints.map((point, idx) => (
                  <div key={idx} className="ip-card">
                    <span className="ip-step-num">{String(idx + 1).padStart(2, '0')}</span>
                    <p style={{ marginTop: '8px' }}>{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Education &amp; Institutional Stories</p>
              <h2>Explore Related Stories</h2>
              <p>
                School construction and renovation stories, college and university infrastructure
                projects, polytechnic collaborations, and academic partnerships from AARAA
                Infrastructure.
              </p>
            </div>

            <RelatedStoriesCarousel stories={relatedStories} />
          </div>
        </section>

        {page.faqs?.length > 0 && (
          <section className="ip-section ip-section--soft">
            <div className="ip-wrap">
              <div className="ip-sec-header">
                <p className="ip-eyebrow">FAQs</p>
                <h2>Frequently asked questions</h2>
              </div>

              <div className="ip-faq-list">
                {page.faqs.map((faq, idx) => (
                  <details key={idx} className="ip-faq-item">
                    <summary>{faq.question}</summary>
                    <div className="ip-faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="enquiry-form" className="ip-conversion">
          <div className="ip-wrap">
            <div className="ip-conversion-grid">
              <div>
                <p className="ip-eyebrow">Project Enquiries Welcome</p>
                <h2>Plan your institutional construction project</h2>
                <p
                  style={{
                    marginTop: '12px',
                    color: 'rgba(255, 255, 255, 0.85)',
                    fontSize: '1.05rem',
                    lineHeight: 1.65,
                  }}
                >
                  Share your project location, site details, drawings, BOQ and programme
                  requirements with our engineering team.
                </p>

                <ul className="ip-contact-list">
                  <li>
                    <strong>Company:</strong> {AARAA_CONTACT.companyName}
                  </li>
                  <li>
                    <strong>Phone:</strong>{' '}
                    <a href={`tel:${AARAA_CONTACT.phoneHref}`}>{AARAA_CONTACT.phoneDisplay}</a>
                  </li>
                  <li>
                    <strong>Email:</strong>{' '}
                    <a href="mailto:info@aaraainfrastructure.com">info@aaraainfrastructure.com</a>
                  </li>
                  <li>
                    <strong>Location:</strong> Guindy, Chennai, Tamil Nadu
                  </li>
                </ul>
              </div>

              <div className="ip-form-card">
                <h3>Request a Project Discussion</h3>
                <IndustrialEnquiryForm
                  pageTitle={page.h1}
                  pageUrl={canonicalUrl}
                  submitLabel="Submit Your Project Enquiry"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
