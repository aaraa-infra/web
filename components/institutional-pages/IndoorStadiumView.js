import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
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
