import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import InstitutionalCompanyForm from '@/components/institutional-pages/InstitutionalCompanyForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SECTORS = [
  {
    code: 'A',
    title: 'Educational Institution Construction',
    description:
      'Construction and development of educational infrastructure for schools, colleges, universities and professional institutions.',
    items: [
      'School building construction',
      'College and university buildings',
      'Academic blocks and lecture halls',
      'Educational hostels',
      'Laboratories and workshops',
      'Libraries and auditoriums',
      'Dining halls and cafeterias',
      'Educational building renovation',
    ],
  },
  {
    code: 'B',
    title: 'Healthcare Institution Construction',
    description: 'Construction and upgrading of healthcare and medical infrastructure.',
    items: [
      'Hospital building construction',
      'Multispeciality hospital infrastructure',
      'Medical college buildings',
      'Healthcare interior fit-outs',
      'Hospital MEP infrastructure',
      'Clinical and diagnostic facilities',
      'Healthcare renovation and expansion',
    ],
  },
  {
    code: 'C',
    title: 'Government and Public Institution Construction',
    description:
      'Construction and renovation solutions for public and administrative infrastructure. Tender participation and eligibility are subject to the registration, technical, financial and experience requirements of each individual tender.',
    items: [
      'Government administrative buildings',
      'Public institutional buildings',
      'Government educational facilities',
      'Government healthcare buildings',
      'Public service infrastructure',
      'Institutional renovation and expansion',
    ],
  },
  {
    code: 'D',
    title: 'Corporate and Commercial Institutional Construction',
    description: 'Building development and fit-out solutions for organisations and institutional operations.',
    items: [
      'Corporate office buildings',
      'Training and development centres',
      'Convention centres',
      'Institutional cafeterias',
      'Examination centres',
      'Research and development facilities',
      'Skill development centres',
    ],
  },
  {
    code: 'E',
    title: 'Specialist Institutional Facilities',
    description: 'Purpose-built institutional infrastructure across specialised facility categories.',
    items: [
      'Indoor stadiums and sports complexes',
      'Research institution buildings',
      'Laboratory buildings',
      'Hostel and residential facilities',
      'Academic auditoriums',
      'Institutional dining halls',
      'Technical training workshops',
    ],
  },
];

const CAPABILITIES = [
  {
    title: 'Civil and Structural Construction',
    items: [
      'Foundation and structural works',
      'RCC building construction',
      'Masonry and plastering',
      'Roofing and structural systems',
      'External development works',
    ],
  },
  {
    title: 'Interior and Fit-Out Works',
    items: [
      'Flooring and wall finishes',
      'Ceiling and partition systems',
      'Doors, windows and architectural finishes',
      'Institutional office and facility interiors',
      'Functional space fit-outs',
    ],
  },
  {
    title: 'MEP Engineering',
    items: [
      'Electrical systems and distribution',
      'Plumbing and water supply',
      'Drainage and sewage systems',
      'HVAC and ventilation coordination',
      'Fire and life-safety system coordination',
    ],
  },
  {
    title: 'Renovation and Expansion',
    items: [
      'Existing building upgrades',
      'Additional floor and facility development',
      'Interior refurbishment',
      'MEP system upgrades',
      'Institutional campus expansion',
    ],
  },
];

const METHODOLOGY = [
  {
    number: '01',
    title: 'Project Requirement Assessment',
    description:
      "Understand the institution's objectives, proposed facilities, site conditions, project area, budget and execution requirements.",
  },
  {
    number: '02',
    title: 'Engineering and Scope Coordination',
    description:
      'Coordinate architectural, structural, civil, interior and MEP requirements with the approved project consultants and drawings.',
  },
  {
    number: '03',
    title: 'Construction Planning',
    description:
      'Develop project execution schedules, resource requirements, procurement coordination and quality control procedures.',
  },
  {
    number: '04',
    title: 'Civil and Structural Execution',
    description: 'Execute approved construction packages in accordance with drawings, specifications and project requirements.',
  },
  {
    number: '05',
    title: 'Interior and MEP Integration',
    description: 'Coordinate interior finishes, electrical, plumbing, mechanical and associated building services.',
  },
  {
    number: '06',
    title: 'Quality Review and Handover',
    description: 'Review completed work against the agreed scope, approved specifications and project handover requirements.',
  },
];

const SERVICE_GROUPS = [
  {
    heading: 'Educational Infrastructure',
    links: [
      { label: 'Educational Construction in Chennai', href: '/educational-construction-chennai/' },
      { label: 'School Construction Contractors in Chennai', href: '/school-construction-contractors-chennai/' },
      { label: 'College Building Construction in Chennai', href: '/college-building-construction-chennai/' },
      { label: 'University Campus Construction in Tamil Nadu', href: '/university-campus-construction-tamil-nadu/' },
      { label: 'Polytechnic College Construction in Chennai', href: '/polytechnic-college-construction-chennai/' },
      { label: 'Educational Hostel Construction in Chennai', href: '/educational-hostel-construction-chennai/' },
      { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
    ],
  },
  {
    heading: 'Healthcare Infrastructure',
    links: [
      { label: 'Healthcare Construction in Chennai', href: '/healthcare-construction-chennai/' },
      { label: 'Hospital Construction Contractors in Chennai', href: '/hospital-construction-contractors-chennai/' },
      { label: 'Multispeciality Hospital Construction in Chennai', href: '/multispeciality-hospital-construction-chennai/' },
      { label: 'Medical College Construction in Chennai', href: '/medical-college-construction-chennai/' },
    ],
  },
  {
    heading: 'Government Infrastructure',
    links: [
      { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
      { label: 'Government School Construction in Tamil Nadu', href: '/government-school-construction-tamil-nadu/' },
      { label: 'Government College Construction in Tamil Nadu', href: '/government-college-construction-tamil-nadu/' },
      { label: 'Administrative Building Construction in Chennai', href: '/administrative-building-construction-chennai/' },
    ],
  },
  {
    heading: 'Specialist Institutional Facilities',
    links: [
      { label: 'Convention Centre Construction in Chennai', href: '/convention-centre-construction-chennai/' },
      { label: 'Sports Complex Construction in Chennai', href: '/sports-complex-construction-chennai/' },
      { label: 'Indoor Stadium Construction in Chennai', href: '/indoor-stadium-construction-chennai/' },
      { label: 'Hostel Building Contractors in Chennai', href: '/hostel-building-contractors-chennai/' },
      { label: 'Institutional Dining Hall Construction in Chennai', href: '/institutional-dining-hall-construction-chennai/' },
      { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
      { label: 'Examination Centre Construction in Chennai', href: '/examination-centre-construction-chennai/' },
      { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
      { label: 'Research Institution Construction in Chennai', href: '/research-institution-construction-chennai/' },
      { label: 'Skill Development Centre Construction in Chennai', href: '/skill-development-centre-construction-chennai/' },
    ],
  },
];

const FAQS = [
  {
    question: 'What does an institutional construction company do?',
    answer:
      'An institutional construction company undertakes the development, construction, renovation and upgrading of facilities such as schools, colleges, hospitals, government buildings, hostels, research centres and other institutional infrastructure.',
  },
  {
    question: 'Does AARAA Infrastructure undertake turnkey institutional construction in Chennai?',
    answer:
      'AARAA Infrastructure offers integrated civil, interior and MEP construction capabilities. Turnkey execution packages can be assessed based on project requirements and agreed scope.',
  },
  {
    question: 'Which types of institutional buildings can AARAA undertake?',
    answer:
      'Project enquiries may include educational buildings, healthcare facilities, administrative buildings, hostels, auditoriums, dining halls, laboratories, training centres and research facilities.',
  },
  {
    question: 'Does AARAA provide institutional MEP construction?',
    answer:
      'Yes. Electrical, plumbing, drainage, HVAC and associated MEP construction and coordination can be included in the project scope.',
  },
  {
    question: 'Does AARAA undertake institutional renovation and expansion?',
    answer:
      'Yes. Existing institutional buildings can be assessed for civil modifications, interior refurbishment, MEP upgrades and expansion works.',
  },
  {
    question: 'Does AARAA undertake institutional construction outside Chennai?',
    answer:
      'AARAA considers project enquiries across Tamil Nadu and other locations depending on project size, scope and execution feasibility.',
  },
  {
    question: 'How can we request an institutional construction quotation?',
    answer:
      'Share the project location, proposed building type, approximate built-up area, drawings, BOQ if available and expected project timeline. Our team can review the requirements and discuss the next steps.',
  },
];

export default function InstitutionalCompanyView() {
  const canonicalUrl = `${SITE_URL}/institutional-construction-company-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss an institutional construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Institutional Construction Company in Chennai', item: canonicalUrl },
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
              <span>Institutional Construction Company in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">INSTITUTIONAL CONSTRUCTION | TURNKEY EPC | CIVIL | INTERIORS | MEP</p>
            <h1>Institutional Construction Company in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Integrated Civil, Interior and MEP Construction Solutions for Institutional Infrastructure
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure is a Chennai-based institutional construction company delivering civil construction,
              interior fit-outs, MEP services, renovation and turnkey project execution for educational institutions,
              healthcare facilities, government buildings and commercial institutional developments.
            </p>
            <p className="ip-hero-lead">
              From academic buildings and healthcare infrastructure to administrative facilities, hostels, auditoriums
              and large institutional campuses, we support projects through coordinated construction and engineering
              execution.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Discuss Your Institutional Project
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
                  src="/image/blog/AARAA_Institutional_Images_16x9/institutional-construction-company-chennai.webp"
                  alt="institutional-construction-company-chennai"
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
                AARAA Infrastructure Pvt Ltd is an EPC turnkey civil, interior and MEP contractor headquartered in
                Chennai, Tamil Nadu. Established in 2012, the company provides integrated construction solutions for
                institutional, commercial and infrastructure developments across Tamil Nadu and other Indian markets.
              </p>
              <p style={{ marginBottom: 0 }}>
                Institutional infrastructure requires coordination between building functionality, structural
                requirements, occupant movement, building services, safety provisions and long-term operational needs.
                Our integrated execution approach brings together civil construction, interior development and MEP
                coordination to support institutions through different stages of project development.
              </p>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">INSTITUTIONAL CONSTRUCTION SERVICES</p>
              <h2>Multi-Sector Institutional Building Capabilities</h2>
            </div>
            <div className="ip-grid-2">
              {SECTORS.map((sector) => (
                <div key={sector.code} className="ip-card">
                  <h3>
                    {sector.code}. {sector.title}
                  </h3>
                  <p>{sector.description}</p>
                  <ul className="ip-list">
                    {sector.items.map((item) => (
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
              <p className="ip-eyebrow">INTEGRATED EPC AND CONSTRUCTION CAPABILITIES</p>
              <h2>Coordinated Construction and Engineering Packages</h2>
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
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">INSTITUTIONAL PROJECT EXECUTION METHODOLOGY</p>
              <h2>Structured Delivery from Assessment to Handover</h2>
            </div>
            <div className="ip-grid-3">
              {METHODOLOGY.map((step) => (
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
                <p className="ip-eyebrow">SERVICE LOCATIONS</p>
                <h2>Institutional Construction Across Chennai and Tamil Nadu</h2>
                <p>
                  Chennai and its surrounding regions have a growing institutional infrastructure ecosystem, supported by
                  educational campuses, hospitals, research facilities, industrial development and public
                  infrastructure. AARAA Infrastructure considers institutional project enquiries across:
                </p>
                <ul className="ip-list">
                  <li>Guindy and central Chennai</li>
                  <li>OMR and Sholinganallur</li>
                  <li>Perungudi and Thoraipakkam</li>
                  <li>Tambaram and Chromepet</li>
                  <li>Ambattur and Avadi</li>
                  <li>Sriperumbudur and Oragadam</li>
                  <li>Chengalpattu and surrounding districts</li>
                </ul>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  We also consider institutional construction opportunities across other Tamil Nadu locations, subject
                  to project scope and execution feasibility.
                </p>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">WHY CHOOSE AARAA INFRASTRUCTURE?</p>
                <h2>Built on Coordinated Execution</h2>
                <ul className="ip-list">
                  <li>Chennai-based EPC construction company</li>
                  <li>Established in 2012</li>
                  <li>Civil, interior and MEP capabilities</li>
                  <li>Integrated construction execution approach</li>
                  <li>Institutional and commercial project solutions</li>
                  <li>Renovation, expansion and new-build capabilities</li>
                  <li>Project-specific planning and coordination</li>
                </ul>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  Our objective is to deliver institutional facilities that align with approved designs, functional
                  requirements, project specifications and client expectations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">EXPLORE OUR INSTITUTIONAL CONSTRUCTION SERVICES</p>
              <h2>Dedicated Institutional &amp; Specialist Landing Pages</h2>
            </div>
            <div className="ip-grid-2">
              {SERVICE_GROUPS.map((group) => (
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
              <h2>Institutional Construction FAQs</h2>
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
                <h2>Planning an Institutional Construction Project in Chennai?</h2>
                <p>
                  Partner with AARAA Infrastructure for civil construction, institutional interiors, MEP works,
                  renovation and integrated EPC project execution.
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
                    Contact Our Team
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Institutional Project Enquiry</h3>
                <InstitutionalCompanyForm />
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
            <Link href="/institutional-epc-contractors-chennai/">Institutional EPC</Link>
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
