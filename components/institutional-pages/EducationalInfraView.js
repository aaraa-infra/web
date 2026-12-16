import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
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
