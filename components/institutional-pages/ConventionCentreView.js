import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import ConventionCentreForm from '@/components/institutional-pages/ConventionCentreForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    number: '1',
    title: 'Convention Hall Construction',
    items: [
      'Large-span convention halls',
      'Multipurpose event halls',
      'Pillarless hall construction where structurally feasible',
      'Conference and assembly facilities',
      'Exhibition and event spaces',
      'Institutional convention facilities',
    ],
  },
  {
    number: '2',
    title: 'Banquet Hall and Event Venue Construction',
    items: [
      'Banquet halls',
      'Wedding and marriage halls',
      'Reception and dining facilities',
      'Multipurpose celebration venues',
      'Stage and event platform areas',
      'Guest and VIP facilities',
    ],
  },
  {
    number: '3',
    title: 'Structural and Civil Construction',
    items: [
      'Site preparation and foundation works',
      'RCC structural construction',
      'Long-span structural systems',
      'Post-tensioned slab construction where specified',
      'Structural steel fabrication and erection coordination',
      'PEB roofing and building envelope systems',
      'Masonry, flooring and finishing works',
    ],
  },
  {
    number: '4',
    title: 'Convention Centre Interior Fit-Out',
    items: [
      'Entrance lobbies and reception areas',
      'Stage and performance areas',
      'Ceiling and wall finishes',
      'Decorative and functional lighting',
      'Flooring and specialised finishes',
      'Banquet and dining interiors',
      'Backstage and service areas',
    ],
  },
  {
    number: '5',
    title: 'MEP and Building Services',
    items: [
      'Electrical distribution and power systems',
      'High-capacity lighting installations',
      'HVAC and ventilation systems',
      'Plumbing and sanitary facilities',
      'Fire detection and protection systems',
      'Emergency and exit lighting',
      'Water storage and pumping systems',
      'AV, public address and technical infrastructure coordination',
    ],
  },
  {
    number: '6',
    title: 'Supporting Convention Centre Facilities',
    items: [
      'Commercial kitchens',
      'Food preparation and service areas',
      'Guest rooms and accommodation facilities',
      'Administrative offices',
      'Meeting and conference rooms',
      'Service corridors and storage',
      'Parking and external development',
      'Internal roads, drainage and utilities',
    ],
  },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Project Requirement Assessment',
    description:
      'Understand the proposed venue capacity, hall dimensions, event requirements, site conditions, project budget and expected completion schedule.',
  },
  {
    number: '02',
    title: 'Structural and Engineering Coordination',
    description:
      'Coordinate architectural, structural, civil and MEP requirements. Assess long-span structural solutions and column-free spaces based on engineering feasibility.',
  },
  {
    number: '03',
    title: 'Civil and Structural Execution',
    description:
      'Execute foundations, RCC works, structural systems, roofing, masonry and associated building works according to approved drawings.',
  },
  {
    number: '04',
    title: 'MEP and Interior Integration',
    description:
      'Coordinate electrical, HVAC, plumbing, fire-safety, lighting and interior finishing requirements.',
  },
  {
    number: '05',
    title: 'Testing and Handover',
    description:
      'Complete relevant quality inspections, system testing, finishing checks and project documentation according to the agreed contract scope.',
  },
];

const ENGINEERING_CONSIDERATIONS = [
  { label: 'Hall capacity', detail: 'Seating layouts, occupant loads and functional circulation.' },
  { label: 'Structural design', detail: 'Clear spans, roof systems, column placement and structural loading.' },
  { label: 'Acoustics', detail: 'Sound control, reverberation and event-specific requirements.' },
  { label: 'HVAC', detail: 'Cooling, ventilation and indoor comfort for high-occupancy spaces.' },
  { label: 'Fire and life safety', detail: 'Fire detection, protection, emergency exits and evacuation provisions.' },
  { label: 'Electrical infrastructure', detail: 'Stage lighting, event power, AV equipment and backup requirements.' },
  { label: 'Accessibility', detail: 'Inclusive access, accessible facilities and suitable circulation.' },
  { label: 'Operational facilities', detail: 'Kitchens, banquet services, storage, parking and service access.' },
];

const WHY_CHOOSE = [
  'Turnkey civil and structural construction.',
  'Large event facility and marriage hall construction experience.',
  'Post-tensioned structural slab execution experience.',
  'PEB roofing and structural coordination.',
  'Integrated MEP infrastructure.',
  'Interior and finishing works.',
  'Project planning and execution coordination.',
];

const FAQS = [
  {
    question: 'Does AARAA undertake convention centre construction in Chennai?',
    answer:
      'Yes. AARAA provides civil, structural, interior and MEP construction services for convention centres, banquet halls, marriage halls and multipurpose event facilities.',
  },
  {
    question: 'Has AARAA completed a convention facility project?',
    answer:
      'AARAA has documented turnkey construction experience at KM Palace Royal Marriage Hall & Convention Centre in Kundrathur, Chennai, with a completed contract value of ₹7.74 Crore and approximately 12,000 sq. ft. of built-up area.',
  },
  {
    question: 'Can AARAA construct pillarless convention halls?',
    answer:
      'Large-span and pillarless hall solutions can be considered subject to architectural requirements, structural design, span, loading conditions and engineering feasibility.',
  },
  {
    question: 'Does AARAA undertake PEB roofing for convention centres?',
    answer:
      'PEB roofing and structural coordination can be included where appropriate to the architectural and engineering requirements of the project.',
  },
  {
    question: 'Can banquet halls and commercial kitchens be included?',
    answer:
      'Yes. Banquet spaces, dining areas, kitchens, service areas and supporting facilities can be included in the project scope.',
  },
  {
    question: 'Does AARAA provide MEP services for convention centres?',
    answer:
      'AARAA provides electrical, plumbing, HVAC and associated MEP construction services. Specialist AV, acoustic and other technical systems can be coordinated according to the agreed project scope.',
  },
  {
    question: 'Can an existing convention centre be renovated or expanded?',
    answer:
      'Existing facilities can be assessed for civil renovation, interior upgrades, structural modifications where technically feasible and MEP improvements.',
  },
  {
    question: 'What information is needed for a convention centre construction proposal?',
    answer:
      'Share the project location, land area, proposed built-up area, expected seating capacity, architectural drawings, BOQ, technical specifications and target project timeline.',
  },
];

export default function ConventionCentreView() {
  const canonicalUrl = `${SITE_URL}/convention-centre-construction-chennai/`;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Convention Centre Construction Contractors in Chennai', item: canonicalUrl },
    ],
  };

  return (
    <div className="ip-shell">
      <IndustrialHeader />

      <main>
        <section className="ip-hero">
          <div className="ip-wrap">
            <nav className="ip-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Convention Centre Construction Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">CONVENTION CENTRES | BANQUET HALLS | LARGE-SPAN EPC</p>
            <h1>Convention Centre Construction Contractors in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Engineering and Constructing Modern Convention and Event Facilities
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure provides turnkey civil construction, structural works, interior fit-outs and MEP
              solutions for convention centres, banquet halls, marriage halls and multipurpose event facilities in
              Chennai and across Tamil Nadu.
            </p>
            <p className="ip-hero-lead">
              A convention centre requires more than a large hall. It needs carefully coordinated structural systems,
              spacious audience areas, functional circulation, high-capacity electrical infrastructure, HVAC, fire and
              life-safety provisions, acoustics and supporting facilities. From large-span event halls and banquet
              facilities to complete convention centre developments, AARAA supports project execution through
              integrated construction capabilities.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Discuss Your Convention Centre Project
              </a>
              <a href="#enquiry" className="ip-btn ip-btn--secondary">
                Request a Project Consultation
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/convention-centre-construction-chennai.webp"
                  alt="convention-centre-construction-chennai"
                  width={1200}
                  height={675}
                  style={{ width: '100%', height: 'auto', borderRadius: '14px', objectFit: 'cover', display: 'block', boxShadow: '0 14px 34px rgba(15, 23, 42, 0.12)' }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">CONVENTION CENTRE CONSTRUCTION SERVICES</p>
              <h2>Complete Construction Solutions for Event &amp; Convention Venues</h2>
            </div>
            <div className="ip-grid-2">
              {SERVICES.map((service) => (
                <div key={service.number} className="ip-card">
                  <h3>
                    {service.number}. {service.title}
                  </h3>
                  <ul className="ip-list">
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <span className="ip-eyebrow">AARAA PROJECT EXPERIENCE</span>
              <h2>KM Palace Royal Marriage Hall &amp; Convention Centre</h2>
              <p>Turnkey Convention Facility Construction at Kundrathur, Chennai</p>
            </div>
            <div className="ip-card">
              <p>
                AARAA Infrastructure successfully executed the turnkey civil and structural construction of KM Palace
                Royal Marriage Hall &amp; Convention Centre at Kundrathur, Chennai.
              </p>
              <div className="ip-grid-3" style={{ margin: '1.25rem 0' }}>
                <div>
                  <strong>Project:</strong> KM Palace Royal Marriage Hall &amp; Convention Centre
                </div>
                <div>
                  <strong>Location:</strong> Kundrathur, Chennai, Tamil Nadu
                </div>
                <div>
                  <strong>Completed turnkey contract value:</strong> ₹7.74 Crore
                </div>
                <div>
                  <strong>Built-up area:</strong> Approximately 12,000 sq. ft.
                </div>
                <div>
                  <strong>Client:</strong> Sonder Group / KM Palace
                </div>
              </div>
              <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Documented project scope included:</p>
              <ul className="ip-list">
                <li>Turnkey civil engineering and construction</li>
                <li>Post-tensioned structural slab works</li>
                <li>PEB roofing</li>
                <li>Integrated MEP infrastructure</li>
                <li>Large-capacity pillarless AC mandapam facility</li>
              </ul>
              <p style={{ marginTop: '1rem' }}>
                The project demonstrates AARAA&apos;s experience in coordinating structural engineering, civil
                construction, roofing systems and building services for large event facilities.
              </p>
              <Link href="/projects/" className="ip-btn ip-btn--primary">
                View KM Palace Project
              </Link>
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <span className="ip-eyebrow">OUR CONVENTION CENTRE CONSTRUCTION APPROACH</span>
              <h2>Structured Execution from Assessment to Handover</h2>
            </div>
            <div className="ip-grid-3">
              {APPROACH_STEPS.map((step) => (
                <div key={step.number} className="ip-card">
                  <span className="ip-step-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-grid-2">
              <div className="ip-card">
                <span className="ip-eyebrow">ENGINEERING CONSIDERATIONS</span>
                <h2>Engineering Considerations for Convention Centre Projects</h2>
                <p>
                  Convention facilities have distinct operational and technical requirements. Project planning should
                  consider:
                </p>
                <ul className="ip-list">
                  {ENGINEERING_CONSIDERATIONS.map((item) => (
                    <li key={item.label}>
                      <strong>{item.label}:</strong> {item.detail}
                    </li>
                  ))}
                </ul>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  All design and construction provisions must be developed against the project&apos;s approved drawings,
                  applicable regulations and specialist engineering requirements.
                </p>
              </div>

              <div className="ip-card">
                <span className="ip-eyebrow">WHY CHOOSE AARAA INFRASTRUCTURE?</span>
                <h2>A Chennai-Based EPC Turnkey Civil, Interior and MEP Contractor</h2>
                <ul className="ip-list">
                  {WHY_CHOOSE.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p style={{ marginTop: '1rem' }}>
                  Our completed KM Palace project demonstrates experience in delivering a large-capacity event facility
                  with coordinated civil, structural, roofing and MEP works.
                </p>
                <h3 style={{ marginTop: '1.5rem' }}>
                  Convention Centre Construction Across Chennai and Tamil Nadu
                </h3>
                <p>
                  <strong>Chennai and surrounding areas:</strong> Kundrathur, Guindy, Tambaram, Porur, OMR, ECR,
                  Chromepet, Pallavaram, Chengalpattu and Kanchipuram.
                </p>
                <p style={{ marginBottom: 0 }}>
                  <strong>Tamil Nadu:</strong> Coimbatore, Madurai, Tiruchirappalli, Salem, Vellore, Tirunelveli,
                  Thoothukudi and other project locations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <span className="ip-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
              <h2>Convention Centre Construction FAQs</h2>
            </div>
            <div className="ip-faq-list">
              {FAQS.map((item, idx) => (
                <details key={item.question} className="ip-faq-item" open={idx === 0}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <span className="ip-eyebrow">EXPLORE RELATED SERVICES</span>
              <h2>Related Institutional &amp; Large-Span Construction Services</h2>
            </div>
            <div className="ip-links-grid">
              <Link href="/academic-block-auditorium-construction-chennai/" className="ip-link-pill">
                Academic Block &amp; Auditorium Construction
              </Link>
              <Link href="/institutional-epc-contractors-chennai/" className="ip-link-pill">
                Institutional EPC Contractors in Chennai
              </Link>
              <Link href="/administrative-building-construction-chennai/" className="ip-link-pill">
                Administrative Building Construction
              </Link>
              <Link href="/projects/" className="ip-link-pill">
                Completed Projects
              </Link>
            </div>
          </div>
        </section>

        <section id="enquiry" className="ip-section">
          <div className="ip-wrap">
            <div className="ip-enquiry-grid">
              <div>
                <span className="ip-eyebrow">REQUEST A PROPOSAL</span>
                <h2>Planning a Convention Centre or Large Event Facility?</h2>
                <p>
                  Partner with AARAA Infrastructure for integrated civil, structural, roofing, interior and MEP
                  construction solutions.
                </p>
                <div className="ip-contact-box">
                  <p>
                    <strong>AARAA Infrastructure Pvt Ltd</strong>
                  </p>
                  <p>#85, Lotus Tower, 4th Floor, Guindy, Chennai, Tamil Nadu.</p>
                  <p>
                    <strong>Phone:</strong> <a href="tel:+918681003111">+91 868 100 3111</a>
                  </p>
                  <p>
                    <strong>Email:</strong>{' '}
                    <a href={`mailto:${AARAA_CONTACT.email}`}>{AARAA_CONTACT.email}</a>
                  </p>
                </div>
              </div>
              <div>
                <h3>Request a Convention Centre Construction Proposal</h3>
                <ConventionCentreForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ip-footer">
        <div className="ip-wrap ip-footer-inner">
          <div>
            <strong>AARAA Infrastructure Pvt. Ltd.</strong>
            <p>Civil Construction | Structural | PEB Roofing | Interior | MEP | Turnkey EPC</p>
            <p>Chennai, Tamil Nadu, India</p>
          </div>
          <div className="ip-footer-links">
            <Link href="/">Home</Link>
            <Link href="/projects/">Projects</Link>
            <Link href="/institutional-epc-contractors-chennai/">Institutional EPC</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
