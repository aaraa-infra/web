import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import LaboratoryBuildingForm from '@/components/institutional-pages/LaboratoryBuildingForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    number: '01',
    title: 'Educational Laboratory Building Construction',
    description:
      'Construction of science laboratories, physics labs, chemistry labs, biology labs and practical learning facilities for schools, colleges and universities.',
  },
  {
    number: '02',
    title: 'Engineering and Polytechnic Laboratory Construction',
    description:
      'Building infrastructure for mechanical, civil, electrical, electronics, computer science and other engineering disciplines.',
  },
  {
    number: '03',
    title: 'Industrial Testing Laboratory Construction',
    description:
      'Construction and fit-out works for industrial testing, quality inspection, material evaluation and product testing facilities.',
  },
  {
    number: '04',
    title: 'Research and Development Laboratory Buildings',
    description:
      'Construction of facilities for research teams, technical development, experimentation and specialised institutional activities.',
  },
  {
    number: '05',
    title: 'Healthcare and Diagnostic Laboratory Facilities',
    description:
      'Civil, interior and MEP execution for diagnostic and healthcare laboratory environments, coordinated with the relevant technical and healthcare facility consultants.',
  },
  {
    number: '06',
    title: 'Laboratory Interior Fit-Out',
    description:
      'Internal construction and fit-out works, including flooring, partitions, work areas, service counters, storage provisions and equipment installation coordination.',
  },
  {
    number: '07',
    title: 'Electrical and MEP Infrastructure',
    description:
      'Electrical distribution, lighting, plumbing, ventilation, air-conditioning, drainage and other utility infrastructure according to approved laboratory specifications.',
  },
  {
    number: '08',
    title: 'Laboratory Renovation and Expansion',
    description:
      'Upgrading existing laboratories, modifying service infrastructure, expanding laboratory areas and improving building functionality.',
  },
];

const LAB_SECTORS = [
  {
    title: 'Educational and Academic Laboratories',
    items: [
      'Physics laboratories',
      'Chemistry laboratories',
      'Biology laboratories',
      'Microbiology laboratories',
      'Computer laboratories',
      'Electronics laboratories',
      'Mechanical engineering laboratories',
      'Civil engineering laboratories',
    ],
  },
  {
    title: 'Industrial and Manufacturing Laboratories',
    items: [
      'Quality-control laboratories',
      'Material testing laboratories',
      'Product testing facilities',
      'Calibration laboratories',
      'Process testing laboratories',
      'Research and development laboratories',
    ],
  },
  {
    title: 'Healthcare and Research Laboratories',
    items: [
      'Diagnostic laboratory facilities',
      'Clinical laboratory environments',
      'Biotechnology laboratories',
      'Pharmaceutical research facilities',
      'Specialised testing environments',
    ],
  },
];

const CONSIDERATIONS = [
  {
    title: 'Laboratory Space Planning',
    description:
      'Organise laboratory areas, preparation rooms, equipment zones, storage, staff areas and circulation according to the intended workflow.',
  },
  {
    title: 'Electrical Infrastructure',
    description:
      'Coordinate power distribution, equipment connections, lighting, earthing and backup power requirements based on the equipment schedule.',
  },
  {
    title: 'Plumbing and Drainage',
    description:
      "Plan water supply, laboratory sinks, drainage and other utility connections according to the laboratory's operational requirements.",
  },
  {
    title: 'Ventilation and HVAC',
    description:
      'Coordinate suitable ventilation, air-conditioning and exhaust provisions. Specialised extraction and environmental control requirements must be designed by qualified specialists.',
  },
  {
    title: 'Specialised Equipment Coordination',
    description:
      'Allow for equipment dimensions, installation clearances, access routes, floor loading, utility connections and maintenance requirements.',
  },
  {
    title: 'Laboratory Finishes',
    description:
      'Select suitable flooring, wall finishes, work surfaces and other materials based on the chemicals, equipment, cleaning procedures and intended use of the space.',
  },
  {
    title: 'Safety and Compliance',
    description:
      'Coordinate fire protection, emergency exits, chemical storage provisions, safety equipment locations and applicable statutory requirements with qualified consultants and relevant authorities.',
  },
  {
    title: 'Future Expansion',
    description:
      'Consider future equipment additions, utility capacity and laboratory expansion where permitted by the site and approved design.',
  },
];

const WORK_PACKAGES = [
  { pkg: 'Civil construction', scope: 'Foundations, structural works, masonry, plastering and flooring' },
  { pkg: 'Structural works', scope: 'Building structures and equipment-support coordination based on approved design' },
  { pkg: 'Electrical works', scope: 'Power distribution, lighting, earthing and equipment power provisions' },
  { pkg: 'Plumbing', scope: 'Water supply, drainage and laboratory utility connections' },
  { pkg: 'HVAC', scope: 'Air-conditioning and ventilation infrastructure' },
  { pkg: 'Interior fit-out', scope: 'Partitions, ceilings, doors, finishes and laboratory support spaces' },
  { pkg: 'External development', scope: 'Access, drainage, paving and associated site works' },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Requirement Assessment',
    description: 'Understand the laboratory type, proposed activities, equipment requirements, built-up area and site conditions.',
  },
  {
    number: '02',
    title: 'Design and Technical Coordination',
    description: 'Coordinate architectural, structural, electrical, plumbing, HVAC and interior requirements with the appointed consultants and laboratory equipment specialists.',
  },
  {
    number: '03',
    title: 'Construction Planning',
    description: 'Prepare the execution methodology, procurement requirements, work schedule and site coordination plan.',
  },
  {
    number: '04',
    title: 'Civil and Structural Execution',
    description: 'Execute approved building construction, structural works, masonry, plastering, flooring and associated activities.',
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
    question: 'Does AARAA Infrastructure provide laboratory building construction in Chennai?',
    answer:
      'AARAA Infrastructure evaluates laboratory construction projects across educational, institutional and industrial sectors, based on location, drawings, technical specifications and agreed execution scope.',
  },
  {
    question: 'What types of laboratory buildings can you construct?',
    answer:
      'Projects may include educational science laboratories, engineering labs, industrial testing facilities, material testing laboratories, research buildings, computer laboratories and healthcare laboratory facilities.',
  },
  {
    question: 'Can you undertake laboratory civil and MEP works?',
    answer:
      'Yes. Civil, structural, electrical, plumbing, HVAC and interior works can be coordinated within the agreed project scope.',
  },
  {
    question: 'Can you construct chemistry and physics laboratories?',
    answer:
      'Construction and building infrastructure for chemistry, physics and other academic laboratories can be evaluated according to the approved layout, utility requirements and equipment specifications.',
  },
  {
    question: 'Do you undertake industrial testing laboratory construction?',
    answer:
      'Industrial testing and quality-control laboratory projects can be evaluated based on their building, equipment-support, utility and technical requirements.',
  },
  {
    question: 'Can you provide laboratory renovation and expansion?',
    answer:
      'Yes. Existing laboratory buildings can be assessed for renovation, modernisation, utility upgrades and expansion works.',
  },
  {
    question: 'Does laboratory construction require specialised MEP systems?',
    answer:
      "Some laboratories require specialised ventilation, extraction, gas distribution, environmental control, drainage or other technical systems. These must be designed and specified according to the laboratory's intended use by qualified specialists.",
  },
  {
    question: 'How can I request a laboratory construction quotation?',
    answer:
      'Share your project location, laboratory type, approximate built-up area, equipment requirements, available drawings and expected timeline. Our team can review the project and discuss the construction scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Educational Construction in Chennai', href: '/educational-construction-chennai/' },
  { label: 'Polytechnic College Construction in Chennai', href: '/polytechnic-college-construction-chennai/' },
  { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
  { label: 'Examination Centre Construction in Chennai', href: '/examination-centre-construction-chennai/' },
  { label: 'Industrial Construction Company in Chennai', href: '/industrial-projects/' },
];

export default function LaboratoryBuildingView() {
  const canonicalUrl = `${SITE_URL}/laboratory-building-contractors-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a laboratory building construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Laboratory Building Contractors in Chennai', item: canonicalUrl },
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
              <h2>Laboratory Building Construction FAQs</h2>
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
                <h2>Planning a New Laboratory Building in Chennai?</h2>
                <p>
                  Develop a laboratory facility around your research, testing, education or industrial requirements.
                  Connect with AARAA Infrastructure for civil construction, structural works, interior fit-outs and
                  integrated MEP execution.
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
                <h3>Submit Your Laboratory Project Enquiry</h3>
                <LaboratoryBuildingForm />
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
            <Link href="/training-centre-construction-chennai/">Training Centres</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
