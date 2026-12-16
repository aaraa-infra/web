import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import TrainingCentreForm from '@/components/institutional-pages/TrainingCentreForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    number: '01',
    title: 'Industrial Training Centre Construction',
    description:
      'Construction of facilities for technical instruction, practical demonstrations, workforce development and industrial skill training.',
  },
  {
    number: '02',
    title: 'Vocational Training Institute Construction',
    description:
      'Building classrooms, practical learning areas, instructor rooms, administration facilities and supporting infrastructure for vocational education.',
  },
  {
    number: '03',
    title: 'Technical Training Centre Construction',
    description:
      'Construction of technical classrooms, engineering laboratories, demonstration rooms, computer labs and specialised training spaces.',
  },
  {
    number: '04',
    title: 'Corporate Training Facility Construction',
    description:
      'Development of corporate learning centres, employee training buildings, conference rooms, discussion spaces and professional development facilities.',
  },
  {
    number: '05',
    title: 'Workshop and Practical Training Infrastructure',
    description:
      'Civil and structural works for practical training areas, fabrication workshops, technical demonstration spaces and equipment installation zones, based on project requirements.',
  },
  {
    number: '06',
    title: 'Training Centre Interior Fit-Out',
    description:
      'Interior works for classrooms, training rooms, reception areas, offices, meeting rooms, staff facilities and common areas.',
  },
  {
    number: '07',
    title: 'Electrical and MEP Infrastructure',
    description:
      'Integrated electrical, lighting, plumbing, ventilation, air-conditioning and other building services according to the approved design and technical specifications.',
  },
  {
    number: '08',
    title: 'Training Facility Renovation and Expansion',
    description:
      'Upgrading existing facilities, modernising classrooms, expanding practical training areas and improving building infrastructure.',
  },
];

const KEY_FACILITIES = [
  'Theory classrooms and lecture rooms',
  'Computer and digital learning laboratories',
  'Engineering and technical laboratories',
  'Industrial demonstration workshops',
  'Practical training and simulation rooms',
  'Conference and seminar halls',
  'Faculty and instructor rooms',
  'Administration and reception areas',
  'Library and resource centres',
  'Canteen and dining facilities',
  'Washrooms and changing facilities',
  'Student and trainee common areas',
  'Parking and external development works',
];

const CONSIDERATIONS = [
  {
    title: 'Practical Space Planning',
    description:
      'Separate theory classrooms, workshops, laboratories and administrative areas according to their operational requirements.',
  },
  {
    title: 'Equipment and Utility Coordination',
    description:
      'Plan electrical loads, power distribution, data connectivity, ventilation and utility provisions for training equipment.',
  },
  {
    title: 'Safety and Accessibility',
    description:
      'Coordinate circulation, emergency exits, fire and life-safety provisions and accessibility requirements with qualified design professionals and applicable approvals.',
  },
  {
    title: 'Durable Building Materials',
    description:
      'Select suitable flooring, finishes, doors and surfaces based on expected occupancy and the intended use of each space.',
  },
  {
    title: 'Comfortable Learning Environment',
    description:
      'Consider lighting, acoustics, ventilation and thermal comfort in classrooms, lecture halls and training rooms.',
  },
  {
    title: 'Future Expansion',
    description:
      'Allow for potential additional classrooms, laboratories, workshops and supporting facilities where the site and project design permit.',
  },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Requirement Assessment',
    description: 'Understand the proposed training programme, facility type, site conditions, capacity and construction requirements.',
  },
  {
    number: '02',
    title: 'Scope and Technical Coordination',
    description: 'Coordinate architectural, structural, civil, interior and MEP requirements with the project consultants and client team.',
  },
  {
    number: '03',
    title: 'Construction Planning',
    description: 'Establish execution methodology, procurement requirements, work schedules and project coordination procedures.',
  },
  {
    number: '04',
    title: 'Civil and Structural Execution',
    description: 'Execute approved building construction, structural works, masonry, plastering and associated civil activities.',
  },
  {
    number: '05',
    title: 'MEP and Interior Works',
    description: 'Coordinate electrical, plumbing, HVAC, lighting, interior fit-outs and supporting building services.',
  },
  {
    number: '06',
    title: 'Quality Checks and Handover',
    description: 'Carry out scope-based inspections, coordinate testing and commissioning requirements and complete the agreed handover documentation.',
  },
];

const FAQS = [
  {
    question: 'Does AARAA Infrastructure undertake training centre construction in Chennai?',
    answer:
      'AARAA Infrastructure provides construction and project execution services for institutional and industrial facilities. Training centre requirements can be evaluated based on project location, scope, drawings and execution requirements.',
  },
  {
    question: 'What types of training centres can be constructed?',
    answer:
      'Projects may include industrial skill development centres, vocational training institutes, corporate training facilities, technical learning centres, engineering training facilities and practical workshop buildings.',
  },
  {
    question: 'Can AARAA execute both civil and MEP works?',
    answer:
      'Yes. Civil construction, structural works, electrical, plumbing, HVAC and interior fit-out requirements can be coordinated as part of an agreed project scope.',
  },
  {
    question: 'Can you construct laboratories and practical training workshops?',
    answer:
      'Yes. Construction and associated infrastructure for laboratories, demonstration rooms and workshops can be considered based on equipment requirements, technical specifications and approved designs.',
  },
  {
    question: 'Do you undertake renovation of existing training centres?',
    answer:
      'Renovation, expansion and modernisation works can be evaluated for existing educational, institutional and industrial training facilities.',
  },
  {
    question: 'Can you execute projects outside Chennai?',
    answer:
      'Project enquiries from across Tamil Nadu and other operating locations can be evaluated based on project scope, location and execution requirements.',
  },
  {
    question: 'How can I request a construction quotation?',
    answer:
      'Share the project location, approximate built-up area, facility requirements, drawings and expected project timeline. Our team can review the details and discuss the next steps.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Educational Construction in Chennai', href: '/educational-construction-chennai/' },
  { label: 'Polytechnic College Construction in Chennai', href: '/polytechnic-college-construction-chennai/' },
  { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
  { label: 'Hostel Building Contractors in Chennai', href: '/hostel-building-contractors-chennai/' },
];

export default function TrainingCentreView() {
  const canonicalUrl = `${SITE_URL}/training-centre-construction-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a training centre construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Training Centre Construction Company in Chennai', item: canonicalUrl },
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
              <h2>Training Centre Construction FAQs</h2>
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
                <h2>Planning a New Training Centre in Chennai?</h2>
                <p>
                  Build a facility designed around your training programmes, operational requirements and future
                  development plans. Connect with AARAA Infrastructure for civil construction, structural works,
                  interiors and MEP project execution.
                </p>
                <div className="ip-contact-box">
                  <p>
                    <strong>AARAA Infrastructure Pvt. Ltd.</strong>
                  </p>
                  <p>Corporate Office: #85, Lotus Tower, 4th Floor, Guindy, Chennai, Tamil Nadu.</p>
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
                    Discuss Your Training Centre Project
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Training Centre Enquiry</h3>
                <TrainingCentreForm />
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
            <Link href="/institutional-epc-contractors-chennai/">Institutional EPC</Link>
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
