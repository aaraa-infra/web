import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import InstitutionalEpcForm from '@/components/institutional-pages/InstitutionalEpcForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const CAPABILITIES = [
  {
    number: '1',
    title: 'Educational Infrastructure Construction',
    description:
      'Construction and development of educational facilities designed around academic operations, student capacity and campus requirements.',
    items: [
      'University campus development',
      'College and school buildings',
      'Academic and administration blocks',
      'Lecture halls and classrooms',
      'Libraries and digital learning centres',
      'Laboratories and research facilities',
      'Student hostels and residential facilities',
    ],
  },
  {
    number: '2',
    title: 'Healthcare Infrastructure Construction',
    description: 'Construction and fit-out solutions for healthcare and medical facilities.',
    items: [
      'Hospital buildings',
      'Medical college infrastructure',
      'Diagnostic centres',
      'Clinical and healthcare facilities',
      'Healthcare interiors and MEP coordination',
      'Renovation and facility expansion',
    ],
  },
  {
    number: '3',
    title: 'Government and Public Institutional Buildings',
    description: 'Construction solutions for public-sector and government institutional developments.',
    items: [
      'Government office buildings',
      'Administrative complexes',
      'Public institutional facilities',
      'Community and civic infrastructure',
      'Public auditoriums and convention facilities',
      'Renovation and rehabilitation works',
    ],
  },
  {
    number: '4',
    title: 'Research and Specialised Institutional Facilities',
    description:
      'Infrastructure solutions for facilities requiring specialised functional planning and building services coordination.',
    items: [
      'Research and development centres',
      'Scientific laboratories',
      'Technical training centres',
      'Testing and quality-control facilities',
      'Innovation and incubation centres',
    ],
  },
  {
    number: '5',
    title: 'Institutional Interior and MEP Fit-Out',
    description: 'Integrated building services and interior execution for operational institutional facilities.',
    items: [
      'Electrical and lighting systems',
      'HVAC and ventilation',
      'Plumbing and drainage',
      'Fire and life-safety coordination',
      'Interior fit-outs',
      'Flooring, ceilings and partitions',
      'Building services integration',
    ],
  },
  {
    number: '6',
    title: 'Campus Infrastructure and External Development',
    description: 'Supporting infrastructure that connects institutional buildings and enables campus operations.',
    items: [
      'Internal roads and pathways',
      'Stormwater drainage',
      'Water supply infrastructure',
      'Sewage and wastewater systems',
      'External electrical works',
      'Site development and landscaping coordination',
      'Campus renovation and expansion',
    ],
  },
];

const EPC_STEPS = [
  {
    number: '01',
    title: 'Project Assessment',
    description:
      'Understand project requirements, proposed scope, site conditions, development objectives and execution constraints.',
  },
  {
    number: '02',
    title: 'Planning and Coordination',
    description:
      'Coordinate construction requirements, technical documentation, work sequencing, material planning and project interfaces.',
  },
  {
    number: '03',
    title: 'Civil and Structural Execution',
    description:
      'Execute approved civil and structural construction works according to project specifications and applicable requirements.',
  },
  {
    number: '04',
    title: 'MEP and Interior Integration',
    description:
      'Coordinate electrical, mechanical, plumbing and interior works with the overall construction programme.',
  },
  {
    number: '05',
    title: 'Quality and Progress Monitoring',
    description:
      'Monitor execution progress, workmanship, material compliance and coordination between project activities.',
  },
  {
    number: '06',
    title: 'Testing, Completion and Handover',
    description:
      'Coordinate applicable inspections, testing, snag rectification, documentation and project handover.',
  },
];

const WHY_CHOOSE = [
  {
    title: 'Integrated Construction Capabilities',
    description: 'Civil, interiors and MEP fit-out capabilities under one project execution framework.',
  },
  {
    title: 'Turnkey EPC Approach',
    description: 'Coordinated execution based on the agreed project scope, specifications and responsibilities.',
  },
  {
    title: 'Multi-Sector Experience',
    description:
      'Construction and infrastructure capabilities relevant to educational, commercial, industrial and institutional developments.',
  },
  {
    title: 'Project Coordination',
    description: 'Structured coordination of work packages, resources, materials and execution activities.',
  },
  {
    title: 'Renovation and Expansion',
    description: 'Solutions for upgrading existing institutional buildings and expanding operational facilities.',
  },
  {
    title: 'Tamil Nadu Project Coverage',
    description:
      'Supporting institutional construction requirements across Chennai and other locations in Tamil Nadu, subject to project assessment.',
  },
];

const SUPPORTED_PROJECTS = [
  'Universities and higher education institutions',
  'Engineering and arts colleges',
  'Schools and educational campuses',
  'Polytechnic and technical institutions',
  'Hospitals and medical colleges',
  'Government departments and public institutions',
  'Research and development organisations',
  'Training and skill development centres',
  'Large institutional campus developments',
];

const SERVICE_LOCATIONS = [
  'Chennai',
  'Chengalpattu',
  'Kanchipuram',
  'Tiruvallur',
  'Vellore',
  'Coimbatore',
  'Tiruchirappalli',
  'Madurai',
  'Salem',
  'Tirunelveli',
  'Thoothukudi',
];

const RELATED_SERVICES = [
  { label: 'University Campus Construction in Tamil Nadu', href: '/university-campus-construction-tamil-nadu/' },
  { label: 'School Construction Contractors in Chennai', href: '/school-construction-contractors-chennai/' },
  { label: 'College Building Construction in Chennai', href: '/college-building-construction-chennai/' },
  { label: 'Academic Block and Auditorium Construction', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
  { label: 'Educational Hostel Construction in Chennai', href: '/educational-hostel-construction-chennai/' },
  { label: 'Hospital Construction Contractors in Chennai', href: '/hospital-construction-contractors-chennai/' },
];

const FAQS = [
  {
    question: 'What does an institutional EPC contractor do?',
    answer:
      'An institutional EPC contractor coordinates engineering, procurement and construction activities for institutional developments. Depending on the agreed contract, the scope may include civil construction, structural works, interiors, MEP systems and project completion.',
  },
  {
    question: 'Does AARAA Infrastructure undertake turnkey institutional construction?',
    answer:
      'AARAA Infrastructure offers integrated civil, interior and MEP construction capabilities. Turnkey execution can be considered based on the project scope, technical requirements and contractual responsibilities.',
  },
  {
    question: 'Which institutional projects does AARAA Infrastructure support?',
    answer:
      'Our capabilities support educational campuses, universities, colleges, schools, healthcare facilities, government buildings, research centres and other institutional developments.',
  },
  {
    question: 'Does AARAA undertake institutional renovation and expansion?',
    answer:
      'Yes. Institutional renovation, refurbishment, interior upgrades and building expansion requirements can be assessed based on the existing facility and proposed scope.',
  },
  {
    question: 'Can AARAA handle institutional MEP works?',
    answer:
      'AARAA provides MEP fit-out and building services execution capabilities, including electrical, plumbing and mechanical coordination, subject to project requirements.',
  },
  {
    question: 'Does AARAA Infrastructure undertake projects outside Chennai?',
    answer:
      'Yes. Project requirements across Tamil Nadu and other operating regions can be evaluated based on location, scope, project size and execution feasibility.',
  },
  {
    question: 'How can we request an institutional construction quotation?',
    answer:
      'Share your project location, proposed built-up area, drawings, BOQ, scope of work and expected timeline. Our team can review the information and discuss the next steps.',
  },
];

export default function InstitutionalEpcView() {
  const canonicalUrl = `${SITE_URL}/institutional-epc-contractors-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss an institutional EPC construction project in Chennai / Tamil Nadu.'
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
      { '@type': 'ListItem', position: 2, name: 'Institutional EPC Contractors in Chennai', item: canonicalUrl },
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
              <span>Institutional EPC Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">
              INSTITUTIONAL INFRASTRUCTURE | TURNKEY EPC | CIVIL | INTERIORS | MEP
            </p>
            <h1>Institutional EPC Contractors in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Building the Infrastructure That Shapes Tomorrow.
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure delivers integrated institutional construction and turnkey EPC solutions for
              educational campuses, healthcare facilities, government buildings, research centres and large-scale
              institutional developments.
            </p>
            <p className="ip-hero-lead">
              From civil and structural construction to interiors, electrical, plumbing and mechanical systems, we
              coordinate critical project activities through an integrated execution approach. Build your next
              institutional project with an experienced EPC execution partner.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Request a Project Consultation
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ip-btn ip-btn--secondary"
              >
                Discuss Your Project on WhatsApp
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/institutional-epc-contractors-chennai.webp"
                  alt="institutional-epc-contractors-chennai"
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
              <h2>Integrated EPC Solutions for Institutional Infrastructure Development</h2>
            </div>
            <div className="ip-card">
              <p>
                Institutional projects require more than conventional building construction. They demand coordinated
                planning, structural reliability, functional design, building services integration and disciplined
                project execution.
              </p>
              <p>
                AARAA Infrastructure provides integrated construction solutions for institutional developments across
                Chennai and Tamil Nadu. Our capabilities cover civil construction, structural works, interior fit-outs,
                electrical systems, plumbing, HVAC coordination, infrastructure development, renovation and expansion
                works.
              </p>
              <p>
                Whether the requirement is a new academic block, a multi-building campus, a healthcare facility or an
                institutional expansion, our execution approach focuses on coordinating the complete construction scope
                with project requirements.
              </p>
              <p style={{ marginBottom: 0, fontWeight: 600 }}>
                Our objective: Deliver functional, well-coordinated institutional infrastructure that supports long-term
                operations.
              </p>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <span className="ip-eyebrow">OUR INSTITUTIONAL CONSTRUCTION CAPABILITIES</span>
              <h2>Complete Construction and EPC Solutions Under One Execution Framework</h2>
            </div>
            <div className="ip-grid-2">
              {CAPABILITIES.map((cap) => (
                <div key={cap.number} className="ip-card">
                  <h3>
                    {cap.number}. {cap.title}
                  </h3>
                  <p>{cap.description}</p>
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

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <span className="ip-eyebrow">OUR EPC EXECUTION APPROACH</span>
              <h2>From Project Planning to Final Handover</h2>
              <p>
                AARAA Infrastructure follows a coordinated execution framework to manage institutional construction
                requirements.
              </p>
            </div>
            <div className="ip-grid-3">
              {EPC_STEPS.map((step) => (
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
            <div className="ip-section-head">
              <span className="ip-eyebrow">WHY CHOOSE AARAA INFRASTRUCTURE?</span>
              <h2>A Coordinated Construction Partner for Institutional Projects</h2>
              <p>
                Institutional infrastructure requires multiple construction disciplines to work together. AARAA
                Infrastructure brings civil, interior and MEP execution capabilities into a coordinated project delivery
                approach.
              </p>
            </div>
            <div className="ip-grid-3">
              {WHY_CHOOSE.map((item) => (
                <div key={item.title} className="ip-card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-grid-2">
              <div className="ip-card">
                <span className="ip-eyebrow">INSTITUTIONAL PROJECTS WE SUPPORT</span>
                <h2>Infrastructure for Different Institutional Requirements</h2>
                <ul className="ip-list">
                  {SUPPORTED_PROJECTS.map((project) => (
                    <li key={project}>{project}</li>
                  ))}
                </ul>
              </div>

              <div className="ip-card">
                <span className="ip-eyebrow">PROJECT LOCATIONS</span>
                <h2>Institutional Construction Across Chennai and Tamil Nadu</h2>
                <p>
                  AARAA Infrastructure supports institutional construction and EPC requirements across Chennai and key
                  locations in Tamil Nadu. Our project assessment considers site accessibility, local construction
                  requirements, project scale, logistics, material availability and execution schedules.
                </p>
                <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Key service areas:</p>
                <div className="ip-links-grid">
                  {SERVICE_LOCATIONS.map((city) => (
                    <span key={city} className="ip-pill">
                      {city}
                    </span>
                  ))}
                </div>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  Contact our team to discuss project requirements outside these locations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--soft">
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
            <RelatedStoriesCarousel stories={getEducationalStories()} />
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <span className="ip-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
              <h2>Institutional EPC Construction FAQs</h2>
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
                <span className="ip-eyebrow">LET&apos;S BUILD YOUR NEXT INSTITUTIONAL PROJECT</span>
                <h2>Planning an Institutional Construction or Campus Development Project?</h2>
                <p>
                  Partner with AARAA Infrastructure for coordinated civil construction, interior execution, MEP fit-outs
                  and integrated institutional infrastructure solutions.
                </p>
                <p>
                  Whether you are developing a university campus, expanding an educational institution, constructing a
                  healthcare facility or upgrading an existing institutional building, our team is ready to understand
                  your project requirements.
                </p>
                <div className="ip-contact-box">
                  <p>
                    <strong>Contact AARAA Infrastructure</strong>
                  </p>
                  <p>
                    <strong>Phone:</strong>{' '}
                    <a href="tel:+918681003111">+91 868 100 3111</a>
                  </p>
                  <p>
                    <strong>Email:</strong>{' '}
                    <a href={`mailto:${AARAA_CONTACT.email}`}>{AARAA_CONTACT.email}</a>
                  </p>
                  <p>
                    <strong>Website:</strong>{' '}
                    <a href="https://www.aaraainfrastructure.com/" target="_blank" rel="noopener noreferrer">
                      https://www.aaraainfrastructure.com/
                    </a>
                  </p>
                </div>
              </div>
              <div>
                <h3>Discuss Your Institutional Construction Project</h3>
                <InstitutionalEpcForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ip-footer">
        <div className="ip-wrap ip-footer-inner">
          <div>
            <strong>AARAA Infrastructure Pvt. Ltd.</strong>
            <p>
              Integrated EPC | Civil Construction | Interior | MEP | Renovation | Infrastructure Development
            </p>
            <p>Chennai, Tamil Nadu, India</p>
            <p>
              Phone: +91 868 100 3111 | Email: {AARAA_CONTACT.email} |{' '}
              <a href="https://www.aaraainfrastructure.com/">https://www.aaraainfrastructure.com/</a>
            </p>
          </div>
          <div className="ip-footer-links">
            <Link href="/">Home</Link>
            <Link href="/industrial-projects/">Industrial Projects</Link>
            <Link href="/college-building-construction-chennai/">College Construction</Link>
            <Link href="/school-construction-contractors-chennai/">School Construction</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
