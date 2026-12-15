import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import InstitutionalProjectContractorsForm from '@/components/institutional-pages/InstitutionalProjectContractorsForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    number: '01',
    title: 'Institutional Building Construction',
    items: [
      'Academic and educational buildings',
      'College and university blocks',
      'Institutional office buildings and administrative facilities',
      'Healthcare and support buildings',
      'Multipurpose institutional facilities, new construction and extensions',
    ],
  },
  {
    number: '02',
    title: 'Civil and Structural Project Execution',
    items: [
      'Site preparation, excavation, foundation and substructure construction',
      'RCC structural works, structural concrete and reinforcement works',
      'Masonry, partition construction, plastering, waterproofing, flooring and external civil works',
    ],
  },
  {
    number: '03',
    title: 'Institutional Interior Construction',
    items: [
      'Classroom, lecture hall, administrative and office fit-outs',
      'Library, common-area, auditorium and multipurpose hall finishes',
      'Ceiling and partition systems, flooring, painting, finishing works and institutional refurbishment',
    ],
  },
  {
    number: '04',
    title: 'MEP Contracting and Coordination',
    items: [
      'Electrical installations, power distribution and lighting',
      'Plumbing, sanitary installations, HVAC and ventilation coordination',
      'Fire and life-safety system coordination, building services integration and MEP upgrades',
    ],
  },
  {
    number: '05',
    title: 'Institutional Infrastructure Works',
    items: [
      'Internal campus roads, walkways and access pathways',
      'Stormwater drainage, underground utility coordination and boundary walls',
      'Parking, circulation areas and external development works',
    ],
  },
  {
    number: '06',
    title: 'Institutional Renovation and Expansion',
    items: [
      'Existing building refurbishment, academic block expansion and hospital facility renovation',
      'Hostel and dining facility upgrades, structural repair and civil modifications',
      'Interior renovation, electrical and plumbing upgrades',
    ],
  },
];

const PROJECT_CATEGORIES = [
  {
    title: 'Educational Institution Projects',
    description:
      'Construction and renovation of school buildings, college blocks, university facilities, polytechnic buildings, laboratories, libraries, auditoriums and student accommodation.',
    href: '/educational-construction-chennai/',
    linkLabel: 'Educational Construction in Chennai',
  },
  {
    title: 'Healthcare Institution Projects',
    description:
      'Hospital buildings, medical college facilities, diagnostic centres, healthcare support buildings and related construction and fit-out packages.',
    href: '/healthcare-infrastructure-contractors-chennai/',
    linkLabel: 'Healthcare Infrastructure Contractors in Chennai',
  },
  {
    title: 'Government and Public Institution Projects',
    description:
      'Administrative buildings, public institutional facilities, educational infrastructure and renovation packages. Participation in individual public projects is subject to tender conditions and applicable qualification requirements.',
    href: '/government-building-contractors-chennai/',
    linkLabel: 'Government Building Contractors in Chennai',
  },
  {
    title: 'Hostel and Campus Residential Projects',
    description:
      "Student hostels, boys' and girls' accommodation, staff facilities, common areas and institutional dining facilities.",
    href: '/hostel-building-contractors-chennai/',
    linkLabel: 'Hostel Building Contractors in Chennai',
  },
  {
    title: 'Research and Technical Institution Projects',
    description:
      'Research facilities, laboratories, technical training centres and institutional learning infrastructure.',
    href: '/laboratory-building-contractors-chennai/',
    linkLabel: 'Laboratory Building Contractors in Chennai',
  },
];

const EXECUTION_STEPS = [
  {
    number: '01',
    title: 'Project Enquiry and Initial Assessment',
    description: "Understand the institution's project objectives, building type, site location, estimated area, expected timeline and required construction scope.",
  },
  {
    number: '02',
    title: 'Drawings, BOQ and Scope Review',
    description: 'Review available architectural and structural drawings, specifications, BOQ, MEP requirements and contractual work packages.',
  },
  {
    number: '03',
    title: 'Estimation and Commercial Proposal',
    description: 'Evaluate the construction requirements, quantities, materials, resources and execution conditions to prepare a project-specific commercial proposal.',
  },
  {
    number: '04',
    title: 'Site Mobilisation and Planning',
    description: 'Coordinate mobilisation, work sequencing, site logistics, safety arrangements, resources and procurement requirements.',
  },
  {
    number: '05',
    title: 'Construction and Technical Coordination',
    description: 'Execute the agreed civil, structural, interior and MEP packages in accordance with approved drawings and project specifications.',
  },
  {
    number: '06',
    title: 'Progress and Quality Monitoring',
    description: 'Monitor execution progress, work quality, material coordination, documentation and outstanding activities.',
  },
  {
    number: '07',
    title: 'Completion and Handover Coordination',
    description: 'Coordinate inspections, snag rectification, relevant testing by responsible specialists and the agreed handover documentation.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
  { label: 'Institutional Building Contractors in Chennai', href: '/institutional-building-contractors-chennai/' },
  { label: 'Institutional Infrastructure Contractors in Chennai', href: '/institutional-infrastructure-contractors-chennai/' },
  { label: 'Educational Infrastructure Contractors in Chennai', href: '/educational-infrastructure-contractors-chennai/' },
  { label: 'Healthcare Infrastructure Contractors in Chennai', href: '/healthcare-infrastructure-contractors-chennai/' },
  { label: 'Government Institutional EPC Contractors in Chennai', href: '/government-institutional-epc-contractors-chennai/' },
  { label: 'Auditorium Construction Contractors in Chennai', href: '/auditorium-construction-contractors-chennai/' },
  { label: 'Research Institution Construction in Chennai', href: '/research-institution-construction-chennai/' },
];

const FAQS = [
  {
    question: 'Who are institutional project contractors?',
    answer:
      'Institutional project contractors execute construction work for facilities such as schools, colleges, universities, hospitals, administrative buildings, hostels and research centres. Their responsibilities depend on the agreed contract and may cover civil, structural, interior and MEP work packages.',
  },
  {
    question: 'Does AARAA Infrastructure undertake institutional construction projects in Chennai?',
    answer:
      'Yes. AARAA Infrastructure undertakes construction and contracting assignments for institutional and related facilities. The project scope and execution arrangement are evaluated individually.',
  },
  {
    question: 'What types of institutional projects can AARAA execute?',
    answer:
      'Potential project categories include educational buildings, academic blocks, healthcare facilities, administrative buildings, hostels, laboratories, auditoriums, campus facilities and renovation projects.',
  },
  {
    question: 'Can AARAA undertake only civil construction work?',
    answer:
      'Yes. Civil and structural construction can be considered as a separate contracting package, depending on the drawings, BOQ, specifications and project requirements.',
  },
  {
    question: 'Can interior and MEP works be included in the same project?',
    answer:
      'Civil, interior and MEP packages can be coordinated under an agreed project scope. Specialist systems and statutory obligations are allocated according to the contract and applicable professional requirements.',
  },
  {
    question: 'Does AARAA undertake institutional renovation and expansion?',
    answer:
      'AARAA considers institutional renovation, refurbishment, building extensions and associated civil, interior and MEP upgrade requirements, subject to site assessment.',
  },
  {
    question: 'What documents are required to obtain a construction quotation?',
    answer:
      'Architectural and structural drawings, BOQ, technical specifications, site information, project location and expected timeline are useful for preparing a project-specific estimate.',
  },
  {
    question: 'Does AARAA undertake government institutional projects?',
    answer:
      'AARAA can review public-sector project enquiries subject to the tender conditions, eligibility criteria, registration requirements and contractual terms of each individual project. No general tender eligibility or government empanelment is implied.',
  },
  {
    question: 'Does AARAA execute institutional projects outside Chennai?',
    answer:
      'AARAA is headquartered in Chennai and has undertaken projects across Tamil Nadu and other Indian states. Project locations are evaluated based on scope, logistics and execution feasibility.',
  },
  {
    question: 'How can I contact AARAA for an institutional construction project?',
    answer:
      'Call +91 868 100 3111 or email aaraainfrastructure@gmail.com. You can also share your project drawings, BOQ and location through the website enquiry form.',
  },
];

export default function InstitutionalProjectContractorsView() {
  const canonicalUrl = `${SITE_URL}/institutional-project-contractors-chennai/`;
  const whatsappUrl =
    'https://wa.me/918681003111?text=Hello%20AARAA%20Infrastructure%2C%20I%20am%20looking%20for%20institutional%20project%20contractors%20in%20Chennai.%20I%20would%20like%20to%20discuss%20our%20institutional%20construction%20project%20and%20share%20the%20scope%20and%20drawings%20for%20your%20review.';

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
      { '@type': 'ListItem', position: 2, name: 'Institutional Project Contractors in Chennai', item: canonicalUrl },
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
              <span>Institutional Project Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">INSTITUTIONAL PROJECT EXECUTION | CIVIL | INTERIORS | MEP</p>
            <h1>Institutional Project Contractors in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Reliable construction execution for educational campuses, healthcare facilities, administrative
              buildings and institutional developments.
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure undertakes institutional construction projects in Chennai, coordinating civil and
              structural works, interior fit-outs, MEP installations and associated project execution activities. From
              individual institutional buildings to facility extensions and renovation projects, we work with project
              owners, institutional management teams, consultants and developers to deliver construction packages
              aligned with defined project requirements.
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
                Chat with AARAA Infrastructure
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/institutional-project-contractors-chennai.webp"
                  alt="institutional-project-contractors-chennai"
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
              <p className="ip-eyebrow">INSTITUTIONAL PROJECT CONSTRUCTION SERVICES</p>
              <h2>Construction Packages for Institutional Developments</h2>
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
              <p className="ip-eyebrow">INSTITUTIONAL PROJECT CATEGORIES</p>
              <h2>Contractors for Different Institutional Building Requirements</h2>
            </div>
            <div className="ip-grid-2">
              {PROJECT_CATEGORIES.map((cat) => (
                <div key={cat.title} className="ip-card">
                  <h3>{cat.title}</h3>
                  <p>{cat.description}</p>
                  <Link href={cat.href} className="ip-link-pill">
                    {cat.linkLabel}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">INSTITUTIONAL PROJECT EXECUTION PROCESS</p>
              <h2>A Structured Approach to Construction Delivery</h2>
            </div>
            <div className="ip-grid-3">
              {EXECUTION_STEPS.map((step) => (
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
                <p className="ip-eyebrow">INSTITUTIONAL PROJECT CONTRACTORS IN CHENNAI AND TAMIL NADU</p>
                <h2>Service Areas Across Chennai &amp; Tamil Nadu</h2>
                <p>
                  <strong>Chennai project enquiry areas:</strong> Guindy, Ambattur, Porur, Tambaram, OMR,
                  Sholinganallur, Perungudi, Poonamallee, Sriperumbudur, Oragadam, Maraimalai Nagar, Kelambakkam.
                </p>
                <p style={{ marginBottom: 0 }}>
                  <strong>Other Tamil Nadu locations:</strong> Coimbatore, Madurai, Tiruchirappalli, Salem, Hosur,
                  Vellore, Tirunelveli.
                </p>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">EXPLORE RELATED INSTITUTIONAL CONSTRUCTION SERVICES</p>
                <h2>Related AARAA Construction Services</h2>
                <div className="ip-links-grid" style={{ marginTop: '0.75rem' }}>
                  {RELATED_SERVICES.map((service) => (
                    <Link key={service.href} href={service.href} className="ip-link-pill">
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Institutional Project Contractors FAQs</h2>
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
                <p className="ip-eyebrow">FINAL PROJECT ENQUIRY</p>
                <h2>Looking for Institutional Project Contractors in Chennai?</h2>
                <p>
                  Planning a school building, college development, healthcare facility, institutional campus or
                  renovation project? Discuss your project requirements with AARAA Infrastructure.
                </p>
                <div className="ip-contact-box">
                  <p>
                    <strong>AARAA Infrastructure Pvt Ltd</strong>
                  </p>
                  <p>#85, Lotus Tower, 4th Floor, Guindy, Chennai, Tamil Nadu, India.</p>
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
                    Connect on WhatsApp
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Project Enquiry</h3>
                <InstitutionalProjectContractorsForm />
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
            <Link href="/institutional-building-contractors-chennai/">Institutional Buildings</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
