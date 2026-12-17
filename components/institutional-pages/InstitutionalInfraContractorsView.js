import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import InstitutionalInfraContractorsForm from '@/components/institutional-pages/InstitutionalInfraContractorsForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const PROJECT_CATEGORIES = [
  {
    number: '1',
    title: 'Educational Campus Infrastructure',
    description:
      'Construction and infrastructure packages for school campuses, college and university campuses, polytechnic institutions, engineering and technical institutions, academic and administrative blocks, libraries, laboratories, workshops, student hostels, dining facilities and campus roads.',
  },
  {
    number: '2',
    title: 'Healthcare Infrastructure',
    description:
      'Institutional healthcare construction packages covering general and multispeciality hospitals, medical college buildings, hospital extensions, healthcare administration blocks, diagnostic centre buildings, medical research facilities, nursing colleges and hospital utility buildings.',
  },
  {
    number: '3',
    title: 'Government and Public Institutional Infrastructure',
    description:
      'Construction enquiries for government administrative buildings, public educational institutions, government hospital infrastructure, public training centres, departmental office buildings, community facilities and public infrastructure renovation. Participation in public procurement is subject to applicable tender conditions and eligibility.',
  },
  {
    number: '4',
    title: 'Research and Scientific Infrastructure',
    description:
      'Construction packages for research institutions, scientific research centres, medical research facilities, engineering and testing laboratories, technology development centres and institutional innovation facilities.',
  },
  {
    number: '5',
    title: 'Institutional Residential Infrastructure',
    description:
      "University hostels, boys' and girls' hostels, staff accommodation, institutional residential blocks, common dining facilities and recreation and support buildings.",
  },
  {
    number: '6',
    title: 'Training and Skill Development Infrastructure',
    description:
      'Technical training centres, vocational education facilities, industrial training institutions, skill-development campuses, workshop buildings and corporate learning facilities.',
  },
  {
    number: '7',
    title: 'Assembly, Sports and Community Infrastructure',
    description:
      'Institutional auditoriums, convention centres, indoor sports facilities, examination centres, multipurpose halls, institutional dining facilities and assembly infrastructure.',
  },
];

const SERVICES = [
  {
    code: 'A',
    title: 'Institutional Building Construction',
    items: [
      'Site preparation, development, foundation and substructure works',
      'RCC frame construction, structural concrete works, masonry and partitions',
      'Plastering, waterproofing, flooring, wall finishes, extensions and external development',
    ],
  },
  {
    code: 'B',
    title: 'Campus Infrastructure Development',
    items: [
      'Internal campus roads, pavements, pedestrian pathways and compound walls/gates',
      'Stormwater drainage, sewerage and drainage networks, water storage and distribution',
      'Utility buildings, electrical service infrastructure, landscaping interfaces and external lighting',
    ],
  },
  {
    code: 'C',
    title: 'Institutional Interior Works',
    items: [
      'Academic block, classroom, lecture hall, hospital and administrative office interiors',
      'Laboratory, library, auditorium and multipurpose hall interiors',
      'Ceiling/partition systems, flooring/wall finishes, doors, joinery and signage coordination',
    ],
  },
  {
    code: 'D',
    title: 'Mechanical, Electrical and Plumbing',
    items: [
      'Electrical distribution, power, lighting, cable routing, panels, earthing and emergency lighting',
      'HVAC systems, ventilation systems, mechanical utility provisions and equipment interfaces',
      'Water supply, drainage, sanitation, plumbing fixtures, fire detection, firefighting and escape-route coordination',
    ],
  },
  {
    code: 'E',
    title: 'Institutional EPC and Turnkey Packages',
    items: [
      'Civil and structural construction, institutional interiors, electrical, mechanical and plumbing',
      'External development, associated infrastructure coordination, procurement and construction execution',
    ],
  },
  {
    code: 'F',
    title: 'Renovation, Repair and Expansion',
    items: [
      'Existing campus refurbishment, building extensions, academic block and hospital upgrades',
      'Structural repairs, waterproofing, rehabilitation, interior modernisation and MEP upgrades',
      'Phased construction in occupied institutions',
    ],
  },
];

const EXECUTION_STEPS = [
  {
    number: '01',
    title: 'Project Brief and Requirement Assessment',
    description: 'Understand the institution, development type, project location, infrastructure requirements, proposed area and delivery expectations.',
  },
  {
    number: '02',
    title: 'Site and Technical Assessment',
    description: 'Review site conditions, available drawings, structural documentation, MEP layouts, BOQs, specifications and existing infrastructure.',
  },
  {
    number: '03',
    title: 'Scope Definition and Commercial Proposal',
    description: 'Define construction packages, inclusions, exclusions, specialist responsibilities, procurement requirements and commercial terms.',
  },
  {
    number: '04',
    title: 'Engineering and Procurement Coordination',
    description: 'Coordinate approved materials, technical submittals, vendor packages, engineering interfaces and construction sequencing.',
  },
  {
    number: '05',
    title: 'Site Mobilisation and Execution',
    description: 'Plan manpower, equipment, materials, site access, safety arrangements and construction activities.',
  },
  {
    number: '06',
    title: 'Quality Checks and Handover',
    description: 'Complete applicable inspections, testing, snag rectification, documentation and handover activities in line with the contract.',
  },
];

const CONSIDERATIONS = [
  {
    title: 'Integrated Campus Planning',
    description: 'Coordinate building locations, circulation, utilities, access routes, pedestrian movement and future expansion requirements.',
  },
  {
    title: 'Structural Design and Durability',
    description: 'Construction should follow approved structural designs, appropriate material specifications, site conditions and engineering requirements.',
  },
  {
    title: 'Building Services Coordination',
    description: 'Electrical, HVAC, plumbing, drainage and fire-safety systems need to be coordinated across buildings and shared infrastructure.',
  },
  {
    title: 'Accessibility and Safety',
    description: 'Provide appropriate access, ramps, lifts, accessible facilities, emergency routes and life-safety provisions based on applicable standards and approved designs.',
  },
  {
    title: 'Occupied-Campus Construction',
    description: 'Where institutions continue operating during construction, plan phased work, segregated access, dust control, noise management and restricted work areas.',
  },
  {
    title: 'Utility and External Infrastructure',
    description: 'Water supply, sewerage, stormwater drainage, power distribution and internal roads are important components of campus-level infrastructure.',
  },
  {
    title: 'Future Expansion and Maintenance',
    description: 'Consider service accessibility, building durability, utility capacity, maintenance requirements and provision for future institutional growth.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
  { label: 'Institutional Building Contractors in Chennai', href: '/institutional-building-contractors-chennai/' },
  { label: 'Institutional EPC Contractors in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Institutional Healthcare Construction in Chennai', href: '/institutional-healthcare-construction-chennai/' },
  { label: 'Government Institutional EPC Contractors in Chennai', href: '/government-institutional-epc-contractors-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
  { label: 'Administrative Building Contractors in Chennai', href: '/administrative-building-contractors-chennai/' },
  { label: 'Educational Construction in Chennai', href: '/educational-construction-chennai/' },
  { label: 'Educational Infrastructure Contractors in Chennai', href: '/educational-infrastructure-contractors-chennai/' },
  { label: 'Polytechnic College Construction in Chennai', href: '/polytechnic-college-construction-chennai/' },
  { label: 'University Campus Construction in Tamil Nadu', href: '/university-campus-construction-tamil-nadu/' },
  { label: 'Educational Hostel Construction in Chennai', href: '/educational-hostel-construction-chennai/' },
  { label: 'Healthcare Infrastructure Contractors in Chennai', href: '/healthcare-infrastructure-contractors-chennai/' },
  { label: 'Hospital Construction Company in Chennai', href: '/hospital-construction-company-chennai/' },
  { label: 'Healthcare Facility Fit-Out in Chennai', href: '/healthcare-facility-fitout-chennai/' },
  { label: 'Medical College Construction in Chennai', href: '/medical-college-construction-chennai/' },
  { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
  { label: 'Research Institution Construction in Chennai', href: '/research-institution-construction-chennai/' },
  { label: 'Hostel Building Contractors in Chennai', href: '/hostel-building-contractors-chennai/' },
  { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
  { label: 'Convention Centre Construction in Chennai', href: '/convention-centre-construction-chennai/' },
  { label: 'Auditorium Construction Contractors in Chennai', href: '/auditorium-construction-contractors-chennai/' },
  { label: 'Sports Complex Construction in Chennai', href: '/sports-complex-construction-chennai/' },
];

const FAQS = [
  {
    question: 'What is institutional infrastructure construction?',
    answer:
      'Institutional infrastructure construction includes the buildings, utilities, services and supporting facilities required by educational institutions, hospitals, government organisations, research centres and other institutional developments.',
  },
  {
    question: 'Who are institutional infrastructure contractors in Chennai?',
    answer:
      'Institutional infrastructure contractors undertake construction packages for institutional buildings, campuses, utilities, external development, civil works, interiors and MEP systems. AARAA Infrastructure welcomes enquiries for these project categories.',
  },
  {
    question: 'Does AARAA undertake complete institutional campus development?',
    answer:
      'AARAA can evaluate integrated construction packages involving multiple buildings and associated campus infrastructure, depending on project scope, drawings, procurement requirements and contractual responsibilities.',
  },
  {
    question: 'What types of institutional infrastructure can AARAA execute?',
    answer:
      'Potential project categories include educational campuses, healthcare facilities, government buildings, hostels, laboratories, research facilities, training centres, auditoriums and supporting infrastructure.',
  },
  {
    question: 'Does institutional infrastructure construction include external development?',
    answer:
      'Depending on the agreed scope, external development may include internal roads, pedestrian pathways, drainage, water distribution, utility infrastructure, compound walls and site development.',
  },
  {
    question: 'Does AARAA provide institutional EPC contracting?',
    answer:
      'AARAA can evaluate integrated civil, structural, interior and MEP contracting packages. Procurement, specialist systems, design and commissioning responsibilities must be defined in the project agreement.',
  },
  {
    question: 'Can AARAA undertake government institutional infrastructure projects?',
    answer:
      'AARAA welcomes relevant procurement enquiries and can assess individual tender requirements against applicable technical, financial and registration criteria. Tender eligibility, PWD registration and government empanelment must not be assumed.',
  },
  {
    question: 'Can institutional construction be carried out on an operational campus?',
    answer:
      'Phased execution can be planned where feasible, with access segregation, restricted work zones, noise and dust controls, pedestrian safety arrangements and coordination with institutional management.',
  },
  {
    question: 'Does AARAA undertake institutional renovation and expansion?',
    answer:
      'Yes. AARAA welcomes enquiries for building extensions, structural repairs, interior modernisation, MEP upgrades, campus infrastructure improvements and refurbishment packages.',
  },
  {
    question: 'What documents are needed for an institutional infrastructure quotation?',
    answer:
      'Useful documents include the project brief, site location, building schedule, site plan, architectural drawings, structural drawings, MEP drawings, BOQ, specifications, procurement requirements and expected completion schedule.',
  },
  {
    question: 'Does AARAA provide architectural design and statutory approvals?',
    answer:
      'These responsibilities must be agreed separately. Architectural, structural and specialist engineering design, statutory approvals and professional certifications require qualified consultants and relevant authorities unless expressly included through an agreed scope.',
  },
];

export default function InstitutionalInfraContractorsView() {
  const canonicalUrl = `${SITE_URL}/institutional-infrastructure-contractors-chennai/`;
  const whatsappUrl =
    'https://wa.me/918681003111?text=Hello%20AARAA%20Infrastructure%2C%20I%20am%20looking%20for%20institutional%20infrastructure%20contractors%20in%20Chennai.%20Please%20contact%20me%20about%20my%20project.';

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
      { '@type': 'ListItem', position: 2, name: 'Institutional Infrastructure Contractors in Chennai', item: canonicalUrl },
    ],
  };

  return (
    <div className="ip-shell">
      <IndustrialHeader />

      <main>
        <section className="ip-hero">
          <div className="ip-wrap">
            <nav className="ip-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Institutional Infrastructure Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">INSTITUTIONAL INFRASTRUCTURE | EPC | CIVIL | MEP</p>
            <h1>Institutional Infrastructure Contractors in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Integrated Construction and Infrastructure Execution for Educational, Healthcare and Public Institutions
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure undertakes institutional infrastructure construction packages for educational
              campuses, healthcare institutions, government facilities, research centres and large institutional
              developments. Our execution capabilities cover civil and structural construction, institutional
              buildings, interior works, MEP infrastructure, campus utilities, external development, renovation and
              expansion.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Discuss Your Institutional Project
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ip-btn ip-btn--secondary"
              >
                WhatsApp Our Team
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/institutional-infrastructure-contractors-chennai.webp"
                  alt="institutional-infrastructure-contractors-chennai"
                  width={1200}
                  height={675}
                  style={{ width: '100%', height: 'auto', borderRadius: '14px', objectFit: 'cover', display: 'block', boxShadow: '0 14px 34px rgba(15, 23, 42, 0.12)' }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">INSTITUTIONAL INFRASTRUCTURE PROJECT CATEGORIES</p>
              <h2>Infrastructure Solutions Across Institutional Sectors</h2>
            </div>
            <div className="ip-grid-2">
              {PROJECT_CATEGORIES.map((item) => (
                <div key={item.number} className="ip-card">
                  <h3>
                    {item.number}. {item.title}
                  </h3>
                  <p style={{ marginBottom: 0 }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">OUR INSTITUTIONAL INFRASTRUCTURE SERVICES</p>
              <h2>Integrated Civil, Structural, Interior and MEP Contracting</h2>
            </div>
            <div className="ip-grid-2">
              {SERVICES.map((service) => (
                <div key={service.code} className="ip-card">
                  <h3>
                    {service.code}. {service.title}
                  </h3>
                  <ul className="ip-list">
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">INSTITUTIONAL INFRASTRUCTURE EXECUTION</p>
              <h2>From Project Assessment to Infrastructure Handover</h2>
            </div>
            <div className="ip-grid-3">
              {EXECUTION_STEPS.map((step) => (
                <div key={step.number} className="ip-card">
                  <span className="ip-step-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-grid-2">
              <div className="ip-card">
                <p className="ip-eyebrow">KEY CONSIDERATIONS</p>
                <h2>Planning for Long-Term Institutional Performance</h2>
                <ul className="ip-list">
                  {CONSIDERATIONS.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.description}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">INSTITUTIONAL INFRASTRUCTURE OPPORTUNITIES IN CHENNAI</p>
                <h2>Supporting Institutional Development Across Chennai</h2>
                <p>Relevant institutional development locations include:</p>
                <ul className="ip-list">
                  <li>Guindy and Taramani</li>
                  <li>Adyar and Perungudi</li>
                  <li>Anna Nagar and Mogappair</li>
                  <li>Kilpauk and Egmore</li>
                  <li>Porur and Poonamallee</li>
                  <li>Tambaram and Chromepet</li>
                  <li>OMR and Sholinganallur</li>
                  <li>Chengalpattu and Sriperumbudur</li>
                  <li>Other institutional locations across Tamil Nadu</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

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
              <h2>Institutional Infrastructure Contractors FAQs</h2>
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
                <h2>Planning an Institutional Infrastructure Project in Chennai?</h2>
                <p>
                  Build your next institutional development with coordinated civil, structural, interior and MEP
                  execution. AARAA Infrastructure welcomes enquiries from educational institutions, healthcare
                  organisations, institutional developers, government procurement teams, architects, consultants and
                  project management companies.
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
                    Discuss Your Project on WhatsApp
                  </a>
                </div>
              </div>
              <div>
                <h3>Request an Infrastructure Quotation</h3>
                <InstitutionalInfraContractorsForm />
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
            <Link href="/institutional-building-contractors-chennai/">Institutional Buildings</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
