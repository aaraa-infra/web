import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import GovInstitutionalEpcForm from '@/components/institutional-pages/GovInstitutionalEpcForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    code: 'A',
    title: 'Government Administrative Building Construction',
    description: 'Construction and upgrading of administrative and public service facilities.',
    items: [
      'Government office buildings',
      'Administrative blocks',
      'Departmental office facilities',
      'Public service centres',
      'Institutional office interiors',
      'Meeting and conference facilities',
      'Renovation and expansion works',
    ],
  },
  {
    code: 'B',
    title: 'Government Educational Infrastructure',
    description: 'Construction and development of public educational facilities.',
    items: [
      'Government school buildings',
      'Government college buildings',
      'Academic blocks',
      'Polytechnic and technical education facilities',
      'Government educational hostels',
      'Libraries and auditoriums',
      'Laboratory buildings',
      'Educational campus expansion',
    ],
  },
  {
    code: 'C',
    title: 'Government Healthcare Infrastructure',
    description: 'Construction and upgrading of healthcare and medical institutional facilities.',
    items: [
      'Government hospital buildings',
      'Hospital academic blocks',
      'Medical college infrastructure',
      'Healthcare administrative buildings',
      'Clinical and diagnostic support facilities',
      'Hospital interior fit-outs',
      'Healthcare MEP infrastructure',
      'Hospital renovation and expansion',
    ],
  },
  {
    code: 'D',
    title: 'Public Institutional Infrastructure',
    description: 'Construction and renovation of buildings serving public institutions and community facilities.',
    items: [
      'Public institutional buildings',
      'Community and multipurpose facilities',
      'Training and skill development centres',
      'Examination and assessment centres',
      'Research and technical facilities',
      'Public utility support buildings',
      'Institutional service facilities',
    ],
  },
  {
    code: 'E',
    title: 'Government Building Renovation and Modernisation',
    description: 'Upgrading existing government and institutional facilities.',
    items: [
      'Building refurbishment',
      'Civil repair and rehabilitation',
      'Interior renovation',
      'Electrical infrastructure upgrades',
      'Plumbing and drainage improvements',
      'HVAC and ventilation coordination',
      'Additional building facilities',
      'Institutional expansion works',
    ],
  },
];

const CAPABILITIES = [
  {
    title: 'Civil and Structural Engineering',
    items: [
      'Foundation and RCC construction',
      'Structural building works',
      'Masonry and plastering',
      'Roofing and waterproofing',
      'Structural modifications',
      'External development works',
      'Civil renovation and repair',
    ],
  },
  {
    title: 'Interior and Fit-Out Execution',
    items: [
      'Administrative office interiors',
      'Institutional classroom fit-outs',
      'Healthcare interior works',
      'Flooring and wall finishes',
      'Ceiling and partition systems',
      'Doors and architectural finishes',
      'Functional space refurbishment',
    ],
  },
  {
    title: 'MEP Engineering and Services',
    items: [
      'Electrical distribution systems',
      'Internal and external lighting',
      'Plumbing and water supply',
      'Drainage and sanitation',
      'HVAC and ventilation coordination',
      'Fire and life-safety coordination',
      'Mechanical service integration',
    ],
  },
  {
    title: 'Turnkey EPC Project Coordination',
    items: [
      'Project requirement assessment',
      'Engineering and drawing coordination',
      'Construction planning',
      'Procurement coordination',
      'Civil and MEP integration',
      'Quality monitoring',
      'Project completion and handover',
    ],
  },
];

const EXECUTION_REQUIREMENTS = [
  'Scope of work and BOQ requirements',
  'Approved architectural and engineering drawings',
  'Structural and technical specifications',
  'Construction methodology',
  'Project schedule and milestones',
  'Material and workmanship specifications',
  'Quality assurance and inspection requirements',
  'Safety and statutory compliance',
  'MEP coordination and commissioning requirements',
  'Documentation and handover requirements',
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Project Scope Assessment',
    description: 'Review the proposed development, project location, building requirements, available drawings and contractual scope.',
  },
  {
    number: '02',
    title: 'Technical and Engineering Coordination',
    description: 'Coordinate civil, structural, architectural, interior and MEP requirements with the approved project documentation.',
  },
  {
    number: '03',
    title: 'Project Planning',
    description: 'Develop execution schedules, resource plans, procurement coordination and quality procedures.',
  },
  {
    number: '04',
    title: 'Civil and Structural Execution',
    description: 'Execute approved construction packages in accordance with drawings, specifications and contractual requirements.',
  },
  {
    number: '05',
    title: 'Interior and MEP Integration',
    description: 'Coordinate building services, electrical systems, plumbing, mechanical installations and interior works.',
  },
  {
    number: '06',
    title: 'Quality Review and Handover',
    description: 'Complete inspections, documentation and handover activities according to the agreed project requirements.',
  },
];

const RELATED_GROUPS = [
  {
    heading: 'Government and Public Infrastructure',
    links: [
      { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
      { label: 'Government School Construction in Tamil Nadu', href: '/government-school-construction-tamil-nadu/' },
      { label: 'Government College Construction in Tamil Nadu', href: '/government-college-construction-tamil-nadu/' },
      { label: 'PWD Building Contractors in Tamil Nadu', href: '/pwd-building-contractors-tamil-nadu/' },
      { label: 'Government Hospital Construction in Tamil Nadu', href: '/government-hospital-construction-tamil-nadu/' },
      { label: 'Administrative Building Construction in Chennai', href: '/administrative-building-construction-chennai/' },
      { label: 'Public Infrastructure Renovation in Tamil Nadu', href: '/public-infrastructure-renovation-tamil-nadu/' },
    ],
  },
  {
    heading: 'Institutional and Educational Infrastructure',
    links: [
      { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
      { label: 'Institutional EPC Contractors in Chennai', href: '/institutional-epc-contractors-chennai/' },
      { label: 'Educational Infrastructure Contractors in Chennai', href: '/educational-infrastructure-contractors-chennai/' },
      { label: 'Educational Construction in Chennai', href: '/educational-construction-chennai/' },
      { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
      { label: 'Research Institution Construction in Chennai', href: '/research-institution-construction-chennai/' },
    ],
  },
  {
    heading: 'Specialist Institutional Facilities',
    links: [
      { label: 'Convention Centre Construction in Chennai', href: '/convention-centre-construction-chennai/' },
      { label: 'Sports Complex Construction in Chennai', href: '/sports-complex-construction-chennai/' },
      { label: 'Indoor Stadium Construction in Chennai', href: '/indoor-stadium-construction-chennai/' },
      { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
      { label: 'Examination Centre Construction in Chennai', href: '/examination-centre-construction-chennai/' },
    ],
  },
];

const FAQS = [
  {
    question: 'What are government institutional EPC contractors responsible for?',
    answer:
      'Government institutional EPC contractors may undertake engineering coordination, procurement and construction activities for public institutional infrastructure, depending on the project delivery model and contractual scope.',
  },
  {
    question: 'Does AARAA Infrastructure undertake government institutional construction in Chennai?',
    answer:
      'AARAA Infrastructure offers civil, interior and MEP construction capabilities for institutional and public infrastructure enquiries. Each opportunity is assessed according to the project scope and applicable contractual requirements.',
  },
  {
    question: 'Which government building projects can be considered?',
    answer:
      'Project enquiries may include administrative buildings, educational facilities, healthcare infrastructure, training centres, public institutional buildings and renovation projects.',
  },
  {
    question: 'Does AARAA provide turnkey EPC solutions?',
    answer:
      'AARAA offers integrated construction capabilities across civil, interior and MEP packages. The exact turnkey EPC responsibilities are defined according to the agreed project scope and contract.',
  },
  {
    question: 'Can AARAA participate in government tenders?',
    answer:
      "Participation depends on the individual tender's registration, technical experience, financial capacity, contractor classification and other eligibility conditions. Interested clients and procurement teams should refer to the applicable tender documents.",
  },
  {
    question: 'Does AARAA undertake government building renovation?',
    answer:
      'Yes. Project enquiries may include civil repairs, building refurbishment, interior upgrades, electrical improvements, plumbing and MEP modernisation.',
  },
  {
    question: 'How can a government department or institutional project team contact AARAA?',
    answer:
      'Share the project location, scope of work, approximate area, drawings, BOQ and tender or contract requirements. Our team can review the details and discuss the relevant construction capabilities.',
  },
];

export default function GovInstitutionalEpcView() {
  const canonicalUrl = `${SITE_URL}/government-institutional-epc-contractors-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a government institutional EPC construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Government Institutional EPC Contractors in Chennai', item: canonicalUrl },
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
              <span>Government Institutional EPC Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">GOVERNMENT &amp; PUBLIC INSTITUTIONAL INFRASTRUCTURE</p>
            <h1>Government Institutional EPC Contractors in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Integrated Civil, Interior and MEP Construction Solutions for Public Infrastructure
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure provides institutional construction, civil engineering, interior fit-out and MEP
              execution capabilities for government-related and public institutional infrastructure projects in Chennai
              and Tamil Nadu.
            </p>
            <p className="ip-hero-lead">
              We support construction requirements for administrative buildings, educational institutions, healthcare
              facilities, public service buildings and other institutional developments through coordinated engineering
              and project execution. From new building construction to renovation, expansion and infrastructure
              upgrades, our capabilities cover multiple stages of institutional project development.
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
                Contact Our EPC Team
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/government-institutional-epc-contractors-chennai.webp"
                  alt="government-institutional-epc-contractors-chennai"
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
                established in 2012. Government and public institutional infrastructure projects require coordinated
                construction planning, technical execution, quality control, statutory compliance and integration of
                essential building services.
              </p>
              <p style={{ marginBottom: 0 }}>
                Our construction capabilities support institutional developments requiring civil and structural works,
                building interiors, electrical systems, plumbing, mechanical services and associated infrastructure. We
                consider project enquiries across Chennai, Tamil Nadu and other locations based on project requirements,
                execution feasibility and applicable procurement conditions.
              </p>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">GOVERNMENT AND PUBLIC INSTITUTIONAL CONSTRUCTION SERVICES</p>
              <h2>Public Sector &amp; Institutional Building Capabilities</h2>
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
              <p className="ip-eyebrow">INTEGRATED EPC AND CONSTRUCTION CAPABILITIES</p>
              <h2>Coordinated Civil, Interior &amp; MEP Packages</h2>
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
              The precise EPC delivery model and responsibility matrix will be defined in the project agreement and
              approved tender or contract documents.
            </p>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">OUR PROJECT EXECUTION PROCESS</p>
              <h2>Structured Delivery from Scope Assessment to Handover</h2>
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
                <p className="ip-eyebrow">GOVERNMENT PROJECT EXECUTION REQUIREMENTS</p>
                <h2>Technical &amp; Contractual Alignment</h2>
                <p>
                  Public institutional projects often involve detailed technical, financial and contractual
                  requirements. Our project assessment and execution planning consider:
                </p>
                <ul className="ip-list">
                  {EXECUTION_REQUIREMENTS.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  Government tender participation is subject to the specific tender conditions, contractor registration
                  requirements, technical qualifications, financial criteria, experience requirements and other
                  eligibility provisions.
                </p>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">WHY CHOOSE AARAA INFRASTRUCTURE?</p>
                <h2>Chennai-Based EPC Construction Contractor</h2>
                <ul className="ip-list">
                  <li>Chennai-based EPC construction contractor</li>
                  <li>Established in 2012</li>
                  <li>Civil, interior and MEP execution capabilities</li>
                  <li>Integrated project coordination</li>
                  <li>New institutional building construction</li>
                  <li>Renovation and infrastructure modernisation</li>
                  <li>Project-specific execution planning</li>
                  <li>Construction support across Tamil Nadu and other markets</li>
                </ul>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  Our approach focuses on delivering construction works aligned with approved project documents,
                  technical specifications, quality requirements and agreed contractual obligations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">RELATED INSTITUTIONAL AND GOVERNMENT CONSTRUCTION PAGES</p>
              <h2>Explore Dedicated Government &amp; Institutional Pages</h2>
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
              <h2>Government Institutional EPC FAQs</h2>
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
                <h2>Looking for a Government Institutional Construction and EPC Contractor in Chennai?</h2>
                <p>
                  Connect with AARAA Infrastructure to discuss civil construction, institutional building development,
                  interior fit-outs, MEP works, renovation and project execution requirements.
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
                    Discuss Your EPC Requirements
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Project Enquiry</h3>
                <GovInstitutionalEpcForm />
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
            <Link href="/government-building-contractors-chennai/">Government Buildings</Link>
            <Link href="/pwd-building-contractors-tamil-nadu/">PWD Contractors</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
