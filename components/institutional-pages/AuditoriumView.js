import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import AuditoriumForm from '@/components/institutional-pages/AuditoriumForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const AUDITORIUM_TYPES = [
  {
    code: 'A',
    title: 'Educational Institution Auditoriums',
    description: 'Auditorium facilities for schools, colleges, universities, polytechnic institutions and educational campuses.',
  },
  {
    code: 'B',
    title: 'Corporate Auditoriums',
    description: 'Presentation, training, employee engagement and corporate event facilities within office and business campuses.',
  },
  {
    code: 'C',
    title: 'Government & Public Auditoriums',
    description: 'Public assembly buildings, institutional auditoriums and facilities supporting government and community events.',
  },
  {
    code: 'D',
    title: 'Multipurpose Auditoriums',
    description: 'Flexible spaces designed for seminars, conferences, cultural programmes, performances and institutional gatherings.',
  },
  {
    code: 'E',
    title: 'Performing Arts Auditoriums',
    description:
      'Building infrastructure for performance halls, cultural venues and stage-based programmes, with specialist acoustic and stage systems coordinated against approved specifications.',
  },
  {
    code: 'F',
    title: 'Institutional Assembly Halls',
    description: 'Large gathering spaces within educational, research, healthcare and other institutional developments.',
  },
  {
    code: 'G',
    title: 'Auditorium Renovation & Upgrading',
    description:
      'Refurbishment, interior improvements, seating replacement, MEP upgrades, acoustic-treatment coordination and structural improvement works, subject to technical assessment.',
  },
];

const SERVICES = [
  {
    code: '5.1',
    title: 'Civil & Structural Construction',
    items: [
      'Site preparation, earthwork, foundation and substructure works.',
      'RCC framed structures and structural steel construction.',
      'Large-span roof structure coordination and PEB roofing systems where suitable.',
      'Masonry, partitions, flooring, waterproofing and external development.',
    ],
  },
  {
    code: '5.2',
    title: 'Auditorium Architectural & Interior Fit-Out',
    items: [
      'Audience seating-area construction and stage/backstage infrastructure.',
      'Internal partitions, wall finishes, ceiling systems, flooring and staircases.',
      'Reception, waiting areas, green rooms, control and projection rooms.',
      'Entry lobbies, circulation spaces, doors, glazing and architectural finishes.',
    ],
  },
  {
    code: '5.3',
    title: 'Stage & Performance Infrastructure',
    items: [
      'Stage platform construction and backstage support areas.',
      'Green rooms, changing facilities and stage-access arrangements.',
      'Stage flooring, finishes, equipment-room interfaces, rigging and backdrop interfaces.',
    ],
  },
  {
    code: '5.4',
    title: 'Acoustic & Sound-System Coordination',
    items: [
      'Acoustic wall-treatment substrates and ceiling acoustic supports.',
      'Sound-isolation interfaces, acoustic door and partition coordination.',
      'Audio equipment-room provisions and speaker/control-system installation interfaces.',
    ],
  },
  {
    code: '5.5',
    title: 'Electrical, Lighting & MEP Services',
    items: [
      'Electrical distribution, panels, stage power, emergency lighting and earthing.',
      'Stage-lighting infrastructure, dimming and control interfaces.',
      'Air-conditioning, ventilation, fresh-air provisions and equipment-room cooling.',
      'Fire detection, firefighting systems, emergency exits and evacuation interfaces.',
    ],
  },
  {
    code: '5.6',
    title: 'Audio-Visual & Technical Infrastructure',
    items: [
      'Audio equipment-room provisions, projection and display interfaces.',
      'Video conferencing infrastructure, AV cable pathways and containment.',
      'Control-room coordination and microphone/speaker connection provisions.',
    ],
  },
  {
    code: '5.7',
    title: 'Turnkey Auditorium Execution',
    items: [
      'Scope and BOQ review, civil and structural coordination.',
      'Roofing, architectural works, interior fit-out and MEP coordination.',
      'Specialist vendor coordination, scheduling, quality inspections and handover.',
    ],
  },
];

const CONSIDERATIONS = [
  {
    title: 'Seating Capacity & Sightlines',
    description: 'The seating arrangement, viewing angles, circulation aisles and accessibility provisions should be considered during architectural planning.',
  },
  {
    title: 'Structural Design & Roof Spans',
    description: 'Auditorium structures may require large unobstructed internal spaces. Roof structure selection, loading, deflection and support arrangements must be engineered for the approved design.',
  },
  {
    title: 'Acoustic Performance',
    description: 'Room geometry, surface finishes, ceiling treatments and sound-isolation requirements influence auditorium performance. These must be coordinated with acoustic specialists.',
  },
  {
    title: 'Stage & Backstage Planning',
    description: 'Stage dimensions, performer circulation, green rooms, equipment access and technical support areas should be integrated into the building layout.',
  },
  {
    title: 'HVAC & Occupancy',
    description: 'Cooling and ventilation systems should be designed around seating capacity, occupancy, lighting loads and operating conditions.',
  },
  {
    title: 'Lighting & AV Coordination',
    description: 'Stage lighting, projection systems, speakers, displays and control equipment require coordinated electrical and containment provisions.',
  },
  {
    title: 'Fire & Life Safety',
    description: 'Occupancy, exit arrangements, evacuation routes, fire detection and firefighting systems must comply with applicable regulations and approved designs.',
  },
  {
    title: 'Maintenance & Operational Access',
    description: 'Provide practical access to lighting, ceiling systems, AV equipment, HVAC installations and other service components.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Project Consultation',
    description: "Understand the auditorium's intended use, proposed capacity, location, functional requirements and construction scope.",
  },
  {
    number: '02',
    title: 'Drawing & BOQ Review',
    description: 'Review architectural drawings, structural designs, roof requirements, MEP specifications, seating layouts and specialist interfaces.',
  },
  {
    number: '03',
    title: 'Planning & Coordination',
    description: 'Prepare construction schedules, procurement plans, manpower requirements and coordination procedures.',
  },
  {
    number: '04',
    title: 'Civil & Structural Execution',
    description: 'Execute foundations, RCC structures, steel works, roofing, masonry and architectural construction according to approved designs.',
  },
  {
    number: '05',
    title: 'Interior & MEP Integration',
    description: 'Coordinate stage areas, seating interfaces, ceilings, flooring, electrical, HVAC, fire-safety and technical infrastructure.',
  },
  {
    number: '06',
    title: 'Quality Checks & Handover',
    description: 'Complete inspections, documentation, testing and commissioning coordination as applicable to the contracted scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Academic Block & Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Convention Centre Construction in Chennai', href: '/convention-centre-construction-chennai/' },
  { label: 'Sports Complex Construction in Chennai', href: '/sports-complex-construction-chennai/' },
  { label: 'Indoor Stadium Construction in Chennai', href: '/indoor-stadium-construction-chennai/' },
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
  { label: 'Educational Infrastructure Contractors in Chennai', href: '/educational-infrastructure-contractors-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
  { label: 'Administrative Building Contractors in Chennai', href: '/administrative-building-contractors-chennai/' },
];

const FAQS = [
  {
    question: 'Who are auditorium construction contractors in Chennai?',
    answer:
      'Auditorium construction contractors undertake building construction and associated structural, interior and building-services packages for educational, corporate, institutional and public auditoriums.',
  },
  {
    question: 'Does AARAA Infrastructure undertake auditorium construction?',
    answer:
      'AARAA provides civil, structural, interior and MEP construction capabilities relevant to auditorium projects, subject to project requirements and agreed contractual scope.',
  },
  {
    question: 'Can you construct college and school auditoriums?',
    answer:
      'Yes. Construction packages for educational auditoriums, assembly halls, stage areas and supporting facilities can be evaluated based on approved drawings and specifications.',
  },
  {
    question: 'Do you undertake large-span auditorium roofing?',
    answer:
      'Structural steel and suitable roofing packages can be evaluated in coordination with the approved structural design and engineering requirements.',
  },
  {
    question: 'Do you provide auditorium acoustic systems?',
    answer:
      'AARAA can coordinate relevant building and interior interfaces for acoustic installations. Specialist acoustic design, treatment selection, audio-system installation and performance verification require qualified specialists.',
  },
  {
    question: 'Can you coordinate stage lighting and AV infrastructure?',
    answer:
      'Electrical provisions, cable pathways, equipment-room interfaces and technical installation coordination can be included according to the agreed project scope and specialist vendor requirements.',
  },
  {
    question: 'Do you undertake auditorium renovation?',
    answer:
      'Existing auditoriums can be assessed for structural improvements, interior refurbishment, seating-area upgrades and MEP improvements, subject to technical assessment.',
  },
  {
    question: 'Can you execute turnkey auditorium projects?',
    answer:
      'Integrated civil, structural, interior and MEP execution can be coordinated under an agreed contract. Specialist acoustic, AV, seating and stage systems are handled according to approved technical responsibilities.',
  },
  {
    question: 'Which locations do you serve?',
    answer:
      'AARAA Infrastructure is based in Chennai and evaluates projects across Tamil Nadu and other operating regions, subject to project requirements and commercial feasibility.',
  },
  {
    question: 'How can I request an auditorium construction quotation?',
    answer:
      'Share your project location, proposed seating capacity, drawings, BOQ and technical requirements through our enquiry channels. Our team can review the scope and discuss the next steps.',
  },
];

export default function AuditoriumView() {
  const canonicalUrl = `${SITE_URL}/auditorium-construction-contractors-chennai/`;
  const whatsappUrl =
    'https://wa.me/918681003111?text=I%20am%20looking%20for%20auditorium%20construction%20contractors%20in%20Chennai.';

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
      { '@type': 'ListItem', position: 2, name: 'Auditorium Construction Contractors in Chennai', item: canonicalUrl },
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
              <h2>Auditorium Construction FAQs</h2>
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
                <h2>Planning an Auditorium Construction Project in Chennai?</h2>
                <p>
                  Build your auditorium with an integrated civil, structural, interior and MEP construction partner.
                  Whether you are planning a school auditorium, college assembly hall, corporate auditorium, public
                  performance venue or multipurpose institutional facility, contact AARAA Infrastructure to discuss
                  your requirements.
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
                    Discuss Your Project on WhatsApp
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Project Enquiry</h3>
                <AuditoriumForm />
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
            <Link href="/academic-block-auditorium-construction-chennai/">Academic &amp; Auditorium</Link>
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
