import Link from 'next/link';
import '../industrial-projects/industrial-projects.css';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import IndustrialEnquiryForm from '@/components/industrial-projects/IndustrialEnquiryForm';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const CANONICAL_URL = `${SITE_URL}/polytechnic-college-construction-chennai/`;
const SEO_TITLE = 'Polytechnic College Construction Contractors in Chennai | AARAA Infrastructure';
const META_DESCRIPTION =
  'AARAA Infrastructure provides polytechnic college construction in Chennai and Tamil Nadu, including academic blocks, laboratories, workshops, hostels, MEP and campus development.';
const HERO_IMAGE =
  '/image/blog/AARAA_Institutional_Images_16x9/polytechnic-college-construction-chennai.webp';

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
    title: SEO_TITLE,
    description: META_DESCRIPTION,
    url: CANONICAL_URL,
    images: [
      {
        url: `${SITE_URL}${HERO_IMAGE}`,
        width: 1200,
        height: 675,
        alt: 'Polytechnic College Construction Contractors in Chennai - AARAA Infrastructure',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: META_DESCRIPTION,
    images: [`${SITE_URL}${HERO_IMAGE}`],
  },
};

const SOLUTIONS = [
  {
    code: '01 / ACADEMIC',
    title: 'Academic and Classroom Buildings',
    items: [
      'New classroom blocks and lecture halls',
      'Faculty rooms and administrative offices',
      'Examination halls and seminar rooms',
      'Libraries and learning resource centres',
      'Internal corridors, staircases and circulation areas',
    ],
  },
  {
    code: '02 / LABS',
    title: 'Engineering Laboratories',
    items: [
      'Civil engineering laboratories',
      'Mechanical engineering laboratories',
      'Electrical and electronics laboratories',
      'Computer laboratories',
      'Department-specific practical training spaces',
    ],
  },
  {
    code: '03 / WORKSHOPS',
    title: 'Workshops and Technical Training Facilities',
    items: [
      'Mechanical and fabrication workshops',
      'Electrical training facilities',
      'Equipment and material storage areas',
      'Practical training halls',
      'Utility and service rooms',
    ],
  },
  {
    code: '04 / CAMPUS',
    title: 'Student and Campus Facilities',
    items: [
      'Student hostels and accommodation blocks',
      'Canteens and dining facilities',
      'Auditoriums and multipurpose halls',
      'Sanitation and drinking water facilities',
      'Internal roads, pathways and drainage',
    ],
  },
  {
    code: '05 / MEP & FIT-OUT',
    title: 'MEP and Institutional Fit-Out',
    items: [
      'Electrical distribution and lighting',
      'Plumbing and sanitary systems',
      'Fire and life-safety installations',
      'HVAC and ventilation',
      'Laboratory utility coordination',
      'Interior finishing and functional fit-outs',
    ],
  },
];

const APPROACH_STEPS = [
  {
    num: '01',
    title: 'Requirement Assessment',
    description:
      "Understand the institution's proposed facilities, academic requirements, site conditions and project scope.",
  },
  {
    num: '02',
    title: 'Planning and Engineering Coordination',
    description:
      'Coordinate architectural, structural, civil and MEP requirements based on approved drawings and specifications.',
  },
  {
    num: '03',
    title: 'Civil and Structural Execution',
    description:
      'Execute foundations, RCC structures, masonry, roofing, flooring and associated civil works.',
  },
  {
    num: '04',
    title: 'MEP and Interior Integration',
    description:
      'Coordinate electrical, plumbing, ventilation, fire-safety provisions and interior finishing.',
  },
  {
    num: '05',
    title: 'Quality and Project Handover',
    description:
      'Carry out inspections, finishing checks, documentation and handover in accordance with the agreed project requirements.',
  },
];

const WHY_CHOOSE = [
  'Integrated civil, structural, interior and MEP capabilities.',
  'Experience across institutional and educational infrastructure.',
  'Coordinated project execution and engineering support.',
  'Quality-focused construction practices.',
  'Project planning aligned with institutional requirements.',
  'Chennai-based team serving projects across Tamil Nadu and other Indian states.',
];

const CHENNAI_AREAS = [
  'Guindy',
  'Chromepet',
  'Tambaram',
  'Pallavaram',
  'Velachery',
  'Ambattur',
  'Porur',
  'OMR',
];

const TN_AREAS = [
  'Chengalpattu',
  'Kanchipuram',
  'Tiruvallur',
  'Vellore',
  'Coimbatore',
  'Tiruchirappalli',
  'Madurai',
  'Salem',
];

const FAQS = [
  {
    q: 'Does AARAA undertake polytechnic college construction?',
    a: 'AARAA provides civil construction, structural works, MEP services and interior fit-outs for educational and institutional developments. Polytechnic college project requirements can be discussed based on drawings, specifications and site conditions.',
  },
  {
    q: 'What facilities can be included in a polytechnic college project?',
    a: 'Projects may include academic blocks, classrooms, laboratories, workshops, libraries, administrative buildings, hostels, auditoriums, canteens and campus infrastructure.',
  },
  {
    q: 'Can AARAA construct engineering laboratories and workshops?',
    a: "Yes. Laboratory and workshop buildings can be included in the construction scope, with layouts and service provisions coordinated against the institution's technical requirements and approved specifications.",
  },
  {
    q: 'Do you provide MEP services for educational institutions?',
    a: 'Yes. Electrical, plumbing, HVAC, ventilation, fire-safety and other building services can be coordinated as part of the project scope.',
  },
  {
    q: 'Can construction be carried out in an operating college campus?',
    a: 'Phased execution can be planned where site conditions permit. Work zones, access routes, safety arrangements, noise and dust controls, and the academic calendar should be considered during planning.',
  },
  {
    q: 'Does AARAA undertake renovation and expansion projects?',
    a: 'Yes. Existing educational buildings can be assessed for renovation, additional facilities, structural modifications and campus expansion, subject to technical evaluation.',
  },
  {
    q: 'How can a polytechnic college request a construction proposal?',
    a: 'Share the project location, proposed built-up area, drawings, BOQ and expected timeline through the enquiry form or contact AARAA Infrastructure directly.',
  },
];

export default function PolytechnicCollegeConstructionChennaiPage() {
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
        streetAddress: '#85, 4th Floor, Lotus Tower, Anna Salai, Guindy',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600032',
        addressCountry: 'IN',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Polytechnic College Construction Contractors in Chennai',
      serviceType:
        'Polytechnic college civil construction, structural works, interior fit-outs and MEP solutions',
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
          name: 'Polytechnic College Construction Contractors in Chennai',
          item: CANONICAL_URL,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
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
              <span>Polytechnic College Construction Contractors in Chennai</span>
            </nav>

            <div className="ip-hero-grid">
              <div>
                <p className="ip-eyebrow">Technical Education Infrastructure • Chennai &amp; Tamil Nadu</p>
                <h1>Polytechnic College Construction Contractors in Chennai</h1>
                <p className="ip-hero-lead">
                  <strong>Building Modern Polytechnic Campuses for Technical Education</strong>
                </p>
                <p className="ip-hero-lead" style={{ marginTop: '12px' }}>
                  AARAA Infrastructure provides civil construction, structural works, interior
                  fit-outs and MEP solutions for polytechnic colleges and technical education
                  institutions across Chennai and Tamil Nadu.
                </p>
                <p className="ip-hero-lead" style={{ marginTop: '12px' }}>
                  From new academic blocks and engineering laboratories to workshop buildings,
                  administrative facilities, student amenities and campus infrastructure, we support
                  educational institutions with coordinated construction solutions.
                </p>

                <div
                  className="ip-cta-row"
                  style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}
                >
                  <a href="#enquiry-form" className="ip-btn ip-btn--primary">
                    Discuss Your College Construction Project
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
                  alt="Polytechnic College Construction Contractors in Chennai - AARAA Infrastructure"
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
              <h2>Complete Polytechnic College Construction Solutions</h2>
              <p>
                A polytechnic campus requires purpose-built spaces that support classroom learning,
                practical training, technical workshops and student development. AARAA offers
                integrated construction services for different institutional requirements.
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
              <h2>Our Polytechnic College Construction Approach</h2>
              <p>
                We coordinate construction activities around the functional requirements of
                technical education facilities.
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

        <section className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Why AARAA</p>
              <h2>Why Choose AARAA Infrastructure?</h2>
            </div>

            <div className="ip-grid-3">
              {WHY_CHOOSE.map((point, idx) => (
                <div key={idx} className="ip-card">
                  <span className="ip-step-num">0{idx + 1}</span>
                  <p style={{ marginTop: '8px' }}>{point}</p>
                </div>
              ))}
            </div>

            <p style={{ marginTop: '20px', color: 'var(--ip-muted)', fontSize: '0.95rem' }}>
              AARAA Infrastructure has undertaken educational and institutional works, including
              projects associated with Orchids International School, MGR Adarsh School, VIBGYOR
              Group of Schools and SRM University. Refer to the verified project portfolio for the
              specific scope of each project.
            </p>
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
                Polytechnic College Construction Across Chennai and Tamil Nadu
              </h2>
              <p style={{ color: '#cbd5e1', marginTop: '10px' }}>
                We welcome enquiries for institutional construction projects across Chennai and
                Tamil Nadu. Project availability and execution scope are assessed individually.
              </p>

              <div className="ip-grid-2" style={{ marginTop: '20px' }}>
                <div>
                  <strong style={{ color: '#fff' }}>Chennai</strong>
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

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Education &amp; Institutional Stories</p>
              <h2>Explore Related Stories</h2>
              <p>
                Discover AARAA&apos;s educational initiatives, institutional projects and
                industry–academia collaborations.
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
                <h2>Planning a Polytechnic College Construction Project?</h2>
                <p
                  style={{
                    marginTop: '12px',
                    color: 'rgba(255, 255, 255, 0.85)',
                    fontSize: '1.05rem',
                    lineHeight: 1.65,
                  }}
                >
                  Partner with AARAA Infrastructure for coordinated civil, structural, MEP and
                  interior construction solutions for technical education facilities.
                </p>

                <ul className="ip-contact-list">
                  <li>
                    <strong>Company:</strong> AARAA Infrastructure Pvt Ltd
                  </li>
                  <li>
                    <strong>Address:</strong> #85, 4th Floor, Lotus Tower, Anna Salai, Guindy,
                    Chennai – 600032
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
                  pageTitle="Polytechnic College Construction Enquiry"
                  pageUrl={CANONICAL_URL}
                  submitLabel="Request a Project Consultation"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
