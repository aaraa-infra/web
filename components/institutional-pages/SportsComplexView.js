import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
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
