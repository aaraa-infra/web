import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import AdminContractorsForm from '@/components/institutional-pages/AdminContractorsForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const BUILDING_TYPES = [
  {
    title: 'Government Administrative Buildings',
    description:
      'Construction and upgrading of administrative offices, government department buildings, public administration facilities and associated infrastructure.',
  },
  {
    title: 'Corporate Office Buildings',
    description:
      'Office infrastructure for private companies, business groups, industrial organisations and corporate headquarters.',
  },
  {
    title: 'Institutional Administration Blocks',
    description:
      'Administrative facilities within educational institutions, healthcare campuses, research centres and other institutional developments.',
  },
  {
    title: 'Departmental Office Complexes',
    description:
      'Buildings designed to accommodate multiple departments, management teams, administrative sections and supporting services.',
  },
  {
    title: 'Public Administration Facilities',
    description:
      'Office infrastructure supporting public-facing services, reception areas, meeting facilities and departmental operations.',
  },
  {
    title: 'Multi-Storey Office Buildings',
    description:
      'Civil, structural and building-services execution for multi-level administrative and office developments.',
  },
];

const CAPABILITIES = [
  {
    code: 'A',
    title: 'Civil & Structural Construction',
    items: [
      'Site preparation and earthwork.',
      'Foundation and substructure construction.',
      'RCC framed structures.',
      'Structural steel works.',
      'Masonry and partition works.',
      'Plastering and waterproofing.',
      'Flooring and finishing works.',
      'External development and compound works.',
    ],
  },
  {
    code: 'B',
    title: 'Architectural & Interior Fit-Out',
    items: [
      'Office space planning coordination.',
      'Reception and visitor areas.',
      'Executive cabins and departmental offices.',
      'Meeting and conference rooms.',
      'Internal partitions and glazing.',
      'Ceiling and flooring systems.',
      'Doors, windows and architectural finishes.',
      'Common areas and circulation spaces.',
    ],
  },
  {
    code: 'C',
    title: 'Electrical & MEP Services',
    items: [
      'Electrical distribution systems.',
      'Internal and external lighting.',
      'HVAC and ventilation systems.',
      'Plumbing and drainage.',
      'Fire detection and firefighting coordination.',
      'Lift and vertical transportation interfaces.',
      'ELV and networking infrastructure.',
      'Power backup and essential services coordination.',
    ],
  },
  {
    code: 'D',
    title: 'External Infrastructure',
    items: [
      'Internal roads and pathways.',
      'Parking and circulation areas.',
      'Stormwater drainage.',
      'Utility infrastructure.',
      'Compound walls and entrance structures.',
      'Landscaping interface coordination.',
    ],
  },
  {
    code: 'E',
    title: 'Renovation & Expansion',
    items: [
      'Existing office building renovation.',
      'Additional floors and extensions, subject to structural assessment and approvals.',
      'Interior refurbishment.',
      'Electrical and MEP upgrades.',
      'Space reconfiguration.',
      'Building maintenance and improvement works.',
    ],
  },
];

const PLANNING_CONSIDERATIONS = [
  {
    title: 'Functional space planning',
    description: 'Coordinate reception, departmental workspaces, management offices, meeting rooms, records storage and support facilities.',
  },
  {
    title: 'Visitor circulation',
    description: 'Plan entrances, waiting areas, security interfaces and movement between departments.',
  },
  {
    title: 'Accessibility',
    description: 'Incorporate appropriate access provisions and circulation arrangements in accordance with applicable regulations.',
  },
  {
    title: 'Electrical and IT infrastructure',
    description: 'Consider workstation loads, server and network rooms, communication systems and backup-power requirements.',
  },
  {
    title: 'HVAC and indoor comfort',
    description: 'Coordinate ventilation, cooling, lighting and occupancy requirements.',
  },
  {
    title: 'Fire and life safety',
    description: 'Coordinate fire detection, firefighting systems, emergency exits and evacuation provisions with qualified consultants.',
  },
  {
    title: 'Future flexibility',
    description: 'Allow for departmental expansion, changing workplace arrangements and future service upgrades.',
  },
];

const EXECUTION_STEPS = [
  {
    number: '01',
    title: 'Project Enquiry & Consultation',
    description: 'Understand the proposed building, project location, requirements and expected construction scope.',
  },
  {
    number: '02',
    title: 'Drawing & BOQ Review',
    description: 'Review architectural drawings, structural details, MEP specifications, BOQ and tender requirements.',
  },
  {
    number: '03',
    title: 'Planning & Procurement',
    description: 'Prepare execution schedules, manpower planning, material procurement and coordination requirements.',
  },
  {
    number: '04',
    title: 'Civil & Structural Works',
    description: 'Execute approved foundations, structural works, masonry, roofing and architectural construction.',
  },
  {
    number: '05',
    title: 'MEP & Interior Execution',
    description: 'Coordinate electrical, HVAC, plumbing, fire-safety interfaces and office interior works.',
  },
  {
    number: '06',
    title: 'Quality Checks & Handover',
    description: 'Complete inspections, documentation, testing and commissioning coordination as applicable to the contracted scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
  { label: 'Institutional EPC Contractors in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
  { label: 'Government Institutional EPC Contractors in Chennai', href: '/government-institutional-epc-contractors-chennai/' },
  { label: 'Public Infrastructure Renovation in Tamil Nadu', href: '/public-infrastructure-renovation-tamil-nadu/' },
  { label: 'Educational Infrastructure Contractors in Chennai', href: '/educational-infrastructure-contractors-chennai/' },
  { label: 'Research Institution Construction in Chennai', href: '/research-institution-construction-chennai/' },
  { label: 'Convention Centre Construction in Chennai', href: '/convention-centre-construction-chennai/' },
];

const FAQS = [
  {
    question: 'Who are administrative building contractors in Chennai?',
    answer:
      'Administrative building contractors undertake construction and associated services for government offices, corporate headquarters, institutional administration blocks and departmental office facilities.',
  },
  {
    question: 'Does AARAA Infrastructure undertake administrative office construction?',
    answer:
      'AARAA Infrastructure provides civil, structural, interior and MEP construction capabilities for administrative and institutional office projects, subject to project requirements and agreed scope.',
  },
  {
    question: 'Do you undertake government administrative building projects?',
    answer:
      'AARAA can evaluate government and public-sector construction opportunities against the specific tender conditions, contractor registration requirements, financial criteria and technical eligibility conditions.',
  },
  {
    question: 'Can you undertake complete office building construction?',
    answer:
      'Civil, structural, interior and MEP packages can be coordinated under an integrated execution scope, depending on the project contract and approved specifications.',
  },
  {
    question: 'Do you provide office renovation and expansion services?',
    answer:
      'Yes. Existing administrative and office facilities can be evaluated for renovation, interior refurbishment, MEP upgrades and expansion works. Structural changes require appropriate technical assessment and approvals.',
  },
  {
    question: 'Can you execute multi-storey administrative buildings?',
    answer:
      'Multi-storey building construction packages can be evaluated based on the approved structural design, project specifications, site conditions and applicable statutory approvals.',
  },
  {
    question: 'Which locations does AARAA Infrastructure serve?',
    answer:
      'AARAA Infrastructure is based in Chennai and undertakes projects across Tamil Nadu and other operating regions, subject to project scope and commercial evaluation.',
  },
  {
    question: 'How can I request a quotation?',
    answer:
      'Share your project location, drawings, BOQ, proposed built-up area and scope of work through our enquiry channels. Our team can review the requirements and discuss the next steps.',
  },
];

export default function AdminContractorsView() {
  const canonicalUrl = `${SITE_URL}/administrative-building-contractors-chennai/`;
  const whatsappUrl =
    'https://wa.me/918681003111?text=I%20am%20looking%20for%20administrative%20building%20construction%20contractors%20in%20Chennai.';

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
      { '@type': 'ListItem', position: 2, name: 'Administrative Building Contractors in Chennai', item: canonicalUrl },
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
              <h2>Administrative Building Construction FAQs</h2>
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
                <h2>Planning an Administrative Building in Chennai?</h2>
                <p>
                  Partner with AARAA Infrastructure for integrated civil, structural, interior and MEP construction
                  solutions. Whether you are planning a government office, institutional administration block, corporate
                  headquarters or office renovation, contact our team to discuss your project.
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
                    Contact Us on WhatsApp
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Project Enquiry</h3>
                <AdminContractorsForm />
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
            <Link href="/administrative-building-construction-chennai/">Administrative Buildings</Link>
            <Link href="/government-building-contractors-chennai/">Government Buildings</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
