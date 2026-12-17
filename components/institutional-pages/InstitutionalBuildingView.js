import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import InstitutionalBuildingForm from '@/components/institutional-pages/InstitutionalBuildingForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const BUILDING_TYPES = [
  {
    number: '1',
    title: 'Educational Institution Buildings',
    description:
      'Construction packages for schools, colleges, universities, polytechnics and educational campuses, including academic and classroom blocks, lecture halls, administrative buildings, libraries, laboratories, workshops, hostels, auditoriums and dining halls.',
  },
  {
    number: '2',
    title: 'Healthcare Institution Buildings',
    description:
      'Construction and infrastructure packages for general and multispeciality hospitals, medical college buildings, hospital extensions, healthcare administration blocks, diagnostic centre buildings, medical research facilities and nursing colleges.',
  },
  {
    number: '3',
    title: 'Government and Public Institutional Buildings',
    description:
      'Construction enquiries for government administrative buildings, public educational and healthcare buildings, training and skill-development facilities, departmental offices and community buildings. Government tender participation is subject to specific eligibility and registration requirements.',
  },
  {
    number: '4',
    title: 'Research and Laboratory Buildings',
    description:
      'Research institution buildings, scientific and medical research centres, engineering laboratories, testing facilities, technology development centres and institutional innovation facilities.',
  },
  {
    number: '5',
    title: 'Institutional Hostel Buildings',
    description:
      "Boys' and girls' hostels, university accommodation, college hostels, staff accommodation, institutional residential blocks and common dining/recreation facilities.",
  },
  {
    number: '6',
    title: 'Training and Skill Development Buildings',
    description:
      'Technical training centres, vocational education facilities, industrial training buildings, skill-development centres, workshop buildings and corporate training infrastructure.',
  },
  {
    number: '7',
    title: 'Assembly and Multipurpose Institutional Buildings',
    description:
      'Auditoriums, convention centres, indoor sports facilities, examination centres, multipurpose halls and institutional dining and assembly facilities.',
  },
];

const SERVICES = [
  {
    code: 'A',
    title: 'Civil and Structural Construction',
    items: [
      'Site preparation, development, foundation and substructure works',
      'RCC frame construction, structural concrete works, masonry and partitions',
      'Plastering, waterproofing, flooring, wall finishes and external development',
      'Building extensions, modifications and structural rehabilitation subject to engineering assessment',
    ],
  },
  {
    code: 'B',
    title: 'Institutional Interior Construction',
    items: [
      'Academic block, classroom, lecture hall, hospital and administrative office interiors',
      'Library, laboratory, auditorium and multipurpose hall interiors',
      'Ceiling and partition systems, flooring, wall finishes, doors, joinery and signage coordination',
    ],
  },
  {
    code: 'C',
    title: 'MEP Contracting',
    items: [
      'Electrical distribution, power, lighting, emergency lighting and earthing',
      'HVAC systems, ventilation systems, mechanical utility provisions and equipment interfaces',
      'Water supply, drainage, sanitation, plumbing fixtures and water storage',
      'Fire detection, alarm infrastructure, firefighting interfaces and escape-route coordination',
    ],
  },
  {
    code: 'D',
    title: 'Institutional Turnkey EPC Packages',
    items: [
      'Civil construction and structural works',
      'Interior finishing, electrical installation and mechanical services',
      'Plumbing, drainage, external development and associated infrastructure coordination',
    ],
  },
  {
    code: 'E',
    title: 'Renovation, Repair and Expansion',
    items: [
      'Existing institutional building renovation, academic block and hospital department extensions',
      'Structural repairs, waterproofing, rehabilitation, interior modernisation and MEP upgrades',
      'Phased construction in occupied facilities',
    ],
  },
];

const EXECUTION_STEPS = [
  {
    number: '01',
    title: 'Project Requirement Assessment',
    description: 'Understand the institution, building category, site location, project size, budget expectations and proposed delivery schedule.',
  },
  {
    number: '02',
    title: 'Site and Drawing Review',
    description: 'Review available architectural, structural and MEP drawings, BOQs, specifications and site conditions.',
  },
  {
    number: '03',
    title: 'Scope and Commercial Planning',
    description: 'Define construction packages, material specifications, exclusions, specialist requirements, procurement responsibilities and commercial terms.',
  },
  {
    number: '04',
    title: 'Engineering and Procurement Coordination',
    description: 'Coordinate construction materials, technical submittals, subcontractors, equipment interfaces and site mobilisation.',
  },
  {
    number: '05',
    title: 'Construction and Quality Execution',
    description: 'Execute the agreed civil, structural, interior and MEP works with planned inspections and quality checks.',
  },
  {
    number: '06',
    title: 'Completion and Handover',
    description: 'Complete applicable testing, snag rectification, documentation and contractual handover activities.',
  },
];

const KEY_FACTORS = [
  {
    title: 'Structural Reliability',
    description: 'The structural design, foundation system and construction methodology should be based on approved engineering documentation and site conditions.',
  },
  {
    title: 'Functional Space Planning',
    description: 'Classrooms, laboratories, hospitals, hostels and administrative spaces require different circulation, service and operational arrangements.',
  },
  {
    title: 'MEP Coordination',
    description: 'Electrical, HVAC, plumbing, drainage and fire-safety systems should be coordinated with the architectural and structural design.',
  },
  {
    title: 'Accessibility',
    description: 'Plan accessible entrances, ramps, lifts, toilets, circulation and other provisions according to applicable accessibility requirements and approved designs.',
  },
  {
    title: 'Durability and Maintenance',
    description: 'Consider building materials, high-traffic finishes, waterproofing, service accessibility and long-term maintenance needs.',
  },
  {
    title: 'Construction Phasing',
    description: 'For occupied campuses and operational institutions, construction may require restricted access, segregated work areas, noise and dust control, and phased execution.',
  },
  {
    title: 'Procurement Transparency',
    description: 'Clearly define the BOQ, specifications, scope inclusions, exclusions, milestone payments, completion requirements and handover responsibilities.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
  { label: 'Institutional EPC Contractors in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Government Institutional EPC Contractors in Chennai', href: '/government-institutional-epc-contractors-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
  { label: 'Administrative Building Contractors in Chennai', href: '/administrative-building-contractors-chennai/' },
  { label: 'Educational Infrastructure Contractors in Chennai', href: '/educational-infrastructure-contractors-chennai/' },
  { label: 'Polytechnic College Construction in Chennai', href: '/polytechnic-college-construction-chennai/' },
  { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Institutional Healthcare Construction in Chennai', href: '/institutional-healthcare-construction-chennai/' },
  { label: 'Healthcare Infrastructure Contractors in Chennai', href: '/healthcare-infrastructure-contractors-chennai/' },
  { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
  { label: 'Research Institution Construction in Chennai', href: '/research-institution-construction-chennai/' },
  { label: 'Hostel Building Contractors in Chennai', href: '/hostel-building-contractors-chennai/' },
  { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
  { label: 'Auditorium Construction Contractors in Chennai', href: '/auditorium-construction-contractors-chennai/' },
  { label: 'Convention Centre Construction in Chennai', href: '/convention-centre-construction-chennai/' },
];

const FAQS = [
  {
    question: 'Who are institutional building contractors?',
    answer:
      'Institutional building contractors undertake construction and infrastructure works for schools, colleges, universities, hospitals, government buildings, hostels, research facilities and other institutional developments.',
  },
  {
    question: 'Does AARAA Infrastructure undertake institutional building construction in Chennai?',
    answer:
      'Yes. AARAA welcomes institutional construction enquiries involving civil, structural, interior and MEP execution packages, based on project requirements and agreed contractual scope.',
  },
  {
    question: 'What types of institutional buildings can AARAA undertake?',
    answer:
      'Potential project categories include educational buildings, healthcare facilities, medical colleges, administrative blocks, hostels, laboratories, training centres, auditoriums and associated campus infrastructure.',
  },
  {
    question: 'Does AARAA provide turnkey institutional construction?',
    answer:
      'AARAA can evaluate integrated civil, interior and MEP contracting packages. The exact turnkey scope, procurement responsibilities, specialist systems and commissioning obligations are established in the project agreement.',
  },
  {
    question: 'Does AARAA undertake institutional renovation and expansion?',
    answer:
      'Yes. AARAA welcomes enquiries for institutional refurbishment, structural repairs, building extensions, interior upgrades, MEP improvements and additional facilities.',
  },
  {
    question: 'Can AARAA work on government institutional construction tenders?',
    answer:
      "AARAA can assess government and public-sector tender opportunities against the applicable qualification criteria. Participation is subject to the specific tender's registration, experience, financial and technical requirements.",
  },
  {
    question: 'Does institutional building construction include MEP works?',
    answer:
      'Depending on the project scope, MEP works can include electrical systems, lighting, HVAC, ventilation, plumbing, drainage, fire detection and firefighting infrastructure.',
  },
  {
    question: 'Can construction be carried out in an operational institution?',
    answer:
      'Phased execution can be planned where feasible, with suitable access segregation, dust and noise controls, restricted work areas and coordination with institutional management.',
  },
  {
    question: 'What information is required for a construction quotation?',
    answer:
      'Share the project location, building type, approximate built-up area, architectural drawings, structural drawings, MEP drawings, BOQ, technical specifications and expected completion timeline.',
  },
  {
    question: 'Does AARAA provide architectural design and statutory approvals?',
    answer:
      'These services must be separately defined in the project scope. Architectural design, specialist engineering, statutory approvals and professional certifications require the relevant qualified consultants and authorities unless expressly included through an agreed arrangement.',
  },
];

export default function InstitutionalBuildingView() {
  const canonicalUrl = `${SITE_URL}/institutional-building-contractors-chennai/`;
  const whatsappUrl =
    'https://wa.me/918681003111?text=Hello%20AARAA%20Infrastructure%2C%20I%20am%20looking%20for%20institutional%20building%20contractors%20in%20Chennai.%20Please%20contact%20me%20regarding%20my%20project.';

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
      { '@type': 'ListItem', position: 2, name: 'Institutional Building Contractors in Chennai', item: canonicalUrl },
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
              <span>Institutional Building Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">INSTITUTIONAL CONSTRUCTION | CIVIL | INTERIORS | MEP</p>
            <h1>Institutional Building Contractors in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Building Functional, Durable and Future-Ready Institutional Infrastructure
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure undertakes institutional building construction and contracting packages for
              educational institutions, healthcare organisations, public facilities, training centres and large
              institutional developments. From structural and civil construction to interior finishing, MEP services,
              renovation and campus infrastructure, we coordinate project execution around approved drawings, BOQs,
              technical specifications and client requirements.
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
                  src="/image/blog/AARAA_Institutional_Images_16x9/institutional-building-contractors-chennai.webp"
                  alt="institutional-building-contractors-chennai"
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
              <p className="ip-eyebrow">TYPES OF INSTITUTIONAL BUILDINGS</p>
              <h2>Institutional Building Construction Across Multiple Sectors</h2>
            </div>
            <div className="ip-grid-2">
              {BUILDING_TYPES.map((item) => (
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
              <p className="ip-eyebrow">OUR INSTITUTIONAL CONSTRUCTION SERVICES</p>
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
              <p className="ip-eyebrow">INSTITUTIONAL PROJECT EXECUTION</p>
              <h2>A Structured Approach to Institutional Building Construction</h2>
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
                <p className="ip-eyebrow">WHAT INSTITUTIONAL OWNERS SHOULD CONSIDER</p>
                <h2>Key Factors in Selecting an Institutional Building Contractor</h2>
                <ul className="ip-list">
                  {KEY_FACTORS.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.description}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">INSTITUTIONAL CONSTRUCTION IN CHENNAI</p>
                <h2>Serving Institutional Development Across Chennai</h2>
                <p>AARAA welcomes enquiries for institutional construction across:</p>
                <ul className="ip-list">
                  <li>Guindy and Taramani</li>
                  <li>Adyar and Perungudi</li>
                  <li>Anna Nagar and Mogappair</li>
                  <li>Kilpauk and Egmore</li>
                  <li>Porur and Poonamallee</li>
                  <li>Tambaram and Chromepet</li>
                  <li>OMR and Sholinganallur</li>
                  <li>Chengalpattu and Sriperumbudur</li>
                  <li>Other project locations across Tamil Nadu</li>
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
              <h2>Institutional Building Contractors FAQs</h2>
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
                <h2>Looking for Institutional Building Contractors in Chennai?</h2>
                <p>
                  Discuss your next institutional construction project with AARAA Infrastructure. We welcome enquiries
                  from educational institutions, healthcare organisations, government procurement teams, developers,
                  architects, consultants and project management companies.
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
                <h3>Request a Construction Quotation</h3>
                <InstitutionalBuildingForm />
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
