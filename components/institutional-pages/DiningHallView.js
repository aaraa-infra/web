import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import DiningHallForm from '@/components/institutional-pages/DiningHallForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    number: '1',
    title: 'School Dining Hall Construction',
    description:
      'Dining halls and cafeteria facilities for schools, residential schools and educational campuses, with organised serving areas, seating arrangements and supporting infrastructure.',
  },
  {
    number: '2',
    title: 'College and University Dining Halls',
    description:
      'Large-capacity dining facilities for colleges, universities and academic campuses, including dining spaces, food service counters and kitchen support areas.',
  },
  {
    number: '3',
    title: 'Hostel Mess and Dining Facilities',
    description:
      "Dining halls and mess facilities for boys' hostels, girls' hostels, university accommodation and institutional residential buildings.",
  },
  {
    number: '4',
    title: 'Institutional Cafeteria Construction',
    description:
      'Cafeterias and canteen facilities for hospitals, corporate offices, training centres and large institutional campuses.',
  },
  {
    number: '5',
    title: 'Commercial Kitchen Infrastructure',
    description:
      'Civil and MEP provisions for institutional kitchens, including plumbing, drainage, electrical systems, ventilation and coordination with kitchen equipment requirements.',
  },
  {
    number: '6',
    title: 'Dining Hall Renovation and Expansion',
    description:
      'Upgrading existing dining halls through civil modifications, flooring, interiors, electrical improvements, plumbing upgrades and additional dining capacity.',
  },
];

const SCOPE_ITEMS = [
  'Civil and structural construction',
  'Dining hall building development',
  'Kitchen and food preparation area construction',
  'Flooring, wall finishes and interior fit-outs',
  'Electrical distribution and lighting',
  'Plumbing, drainage and water supply',
  'Kitchen ventilation and exhaust coordination',
  'HVAC and mechanical services',
  'Dining counters and service-area fit-outs',
  'Renovation, expansion and facility upgrades',
];

const PLANNING_CONSIDERATIONS = [
  'Dining capacity and peak-hour occupant movement',
  'Separate food preparation, serving and dining zones',
  'Efficient kitchen-to-dining circulation',
  'Hygienic and easy-to-maintain finishes',
  'Adequate water supply and drainage',
  'Kitchen ventilation and exhaust provisions',
  'Electrical load and equipment requirements',
  'Fire and life-safety coordination',
  'Accessible circulation and suitable wash facilities',
  'Waste handling and service access',
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Requirement Assessment',
    description: "Understand the institution's dining capacity, site conditions, operational requirements and proposed project scope.",
  },
  {
    number: '02',
    title: 'Planning and Coordination',
    description: 'Coordinate architectural, structural, kitchen, electrical, plumbing and mechanical requirements.',
  },
  {
    number: '03',
    title: 'Civil and Structural Execution',
    description: 'Execute the approved building construction, structural works and associated civil packages.',
  },
  {
    number: '04',
    title: 'Interior and MEP Works',
    description: 'Coordinate flooring, finishes, lighting, plumbing, drainage, ventilation and other building services.',
  },
  {
    number: '05',
    title: 'Quality Checks and Handover',
    description: 'Review completed works against approved drawings, specifications and agreed project requirements.',
  },
];

const FAQS = [
  {
    question: 'Does AARAA Infrastructure undertake institutional dining hall construction in Chennai?',
    answer:
      "AARAA Infrastructure offers civil, interior and MEP construction capabilities for institutional dining facilities. The project scope is assessed based on the client's requirements.",
  },
  {
    question: 'Can you construct dining halls for colleges and universities?',
    answer:
      'Yes. We can assess construction requirements for college cafeterias, university dining halls, student mess facilities and supporting kitchen areas.',
  },
  {
    question: 'Do you undertake hostel mess and dining hall projects?',
    answer:
      'We undertake relevant civil, interior and MEP construction packages for hostel dining and mess facilities, subject to project scope.',
  },
  {
    question: 'Can kitchen infrastructure and MEP works be included?',
    answer:
      'Yes. Electrical, plumbing, drainage, ventilation and related MEP coordination can be included in the agreed construction package.',
  },
  {
    question: 'Do you undertake renovation of existing institutional cafeterias?',
    answer:
      'Yes. Renovation and expansion enquiries can include civil modifications, interior upgrades and building services improvements.',
  },
  {
    question: 'How can an institution request a project quotation?',
    answer:
      'Share the project location, approximate area, dining capacity, drawings and expected scope. Our team can review the requirements and discuss the next steps.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Contractors in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Educational Construction in Chennai', href: '/educational-construction-chennai/' },
  { label: 'Educational Hostel Construction in Chennai', href: '/educational-hostel-construction-chennai/' },
  { label: 'Hostel Building Contractors in Chennai', href: '/hostel-building-contractors-chennai/' },
  { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
  { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
];

export default function DiningHallView() {
  const canonicalUrl = `${SITE_URL}/institutional-dining-hall-construction-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss an institutional dining hall construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Institutional Dining Hall Construction Contractors in Chennai', item: canonicalUrl },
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
              <span>Institutional Dining Hall Construction Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">INSTITUTIONAL DINING &amp; CAFETERIA INFRASTRUCTURE</p>
            <h1>Institutional Dining Hall Construction Contractors in Chennai</h1>
            <p className="ip-hero-lead">
              AARAA Infrastructure delivers institutional dining hall construction and turnkey dining facility
              development for educational institutions, universities, hostels, hospitals and corporate campuses across
              Chennai and Tamil Nadu.
            </p>
            <p className="ip-hero-lead">
              From structural and civil construction to kitchen infrastructure, dining interiors, electrical, plumbing,
              ventilation and MEP coordination, we support the development of functional, hygienic and efficiently
              planned institutional dining environments.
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
                Contact Us on WhatsApp
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/institutional-dining-hall-construction-chennai.webp"
                  alt="institutional-dining-hall-construction-chennai"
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
              <p className="ip-eyebrow">INSTITUTIONAL DINING HALL CONSTRUCTION SERVICES</p>
              <h2>Civil, Interior and MEP Packages for Dining Facilities</h2>
              <p>
                Institutional dining facilities require careful planning to accommodate food preparation, serving
                operations, dining circulation, hygiene requirements and daily occupant movement.
              </p>
            </div>
            <div className="ip-grid-2">
              {SERVICES.map((service) => (
                <div key={service.number} className="ip-card">
                  <h3>
                    {service.number}. {service.title}
                  </h3>
                  <p style={{ marginBottom: 0 }}>{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-grid-2">
              <div className="ip-card">
                <p className="ip-eyebrow">OUR CONSTRUCTION AND EXECUTION SCOPE</p>
                <h2>Integrated Dining &amp; Kitchen Infrastructure</h2>
                <ul className="ip-list">
                  {SCOPE_ITEMS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  Specialist kitchen equipment, fire protection, food-service systems and statutory compliance
                  requirements are coordinated with the relevant consultants, vendors and approved project
                  specifications.
                </p>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">KEY PLANNING CONSIDERATIONS</p>
                <h2>Designing for Operational Efficiency &amp; Hygiene</h2>
                <p>An institutional dining hall must support efficient operations as well as comfortable dining.</p>
                <ul className="ip-list">
                  {PLANNING_CONSIDERATIONS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  The final design and construction scope should be based on the institution&apos;s operational
                  requirements, applicable regulations and approved consultant drawings.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">OUR PROJECT EXECUTION APPROACH</p>
              <h2>From Requirement Assessment to Handover</h2>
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
                <p className="ip-eyebrow">WHY CHOOSE AARAA INFRASTRUCTURE?</p>
                <h2>Chennai-Based EPC Partner</h2>
                <p>
                  AARAA Infrastructure is a Chennai-based EPC contractor delivering civil, interior and MEP
                  construction solutions for institutional and commercial developments.
                </p>
                <ul className="ip-list">
                  <li>Civil, interior and MEP execution capabilities</li>
                  <li>Institutional and commercial construction focus</li>
                  <li>Coordinated project execution</li>
                  <li>Renovation and expansion capabilities</li>
                  <li>Chennai-based project coordination</li>
                  <li>Project-specific planning and execution</li>
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">INSTITUTIONAL CONSTRUCTION COVERAGE</p>
                <h2>Serving Chennai &amp; Surrounding Corridors</h2>
                <p>We support institutional construction enquiries across Chennai and surrounding development corridors:</p>
                <ul className="ip-list">
                  <li>Guindy and Chennai city</li>
                  <li>Tambaram and Chromepet</li>
                  <li>OMR and Sholinganallur</li>
                  <li>Perungudi and Thoraipakkam</li>
                  <li>Ambattur and Avadi</li>
                  <li>Sriperumbudur and Oragadam</li>
                  <li>Chengalpattu and nearby educational corridors</li>
                </ul>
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
              <h2>Institutional Dining Hall Construction FAQs</h2>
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
                <p className="ip-eyebrow">ENQUIRE ABOUT YOUR INSTITUTIONAL DINING HALL PROJECT</p>
                <h2>Discuss Your Dining Facility Project</h2>
                <p>
                  Planning a new institutional dining hall, college cafeteria, school dining facility or hostel mess
                  facility in Chennai? Contact AARAA Infrastructure to discuss your construction, interior and MEP
                  requirements.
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
                <h3>Request a Consultation</h3>
                <DiningHallForm />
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
            <Link href="/hostel-building-contractors-chennai/">Hostel Buildings</Link>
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
