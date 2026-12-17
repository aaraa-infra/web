import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import SportsComplexForm from '@/components/institutional-pages/SportsComplexForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const FACILITY_TYPES = [
  {
    number: '1',
    title: 'Indoor Sports Complex Construction',
    description:
      'Construction of indoor sports buildings and multi-purpose facilities designed for activities such as badminton, basketball, volleyball, table tennis and indoor training.',
  },
  {
    number: '2',
    title: 'Multi-Purpose Sports Hall Construction',
    description:
      'Civil and structural construction for flexible sports halls, training spaces and multi-use activity buildings.',
  },
  {
    number: '3',
    title: 'School and College Sports Facilities',
    description:
      'Sports infrastructure for schools, engineering colleges, universities, polytechnic institutions and educational campuses.',
  },
  {
    number: '4',
    title: 'Sports Academy and Training Centre Construction',
    description:
      'Construction of dedicated training facilities with practice areas, athlete support spaces, fitness rooms and administrative facilities.',
  },
  {
    number: '5',
    title: 'Gymnasium and Fitness Centre Construction',
    description:
      'Construction and fit-out coordination for gymnasiums, fitness halls, exercise areas and indoor training facilities.',
  },
  {
    number: '6',
    title: 'Outdoor Sports Infrastructure',
    description:
      'Civil construction and associated infrastructure for outdoor courts, recreational areas, sports grounds and supporting facilities, subject to the project design and technical specifications.',
  },
  {
    number: '7',
    title: 'Stadium and Spectator Facility Construction',
    description:
      'Construction-related civil, structural and building-services packages for sports venues, spectator facilities and associated infrastructure.',
  },
];

const SERVICES = [
  {
    title: 'Civil and Structural Construction',
    items: [
      'Site preparation and civil works.',
      'Foundations and reinforced concrete structures.',
      'Columns, beams, slabs and structural frameworks.',
      'Indoor sports hall construction.',
      'External development and access areas.',
    ],
  },
  {
    title: 'Structural Roofing and PEB Works',
    items: [
      'Large-span roofing systems.',
      'Pre-engineered building (PEB) structures.',
      'Roof sheeting and associated building components.',
      'Structural coordination for indoor sports facilities.',
    ],
  },
  {
    title: 'MEP Services',
    items: [
      'Electrical distribution and lighting infrastructure.',
      'Indoor ventilation and HVAC coordination.',
      'Plumbing and sanitary systems.',
      'Fire protection and safety-system coordination.',
      'Utility and building-services integration.',
    ],
  },
  {
    title: 'Interior and Finishing Works',
    items: [
      'Sports facility interiors.',
      'Changing rooms and locker facilities.',
      'Washrooms and administrative spaces.',
      'Flooring and finishing coordination.',
      'Reception and common areas.',
    ],
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Project Brief and Requirement Assessment',
    description:
      'Understand the proposed sports facility, location, building requirements, intended activities and project scope.',
  },
  {
    number: '02',
    title: 'Drawing and Technical Coordination',
    description:
      'Coordinate with the appointed architects, structural consultants and specialist designers on drawings, specifications and construction interfaces.',
  },
  {
    number: '03',
    title: 'Scope and Commercial Proposal',
    description:
      'Prepare a project-specific construction scope, quantity assessment and commercial proposal based on available information.',
  },
  {
    number: '04',
    title: 'Construction and Site Execution',
    description: 'Execute the approved civil, structural, roofing, MEP and interior work packages.',
  },
  {
    number: '05',
    title: 'Quality Checks and Coordination',
    description:
      'Monitor work quality, construction progress, material coordination and relevant inspection requirements.',
  },
  {
    number: '06',
    title: 'Completion and Handover',
    description: 'Complete the contracted scope, address agreed observations and coordinate handover documentation.',
  },
];

const FAQS = [
  {
    question: 'Does AARAA Infrastructure undertake sports complex construction in Chennai?',
    answer:
      'AARAA Infrastructure provides civil, structural, interior and MEP construction services that can be coordinated for sports complexes and institutional sports facilities, subject to project requirements and agreed scope.',
  },
  {
    question: 'What types of sports facilities can be included in a sports complex?',
    answer:
      'A sports complex may include indoor courts, multi-purpose halls, gymnasiums, training spaces, outdoor courts, spectator areas, changing rooms, washrooms and administrative facilities.',
  },
  {
    question: 'Can AARAA undertake indoor sports hall construction?',
    answer:
      'Yes. Indoor sports hall construction can involve civil and structural works, roofing systems, electrical infrastructure, ventilation, interiors and other approved building-service packages.',
  },
  {
    question: 'Does sports complex construction include MEP works?',
    answer:
      'MEP scope may include electrical distribution, lighting, HVAC, ventilation, plumbing, sanitary systems and fire protection coordination, depending on the approved design and contract.',
  },
  {
    question: 'Can AARAA undertake sports facilities for schools and colleges?',
    answer:
      'AARAA can consider construction packages for educational sports facilities, including indoor activity buildings, sports halls and supporting campus infrastructure.',
  },
  {
    question: 'Does AARAA provide turnkey sports complex construction?',
    answer:
      'Turnkey execution can be considered where the project scope, design responsibility, specialist packages, technical specifications and commercial terms are clearly defined and agreed.',
  },
  {
    question: 'How can I request a sports complex construction quotation?',
    answer:
      "Share the project location, proposed built-up area, drawings, facility requirements and expected project timeline. AARAA's team can review the information and discuss the appropriate construction scope.",
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Educational Construction Contractors in Chennai', href: '/educational-construction-chennai/' },
  { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
  { label: 'Convention Centre Construction Contractors in Chennai', href: '/convention-centre-construction-chennai/' },
];

export default function SportsComplexView() {
  const canonicalUrl = `${SITE_URL}/sports-complex-construction-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a sports complex construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Sports Complex Construction Contractors in Chennai', item: canonicalUrl },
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
              <span>Sports Complex Construction Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">SPORTS &amp; INSTITUTIONAL INFRASTRUCTURE</p>
            <h1>Sports Complex Construction Contractors in Chennai</h1>
            <p className="ip-hero-lead">
              Building modern sports infrastructure requires coordinated civil engineering, structural systems,
              functional layouts and reliable building services. AARAA Infrastructure delivers construction solutions
              for sports complexes, indoor sports facilities, institutional playgrounds, training centres and
              multi-purpose sports buildings in Chennai and across Tamil Nadu.
            </p>
            <p className="ip-hero-lead">
              From structural construction and roofing to electrical, plumbing, MEP and interior works, we support
              integrated project execution based on the facility requirements and approved project specifications.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Request a Construction Consultation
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
                  src="/image/blog/AARAA_Institutional_Images_16x9/sports-complex-construction-chennai.webp"
                  alt="sports-complex-construction-chennai"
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
              <p className="ip-eyebrow">SPORTS INFRASTRUCTURE SOLUTIONS</p>
              <h2>Sports Complex Construction Solutions in Chennai</h2>
            </div>
            <div className="ip-card">
              <p>
                Sports infrastructure is an important part of educational campuses, residential developments, sports
                academies, clubs and public recreation facilities. A well-planned sports complex must accommodate the
                intended sporting activities, athlete movement, spectator requirements, safety provisions and supporting
                facilities.
              </p>
              <p>
                AARAA Infrastructure provides civil, structural, interior and MEP construction solutions for sports
                infrastructure projects in Chennai. Our construction approach considers:
              </p>
              <ul className="ip-list">
                <li>Functional space planning and coordination with the project design team.</li>
                <li>Structural requirements for indoor halls and large-span spaces.</li>
                <li>Flooring and surface requirements for different sporting activities.</li>
                <li>Lighting, ventilation and electrical infrastructure.</li>
                <li>Changing rooms, washrooms and supporting facilities.</li>
                <li>Fire safety and other applicable building provisions.</li>
                <li>Construction quality, coordination and project delivery.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">FACILITY CATEGORIES</p>
              <h2>Types of Sports Facilities We Support</h2>
            </div>
            <div className="ip-grid-2">
              {FACILITY_TYPES.map((item) => (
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
              <p className="ip-eyebrow">WORK PACKAGES</p>
              <h2>Sports Complex Construction Services</h2>
              <p>AARAA Infrastructure offers coordinated construction packages across the following work categories.</p>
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
            <p style={{ marginTop: '1.25rem', color: '#555962' }}>
              Specialist sports flooring, acoustic treatment, competition-standard equipment, swimming-pool systems and
              sport-specific installations should be designed, specified and executed with appropriately qualified
              specialist agencies wherever required.
            </p>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">EXECUTION PROCESS</p>
              <h2>Our Sports Complex Construction Process</h2>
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
                <p className="ip-eyebrow">WHY CHOOSE AARAA INFRASTRUCTURE?</p>
                <h2>Integrated EPC Execution Since 2012</h2>
                <p>
                  AARAA Infrastructure is an EPC turnkey civil, interior and MEP contracting company established in
                  2012, supporting construction and infrastructure projects across Tamil Nadu and other parts of India.
                </p>
                <ul className="ip-list">
                  <li>
                    <strong>Integrated construction scope:</strong> Civil, structural, interior and MEP coordination.
                  </li>
                  <li>
                    <strong>Turnkey project approach:</strong> Construction packages aligned with approved drawings and
                    specifications.
                  </li>
                  <li>
                    <strong>Institutional project understanding:</strong> Solutions for educational and multi-purpose
                    facilities.
                  </li>
                  <li>
                    <strong>Construction coordination:</strong> Interface management between civil, structural and
                    building-services works.
                  </li>
                  <li>
                    <strong>Project-focused execution:</strong> Planning, site coordination, quality checks and progress
                    monitoring.
                  </li>
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">SERVICE LOCATIONS</p>
                <h2>Sports Infrastructure Construction Across Chennai and Tamil Nadu</h2>
                <p>
                  AARAA Infrastructure considers project requirements across Chennai and surrounding development
                  corridors, including:
                </p>
                <ul className="ip-list">
                  <li>Guindy and the Chennai industrial and institutional belt.</li>
                  <li>OMR and the IT corridor.</li>
                  <li>Tambaram and the southern Chennai growth corridor.</li>
                  <li>Ambattur and the western Chennai region.</li>
                  <li>Sriperumbudur and surrounding development areas.</li>
                  <li>Oragadam and the industrial growth corridor.</li>
                  <li>Chengalpattu and nearby institutional developments.</li>
                </ul>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  We also consider suitable construction opportunities across Tamil Nadu based on project location,
                  scope and commercial requirements.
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
              <p className="ip-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Sports Complex Construction FAQs</h2>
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
                <p className="ip-eyebrow">PLAN YOUR SPORTS INFRASTRUCTURE PROJECT WITH AARAA</p>
                <h2>Enquire About Your Sports Complex Project</h2>
                <p>
                  Planning an indoor sports complex, educational sports facility, multi-purpose sports hall or training
                  centre in Chennai? Connect with AARAA Infrastructure to discuss your construction requirements and
                  receive a project-specific proposal.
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
                    Chat with Our Construction Team
                  </a>
                </div>
              </div>
              <div>
                <h3>Request a Sports Complex Construction Proposal</h3>
                <SportsComplexForm />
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
            <Link href="/institutional-epc-contractors-chennai/">Institutional EPC</Link>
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
