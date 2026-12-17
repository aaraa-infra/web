import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import IndoorStadiumForm from '@/components/institutional-pages/IndoorStadiumForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const STADIUM_TYPES = [
  {
    number: '1',
    title: 'Multi-Purpose Indoor Stadium Construction',
    description:
      'Construction of indoor sports venues designed to accommodate multiple sporting activities, training programmes and community events.',
  },
  {
    number: '2',
    title: 'Indoor Basketball Stadium Construction',
    description:
      'Civil and structural construction for covered basketball courts, associated spectator areas and supporting facilities.',
  },
  {
    number: '3',
    title: 'Indoor Badminton Stadium Construction',
    description:
      'Construction of badminton halls with suitable clear-span spaces, lighting coordination, ventilation and flooring interfaces.',
  },
  {
    number: '4',
    title: 'Indoor Volleyball Stadium Construction',
    description:
      'Building construction and supporting infrastructure for indoor volleyball courts and multi-purpose playing areas.',
  },
  {
    number: '5',
    title: 'Indoor Athletics and Training Facilities',
    description:
      'Construction of covered training halls, fitness spaces and indoor activity buildings based on the approved sports programme.',
  },
  {
    number: '6',
    title: 'Gymnasium and Sports Arena Construction',
    description:
      'Construction and fit-out coordination for gymnasiums, fitness halls, athlete facilities and indoor sports training spaces.',
  },
  {
    number: '7',
    title: 'Institutional Indoor Stadiums',
    description:
      'Sports buildings for schools, colleges, universities, educational campuses and institutional developments.',
  },
];

const SERVICES = [
  {
    title: 'Civil and Structural Works',
    items: [
      'Site preparation and earthwork.',
      'Foundation and reinforced concrete construction.',
      'Columns, beams and structural slabs.',
      'Structural frameworks and building envelopes.',
      'Staircases, service areas and circulation spaces.',
      'External development and access infrastructure.',
    ],
  },
  {
    title: 'Large-Span Roofing and PEB Structures',
    items: [
      'Pre-engineered building (PEB) structures.',
      'Long-span structural roofing systems.',
      'Roof sheeting and associated components.',
      'Roof drainage and rainwater management coordination.',
      'Structural interface coordination.',
      'Building envelope and cladding packages.',
    ],
  },
  {
    title: 'MEP Construction',
    items: [
      'Electrical distribution and power systems.',
      'Sports hall lighting infrastructure.',
      'HVAC and mechanical ventilation.',
      'Plumbing and sanitary systems.',
      'Fire protection and life-safety coordination.',
      'Utility and building-services integration.',
    ],
  },
  {
    title: 'Interior and Finishing Works',
    items: [
      'Internal partitions and wall finishes.',
      'Changing rooms and locker facilities.',
      'Washrooms and shower facilities.',
      'Reception and administrative areas.',
      'Spectator circulation and support spaces.',
      'Flooring and finishing coordination.',
    ],
  },
];

const CONSIDERATIONS = [
  {
    number: '1',
    title: 'Clear-Span Structural Design',
    description:
      'The structural system must accommodate the required unobstructed playing area, roof spans, loads and architectural requirements.',
  },
  {
    number: '2',
    title: 'Roof and Weather Protection',
    description:
      'Roofing, drainage, waterproofing and building-envelope detailing are essential for protecting the indoor facility.',
  },
  {
    number: '3',
    title: 'Sports Lighting and Visibility',
    description:
      'Lighting layouts must consider the intended sporting activities, visibility, glare control and any applicable competition requirements.',
  },
  {
    number: '4',
    title: 'Ventilation and Thermal Comfort',
    description:
      'Mechanical ventilation and HVAC systems must be coordinated with occupancy, internal heat loads and building geometry.',
  },
  {
    number: '5',
    title: 'Sports Flooring Interfaces',
    description:
      'The base slab, floor preparation and finishing interfaces must align with the selected sports flooring system.',
  },
  {
    number: '6',
    title: 'Spectator Movement and Safety',
    description:
      'Galleries, circulation routes, exits, accessibility and life-safety systems must follow approved architectural and statutory requirements.',
  },
  {
    number: '7',
    title: 'Integrated Building Services',
    description:
      'Electrical, plumbing, HVAC, fire protection and other services require coordinated routing and installation.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Project Requirement Assessment',
    description:
      'Understand the proposed location, facility capacity, sports activities, built-up area and project objectives.',
  },
  {
    number: '02',
    title: 'Drawing and Technical Coordination',
    description:
      'Review architectural drawings, structural requirements, roofing details and MEP coordination requirements with the appointed consultants.',
  },
  {
    number: '03',
    title: 'Scope and Commercial Proposal',
    description:
      'Prepare the construction scope, quantity assessment and commercial proposal based on the available project documents.',
  },
  {
    number: '04',
    title: 'Civil and Structural Execution',
    description:
      'Execute the approved foundations, RCC works, structural systems, roofing and building-envelope packages.',
  },
  {
    number: '05',
    title: 'MEP and Interior Execution',
    description:
      'Coordinate electrical, HVAC, plumbing, fire protection, interior and finishing works.',
  },
  {
    number: '06',
    title: 'Inspection and Handover',
    description:
      'Complete the contracted works, coordinate inspections, address agreed observations and support handover documentation.',
  },
];

const FAQS = [
  {
    question: 'Does AARAA Infrastructure undertake indoor stadium construction in Chennai?',
    answer:
      'AARAA Infrastructure provides civil, structural, interior and MEP construction services that can be coordinated for indoor stadiums and sports facilities, subject to project requirements and the agreed contract scope.',
  },
  {
    question: 'What is included in indoor stadium construction?',
    answer:
      'Depending on the project, construction may include foundations, RCC structures, structural roofing, building-envelope works, electrical systems, HVAC, plumbing, fire protection, interiors and supporting facilities.',
  },
  {
    question: 'Can AARAA undertake large-span indoor sports hall construction?',
    answer:
      'AARAA can consider civil, structural and roofing packages for large-span indoor sports buildings, based on the approved structural design, technical specifications and project scope.',
  },
  {
    question: 'Does indoor stadium construction include PEB roofing?',
    answer:
      'PEB structures and associated roofing systems can form part of the construction package where appropriate to the design and structural requirements.',
  },
  {
    question: 'Can indoor stadiums include spectator galleries and changing rooms?',
    answer:
      'Yes. These facilities can be included in the building construction scope based on the approved architectural layout, structural design, occupancy requirements and statutory provisions.',
  },
  {
    question: 'Does AARAA provide MEP services for indoor stadiums?',
    answer:
      'MEP packages can include electrical distribution, lighting, HVAC, ventilation, plumbing, sanitary systems and fire protection coordination.',
  },
  {
    question: 'What information is required to request an indoor stadium construction quotation?',
    answer:
      'Share the project location, proposed built-up area, architectural and structural drawings, sports facility requirements, MEP specifications and expected project timeline. AARAA can review the available information and discuss the appropriate construction package.',
  },
];

const RELATED_SERVICES = [
  { label: 'Sports Complex Construction Contractors in Chennai', href: '/sports-complex-construction-chennai/' },
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Educational Construction Contractors in Chennai', href: '/educational-construction-chennai/' },
  { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Convention Centre Construction Contractors in Chennai', href: '/convention-centre-construction-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
];

export default function IndoorStadiumView() {
  const canonicalUrl = `${SITE_URL}/indoor-stadium-construction-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss an indoor stadium construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Indoor Stadium Construction Contractors in Chennai', item: canonicalUrl },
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
              <span>Indoor Stadium Construction Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">SPORTS INFRASTRUCTURE | CIVIL | STRUCTURAL | MEP</p>
            <h1>Indoor Stadium Construction Contractors in Chennai</h1>
            <p className="ip-hero-lead">
              Planning an indoor stadium, multi-purpose sports arena or covered sports facility? AARAA Infrastructure
              provides integrated civil, structural, interior and MEP construction solutions for indoor sports
              buildings and institutional infrastructure projects in Chennai and across Tamil Nadu.
            </p>
            <p className="ip-hero-lead">
              From foundations and structural frameworks to large-span roofing, electrical systems, ventilation,
              interiors and finishing works, we coordinate construction packages around the approved project design and
              technical specifications.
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
                  src="/image/blog/AARAA_Institutional_Images_16x9/indoor-stadium-construction-chennai.webp"
                  alt="indoor-stadium-construction-chennai"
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
              <p className="ip-eyebrow">INDOOR STADIUM SOLUTIONS</p>
              <h2>Indoor Stadium Construction Solutions in Chennai</h2>
            </div>
            <div className="ip-card">
              <p>
                Indoor stadiums require careful coordination between structural engineering, building services, sports
                functionality and spectator movement. Unlike conventional buildings, these facilities often require
                large unobstructed internal spaces, specialised roofing systems, suitable sports surfaces and
                integrated support facilities.
              </p>
              <p>
                AARAA Infrastructure supports indoor stadium construction through coordinated civil, structural, MEP and
                interior contracting packages. Our construction scope can be tailored to:
              </p>
              <ul className="ip-list">
                <li>Indoor stadiums and multi-purpose sports arenas.</li>
                <li>Covered sports halls and indoor courts.</li>
                <li>Institutional sports buildings.</li>
                <li>Training and competition facilities.</li>
                <li>Indoor basketball and volleyball venues.</li>
                <li>Badminton and table tennis facilities.</li>
                <li>Gymnastics and fitness halls.</li>
                <li>Spectator galleries and supporting facilities.</li>
              </ul>
              <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                All work is executed according to the approved drawings, technical specifications, statutory
                requirements and agreed contract scope.
              </p>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">VENUE CATEGORIES</p>
              <h2>Types of Indoor Stadium Projects</h2>
            </div>
            <div className="ip-grid-2">
              {STADIUM_TYPES.map((item) => (
                <div key={item.number} className="ip-card">
                  <h3>
                    {item.number}. {item.title}
                  </h3>
                  <p style={{ marginBottom: 0 }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">BUILDING PACKAGES</p>
              <h2>Indoor Stadium Construction Services</h2>
              <p>AARAA Infrastructure provides coordinated construction services across major building packages.</p>
            </div>
            <div className="ip-grid-2">
              {SERVICES.map((service) => (
                <div key={service.title} className="ip-card">
                  <h3>{service.title}</h3>
                  <ul className="ip-list">
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="ip-card" style={{ marginTop: '1.5rem' }}>
              <h3>Specialist Sports Facility Coordination</h3>
              <p>Where required, the construction scope can coordinate with specialist agencies for:</p>
              <ul className="ip-list">
                <li>Sports flooring and playing surfaces.</li>
                <li>Acoustic treatment.</li>
                <li>Scoreboards and display systems.</li>
                <li>Public-address and audio-visual systems.</li>
                <li>Sports equipment and installations.</li>
                <li>Competition lighting and specialised venue systems.</li>
              </ul>
              <p style={{ marginTop: '0.75rem', marginBottom: 0 }}>
                Specialist systems must follow the sport-specific technical requirements and approved design.
              </p>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">ENGINEERING &amp; DESIGN</p>
              <h2>Critical Construction Considerations for Indoor Stadiums</h2>
              <p>
                An indoor stadium is a coordinated building system, not simply a covered sports hall. The following
                considerations influence construction planning and execution.
              </p>
            </div>
            <div className="ip-grid-2">
              {CONSIDERATIONS.map((item) => (
                <div key={item.number} className="ip-card">
                  <h3>
                    {item.number}. {item.title}
                  </h3>
                  <p style={{ marginBottom: 0 }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">EXECUTION PROCESS</p>
              <h2>Indoor Stadium Construction Process</h2>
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

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-grid-2">
              <div className="ip-card">
                <p className="ip-eyebrow">WHY CHOOSE AARAA INFRASTRUCTURE?</p>
                <h2>Integrated EPC Contracting Since 2012</h2>
                <p>
                  AARAA Infrastructure is an EPC turnkey civil, interior and MEP contracting company established in
                  2012, delivering construction and infrastructure solutions across Tamil Nadu and other parts of
                  India.
                </p>
                <ul className="ip-list">
                  <li>
                    <strong>Civil and structural expertise:</strong> Construction of building structures and associated
                    infrastructure.
                  </li>
                  <li>
                    <strong>PEB and roofing coordination:</strong> Structural roofing and large-span building packages.
                  </li>
                  <li>
                    <strong>Integrated MEP services:</strong> Electrical, mechanical, plumbing and fire-protection
                    coordination.
                  </li>
                  <li>
                    <strong>Interior contracting:</strong> Supporting facilities, finishes and internal spaces.
                  </li>
                  <li>
                    <strong>Project execution coordination:</strong> Site planning, work sequencing, quality checks and
                    progress monitoring.
                  </li>
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">SERVICE LOCATIONS</p>
                <h2>Indoor Stadium Construction Across Chennai and Tamil Nadu</h2>
                <p>
                  AARAA Infrastructure considers indoor stadium and sports facility construction opportunities across
                  Chennai and surrounding development corridors:
                </p>
                <ul className="ip-list">
                  <li>Guindy and central Chennai.</li>
                  <li>OMR and the IT corridor.</li>
                  <li>Tambaram and southern Chennai.</li>
                  <li>Ambattur and western Chennai.</li>
                  <li>Vyasarpadi and northern Chennai.</li>
                  <li>Sriperumbudur and surrounding growth areas.</li>
                  <li>Oragadam and the industrial corridor.</li>
                  <li>Chengalpattu and nearby institutional locations.</li>
                </ul>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  We also consider suitable projects across Tamil Nadu based on location, technical scope and
                  commercial requirements.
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

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Indoor Stadium Construction FAQs</h2>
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

        <section id="enquiry" className="ip-section">
          <div className="ip-wrap">
            <div className="ip-enquiry-grid">
              <div>
                <p className="ip-eyebrow">PLAN YOUR INDOOR STADIUM PROJECT WITH AARAA</p>
                <h2>Request an Indoor Stadium Construction Proposal</h2>
                <p>
                  Developing an indoor stadium, multi-purpose arena, covered sports hall or institutional sports
                  building in Chennai? Connect with AARAA Infrastructure to discuss your project requirements and
                  receive a construction proposal based on the approved scope.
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
                    Discuss Your Project with AARAA
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Indoor Stadium Enquiry</h3>
                <IndoorStadiumForm />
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
            <Link href="/sports-complex-construction-chennai/">Sports Complexes</Link>
            <Link href="/convention-centre-construction-chennai/">Convention Centres</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
