import Link from 'next/link';
import '../industrial-projects/industrial-projects.css';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import IndustrialEnquiryForm from '@/components/industrial-projects/IndustrialEnquiryForm';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const CANONICAL_URL = `${SITE_URL}/educational-hostel-construction-chennai/`;
const SEO_TITLE = 'Educational Hostel Construction Contractors in Chennai | AARAA Infrastructure';
const META_DESCRIPTION =
  'Looking for educational hostel construction contractors in Chennai? AARAA Infrastructure provides student hostel construction, civil works, MEP, interiors and campus accommodation solutions across Tamil Nadu.';
const OG_TITLE = 'Educational Hostel Construction in Chennai | AARAA Infrastructure';
const OG_DESCRIPTION =
  'Integrated construction solutions for student hostels, residential blocks and educational campus accommodation across Chennai and Tamil Nadu.';
const HERO_IMAGE = '/image/blog/AARAA_Institutional_Images_16x9/educational-hostel-construction-chennai.webp';

export const metadata = {
  title: { absolute: SEO_TITLE },
  description: META_DESCRIPTION,
  alternates: {
    canonical: CANONICAL_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'AARAA Infrastructure',
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: CANONICAL_URL,
    images: [
      {
        url: `${SITE_URL}${HERO_IMAGE}`,
        width: 1200,
        height: 675,
        alt: 'Educational Hostel Construction Contractors in Chennai - AARAA Infrastructure',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [`${SITE_URL}${HERO_IMAGE}`],
  },
};

const SOLUTIONS = [
  {
    code: '01 / HOSTEL BUILDINGS',
    title: "1. Boys' and Girls' Hostel Buildings",
    items: [
      "New boys' hostel construction",
      "Girls' hostel construction",
      'Multi-storey student accommodation blocks',
      'Residential room layouts and common areas',
      "Wardens' rooms and administrative spaces",
      'Separate facilities based on institutional requirements',
    ],
  },
  {
    code: '02 / RESIDENTIAL',
    title: '2. Student Rooms and Residential Facilities',
    items: [
      'Single, double and multi-sharing rooms',
      'Attached and common bathroom facilities',
      'Study areas and reading spaces',
      'Wardrobe and storage provisions',
      'Corridors, staircases and circulation areas',
      'Common lounges and recreation spaces',
    ],
  },
  {
    code: '03 / COMMON FACILITIES',
    title: '3. Hostel Common Facilities',
    items: [
      'Dining halls and student cafeterias',
      'Commercial and institutional kitchens',
      'Indoor recreation areas',
      'Multipurpose halls',
      'Laundry and washing facilities',
      'Visitor and reception areas',
    ],
  },
  {
    code: '04 / UTILITIES',
    title: '4. Hostel Infrastructure and Utilities',
    items: [
      'Water supply and plumbing networks',
      'Sewage and drainage systems',
      'Electrical distribution and lighting',
      'HVAC and ventilation systems',
      'Fire protection and life-safety provisions',
      'Water storage and pumping systems',
      'Solar and energy-efficient infrastructure where required',
    ],
  },
  {
    code: '05 / RENOVATION',
    title: '5. Hostel Renovation and Expansion',
    items: [
      'Existing hostel building renovation',
      'Additional student accommodation blocks',
      'Bathroom and toilet upgrades',
      'Flooring, painting and interior improvements',
      'Electrical and plumbing upgrades',
      'Building maintenance and infrastructure improvements',
    ],
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Project Requirement Assessment',
    description:
      'Understand student capacity, room configurations, facilities, site conditions, project budget and expected completion schedule.',
  },
  {
    num: '02',
    title: 'Planning and Engineering Coordination',
    description:
      "Coordinate architectural, structural, civil and MEP requirements with the institution's approved design and specifications.",
  },
  {
    num: '03',
    title: 'Civil and Structural Construction',
    description:
      'Execute foundation works, RCC structures, masonry, roofing, plastering, flooring and associated building works.',
  },
  {
    num: '04',
    title: 'MEP and Interior Execution',
    description:
      'Coordinate electrical, plumbing, ventilation, fire-safety systems, sanitary facilities and interior finishing.',
  },
  {
    num: '05',
    title: 'Quality Inspection and Handover',
    description:
      'Conduct quality inspections, finishing checks, testing, documentation and handover in accordance with the agreed project scope.',
  },
];

const DESIGN_CONSIDERATIONS = [
  {
    title: 'Occupant safety',
    detail: 'Suitable access, exits, circulation and fire and life-safety provisions.',
  },
  {
    title: 'Comfort',
    detail: 'Natural lighting, ventilation, room planning and thermal comfort.',
  },
  {
    title: 'Hygiene',
    detail: 'Adequate toilets, bathrooms, water supply and drainage.',
  },
  {
    title: 'Accessibility',
    detail: 'Appropriate accessible routes and facilities.',
  },
  {
    title: 'Operational efficiency',
    detail: 'Durable finishes, maintainable services and practical common areas.',
  },
  {
    title: 'Future expansion',
    detail: 'Planning for additional accommodation and supporting facilities where site conditions allow.',
  },
];

const CAPABILITIES = [
  'Integrated civil, structural, interior and MEP execution.',
  'Institutional and educational infrastructure experience.',
  'Engineering coordination across multiple building services.',
  'Construction planning and execution support.',
  'Renovation, expansion and new-build project capabilities.',
  'Quality-focused execution and project coordination.',
];

const CHENNAI_AREAS = [
  'Guindy',
  'Tambaram',
  'Chromepet',
  'Pallavaram',
  'Porur',
  'Ambattur',
  'OMR',
  'ECR',
  'Chengalpattu',
];

const TN_AREAS = [
  'Kanchipuram',
  'Tiruvallur',
  'Vellore',
  'Coimbatore',
  'Salem',
  'Tiruchirappalli',
  'Madurai',
  'Tirunelveli',
];

const FAQS = [
  {
    q: '1. Does AARAA undertake educational hostel construction in Chennai?',
    a: 'AARAA provides civil construction, structural, MEP and interior fit-out services for institutional developments. Educational hostel construction enquiries are assessed according to project scope, drawings and technical requirements.',
  },
  {
    q: "2. Can AARAA construct separate boys' and girls' hostels?",
    a: 'Yes. Separate student accommodation buildings can be planned and constructed based on institutional requirements, approved layouts and applicable safety regulations.',
  },
  {
    q: '3. What facilities can be included in a student hostel project?',
    a: 'Facilities may include student rooms, bathrooms, study areas, dining halls, kitchens, common rooms, laundry facilities, warden rooms, reception spaces and supporting utilities.',
  },
  {
    q: '4. Does AARAA provide MEP services for hostel buildings?',
    a: 'Yes. Electrical, plumbing, sanitary, ventilation, HVAC and fire-protection services can be coordinated as part of the agreed project scope.',
  },
  {
    q: '5. Can an existing educational hostel be renovated or expanded?',
    a: 'Yes. Renovation, additional accommodation blocks, bathroom upgrades, interior improvements and building services upgrades can be considered after a site and technical assessment.',
  },
  {
    q: '6. Can hostel construction be completed in phases?',
    a: "Phased construction may be planned depending on site conditions, access, operational requirements, available space and the institution's project schedule.",
  },
  {
    q: '7. What information is required to request a hostel construction proposal?',
    a: 'Institutions can share the project location, proposed student capacity, site details, architectural drawings, BOQ, specifications and expected timeline for an initial project assessment.',
  },
];

export default function EducationalHostelConstructionChennaiPage() {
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
        streetAddress: '#85, Lotus Tower, 4th Floor, Guindy',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600032',
        addressCountry: 'IN',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Educational Hostel Construction Contractors in Chennai',
      serviceType:
        'Student hostel construction, civil works, MEP services and interior fit-outs',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: ['Chennai', ...CHENNAI_AREAS, ...TN_AREAS, 'Tamil Nadu'],
      url: CANONICAL_URL,
      description: META_DESCRIPTION,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Educational Hostel Construction Contractors in Chennai',
          item: CANONICAL_URL,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q.replace(/^\d+\.\s*/, ''),
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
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
              <span>Educational Hostel Construction Contractors in Chennai</span>
            </nav>

            <div className="ip-hero-grid">
              <div>
                <p className="ip-eyebrow">Student Accommodation • Chennai &amp; Tamil Nadu</p>
                <h1>Educational Hostel Construction Contractors in Chennai</h1>
                <p className="ip-hero-lead">
                  <strong>Building Safe, Functional and Modern Student Accommodation</strong>
                </p>
                <p className="ip-hero-lead" style={{ marginTop: '12px' }}>
                  AARAA Infrastructure provides civil construction, structural works, MEP services
                  and interior fit-out solutions for educational hostel buildings across Chennai and
                  Tamil Nadu.
                </p>
                <p className="ip-hero-lead" style={{ marginTop: '12px' }}>
                  A well-planned educational hostel is more than a residential building. It must
                  provide students with comfortable accommodation, hygienic facilities, secure
                  circulation, adequate ventilation, accessible common spaces and reliable building
                  services.
                </p>

                <div
                  className="ip-cta-row"
                  style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}
                >
                  <a href="#enquiry-form" className="ip-btn ip-btn--primary">
                    Discuss Your Hostel Construction Project
                  </a>
                  <a href="#enquiry-form" className="ip-btn ip-btn--secondary">
                    Request a Project Consultation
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
                      +91 868 100 3111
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
                  src={HERO_IMAGE}
                  alt="Educational Hostel Construction Contractors in Chennai - AARAA Infrastructure"
                  width="1200"
                  height="675"
                  loading="eager"
                  decoding="sync"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Capabilities</p>
              <h2>Complete Educational Hostel Construction Solutions</h2>
              <p>
                We support institutional hostel developments with construction solutions covering
                residential spaces, common facilities, utilities and supporting infrastructure.
              </p>
            </div>

            <div className="ip-grid-3">
              {SOLUTIONS.map((sol) => (
                <article key={sol.code} className="ip-card">
                  <span className="ip-link-card-kicker">{sol.code}</span>
                  <h3>{sol.title}</h3>
                  <ul style={{ marginTop: '12px', paddingLeft: '18px', color: 'var(--ip-muted)' }}>
                    {sol.items.map((item) => (
                      <li key={item} style={{ marginBottom: '6px' }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Execution Process</p>
              <h2>Our Educational Hostel Construction Process</h2>
              <p>
                AARAA coordinates the major construction activities required to deliver functional
                institutional accommodation.
              </p>
            </div>

            <div className="ip-steps">
              {PROCESS_STEPS.map((st) => (
                <article key={st.num} className="ip-step-card">
                  <span className="ip-step-num">{st.num}</span>
                  <h3>{st.title}</h3>
                  <p>{st.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Design &amp; Planning</p>
              <h2>Essential Considerations in Student Hostel Design</h2>
              <p>
                Student accommodation requires careful planning around safety, comfort, hygiene and
                day-to-day operations.
              </p>
            </div>

            <div className="ip-grid-3">
              {DESIGN_CONSIDERATIONS.map((item) => (
                <div key={item.title} className="ip-card">
                  <h3>{item.title}</h3>
                  <p style={{ marginTop: '8px' }}>{item.detail}</p>
                </div>
              ))}
            </div>

            <p style={{ marginTop: '20px', color: 'var(--ip-muted)', fontSize: '0.95rem' }}>
              Hostel design and construction must follow applicable Tamil Nadu development and
              building regulations, fire-safety requirements, accessibility provisions and approvals
              from the competent authorities. The applicable requirements should be confirmed for
              each project.
            </p>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Why AARAA</p>
              <h2>Why Choose AARAA Infrastructure?</h2>
              <p>
                AARAA Infrastructure is an EPC turnkey civil, interior and MEP contractor based in
                Chennai, serving institutional and infrastructure projects across India.
              </p>
            </div>

            <div className="ip-grid-3">
              {CAPABILITIES.map((cap, idx) => (
                <div key={idx} className="ip-card">
                  <span className="ip-step-num">0{idx + 1}</span>
                  <p style={{ marginTop: '8px' }}>{cap}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div
              className="ip-card"
              style={{
                background: 'var(--ip-navy)',
                color: '#fff',
                padding: '34px',
                borderRadius: '20px',
              }}
            >
              <p className="ip-eyebrow" style={{ color: '#ff9298' }}>
                Service Coverage
              </p>
              <h2 style={{ color: '#fff', marginTop: '6px' }}>
                Educational Hostel Construction Across Chennai and Tamil Nadu
              </h2>
              <p style={{ color: '#cbd5e1', marginTop: '10px' }}>
                We assess each project based on location, scope, technical requirements and
                execution feasibility.
              </p>

              <div className="ip-grid-2" style={{ marginTop: '20px' }}>
                <div>
                  <strong style={{ color: '#fff' }}>Chennai and surrounding areas</strong>
                  <div className="ip-meta-pills" style={{ marginTop: '10px' }}>
                    {CHENNAI_AREAS.map((area) => (
                      <span
                        key={area}
                        className="ip-pill"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          color: '#fff',
                          borderColor: 'rgba(255,255,255,0.22)',
                        }}
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <strong style={{ color: '#fff' }}>Tamil Nadu</strong>
                  <div className="ip-meta-pills" style={{ marginTop: '10px' }}>
                    {TN_AREAS.map((area) => (
                      <span
                        key={area}
                        className="ip-pill"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          color: '#fff',
                          borderColor: 'rgba(255,255,255,0.22)',
                        }}
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">FAQs</p>
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="ip-faq-list">
              {FAQS.map((f, i) => (
                <details key={i} className="ip-faq-item">
                  <summary>{f.q}</summary>
                  <div className="ip-faq-answer">
                    <p>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Education &amp; Institutional Stories</p>
              <h2>Explore Related Stories</h2>
              <p>
                Explore AARAA&apos;s published educational infrastructure projects, institutional
                developments, student training programmes and industry–academia initiatives.
              </p>
            </div>

            <RelatedStoriesCarousel stories={relatedStories} />
          </div>
        </section>

        <section id="enquiry-form" className="ip-conversion">
          <div className="ip-wrap">
            <div className="ip-conversion-grid">
              <div>
                <p className="ip-eyebrow">Project Enquiries Welcome</p>
                <h2>Planning a New Educational Hostel or Campus Expansion?</h2>
                <p
                  style={{
                    marginTop: '12px',
                    color: 'rgba(255, 255, 255, 0.85)',
                    fontSize: '1.05rem',
                    lineHeight: 1.65,
                  }}
                >
                  Build student accommodation with coordinated civil construction, MEP and interior
                  solutions from AARAA Infrastructure.
                </p>

                <ul className="ip-contact-list">
                  <li>
                    <strong>Company:</strong> AARAA Infrastructure Pvt Ltd
                  </li>
                  <li>
                    <strong>Address:</strong> #85, Lotus Tower, 4th Floor, Guindy, Chennai, Tamil
                    Nadu.
                  </li>
                  <li>
                    <strong>Phone:</strong> <a href="tel:+918681003111">+91 868 100 3111</a>
                  </li>
                  <li>
                    <strong>Email:</strong>{' '}
                    <a href="mailto:info@aaraainfrastructure.com">info@aaraainfrastructure.com</a>
                  </li>
                </ul>
              </div>

              <div className="ip-form-card">
                <h3>Request a Hostel Construction Consultation</h3>
                <IndustrialEnquiryForm
                  pageTitle="Educational Hostel Construction Enquiry"
                  pageUrl={CANONICAL_URL}
                  submitLabel="Request Project Consultation"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
