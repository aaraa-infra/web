import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import ConventionCentreForm from '@/components/institutional-pages/ConventionCentreForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    number: '1',
    title: 'Convention Hall Construction',
    items: [
      'Large-span convention halls',
      'Multipurpose event halls',
      'Pillarless hall construction where structurally feasible',
      'Conference and assembly facilities',
      'Exhibition and event spaces',
      'Institutional convention facilities',
    ],
  },
  {
    number: '2',
    title: 'Banquet Hall and Event Venue Construction',
    items: [
      'Banquet halls',
      'Wedding and marriage halls',
      'Reception and dining facilities',
      'Multipurpose celebration venues',
      'Stage and event platform areas',
      'Guest and VIP facilities',
    ],
  },
  {
    number: '3',
    title: 'Structural and Civil Construction',
    items: [
      'Site preparation and foundation works',
      'RCC structural construction',
      'Long-span structural systems',
      'Post-tensioned slab construction where specified',
      'Structural steel fabrication and erection coordination',
      'PEB roofing and building envelope systems',
      'Masonry, flooring and finishing works',
    ],
  },
  {
    number: '4',
    title: 'Convention Centre Interior Fit-Out',
    items: [
      'Entrance lobbies and reception areas',
      'Stage and performance areas',
      'Ceiling and wall finishes',
      'Decorative and functional lighting',
      'Flooring and specialised finishes',
      'Banquet and dining interiors',
      'Backstage and service areas',
    ],
  },
  {
    number: '5',
    title: 'MEP and Building Services',
    items: [
      'Electrical distribution and power systems',
      'High-capacity lighting installations',
      'HVAC and ventilation systems',
      'Plumbing and sanitary facilities',
      'Fire detection and protection systems',
      'Emergency and exit lighting',
      'Water storage and pumping systems',
      'AV, public address and technical infrastructure coordination',
    ],
  },
  {
    number: '6',
    title: 'Supporting Convention Centre Facilities',
    items: [
      'Commercial kitchens',
      'Food preparation and service areas',
      'Guest rooms and accommodation facilities',
      'Administrative offices',
      'Meeting and conference rooms',
      'Service corridors and storage',
      'Parking and external development',
      'Internal roads, drainage and utilities',
    ],
  },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Project Requirement Assessment',
    description:
      'Understand the proposed venue capacity, hall dimensions, event requirements, site conditions, project budget and expected completion schedule.',
  },
  {
    number: '02',
    title: 'Structural and Engineering Coordination',
    description:
      'Coordinate architectural, structural, civil and MEP requirements. Assess long-span structural solutions and column-free spaces based on engineering feasibility.',
  },
  {
    number: '03',
    title: 'Civil and Structural Execution',
    description:
      'Execute foundations, RCC works, structural systems, roofing, masonry and associated building works according to approved drawings.',
  },
  {
    number: '04',
    title: 'MEP and Interior Integration',
    description:
      'Coordinate electrical, HVAC, plumbing, fire-safety, lighting and interior finishing requirements.',
  },
  {
    number: '05',
    title: 'Testing and Handover',
    description:
      'Complete relevant quality inspections, system testing, finishing checks and project documentation according to the agreed contract scope.',
  },
];

const ENGINEERING_CONSIDERATIONS = [
  { label: 'Hall capacity', detail: 'Seating layouts, occupant loads and functional circulation.' },
  { label: 'Structural design', detail: 'Clear spans, roof systems, column placement and structural loading.' },
  { label: 'Acoustics', detail: 'Sound control, reverberation and event-specific requirements.' },
  { label: 'HVAC', detail: 'Cooling, ventilation and indoor comfort for high-occupancy spaces.' },
  { label: 'Fire and life safety', detail: 'Fire detection, protection, emergency exits and evacuation provisions.' },
  { label: 'Electrical infrastructure', detail: 'Stage lighting, event power, AV equipment and backup requirements.' },
  { label: 'Accessibility', detail: 'Inclusive access, accessible facilities and suitable circulation.' },
  { label: 'Operational facilities', detail: 'Kitchens, banquet services, storage, parking and service access.' },
];

const WHY_CHOOSE = [
  'Turnkey civil and structural construction.',
  'Large event facility and marriage hall construction experience.',
  'Post-tensioned structural slab execution experience.',
  'PEB roofing and structural coordination.',
  'Integrated MEP infrastructure.',
  'Interior and finishing works.',
  'Project planning and execution coordination.',
];

const FAQS = [
  {
    question: 'Does AARAA undertake convention centre construction in Chennai?',
    answer:
      'Yes. AARAA provides civil, structural, interior and MEP construction services for convention centres, banquet halls, marriage halls and multipurpose event facilities.',
  },
  {
    question: 'Has AARAA completed a convention facility project?',
    answer:
      'AARAA has documented turnkey construction experience at KM Palace Royal Marriage Hall & Convention Centre in Kundrathur, Chennai, with a completed contract value of ₹7.74 Crore and approximately 12,000 sq. ft. of built-up area.',
  },
  {
    question: 'Can AARAA construct pillarless convention halls?',
    answer:
      'Large-span and pillarless hall solutions can be considered subject to architectural requirements, structural design, span, loading conditions and engineering feasibility.',
  },
  {
    question: 'Does AARAA undertake PEB roofing for convention centres?',
    answer:
      'PEB roofing and structural coordination can be included where appropriate to the architectural and engineering requirements of the project.',
  },
  {
    question: 'Can banquet halls and commercial kitchens be included?',
    answer:
      'Yes. Banquet spaces, dining areas, kitchens, service areas and supporting facilities can be included in the project scope.',
  },
  {
    question: 'Does AARAA provide MEP services for convention centres?',
    answer:
      'AARAA provides electrical, plumbing, HVAC and associated MEP construction services. Specialist AV, acoustic and other technical systems can be coordinated according to the agreed project scope.',
  },
  {
    question: 'Can an existing convention centre be renovated or expanded?',
    answer:
      'Existing facilities can be assessed for civil renovation, interior upgrades, structural modifications where technically feasible and MEP improvements.',
  },
  {
    question: 'What information is needed for a convention centre construction proposal?',
    answer:
      'Share the project location, land area, proposed built-up area, expected seating capacity, architectural drawings, BOQ, technical specifications and target project timeline.',
  },
];

export default function ConventionCentreView() {
  const canonicalUrl = `${SITE_URL}/convention-centre-construction-chennai/`;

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
      { '@type': 'ListItem', position: 2, name: 'Convention Centre Construction Contractors in Chennai', item: canonicalUrl },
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

        <section id="enquiry" className="ip-section">
          <div className="ip-wrap">
            <div className="ip-enquiry-grid">
              <div>
                <span className="ip-eyebrow">REQUEST A PROPOSAL</span>
                <h2>Planning a Convention Centre or Large Event Facility?</h2>
                <p>
                  Partner with AARAA Infrastructure for integrated civil, structural, roofing, interior and MEP
                  construction solutions.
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
                    <a href={`mailto:${AARAA_CONTACT.email}`}>{AARAA_CONTACT.email}</a>
                  </p>
                </div>
              </div>
              <div>
                <h3>Request a Convention Centre Construction Proposal</h3>
                <ConventionCentreForm />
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
            <Link href="/projects/">Projects</Link>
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
