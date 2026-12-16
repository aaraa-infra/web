import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import NursingCollegeForm from '@/components/institutional-pages/NursingCollegeForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const PROJECT_TYPES = [
  {
    number: '1',
    title: 'B.Sc Nursing College Construction',
    description:
      'Academic buildings and educational infrastructure for Bachelor of Science in Nursing institutions, including classrooms, laboratories, faculty rooms and student facilities.',
  },
  {
    number: '2',
    title: 'General Nursing and Midwifery Training Infrastructure',
    description:
      'Construction and fit-out packages for nursing education and training institutions requiring academic spaces, practical training facilities and administrative infrastructure.',
  },
  {
    number: '3',
    title: 'Post Basic Nursing College Infrastructure',
    description:
      'Academic and training facilities for institutions providing post-basic nursing education, including classrooms, laboratories, libraries and associated support areas.',
  },
  {
    number: '4',
    title: 'M.Sc Nursing College Infrastructure',
    description:
      'Specialised academic facilities for postgraduate nursing education, including seminar rooms, specialty classrooms, research facilities and practical learning spaces.',
  },
  {
    number: '5',
    title: 'Nursing Skill and Simulation Centres',
    description:
      'Construction and interior fit-out for practical training and simulation environments, with coordination for teaching equipment, training manikins, utility connections and instructional technology.',
  },
  {
    number: '6',
    title: 'Nursing College Campus Development',
    description:
      'Integrated development of academic buildings, laboratories, libraries, hostels, dining halls, administrative blocks and supporting campus infrastructure.',
  },
  {
    number: '7',
    title: 'Nursing College Renovation and Expansion',
    description:
      'Modernisation, refurbishment, additional academic blocks, laboratory upgrades and infrastructure expansion for existing nursing institutions.',
  },
];

const SERVICES = [
  {
    code: 'A',
    title: 'Academic Block Construction',
    items: [
      'Nursing college academic buildings',
      'General and specialty classrooms',
      'Lecture halls and seminar rooms',
      'Faculty and administrative rooms',
      'Examination halls',
      'Student common areas, corridors and staircases',
      'Library and reading facilities',
    ],
  },
  {
    code: 'B',
    title: 'Nursing Laboratory Construction',
    items: [
      'Nursing foundation laboratory',
      'Maternal and child health nursing laboratory',
      'Community health nursing laboratory',
      'Medical-surgical nursing laboratory',
      'Mental health nursing laboratory',
      'Nutrition laboratory',
      'Computer, digital learning and skill/simulation laboratories',
    ],
  },
  {
    code: 'C',
    title: 'Laboratory Interior Fit-Out',
    items: [
      'Flooring, wall finishes, workstations and counters',
      'Storage and cabinetry coordination',
      'Electrical distribution, lighting, plumbing and drainage provisions',
      'Equipment utility, HVAC, ventilation, safety and accessibility coordination',
    ],
  },
  {
    code: 'D',
    title: 'Student Hostel and Campus Facilities',
    items: [
      "Boys' and girls' hostel buildings",
      'Student accommodation rooms and warden/administration areas',
      'Dining halls, kitchen facilities, common rooms and recreation areas',
      'Washrooms, utility areas, campus circulation and external development',
    ],
  },
  {
    code: 'E',
    title: 'Civil and Structural Construction',
    items: [
      'Foundation, structural works and RCC building construction',
      'Masonry, partition works, plastering and waterproofing',
      'Flooring, finishing, roofing and terrace works',
      'External infrastructure, building renovation and extensions',
    ],
  },
  {
    code: 'F',
    title: 'MEP and Building Services',
    items: [
      'Electrical distribution, lighting, plumbing and water supply',
      'Drainage, sanitation, HVAC and ventilation systems',
      'Fire detection, firefighting, data/communication infrastructure and lifts',
      'Electrical and mechanical service rooms',
    ],
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Project Requirement Discussion',
    description: 'Understand the proposed nursing institution, campus location, academic facilities, project area and expected scope.',
  },
  {
    number: '02',
    title: 'Drawing and BOQ Review',
    description: 'Review architectural, structural, interior and MEP drawings, specifications and project documentation.',
  },
  {
    number: '03',
    title: 'Technical and Commercial Proposal',
    description: 'Prepare a project-specific construction proposal based on scope, quantities, specifications and execution requirements.',
  },
  {
    number: '04',
    title: 'Execution Planning',
    description: 'Coordinate procurement, construction sequencing, manpower, site logistics and specialist requirements.',
  },
  {
    number: '05',
    title: 'Construction and Fit-Out',
    description: 'Execute the agreed civil, structural, interior and MEP work packages.',
  },
  {
    number: '06',
    title: 'Inspection and Handover',
    description: 'Complete applicable quality checks, inspections, documentation and handover activities within the contractual scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Educational Construction Company in Chennai', href: '/educational-construction-chennai/' },
  { label: 'Educational Infrastructure Contractors in Chennai', href: '/educational-infrastructure-contractors-chennai/' },
  { label: 'College Building Construction in Chennai', href: '/college-building-construction-chennai/' },
  { label: 'Polytechnic College Construction in Chennai', href: '/polytechnic-college-construction-chennai/' },
  { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
  { label: 'Educational Hostel Construction in Chennai', href: '/educational-hostel-construction-chennai/' },
  { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Hospital Construction Company in Chennai', href: '/hospital-construction-company-chennai/' },
  { label: 'Healthcare Infrastructure Contractors in Chennai', href: '/healthcare-infrastructure-contractors-chennai/' },
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
];

const FAQS = [
  {
    question: 'Which company undertakes nursing college construction in Chennai?',
    answer:
      'AARAA Infrastructure is a Chennai-based civil, interior and MEP contracting company offering construction and infrastructure execution packages for nursing colleges and educational institutions.',
  },
  {
    question: 'Does AARAA undertake turnkey nursing college construction?',
    answer:
      'AARAA can undertake coordinated civil, interior and MEP construction packages based on the agreed project scope, drawings, specifications and contractual requirements.',
  },
  {
    question: 'What facilities can be included in nursing college construction?',
    answer:
      'Facilities may include academic blocks, classrooms, nursing foundation laboratories, maternal and child health labs, community health labs, skill labs, libraries, examination halls, faculty rooms, hostels and dining facilities.',
  },
  {
    question: 'Does AARAA undertake nursing laboratory construction?',
    answer:
      'Yes. AARAA welcomes enquiries for nursing laboratory civil works, interior fit-outs, flooring, workstations, electrical, plumbing, ventilation and associated infrastructure packages.',
  },
  {
    question: 'Can AARAA construct a nursing college hostel?',
    answer:
      'Yes. Student accommodation and supporting hostel facilities can be included in the construction scope, depending on project requirements.',
  },
  {
    question: 'Does AARAA undertake renovation of existing nursing colleges?',
    answer:
      'Yes. Enquiries are welcome for classroom upgrades, laboratory modernisation, interior refurbishment, MEP upgrades and additional building works.',
  },
  {
    question: 'Can AARAA coordinate nursing laboratory equipment requirements?',
    answer:
      'AARAA can coordinate construction provisions and service interfaces based on equipment layouts and specifications supplied by the institution and its appointed specialists. Specialist equipment supply and commissioning must be separately defined in the project scope.',
  },
  {
    question: 'What documents are required to obtain a nursing college construction quotation?',
    answer:
      'Useful documents include the project location, proposed built-up area, architectural drawings, structural drawings, MEP drawings, BOQ, technical specifications and expected completion timeline.',
  },
  {
    question: 'Does nursing college construction require specific approvals?',
    answer:
      'Yes. The applicable building permissions, fire and life-safety requirements, accessibility provisions, institutional requirements and nursing education regulatory standards depend on the project and institution. The client and appointed consultants should establish the required approval pathway before execution.',
  },
];

export default function NursingCollegeView() {
  const canonicalUrl = `${SITE_URL}/nursing-college-construction-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a nursing college construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Nursing College Construction Company in Chennai', item: canonicalUrl },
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
              <h2>Nursing College Construction FAQs</h2>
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
                <p className="ip-eyebrow">FINAL CALL TO ACTION</p>
                <h2>Planning a New Nursing College or Expanding Your Existing Campus?</h2>
                <p>
                  Build your nursing education infrastructure with an integrated construction execution partner. AARAA
                  Infrastructure welcomes enquiries for academic blocks, nursing laboratories, skill labs, hostels,
                  interiors, MEP and complete campus construction packages.
                </p>
                <div className="ip-contact-box">
                  <p>
                    <strong>AARAA Infrastructure Pvt. Ltd.</strong>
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
                    Discuss Your Nursing College Project
                  </a>
                </div>
              </div>
              <div>
                <h3>Request a Project Consultation</h3>
                <NursingCollegeForm />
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
            <Link href="/college-building-construction-chennai/">College Construction</Link>
            <Link href="/medical-college-construction-chennai/">Medical Colleges</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
