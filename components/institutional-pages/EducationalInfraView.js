import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import EducationalInfraForm from '@/components/institutional-pages/EducationalInfraForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    code: 'A',
    title: 'School Infrastructure Development',
    description: 'Construction and upgrading of educational facilities for schools and residential educational institutions.',
    items: [
      'School academic blocks',
      'Classroom buildings',
      'Administrative blocks',
      'School auditoriums',
      'Science and computer laboratories',
      'Libraries and resource centres',
      'School dining halls and cafeterias',
      'Indoor activity and multipurpose halls',
      'School renovation and expansion',
    ],
  },
  {
    code: 'B',
    title: 'College and University Infrastructure',
    description: 'Integrated building construction and campus facility development for higher educational institutions.',
    items: [
      'College academic buildings',
      'University campus facilities',
      'Lecture halls and seminar rooms',
      'Department buildings',
      'Faculty and administrative blocks',
      'Libraries and learning centres',
      'Student hostels',
      'College cafeterias and dining facilities',
      'Auditorium and multipurpose facilities',
    ],
  },
  {
    code: 'C',
    title: 'Polytechnic and Technical Education Infrastructure',
    description: 'Facilities designed to support technical education, practical learning and skill-based training.',
    items: [
      'Polytechnic college buildings',
      'Engineering laboratories',
      'Technical workshops',
      'Practical training facilities',
      'Computer laboratories',
      'Electrical and mechanical workshops',
      'Skill development facilities',
      'Institutional support infrastructure',
    ],
  },
  {
    code: 'D',
    title: 'Educational Research and Laboratory Infrastructure',
    description: 'Construction and fit-out solutions for academic and research environments.',
    items: [
      'Research buildings',
      'Science laboratories',
      'Engineering laboratories',
      'Testing and development facilities',
      'Laboratory fit-outs',
      'Technical service areas',
      'Associated electrical and mechanical infrastructure',
    ],
  },
  {
    code: 'E',
    title: 'Student Residential Infrastructure',
    description: 'Construction and development of student accommodation and supporting campus facilities.',
    items: [
      "Boys' hostel buildings",
      "Girls' hostel buildings",
      'Student accommodation blocks',
      'Hostel dining halls and mess facilities',
      'Common rooms and recreation areas',
      'Hostel washrooms and service facilities',
      'Hostel renovation and expansion',
    ],
  },
  {
    code: 'F',
    title: 'Educational Campus Renovation and Expansion',
    description: 'Upgrading existing educational infrastructure to support changing institutional requirements.',
    items: [
      'Academic building renovation',
      'Classroom modernisation',
      'Interior refurbishment',
      'Laboratory upgrades',
      'MEP infrastructure improvements',
      'Additional academic facilities',
      'Campus facility expansion',
    ],
  },
];

const CAPABILITIES = [
  {
    title: 'Civil and Structural Construction',
    items: [
      'Foundation and RCC construction',
      'Academic and administrative buildings',
      'Structural modifications',
      'Masonry and plastering',
      'Roofing and external development',
    ],
  },
  {
    title: 'Interior and Architectural Fit-Out',
    items: [
      'Classroom interiors',
      'Lecture hall finishes',
      'Library and office interiors',
      'Flooring and ceiling systems',
      'Doors, partitions and architectural finishes',
    ],
  },
  {
    title: 'Electrical and Mechanical Services',
    items: [
      'Electrical distribution and lighting',
      'Plumbing and water supply',
      'Drainage and sewage systems',
      'HVAC and ventilation coordination',
      'Fire and life-safety coordination',
      'Laboratory and specialist utility coordination',
    ],
  },
  {
    title: 'Turnkey Project Execution',
    items: [
      'Scope assessment',
      'Construction coordination',
      'Procurement and execution planning',
      'Civil, interior and MEP integration',
      'Quality checks and project handover',
    ],
  },
];

const REQUIREMENTS = [
  'Student and staff capacity',
  'Academic and administrative space requirements',
  'Classroom and lecture hall planning',
  'Laboratory and workshop provisions',
  'Student circulation and accessibility',
  'Hostel and dining requirements',
  'Electrical and mechanical service capacity',
  'Water supply and sanitation',
  'Fire and life-safety requirements',
  'Future campus expansion possibilities',
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Project Assessment',
    description: "Review the institution's objectives, proposed facilities, site conditions, drawings and project scope.",
  },
  {
    number: '02',
    title: 'Engineering Coordination',
    description: 'Coordinate architectural, structural, civil, interior and MEP requirements with the project consultants.',
  },
  {
    number: '03',
    title: 'Construction Planning',
    description: 'Prepare execution schedules, resource planning, procurement coordination and quality procedures.',
  },
  {
    number: '04',
    title: 'Civil and Structural Execution',
    description: 'Execute approved construction packages in accordance with project drawings and specifications.',
  },
  {
    number: '05',
    title: 'Interior and MEP Integration',
    description: 'Coordinate building services, interior finishes, electrical systems, plumbing and mechanical works.',
  },
  {
    number: '06',
    title: 'Quality Review and Handover',
    description: 'Review completed works against the agreed scope and approved project requirements.',
  },
];

const RELATED_GROUPS = [
  {
    heading: 'Educational Infrastructure',
    links: [
      { label: 'Educational Construction Contractors in Chennai', href: '/educational-construction-chennai/' },
      { label: 'School Construction Contractors in Chennai', href: '/school-construction-contractors-chennai/' },
      { label: 'College Building Construction in Chennai', href: '/college-building-construction-chennai/' },
      { label: 'University Campus Construction in Tamil Nadu', href: '/university-campus-construction-tamil-nadu/' },
      { label: 'Polytechnic College Construction in Chennai', href: '/polytechnic-college-construction-chennai/' },
      { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
    ],
  },
  {
    heading: 'Student and Campus Facilities',
    links: [
      { label: 'Educational Hostel Construction in Chennai', href: '/educational-hostel-construction-chennai/' },
      { label: 'Hostel Building Contractors in Chennai', href: '/hostel-building-contractors-chennai/' },
      { label: 'Institutional Dining Hall Construction in Chennai', href: '/institutional-dining-hall-construction-chennai/' },
      { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
      { label: 'Research Institution Construction in Chennai', href: '/research-institution-construction-chennai/' },
      { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
      { label: 'Skill Development Centre Construction in Chennai', href: '/skill-development-centre-construction-chennai/' },
    ],
  },
  {
    heading: 'Parent Institutional Services',
    links: [
      { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
      { label: 'Institutional EPC Contractors in Chennai', href: '/institutional-epc-contractors-chennai/' },
    ],
  },
];

const FAQS = [
  {
    question: 'What are educational infrastructure contractors responsible for?',
    answer:
      'Educational infrastructure contractors undertake construction, renovation and upgrading of school, college and university facilities, including academic buildings, laboratories, hostels, auditoriums, libraries and associated infrastructure.',
  },
  {
    question: 'Does AARAA Infrastructure provide educational infrastructure construction in Chennai?',
    answer:
      'Yes. AARAA provides civil, interior and MEP construction capabilities for educational infrastructure projects in Chennai and other locations, subject to project requirements.',
  },
  {
    question: 'Can you undertake complete college and university campus development packages?',
    answer:
      'Project-specific construction packages can be assessed for academic buildings, administrative facilities, hostels, laboratories, auditoriums and associated infrastructure.',
  },
  {
    question: 'Do you undertake school and college renovation?',
    answer:
      'Yes. Existing educational facilities can be assessed for structural or civil modifications, interior refurbishment, MEP upgrades and expansion works.',
  },
  {
    question: 'Can laboratory and workshop infrastructure be included?',
    answer:
      'Yes. Civil, interior and MEP packages can include laboratory and workshop facilities, with specialist equipment and utility requirements coordinated with the relevant consultants and suppliers.',
  },
  {
    question: 'Do you provide hostel and dining hall construction?',
    answer:
      'Yes. Student accommodation, hostel mess facilities, dining halls and associated campus infrastructure can be considered within the project scope.',
  },
  {
    question: 'How can an educational institution request a quotation?',
    answer:
      'Share your project location, facility requirements, approximate built-up area, drawings, BOQ and expected timeline. Our team can review the project and discuss the next steps.',
  },
];

export default function EducationalInfraView() {
  const canonicalUrl = `${SITE_URL}/educational-infrastructure-contractors-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss an educational infrastructure construction project in Chennai.'
  )}`;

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
      { '@type': 'ListItem', position: 2, name: 'Educational Infrastructure Contractors in Chennai', item: canonicalUrl },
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
              <span>Educational Infrastructure Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">EDUCATIONAL INFRASTRUCTURE | SCHOOLS | COLLEGES | UNIVERSITIES</p>
            <h1>Educational Infrastructure Contractors in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Integrated Construction Solutions for Schools, Colleges, Universities and Educational Campuses
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure provides educational infrastructure construction and project execution solutions for
              schools, colleges, universities, polytechnic institutions and educational organisations across Chennai
              and Tamil Nadu.
            </p>
            <p className="ip-hero-lead">
              From academic buildings and laboratories to hostels, auditoriums, dining halls, libraries and campus
              facilities, we support educational developments through coordinated civil construction, interior fit-outs
              and MEP services.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Discuss Your Educational Project
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ip-btn ip-btn--secondary"
              >
                WhatsApp Our Team
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/educational-infrastructure-contractors-chennai.webp"
                  alt="educational-infrastructure-contractors-chennai"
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
              <p className="ip-eyebrow">ABOUT AARAA INFRASTRUCTURE</p>
              <h2>Chennai-Based EPC Turnkey Civil, Interior &amp; MEP Contractor</h2>
            </div>
            <div className="ip-card">
              <p>
                AARAA Infrastructure Pvt Ltd is a Chennai-based EPC turnkey civil, interior and MEP contractor
                established in 2012. Educational infrastructure development involves more than constructing individual
                buildings. It requires coordinated planning and execution of academic spaces, student facilities,
                administrative areas, technical infrastructure and essential building services.
              </p>
              <p style={{ marginBottom: 0 }}>
                Our integrated construction capabilities support institutions planning new facilities, campus expansion,
                building upgrades and renovation projects. We consider project requirements across Chennai&apos;s
                educational corridors and surrounding locations, including Tambaram, OMR, Guindy, Chengalpattu,
                Sriperumbudur and other institutional development zones.
              </p>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">EDUCATIONAL INFRASTRUCTURE CONSTRUCTION SERVICES</p>
              <h2>Complete Construction Solutions Across Educational Sectors</h2>
            </div>
            <div className="ip-grid-2">
              {SERVICES.map((service) => (
                <div key={service.code} className="ip-card">
                  <h3>
                    {service.code}. {service.title}
                  </h3>
                  <p>{service.description}</p>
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

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">INTEGRATED CONSTRUCTION AND MEP CAPABILITIES</p>
              <h2>Coordinated Execution Across Major Building Components</h2>
            </div>
            <div className="ip-grid-2">
              {CAPABILITIES.map((cap) => (
                <div key={cap.title} className="ip-card">
                  <h3>{cap.title}</h3>
                  <ul className="ip-list">
                    {cap.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p style={{ marginTop: '1.25rem', color: '#555962' }}>
              Specialist systems and statutory requirements are coordinated with qualified consultants and relevant
              vendors based on approved project specifications.
            </p>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">OUR PROJECT EXECUTION PROCESS</p>
              <h2>Structured Delivery from Assessment to Handover</h2>
            </div>
            <div className="ip-grid-3">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number} className="ip-card">
                  <span className="ip-step-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-grid-2">
              <div className="ip-card">
                <p className="ip-eyebrow">PROJECT REQUIREMENTS</p>
                <h2>Educational Infrastructure Project Requirements</h2>
                <p>Every educational institution has different operational and infrastructure requirements. Our project assessment considers:</p>
                <ul className="ip-list">
                  {REQUIREMENTS.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">WHY CHOOSE AARAA INFRASTRUCTURE?</p>
                <h2>Educational &amp; Institutional Infrastructure Partner</h2>
                <ul className="ip-list">
                  <li>Chennai-based construction and EPC contractor</li>
                  <li>Established in 2012</li>
                  <li>Civil, interior and MEP capabilities</li>
                  <li>Integrated construction execution approach</li>
                  <li>Educational and institutional infrastructure focus</li>
                  <li>New construction, renovation and expansion capabilities</li>
                  <li>Project-specific engineering and execution coordination</li>
                </ul>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  We work towards delivering functional educational facilities aligned with institutional requirements,
                  approved specifications and project objectives.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">RELATED EDUCATIONAL AND INSTITUTIONAL CONSTRUCTION PAGES</p>
              <h2>Explore Dedicated Educational &amp; Campus Pages</h2>
            </div>
            <div className="ip-grid-3">
              {RELATED_GROUPS.map((group) => (
                <div key={group.heading} className="ip-card">
                  <h3>{group.heading}</h3>
                  <div className="ip-links-grid" style={{ marginTop: '0.75rem' }}>
                    {group.links.map((link) => (
                      <Link key={link.href} href={link.href} className="ip-link-pill">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Educational Infrastructure Construction FAQs</h2>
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

        <section id="enquiry" className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-enquiry-grid">
              <div>
                <p className="ip-eyebrow">FINAL ENQUIRY</p>
                <h2>Planning an Educational Infrastructure Project in Chennai?</h2>
                <p>
                  Whether you are developing a new school, expanding a college campus, upgrading university
                  infrastructure or constructing student facilities, AARAA Infrastructure can assess your civil,
                  interior and MEP construction requirements.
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
                    <a href="mailto:aaraainfrastructure@gmail.com">aaraainfrastructure@gmail.com</a>
                  </p>
                </div>
                <div style={{ marginTop: '1rem' }}>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ip-btn ip-btn--secondary"
                  >
                    Discuss Your Project
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Project Enquiry</h3>
                <EducationalInfraForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ip-footer">
        <div className="ip-wrap ip-footer-inner">
          <div>
            <strong>AARAA Infrastructure Pvt. Ltd.</strong>
            <p>Civil Construction | Structural | Interior | MEP | Turnkey EPC</p>
            <p>Chennai, Tamil Nadu, India</p>
          </div>
          <div className="ip-footer-links">
            <Link href="/">Home</Link>
            <Link href="/institutional-construction-company-chennai/">Institutional Company</Link>
            <Link href="/educational-construction-chennai/">Educational Construction</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
