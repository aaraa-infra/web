import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import SkillDevelopmentForm from '@/components/institutional-pages/SkillDevelopmentForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    number: '01',
    title: 'Vocational Training Centre Construction',
    description:
      'Construction of facilities for vocational education, trade training, classroom instruction and practical learning.',
  },
  {
    number: '02',
    title: 'Industrial Skill Development Centre Construction',
    description:
      'Building infrastructure for workforce training programmes supporting manufacturing, engineering, production and industrial operations.',
  },
  {
    number: '03',
    title: 'Technical Training Building Construction',
    description:
      'Construction of technical classrooms, computer laboratories, engineering training rooms and demonstration facilities.',
  },
  {
    number: '04',
    title: 'Multi-Trade Training Workshop Construction',
    description:
      'Construction of practical training spaces for different trades, including workshop areas, equipment zones and associated support facilities.',
  },
  {
    number: '05',
    title: 'Government Skill Development Facility Construction',
    description:
      'Construction and infrastructure execution for proposed government and public-sector skill development facilities, subject to project requirements and applicable tender eligibility.',
  },
  {
    number: '06',
    title: 'Skill Development Campus Construction',
    description:
      'Development of training buildings, administration blocks, laboratories, workshops and common facilities within institutional campuses.',
  },
  {
    number: '07',
    title: 'Training Centre Interior Fit-Out',
    description:
      'Interior works for classrooms, practical training areas, administration spaces, reception areas, meeting rooms and common facilities.',
  },
  {
    number: '08',
    title: 'Electrical and MEP Infrastructure',
    description:
      'Electrical distribution, lighting, plumbing, ventilation, air-conditioning, drainage and other building services according to approved project specifications.',
  },
  {
    number: '09',
    title: 'Renovation and Expansion',
    description:
      'Modernisation of existing vocational training facilities, workshop upgrades, additional classrooms and expansion of practical training infrastructure.',
  },
];

const KEY_FACILITIES = [
  'Theory classrooms and lecture rooms',
  'Mechanical and fabrication workshops',
  'Electrical training laboratories',
  'Electronics and instrumentation laboratories',
  'Civil engineering practical training areas',
  'Computer and digital learning laboratories',
  'Plumbing and building-services training spaces',
  'Welding and fabrication practice areas',
  'Manufacturing and production demonstration areas',
  'Equipment storage and maintenance rooms',
  'Instructor and faculty rooms',
  'Training administration offices',
  'Seminar and multipurpose halls',
  'Trainee waiting and common areas',
  'Canteen and dining facilities',
  'Washrooms and changing facilities',
  'Parking and external development infrastructure',
];

const CONSIDERATIONS = [
  {
    title: 'Practical Training Space Planning',
    description:
      'Provide suitable areas for classrooms, trade workshops, equipment demonstrations, practical exercises and instructor supervision.',
  },
  {
    title: 'Workshop and Equipment Coordination',
    description:
      'Plan floor loading, equipment foundations, installation clearances, access routes, power connections and maintenance areas according to the equipment schedule.',
  },
  {
    title: 'Electrical Infrastructure',
    description:
      'Coordinate electrical distribution, lighting, earthing, power outlets and backup requirements for training equipment and workshop operations.',
  },
  {
    title: 'Ventilation and Exhaust',
    description:
      'Provide suitable ventilation and exhaust coordination for workshops and practical training spaces. Specialised extraction systems should be designed according to the specific trade and equipment requirements.',
  },
  {
    title: 'Durable Flooring and Finishes',
    description:
      'Select flooring, wall finishes, doors and work surfaces based on expected usage, equipment movement, cleaning and maintenance requirements.',
  },
  {
    title: 'Safety and Accessibility',
    description:
      'Coordinate emergency exits, fire and life-safety systems, safe circulation, accessible facilities and relevant statutory provisions with qualified consultants.',
  },
  {
    title: 'Future Training Capacity',
    description:
      'Consider expansion provisions for additional workshops, classrooms, training trades and equipment where site conditions permit.',
  },
  {
    title: 'Trainee and Staff Facilities',
    description:
      'Plan suitable washrooms, changing facilities, administration rooms, common areas and other support spaces for daily operations.',
  },
];

const WORK_PACKAGES = [
  { pkg: 'Civil construction', scope: 'Foundations, structural works, masonry, plastering and flooring' },
  { pkg: 'Structural works', scope: 'Building structures and equipment-support coordination based on approved engineering designs' },
  { pkg: 'Workshop infrastructure', scope: 'Practical training spaces, equipment zones and workshop construction' },
  { pkg: 'Electrical works', scope: 'Power distribution, lighting, earthing and equipment connections' },
  { pkg: 'Plumbing and drainage', scope: 'Water supply, washrooms and utility connections' },
  { pkg: 'HVAC', scope: 'Ventilation and air-conditioning infrastructure' },
  { pkg: 'Interior fit-out', scope: 'Partitions, ceilings, doors, finishes and administration spaces' },
  { pkg: 'External development', scope: 'Site access, drainage, paving and supporting infrastructure' },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Requirement Assessment',
    description: 'Understand the proposed training trades, trainee capacity, equipment requirements, facility type and site conditions.',
  },
  {
    number: '02',
    title: 'Design and Technical Coordination',
    description: 'Coordinate architectural, structural, civil, electrical, plumbing, HVAC and interior requirements with the appointed consultants and equipment specialists.',
  },
  {
    number: '03',
    title: 'Construction Planning',
    description: 'Develop execution methodology, procurement requirements, work schedules and site coordination procedures.',
  },
  {
    number: '04',
    title: 'Civil and Structural Execution',
    description: 'Execute approved building construction, structural works, masonry, plastering, flooring and associated civil activities.',
  },
  {
    number: '05',
    title: 'MEP and Interior Execution',
    description: 'Coordinate electrical, plumbing, ventilation, air-conditioning, drainage and interior fit-out works.',
  },
  {
    number: '06',
    title: 'Quality Checks and Handover',
    description: 'Complete agreed construction activities, coordinate inspections and relevant testing, and provide handover documentation.',
  },
];

const FAQS = [
  {
    question: 'Does AARAA Infrastructure undertake skill development centre construction in Chennai?',
    answer:
      'AARAA Infrastructure evaluates construction projects for vocational training buildings, technical training facilities, industrial workshops and institutional skill development infrastructure based on project requirements.',
  },
  {
    question: 'What types of skill development centres can you construct?',
    answer:
      'Projects may include vocational training institutes, government skill development facilities, industrial training centres, multi-trade workshops, technical laboratories and corporate workforce training facilities.',
  },
  {
    question: 'Can you construct practical training workshops?',
    answer:
      'Yes. Workshop construction and associated civil, structural, electrical and building infrastructure can be evaluated according to the training trades, equipment schedule and approved technical specifications.',
  },
  {
    question: 'Can you execute complete civil and MEP works?',
    answer: 'Yes. Civil, structural, electrical, plumbing, HVAC and interior fit-out works can be coordinated within the agreed construction scope.',
  },
  {
    question: 'Can you construct government skill development facilities?',
    answer:
      'Government-sector project enquiries can be evaluated. Participation in specific tenders depends on the relevant registration, technical, financial and experience eligibility requirements.',
  },
  {
    question: 'Do you undertake renovation of existing skill development centres?',
    answer:
      'Yes. Existing vocational training facilities and workshops can be evaluated for renovation, modernisation, additional training areas and infrastructure upgrades.',
  },
  {
    question: 'Can skill development centres include hostels and administrative blocks?',
    answer:
      'Yes. Supporting facilities such as administrative buildings, common areas and hostel infrastructure can be considered as part of a larger institutional campus project.',
  },
  {
    question: 'How can I request a skill development centre construction quotation?',
    answer:
      'Share the project location, proposed training trades, approximate built-up area, equipment requirements, available drawings and expected project timeline. Our team can review the details and discuss the project scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
  { label: 'Educational Construction in Chennai', href: '/educational-construction-chennai/' },
  { label: 'Polytechnic College Construction in Chennai', href: '/polytechnic-college-construction-chennai/' },
  { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
  { label: 'Examination Centre Construction in Chennai', href: '/examination-centre-construction-chennai/' },
  { label: 'Hostel Building Contractors in Chennai', href: '/hostel-building-contractors-chennai/' },
];

export default function SkillDevelopmentView() {
  const canonicalUrl = `${SITE_URL}/skill-development-centre-construction-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a skill development centre construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Skill Development Centre Construction in Chennai', item: canonicalUrl },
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
              <h2>Skill Development Centre Construction FAQs</h2>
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
                <p className="ip-eyebrow">FINAL ENQUIRY</p>
                <h2>Planning a Skill Development Centre in Chennai?</h2>
                <p>
                  Build practical training infrastructure designed around your vocational programmes, industrial
                  training requirements and future expansion plans. Connect with AARAA Infrastructure for civil
                  construction, structural works, interior fit-outs and integrated MEP execution.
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
                    Discuss Your Project on WhatsApp
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Skill Development Centre Enquiry</h3>
                <SkillDevelopmentForm />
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
            <Link href="/training-centre-construction-chennai/">Training Centres</Link>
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
