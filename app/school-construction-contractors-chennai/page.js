import Link from 'next/link';
import '../industrial-projects/industrial-projects.css';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import IndustrialEnquiryForm from '@/components/industrial-projects/IndustrialEnquiryForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const CANONICAL_URL = `${SITE_URL}/school-construction-contractors-chennai/`;
const HERO_IMAGE = '/image/school-construction-chennai-hero.jpg';

export const metadata = {
  title: { absolute: 'School Construction Contractors in Chennai | AARAA Infrastructure' },
  description:
    'AARAA Infrastructure supports school construction in Chennai with coordinated civil, structural, interior and MEP execution for classrooms, academic blocks, laboratories and campus facilities.',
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
    title: 'School Construction Contractors in Chennai | AARAA Infrastructure',
    description:
      'School building construction, academic blocks, classrooms, laboratories, sanitation, interiors and MEP coordination in Chennai and Tamil Nadu.',
    url: CANONICAL_URL,
    images: [
      {
        url: `${SITE_URL}${HERO_IMAGE}`,
        width: 1200,
        height: 675,
        alt: 'Indian school building exterior - AARAA Infrastructure',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'School Construction Contractors in Chennai | AARAA Infrastructure',
    description: 'Coordinated school construction, civil, interior and MEP execution in Chennai.',
    images: [`${SITE_URL}${HERO_IMAGE}`],
  },
};

const SERVICES = [
  {
    code: '01 / CIVIL',
    title: 'School Building Construction',
    description:
      'Foundations, structural frame, masonry, plastering, waterproofing and building finishes in accordance with approved drawings and specifications.',
  },
  {
    code: '02 / ACADEMIC',
    title: 'Classroom & Academic Blocks',
    description:
      'Classrooms, department spaces, staff rooms, administration areas, corridors, staircases and circulation zones.',
  },
  {
    code: '03 / LEARNING',
    title: 'Laboratories & Libraries',
    description:
      'Construction and fit-out coordination for learning spaces, laboratories, libraries, activity rooms and associated service requirements.',
  },
  {
    code: '04 / AMENITIES',
    title: 'Sanitation & Student Facilities',
    description:
      'Toilets, wash areas, drinking-water points and common facilities planned around approved requirements.',
  },
  {
    code: '05 / MEP',
    title: 'Electrical & Plumbing Works',
    description:
      'Electrical distribution, lighting, water supply, plumbing, drainage, ventilation and related MEP interfaces within the agreed scope.',
  },
  {
    code: '06 / CAMPUS',
    title: 'Renovation & Campus Development',
    description:
      'Refurbishment, additional blocks, internal and external development, site drainage and phased construction coordination.',
  },
];

const CONSIDERATIONS = [
  'Student capacity and classroom planning',
  'Safe circulation and accessible routes',
  'Natural light and ventilation',
  'Sanitation and water supply',
  'Laboratory and equipment interfaces',
  'Electrical and fire-safety coordination',
  'Drainage and external development',
  'Future expansion and phasing',
];

const STEPS = [
  {
    num: 'STEP 01',
    title: 'Understand the requirement',
    description:
      "Review the institution's brief, location, capacity, site constraints, proposed facilities and target programme.",
  },
  {
    num: 'STEP 02',
    title: 'Review drawings & BOQ',
    description:
      'Study available architectural, structural and MEP documents, specifications, quantities and package interfaces.',
  },
  {
    num: 'STEP 03',
    title: 'Define the scope',
    description:
      'Clarify inclusions, exclusions, dependencies, specialist packages, procurement responsibilities and deliverables.',
  },
  {
    num: 'STEP 04',
    title: 'Plan site execution',
    description:
      'Coordinate sequencing, resources, site safety, quality checks, material planning and progress reporting.',
  },
  {
    num: 'STEP 05',
    title: 'Coordinate construction',
    description:
      'Manage site activities and contractor interfaces in line with approved documents and authorised instructions.',
  },
  {
    num: 'STEP 06',
    title: 'Inspect & hand over',
    description:
      'Complete agreed inspections, snag closure, project documentation and handover stages.',
  },
];

const LOCATIONS = [
  'Chennai',
  'Tambaram',
  'OMR',
  'ECR',
  'Porur',
  'Avadi',
  'Ambattur',
  'Chengalpattu',
  'Other Tamil Nadu locations',
];

const FAQS = [
  {
    q: 'What types of school construction work can AARAA Infrastructure discuss?',
    a: 'We can review requirements for new school buildings, classroom blocks, laboratories, libraries, administration spaces, sanitation facilities, interiors, MEP coordination and campus development.',
  },
  {
    q: 'Can AARAA support school renovation and expansion?',
    a: 'Renovation and expansion can be assessed based on the existing building condition, operational constraints, engineering inputs and proposed scope. Work phasing for an operating campus must be agreed with the institution.',
  },
  {
    q: 'What information is required for a school construction enquiry?',
    a: 'Share the project location, site details, intended capacity, available drawings, BOQ, specifications, expected scope and target programme. If drawings are not ready, share the project brief and current stage.',
  },
  {
    q: 'Does AARAA undertake school construction outside Chennai?',
    a: 'Projects across Tamil Nadu can be reviewed based on scope, schedule, resources and commercial feasibility. Coverage is confirmed for each specific site during enquiry.',
  },
  {
    q: 'Can the construction scope include interiors and MEP?',
    a: "Yes. Civil, interior and MEP packages can be reviewed together or as defined work packages, subject to the project's design documents, interfaces and contract scope.",
  },
  {
    q: 'How can we request a project proposal?',
    a: 'Call or WhatsApp +91 868 100 3111, or email info@aaraainfrastructure.com. Include the project location and available drawings or BOQ so the requirement can be reviewed.',
  },
];

const RELATED = [
  {
    kicker: 'EDUCATION',
    title: 'College Building Construction',
    desc: 'Academic blocks, departments and college facilities →',
    href: '/college-building-construction-chennai/',
  },
  {
    kicker: 'EDUCATION',
    title: 'University Campus Construction',
    desc: 'Coordinated campus development and facilities →',
    href: '/university-campus-construction-tamil-nadu/',
  },
  {
    kicker: 'TECHNICAL EDUCATION',
    title: 'Polytechnic College Construction',
    desc: 'Workshops, laboratories and technical blocks →',
    href: '/polytechnic-college-construction-chennai/',
  },
  {
    kicker: 'STUDENT ACCOMMODATION',
    title: 'Educational Hostel Construction',
    desc: 'Student housing and supporting amenities →',
    href: '/educational-hostel-construction-chennai/',
  },
  {
    kicker: 'INSTITUTIONAL',
    title: 'Academic Block & Auditorium Construction',
    desc: 'Lecture halls, academic spaces and auditoriums →',
    href: '/academic-block-auditorium-construction-chennai/',
  },
];

export default function SchoolConstructionContractorsChennaiPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_URL}/#business`,
        name: AARAA_CONTACT.companyName,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.png`,
        telephone: '+91 8681003111',
        email: 'info@aaraainfrastructure.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '#85, Lotus Tower, 4th Floor, Guindy',
          addressLocality: 'Chennai',
          addressRegion: 'Tamil Nadu',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'Service',
        '@id': `${CANONICAL_URL}#service`,
        name: 'School Construction Contractors in Chennai',
        serviceType: 'School building construction and institutional civil, interior and MEP execution',
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: [
          { '@type': 'City', name: 'Chennai' },
          { '@type': 'AdministrativeArea', name: 'Tamil Nadu' },
        ],
        url: CANONICAL_URL,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'School Construction Contractors in Chennai',
            item: CANONICAL_URL,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="ip-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <IndustrialHeader />

      <main>
        <section className="ip-hero">
          <div className="ip-wrap">
            <nav className="ip-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>School Construction Contractors in Chennai</span>
            </nav>

            <div className="ip-hero-grid">
              <div>
                <p className="ip-eyebrow">Institutional construction • Chennai</p>
                <h1>School Construction Contractors in Chennai</h1>
                <p className="ip-hero-lead">
                  Build learning environments designed for everyday performance. AARAA Infrastructure
                  coordinates school building construction across civil, structural, interior and
                  MEP scopes—aligned with your approved drawings, BOQ and project requirements.
                </p>

                <div
                  className="ip-cta-row"
                  style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}
                >
                  <a href="#enquiry-form" className="ip-btn ip-btn--primary">
                    Request a Project Discussion →
                  </a>
                  <a
                    href="https://wa.me/918681003111?text=Hello%20AARAA%20Infrastructure%2C%20I%20would%20like%20to%20discuss%20a%20school%20construction%20project%20in%20Chennai."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ip-btn ip-btn--secondary"
                  >
                    WhatsApp Our Team
                  </a>
                </div>

                <p style={{ fontSize: '0.9rem', color: 'var(--ip-muted)', marginTop: '12px' }}>
                  For school owners, education trusts, management teams and institutional developers.
                </p>

                <div className="ip-meta-pills" style={{ marginTop: '16px', gap: '10px' }}>
                  <span className="ip-pill ip-pill--accent">School &amp; campus facilities</span>
                  <span className="ip-pill">Civil &amp; structural works</span>
                  <span className="ip-pill">MEP coordination</span>
                  <span className="ip-pill">Interiors &amp; fit-out</span>
                </div>
              </div>

              <div className="ip-media-frame ip-media-frame--hero">
                <img
                  src={HERO_IMAGE}
                  alt="Indian school building exterior - AARAA Infrastructure"
                  width="1260"
                  height="750"
                  loading="eager"
                  decoding="sync"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-grid-2">
              <div>
                <p className="ip-eyebrow">School building construction</p>
                <h2>Plan a school campus around the way students and staff use it.</h2>
                <p style={{ marginTop: '12px', color: 'var(--ip-muted)' }}>
                  School construction is more than putting up a building. It is the coordinated
                  delivery of classrooms, circulation, learning spaces, sanitation, administration
                  and essential building services.
                </p>
              </div>
              <div>
                <h3>Construction coordination for educational institutions</h3>
                <p style={{ marginTop: '10px', color: 'var(--ip-muted)' }}>
                  AARAA Infrastructure works with school owners, education trusts and institutional
                  developers to review and execute defined construction packages. We coordinate site
                  activities with approved architectural, structural and MEP documentation, project
                  BOQ, specifications and agreed programme.
                </p>
                <p style={{ marginTop: '10px', color: 'var(--ip-muted)' }}>
                  For Chennai and Tamil Nadu projects, the brief should account for site context,
                  student capacity, access and drop-off arrangements, pedestrian circulation,
                  natural light and ventilation, water and sanitation, drainage, safety provisions
                  and future campus expansion.
                </p>
                <div className="ip-card" style={{ marginTop: '16px', background: 'var(--ip-soft)' }}>
                  <strong>One coordinated project scope</strong>
                  <p style={{ marginTop: '6px' }}>
                    Discuss new school buildings, additional classroom blocks, laboratories,
                    libraries, administration spaces, campus amenities, renovation and phased
                    expansion.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--soft" id="services">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Our construction scope</p>
              <h2>School construction services</h2>
              <p>
                Define the right package—from core building works to interior completion and
                building-services coordination.
              </p>
            </div>

            <div className="ip-grid-3">
              {SERVICES.map((s) => (
                <article key={s.code} className="ip-card">
                  <span className="ip-link-card-kicker">{s.code}</span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-grid-2">
              <div>
                <p className="ip-eyebrow">Designed around the brief</p>
                <h2>Important considerations in a school building project</h2>
                <p style={{ marginTop: '10px', color: 'var(--ip-muted)' }}>
                  The institution&apos;s design and engineering team should establish applicable
                  requirements before construction. We coordinate execution against approved
                  project documents and authorised instructions.
                </p>
                <ul
                  style={{
                    marginTop: '16px',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                    paddingLeft: '18px',
                    color: 'var(--ip-text)',
                  }}
                >
                  {CONSIDERATIONS.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="ip-card" style={{ background: 'var(--ip-soft)' }}>
                <h3>Execution starts with document clarity</h3>
                <p style={{ marginTop: '10px' }}>
                  Before pricing or mobilisation, align the project brief, site information,
                  architectural and structural drawings, MEP layouts, BOQ, technical specifications,
                  scope boundaries, approvals and construction programme.
                </p>
                <p style={{ marginTop: '10px' }}>
                  Specialist design, statutory approvals, certification and third-party testing
                  should be undertaken by appropriately appointed and authorised professionals
                  unless expressly included in the contract.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--soft" id="process">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Project delivery</p>
              <h2>A structured approach to school construction</h2>
              <p>
                Clear scope, coordinated interfaces and documented execution help keep institutional
                projects organised.
              </p>
            </div>

            <div className="ip-steps">
              {STEPS.map((st) => (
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
                Chennai &amp; Tamil Nadu
              </p>
              <h2 style={{ color: '#fff', marginTop: '6px' }}>
                Discuss your school project location with our team.
              </h2>
              <p style={{ color: '#cbd5e1', marginTop: '10px' }}>
                We welcome project enquiries from Chennai and across Tamil Nadu. Share the site
                location and project brief so scope, resource availability, schedule and commercial
                feasibility can be reviewed for the specific requirement.
              </p>
              <div className="ip-meta-pills" style={{ marginTop: '18px' }}>
                {LOCATIONS.map((loc) => (
                  <span
                    key={loc}
                    className="ip-pill"
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      color: '#fff',
                      borderColor: 'rgba(255,255,255,0.22)',
                    }}
                  >
                    {loc}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Common questions</p>
              <h2>School construction FAQs</h2>
              <p>
                Useful information for institutions planning a new school building, campus addition
                or renovation.
              </p>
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

        <section className="ip-section" id="related">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Related education services</p>
              <h2>Explore Related Stories</h2>
              <p>Explore related educational construction services from AARAA Infrastructure.</p>
            </div>

            <div className="ip-grid-3">
              {RELATED.map((r) => (
                <Link key={r.href} href={r.href} className="ip-card">
                  <span className="ip-link-card-kicker">{r.kicker}</span>
                  <h3>{r.title}</h3>
                  <p style={{ marginTop: '8px' }}>{r.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="enquiry-form" className="ip-conversion">
          <div className="ip-wrap">
            <div className="ip-conversion-grid">
              <div>
                <p className="ip-eyebrow">Start a conversation</p>
                <h2>Planning a school construction project?</h2>
                <p
                  style={{
                    marginTop: '12px',
                    color: 'rgba(255, 255, 255, 0.85)',
                    fontSize: '1.05rem',
                    lineHeight: 1.65,
                  }}
                >
                  Share your project details. Our team can review the requirement and discuss the
                  next steps.
                </p>

                <ul className="ip-contact-list">
                  <li>
                    <strong>Call / WhatsApp:</strong>{' '}
                    <a href="tel:+918681003111">+91 868 100 3111</a>
                  </li>
                  <li>
                    <strong>Email:</strong>{' '}
                    <a href="mailto:info@aaraainfrastructure.com">info@aaraainfrastructure.com</a>
                  </li>
                  <li>
                    <strong>Office:</strong> #85, Lotus Tower, 4th Floor, Guindy, Chennai, Tamil
                    Nadu.
                  </li>
                </ul>
              </div>

              <div className="ip-form-card">
                <h3>Request a project discussion</h3>
                <IndustrialEnquiryForm
                  pageTitle="School Construction Enquiry"
                  pageUrl={CANONICAL_URL}
                  submitLabel="Submit Project Enquiry →"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
