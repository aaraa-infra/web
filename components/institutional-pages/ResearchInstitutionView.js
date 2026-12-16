import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import ResearchInstitutionForm from '@/components/institutional-pages/ResearchInstitutionForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    number: '01',
    title: 'Research Institution Building Construction',
    description:
      'Construction of standalone research buildings and institutional facilities with spaces for research teams, technical departments, administration and supporting operations.',
  },
  {
    number: '02',
    title: 'Research and Development Centre Construction',
    description:
      'Building infrastructure for corporate R&D centres, product development facilities, engineering innovation spaces and technology research organisations.',
  },
  {
    number: '03',
    title: 'Scientific Research Facility Construction',
    description:
      'Construction of buildings supporting scientific research, experimentation, testing and technical development, based on the approved facility design.',
  },
  {
    number: '04',
    title: 'University and Academic Research Buildings',
    description:
      'Construction of research blocks, postgraduate research facilities, academic departments and supporting institutional infrastructure.',
  },
  {
    number: '05',
    title: 'Research Campus Development',
    description:
      'Civil and infrastructure execution for multi-building research campuses, including academic blocks, laboratories, administrative facilities and common infrastructure.',
  },
  {
    number: '06',
    title: 'Laboratory and Technical Facility Construction',
    description:
      'Construction and fit-out of laboratory spaces, technical rooms, testing facilities and research support areas.',
  },
  {
    number: '07',
    title: 'Research Building Interior Fit-Out',
    description:
      'Interior works for research offices, collaboration spaces, meeting rooms, technical work areas, administrative facilities and common areas.',
  },
  {
    number: '08',
    title: 'Electrical and MEP Infrastructure',
    description:
      'Electrical distribution, lighting, plumbing, ventilation, air-conditioning, drainage and associated building services according to approved technical specifications.',
  },
  {
    number: '09',
    title: 'Research Institution Renovation and Expansion',
    description:
      'Modernisation of existing research buildings, laboratory expansion, facility upgrades and infrastructure improvements.',
  },
];

const KEY_FACILITIES = [
  'Research and development laboratories',
  'Scientific testing and analysis rooms',
  'Engineering and technology laboratories',
  'Material testing and evaluation areas',
  'Technical workshops and demonstration spaces',
  'Researcher workstations and offices',
  'Faculty and scientist offices',
  'Conference and seminar rooms',
  'Collaboration and innovation spaces',
  'Library and technical resource centres',
  'Data and server rooms',
  'Equipment and utility rooms',
  'Administrative and management blocks',
  'Staff facilities and common areas',
  'Canteen and support facilities',
  'Parking and external development infrastructure',
];

const CONSIDERATIONS = [
  {
    title: 'Research Workflow and Space Planning',
    description:
      "Organise laboratories, research offices, equipment zones, support spaces and circulation according to the institution's operational requirements.",
  },
  {
    title: 'Equipment and Utility Coordination',
    description:
      'Coordinate equipment dimensions, floor loading, power supply, service connections, installation access and maintenance clearances with the technical team.',
  },
  {
    title: 'Electrical and Power Infrastructure',
    description:
      'Plan electrical distribution, lighting, equipment connections, earthing and backup-power requirements according to the approved equipment schedule.',
  },
  {
    title: 'Ventilation and HVAC',
    description:
      'Coordinate ventilation, air-conditioning, exhaust and environmental control requirements according to the intended research activities and specialist design.',
  },
  {
    title: 'Plumbing and Drainage',
    description:
      'Plan water supply, drainage, laboratory utilities and other service connections based on the operational needs of the facility.',
  },
  {
    title: 'Safety and Statutory Requirements',
    description:
      'Coordinate fire protection, emergency exits, accessibility, safety infrastructure and applicable statutory provisions with qualified consultants and relevant authorities.',
  },
  {
    title: 'Durability and Maintenance',
    description:
      'Select suitable construction materials, flooring, finishes and service arrangements based on occupancy, equipment use and maintenance requirements.',
  },
  {
    title: 'Future Expansion',
    description:
      'Consider provisions for additional laboratories, departments, equipment and research activities where permitted by the site and approved design.',
  },
];

const WORK_PACKAGES = [
  { pkg: 'Civil construction', scope: 'Foundations, structural works, masonry, plastering and flooring' },
  { pkg: 'Structural works', scope: 'Building structures and equipment-support coordination based on approved engineering designs' },
  { pkg: 'Laboratory infrastructure', scope: 'Construction and fit-out of research and technical spaces' },
  { pkg: 'Electrical works', scope: 'Power distribution, lighting, earthing and equipment provisions' },
  { pkg: 'Plumbing and drainage', scope: 'Water supply, drainage and utility connections' },
  { pkg: 'HVAC', scope: 'Air-conditioning and ventilation infrastructure' },
  { pkg: 'Interior fit-out', scope: 'Partitions, ceilings, doors, finishes and administrative spaces' },
  { pkg: 'External development', scope: 'Site access, drainage, paving and supporting infrastructure' },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Project Requirement Assessment',
    description: 'Understand the research activities, facility type, proposed built-up area, equipment needs and site conditions.',
  },
  {
    number: '02',
    title: 'Design and Technical Coordination',
    description: 'Coordinate architectural, structural, civil, electrical, plumbing, HVAC and interior requirements with the appointed consultants and specialist teams.',
  },
  {
    number: '03',
    title: 'Construction Planning',
    description: 'Establish the execution methodology, procurement requirements, work programme and site coordination procedures.',
  },
  {
    number: '04',
    title: 'Civil and Structural Execution',
    description: 'Execute approved building construction, structural works, masonry, plastering, flooring and related activities.',
  },
  {
    number: '05',
    title: 'MEP and Interior Execution',
    description: 'Coordinate electrical, plumbing, ventilation, air-conditioning, drainage and interior fit-out works.',
  },
  {
    number: '06',
    title: 'Quality Checks and Handover',
    description: 'Complete agreed construction activities, coordinate inspections and relevant testing, and provide project handover documentation.',
  },
];

const FAQS = [
  {
    question: 'Does AARAA Infrastructure undertake research institution construction in Chennai?',
    answer:
      'AARAA Infrastructure evaluates construction enquiries for research buildings, institutional facilities and technical infrastructure based on project location, drawings, specifications and agreed execution scope.',
  },
  {
    question: 'What types of research buildings can you construct?',
    answer:
      'Projects may include scientific research buildings, R&D centres, university research blocks, engineering research facilities, technical development centres and institutional research campuses.',
  },
  {
    question: 'Can you construct laboratories within research institutions?',
    answer:
      'Yes. Laboratory building construction and associated civil, interior and MEP infrastructure can be included in the project scope according to the approved design and technical requirements.',
  },
  {
    question: 'Can you execute complete civil and MEP works?',
    answer: 'Civil, structural, electrical, plumbing, HVAC and interior works can be coordinated as part of an agreed construction package.',
  },
  {
    question: 'Do you undertake research campus construction?',
    answer:
      'Multi-building institutional developments can be evaluated based on the site, proposed facilities, project scope, infrastructure requirements and execution programme.',
  },
  {
    question: 'Can existing research institutions be renovated or expanded?',
    answer:
      'Yes. Existing research buildings and technical facilities can be assessed for renovation, laboratory expansion, building upgrades and infrastructure improvements.',
  },
  {
    question: 'Are specialised laboratory systems included in construction?',
    answer:
      'Specialised systems such as cleanrooms, fume extraction, controlled environments, laboratory gas distribution and effluent treatment require project-specific design. Their execution and integration can be evaluated according to the agreed scope and specialist specifications.',
  },
  {
    question: 'How can I request a research institution construction quotation?',
    answer:
      'Share the project location, proposed facility type, approximate built-up area, drawings, equipment requirements and expected project timeline. Our team can review the details and discuss the next steps.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
  { label: 'Educational Construction in Chennai', href: '/educational-construction-chennai/' },
  { label: 'Polytechnic College Construction in Chennai', href: '/polytechnic-college-construction-chennai/' },
  { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
  { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Industrial Construction Company in Chennai', href: '/industrial-projects/' },
];

export default function ResearchInstitutionView() {
  const canonicalUrl = `${SITE_URL}/research-institution-construction-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a research institution construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Research Institution Construction Company in Chennai', item: canonicalUrl },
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
              <h2>Research Institution Construction FAQs</h2>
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
                <h2>Planning a New Research Institution in Chennai?</h2>
                <p>
                  Develop research infrastructure around your institutional objectives, technical requirements and
                  future expansion plans. Connect with AARAA Infrastructure for civil construction, structural works,
                  interiors and integrated MEP execution.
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
                <h3>Submit Your Research Facility Enquiry</h3>
                <ResearchInstitutionForm />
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
            <Link href="/laboratory-building-contractors-chennai/">Laboratory Buildings</Link>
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
