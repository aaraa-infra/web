import Link from 'next/link';
import '../industrial-projects/industrial-projects.css';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import IndustrialEnquiryForm from '@/components/industrial-projects/IndustrialEnquiryForm';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const CANONICAL_URL = `${SITE_URL}/government-building-contractors-chennai/`;
const SEO_TITLE = 'Government Building Contractors in Chennai | AARAA Infrastructure';
const META_DESCRIPTION =
  'AARAA Infrastructure provides government building construction, civil works, renovation, MEP and institutional infrastructure solutions in Chennai and across Tamil Nadu.';
const OG_TITLE = 'Government Building Contractors in Chennai | AARAA Infrastructure';
const OG_DESCRIPTION =
  'Civil construction, institutional buildings, renovation and infrastructure execution solutions for public-sector projects across Tamil Nadu.';
const HERO_IMAGE = '/image/blog/AARAA_Institutional_Images_16x9/government-building-contractors-chennai.webp';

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
        alt: 'Government Building Contractors in Chennai - AARAA Infrastructure',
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

const BUILDING_SERVICES = [
  {
    code: '01 / ADMINISTRATIVE',
    title: '1. Administrative and Office Buildings',
    items: [
      'Government office buildings',
      'Administrative blocks',
      'Department and regional offices',
      'Public service centres',
      'Meeting and conference facilities',
      'Staff amenities and supporting infrastructure',
    ],
  },
  {
    code: '02 / EDUCATION',
    title: '2. Government Educational Buildings',
    items: [
      'Government school buildings',
      'Government college buildings',
      'Academic and classroom blocks',
      'Laboratories and technical training facilities',
      'Libraries and auditoriums',
      'Educational hostel buildings',
    ],
  },
  {
    code: '03 / HEALTHCARE',
    title: '3. Government Healthcare Buildings',
    items: [
      'Hospital buildings',
      'Healthcare facility expansion',
      'Clinical and diagnostic blocks',
      'Public health centres',
      'Medical college infrastructure',
      'Hospital renovation and MEP upgrades',
    ],
  },
  {
    code: '04 / INSTITUTIONAL',
    title: '4. Public Institutional Buildings',
    items: [
      'Community and multipurpose buildings',
      'Public assembly facilities',
      'Training and skill development centres',
      'Institutional accommodation',
      'Public utility buildings',
      'Supporting campus infrastructure',
    ],
  },
  {
    code: '05 / RENOVATION',
    title: '5. Government Building Renovation and Upgradation',
    items: [
      'Existing building renovation',
      'Structural and civil repairs',
      'Flooring and finishing improvements',
      'Waterproofing and building maintenance',
      'Electrical and plumbing upgrades',
      'Interior refurbishment',
      'Facility expansion and additional building blocks',
    ],
  },
];

const INTEGRATED_DISCIPLINES = [
  {
    title: 'Civil Construction',
    items: [
      'Site preparation and foundations',
      'RCC structural works',
      'Masonry and plastering',
      'Roofing and waterproofing',
      'Flooring and finishing',
    ],
  },
  {
    title: 'Structural Works',
    items: [
      'Structural construction based on approved drawings',
      'Reinforcement and concrete works',
      'Building extensions subject to engineering approval',
      'Structural repair and rehabilitation where technically suitable',
    ],
  },
  {
    title: 'Electrical and MEP',
    items: [
      'Electrical distribution and lighting',
      'Plumbing and sanitary installations',
      'HVAC and ventilation',
      'Fire protection coordination',
      'Water supply and drainage',
      'Building utility services',
    ],
  },
  {
    title: 'Interior and Fit-Out',
    items: [
      'Office and institutional interiors',
      'Ceiling and partition works',
      'Flooring and wall finishes',
      'Doors, windows and glazing',
      'Functional space improvements',
    ],
  },
  {
    title: 'External Development',
    items: [
      'Internal roads and pathways',
      'Stormwater drainage',
      'Compound walls and site infrastructure',
      'External utility coordination',
      'Landscape and paving works',
    ],
  },
];

const APPROACH_STEPS = [
  {
    num: '01',
    title: 'Project Scope Assessment',
    description:
      'Review project requirements, site conditions, drawings, BOQ, specifications and execution expectations.',
  },
  {
    num: '02',
    title: 'Engineering and Technical Coordination',
    description:
      'Coordinate civil, structural, electrical, plumbing, HVAC and other applicable services against approved project documentation.',
  },
  {
    num: '03',
    title: 'Construction Planning',
    description:
      'Prepare execution schedules, resource plans, material coordination and site safety arrangements.',
  },
  {
    num: '04',
    title: 'Construction and Quality Control',
    description:
      'Execute the agreed works with quality inspections, material checks, workmanship monitoring and progress documentation.',
  },
  {
    num: '05',
    title: 'Testing and Handover',
    description:
      'Complete applicable inspections, service testing, documentation and handover requirements as defined in the contract.',
  },
];

const CHENNAI_AREAS = [
  'Guindy',
  'Tambaram',
  'Chromepet',
  'Pallavaram',
  'Ambattur',
  'Porur',
  'Chengalpattu',
  'Kanchipuram',
  'Tiruvallur',
];

const TN_AREAS = [
  'Coimbatore',
  'Madurai',
  'Salem',
  'Tiruchirappalli',
  'Vellore',
  'Tirunelveli',
  'Thoothukudi',
];

const CAPABILITIES = [
  'Integrated civil, structural, interior and MEP services.',
  'Institutional and educational construction experience.',
  'Project planning and site execution coordination.',
  'Renovation, repair and expansion capabilities.',
  'Engineering coordination across building disciplines.',
  'Quality-focused construction practices.',
  'Project execution support across multiple Indian states.',
];

const FAQS = [
  {
    q: '1. Does AARAA undertake government building construction in Chennai?',
    a: 'AARAA provides civil construction, structural, interior and MEP services for institutional and infrastructure developments. Government project enquiries can be assessed based on the tender conditions, project scope and applicable eligibility requirements.',
  },
  {
    q: '2. What types of government buildings can be considered?',
    a: 'Potential project categories include administrative offices, government educational buildings, healthcare facilities, public institutional buildings, training centres and supporting infrastructure.',
  },
  {
    q: '3. Does AARAA undertake government school and college construction?',
    a: 'AARAA provides educational and institutional construction capabilities, including academic blocks, classrooms, laboratories and supporting facilities. Each project is assessed against its approved specifications and procurement conditions.',
  },
  {
    q: '4. Can AARAA undertake renovation of existing government buildings?',
    a: 'Yes. Building renovation, civil repairs, interior improvements, waterproofing and MEP upgrades can be considered following technical and site assessment.',
  },
  {
    q: '5. Does AARAA provide MEP services for public buildings?',
    a: 'Yes. Electrical, plumbing, sanitary, HVAC, ventilation and associated building services can be included according to the agreed project scope and applicable technical requirements.',
  },
  {
    q: '6. Can AARAA participate in government tenders?',
    a: "Participation depends on the specific tender's registration, financial, technical and experience criteria. Eligibility must be checked against the tender documents before submission.",
  },
  {
    q: '7. What information is required for a project enquiry?',
    a: 'Share the department or organisation name, project location, scope of work, tender reference if applicable, BOQ, drawings, technical specifications and expected timeline.',
  },
];

export default function GovernmentBuildingContractorsChennaiPage() {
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
      name: 'Government Building Contractors in Chennai',
      serviceType:
        'Government building construction, civil works, renovation, MEP and institutional infrastructure',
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
          name: 'Government Building Contractors in Chennai',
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
              <span>Government Building Contractors in Chennai</span>
            </nav>

            <div className="ip-hero-grid">
              <div>
                <p className="ip-eyebrow">Public &amp; Institutional Infrastructure • Chennai &amp; Tamil Nadu</p>
                <h1>Government Building Contractors in Chennai</h1>
                <p className="ip-hero-lead">
                  <strong>
                    Construction Solutions for Public Buildings and Government Infrastructure
                  </strong>
                </p>
                <p className="ip-hero-lead" style={{ marginTop: '12px' }}>
                  AARAA Infrastructure provides civil construction, structural works, interior
                  fit-outs and MEP solutions for institutional and infrastructure developments
                  across Chennai and Tamil Nadu.
                </p>
                <p className="ip-hero-lead" style={{ marginTop: '12px' }}>
                  From administrative buildings and public institutional facilities to government
                  educational infrastructure, healthcare buildings and renovation projects, AARAA
                  supports construction requirements through integrated project execution
                  capabilities.
                </p>

                <div
                  className="ip-cta-row"
                  style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}
                >
                  <a href="#enquiry-form" className="ip-btn ip-btn--primary">
                    Discuss Your Government Construction Project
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
                  alt="Government Building Contractors in Chennai - AARAA Infrastructure"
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
              <p className="ip-eyebrow">Building Categories</p>
              <h2>Government Building Construction Services</h2>
              <p>
                We support public-sector and institutional construction requirements across
                different building categories.
              </p>
            </div>

            <div className="ip-grid-3">
              {BUILDING_SERVICES.map((svc) => (
                <article key={svc.code} className="ip-card">
                  <span className="ip-link-card-kicker">{svc.code}</span>
                  <h3>{svc.title}</h3>
                  <ul style={{ marginTop: '12px', paddingLeft: '18px', color: 'var(--ip-muted)' }}>
                    {svc.items.map((item) => (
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
              <p className="ip-eyebrow">Multi-Discipline Execution</p>
              <h2>Integrated Civil, Structural, Interior and MEP Services</h2>
              <p>
                AARAA offers coordinated construction capabilities for institutional and public
                building projects.
              </p>
            </div>

            <div className="ip-grid-3">
              {INTEGRATED_DISCIPLINES.map((disc) => (
                <article key={disc.title} className="ip-card">
                  <h3>{disc.title}</h3>
                  <ul style={{ marginTop: '12px', paddingLeft: '18px', color: 'var(--ip-muted)' }}>
                    {disc.items.map((item) => (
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

        <section className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Execution Process</p>
              <h2>Our Government Construction Project Approach</h2>
              <p>
                Public building projects require structured execution and coordination with the
                project authority, consultants and approved technical teams.
              </p>
            </div>

            <div className="ip-steps">
              {APPROACH_STEPS.map((st) => (
                <article key={st.num} className="ip-step-card">
                  <span className="ip-step-num">{st.num}</span>
                  <h3>{st.title}</h3>
                  <p>{st.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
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
                Government Construction Projects in Chennai and Tamil Nadu
              </h2>
              <p style={{ color: '#cbd5e1', marginTop: '10px' }}>
                Project execution is assessed according to location, scope, technical requirements
                and contractual conditions.
              </p>

              <div className="ip-grid-2" style={{ marginTop: '20px' }}>
                <div>
                  <strong style={{ color: '#fff' }}>Chennai and surrounding regions</strong>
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

        <section className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Why AARAA</p>
              <h2>Why Choose AARAA Infrastructure?</h2>
              <p>
                AARAA Infrastructure is a Chennai-based EPC turnkey civil, interior and MEP
                contractor serving institutional and infrastructure projects.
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

            <div className="ip-card" style={{ marginTop: '24px', background: '#fff' }}>
              <h3>Government Tender and Project Enquiries</h3>
              <p style={{ marginTop: '10px' }}>
                Government construction projects may be awarded through tendering, approved
                procurement processes or other applicable contractual procedures. For
                tender-related enquiries, project teams should review the specific eligibility
                criteria, contractor registration requirements, financial limits, technical
                qualifications, work experience, statutory licences and documentation stated in the
                tender notice.
              </p>
              <p style={{ marginTop: '10px', fontWeight: 600, color: 'var(--ip-ink)' }}>
                Important: Contractor registration, tender eligibility and project-specific
                qualifications must be verified before making any bid or eligibility claim.
              </p>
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
              <p className="ip-eyebrow">Institutional &amp; Public Stories</p>
              <h2>Explore Related Stories</h2>
              <p>
                Explore AARAA&apos;s published institutional projects, government
                infrastructure-related work, educational construction updates and public-sector
                project developments.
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
                <h2>Planning a Government Building or Public Infrastructure Project?</h2>
                <p
                  style={{
                    marginTop: '12px',
                    color: 'rgba(255, 255, 255, 0.85)',
                    fontSize: '1.05rem',
                    lineHeight: 1.65,
                  }}
                >
                  Discuss your institutional construction requirements with AARAA Infrastructure.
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
                <h3>Request a Project Consultation</h3>
                <IndustrialEnquiryForm
                  pageTitle="Government Building Construction Enquiry"
                  pageUrl={CANONICAL_URL}
                  submitLabel="Submit Project Enquiry"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
