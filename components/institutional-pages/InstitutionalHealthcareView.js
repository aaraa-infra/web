import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import InstitutionalHealthcareForm from '@/components/institutional-pages/InstitutionalHealthcareForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const PROJECT_TYPES = [
  {
    number: '1',
    title: 'Hospital Building Construction',
    description:
      'Construction execution for general hospitals, multispeciality hospitals, specialty hospitals and institutional medical facilities, including inpatient blocks, OPD buildings, consultation/treatment areas, emergency/critical-care infrastructure, administration and utility buildings.',
  },
  {
    number: '2',
    title: 'Medical College Construction',
    description:
      'Infrastructure development for medical education institutions and teaching hospitals, including academic and lecture blocks, department buildings, laboratories, libraries, faculty/administrative areas, student hostels and associated hospital buildings.',
  },
  {
    number: '3',
    title: 'Healthcare Campus Construction',
    description:
      'Integrated construction packages for multi-building healthcare developments, including main hospital blocks, specialty treatment buildings, diagnostic and laboratory blocks, medical/nursing college facilities, hostels and central utility infrastructure.',
  },
  {
    number: '4',
    title: 'Government Healthcare Institution Buildings',
    description:
      'Construction and renovation enquiries for public healthcare infrastructure, subject to the relevant procurement process and eligibility requirements, including government hospital buildings, medical college hospital blocks, maternal and child healthcare buildings and public diagnostic facilities.',
  },
  {
    number: '5',
    title: 'Medical Research and Laboratory Infrastructure',
    description:
      'Construction packages for medical research centres, biomedical research facilities, clinical research buildings, medical testing laboratories, public health research facilities and institutional laboratory buildings.',
  },
  {
    number: '6',
    title: 'Nursing and Allied Healthcare Education Facilities',
    description:
      'Infrastructure for nursing college academic blocks, nursing laboratories and simulation spaces, allied health science institutions, medical training centres, student hostels and academic/administrative facilities.',
  },
  {
    number: '7',
    title: 'Healthcare Infrastructure Renovation and Expansion',
    description:
      'Modernisation and expansion of existing institutional facilities, including additional hospital blocks, department extensions, interior upgrades, MEP modifications and supporting infrastructure.',
  },
];

const SERVICES = [
  {
    code: 'A',
    title: 'Civil and Structural Construction',
    items: [
      'Site development, preparatory works, foundation and substructure works',
      'RCC structural construction, masonry, partition works, plastering and waterproofing',
      'Flooring, wall finishes, external development, building extensions and structural rehabilitation',
    ],
  },
  {
    code: 'B',
    title: 'Institutional Interior Construction',
    items: [
      'Hospital and academic interiors, reception, waiting areas, patient rooms and wards',
      'Consultation rooms, administrative office interiors and medical college interiors',
      'Ceiling/partition systems, flooring/wall finishes, doors, joinery and wayfinding coordination',
    ],
  },
  {
    code: 'C',
    title: 'Mechanical, Electrical and Plumbing (MEP)',
    items: [
      'Electrical distribution systems, lighting and power infrastructure',
      'Plumbing, water supply, drainage and sanitation',
      'HVAC, ventilation, fire detection, firefighting, data/communication and equipment interfaces',
    ],
  },
  {
    code: 'D',
    title: 'Healthcare Specialist System Coordination',
    items: [
      'Medical gas pipeline, operating theatre, ICU and critical-care utility provisions',
      'Isolation-room engineering interfaces, radiation shielding and laboratory ventilation/exhaust',
      'Specialised filtration, controlled environments and medical equipment service connections',
    ],
  },
  {
    code: 'E',
    title: 'Renovation and Infrastructure Upgrades',
    items: [
      'Existing hospital building refurbishment, additional institutional building construction',
      'Department expansion, MEP system upgrades, structural repair and rehabilitation',
      'Healthcare interior modernisation, utility improvements and phased construction in operational campuses',
    ],
  },
];

const DELIVERY_APPROACH = [
  {
    number: '01',
    title: 'Project Brief and Requirement Assessment',
    description: 'Understand the institution, proposed building types, project location, development scale and execution requirements.',
  },
  {
    number: '02',
    title: 'Site and Technical Review',
    description: 'Review site conditions, architectural drawings, structural documentation, MEP drawings, BOQs and technical specifications.',
  },
  {
    number: '03',
    title: 'Scope Definition and Commercial Proposal',
    description: 'Identify the civil, interior and MEP responsibilities, exclusions, specialist packages, procurement requirements and project deliverables.',
  },
  {
    number: '04',
    title: 'Engineering and Procurement Coordination',
    description: 'Coordinate approved materials, construction sequencing, engineering interfaces, vendors and specialist contractors.',
  },
  {
    number: '05',
    title: 'Construction and Site Execution',
    description: 'Execute the agreed building construction, interior works, MEP installations and associated infrastructure packages.',
  },
  {
    number: '06',
    title: 'Quality Inspection and Handover',
    description: 'Complete inspections, applicable testing, documentation and handover activities according to the contractual scope and approved project requirements.',
  },
];

const REQUIREMENTS = [
  {
    title: 'Clinical and Institutional Workflow',
    description: 'Hospital and medical institution layouts must support patient movement, clinical operations, staff circulation, equipment access and service logistics.',
  },
  {
    title: 'Building Services Integration',
    description: 'Electrical, HVAC, plumbing, drainage, fire protection and other engineering services need coordinated planning across different departments and buildings.',
  },
  {
    title: 'Infection Prevention and Hygiene',
    description: 'Material selection, work-area segregation, dust management, cleanability and construction sequencing require particular attention in healthcare environments.',
  },
  {
    title: 'Accessibility and Patient Movement',
    description: 'Plan accessible circulation, ramps, lifts, entrances, waiting spaces and movement routes based on the approved building design and applicable requirements.',
  },
  {
    title: 'Fire and Life Safety',
    description: 'Coordinate fire detection, firefighting, emergency lighting, escape routes and life-safety provisions with qualified consultants and approved drawings.',
  },
  {
    title: 'Medical Equipment and Specialist Utilities',
    description: 'Coordinate equipment loads, service points, medical gas interfaces, ventilation requirements and specialist infrastructure against the equipment schedule and technical specifications.',
  },
  {
    title: 'Campus Infrastructure',
    description: 'Large healthcare developments may also require internal roads, drainage, water storage, electrical infrastructure, utility buildings, waste-handling interfaces and external development works.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
  { label: 'Healthcare Infrastructure Contractors in Chennai', href: '/healthcare-infrastructure-contractors-chennai/' },
  { label: 'Healthcare Construction in Chennai', href: '/healthcare-construction-chennai/' },
  { label: 'Hospital Construction Company in Chennai', href: '/hospital-construction-company-chennai/' },
  { label: 'Hospital Construction Contractors in Chennai', href: '/hospital-construction-contractors-chennai/' },
  { label: 'Multispeciality Hospital Construction in Chennai', href: '/multispeciality-hospital-construction-chennai/' },
  { label: 'Hospital MEP Contractors in Chennai', href: '/hospital-mep-contractors-chennai/' },
  { label: 'Hospital Renovation and Expansion in Chennai', href: '/hospital-renovation-expansion-chennai/' },
  { label: 'Healthcare Facility Fit-Out in Chennai', href: '/healthcare-facility-fitout-chennai/' },
  { label: 'Healthcare Interior Fit-Out in Chennai', href: '/healthcare-interior-fitout-chennai/' },
  { label: 'Medical College Construction in Chennai', href: '/medical-college-construction-chennai/' },
  { label: 'Nursing College Construction in Chennai', href: '/nursing-college-construction-chennai/' },
  { label: 'Diagnostic Centre Construction in Chennai', href: '/diagnostic-centre-construction-chennai/' },
  { label: 'Medical Research Centre Construction in Chennai', href: '/medical-research-centre-construction-chennai/' },
  { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
];

const FAQS = [
  {
    question: 'What is institutional healthcare construction?',
    answer:
      'Institutional healthcare construction covers the development of hospitals, medical colleges, healthcare campuses, medical research facilities, diagnostic buildings, nursing institutions and their supporting infrastructure.',
  },
  {
    question: 'Does AARAA undertake hospital building construction in Chennai?',
    answer:
      'AARAA welcomes enquiries for hospital construction packages covering civil, structural, interior and MEP works, subject to project scope, technical requirements and contractual conditions.',
  },
  {
    question: 'Does AARAA undertake medical college construction?',
    answer:
      'AARAA can consider construction packages for medical college academic blocks, laboratories, administrative buildings, hostels and associated institutional infrastructure.',
  },
  {
    question: 'Can AARAA execute multi-building healthcare campus projects?',
    answer:
      'Yes. AARAA can evaluate coordinated construction packages involving multiple buildings and associated infrastructure. The final scope and delivery responsibilities are established project by project.',
  },
  {
    question: 'Does AARAA undertake government healthcare construction projects?',
    answer:
      'AARAA welcomes eligible procurement enquiries and can assess tender requirements against its applicable credentials, registrations, technical qualifications and commercial capacity. Government registration, empanelment or tender eligibility should not be assumed.',
  },
  {
    question: 'Does institutional healthcare construction include MEP works?',
    answer:
      'Depending on the contract, MEP execution may include electrical systems, plumbing, drainage, HVAC, ventilation, fire-safety systems and utility infrastructure.',
  },
  {
    question: 'Can AARAA undertake hospital expansion and renovation?',
    answer:
      'Yes. AARAA welcomes enquiries for additional building construction, refurbishment, department expansion, civil modifications, interior upgrades and MEP infrastructure improvements.',
  },
  {
    question: 'Does AARAA execute medical gas and operating theatre systems?',
    answer:
      'AARAA can coordinate agreed building and MEP interfaces. Specialist medical gas installations, modular operating theatre systems, clinical engineering and commissioning require qualified specialist agencies.',
  },
  {
    question: 'What documents are required for a healthcare construction quotation?',
    answer:
      'Useful documents include the project brief, site details, architectural and structural drawings, MEP drawings, BOQ, specifications, estimated project value, procurement requirements and expected timeline.',
  },
  {
    question: 'Does AARAA provide complete healthcare project design and statutory approvals?',
    answer:
      'These responsibilities must be defined separately. Architectural, clinical, structural and specialist engineering design, statutory approvals and healthcare accreditation require the relevant qualified consultants and authorities unless expressly included through an agreed professional scope.',
  },
];

export default function InstitutionalHealthcareView() {
  const canonicalUrl = `${SITE_URL}/institutional-healthcare-construction-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss an institutional healthcare construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Institutional Healthcare Construction Company in Chennai', item: canonicalUrl },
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
              <span>Institutional Healthcare Construction Company in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">INSTITUTIONAL INFRASTRUCTURE | HEALTHCARE EPC</p>
            <h1>Institutional Healthcare Construction Company in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Integrated Civil, Interior and MEP Execution for Hospitals, Medical Colleges and Healthcare Campuses
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure provides construction and EPC execution services for institutional healthcare
              infrastructure, including hospital buildings, medical college facilities, healthcare campuses, diagnostic
              infrastructure, medical research facilities and associated institutional buildings. From new building
              construction and structural works to interior fit-outs, engineering services, renovation and
              infrastructure expansion, we support healthcare developers, institutional management teams, project
              consultants and procurement organisations through coordinated project execution.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Discuss Your Healthcare Project
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ip-btn ip-btn--secondary"
              >
                Request a Project Quotation
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/institutional-healthcare-construction-chennai.webp"
                  alt="institutional-healthcare-construction-chennai"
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
              <p className="ip-eyebrow">INSTITUTIONAL HEALTHCARE PROJECT TYPES</p>
              <h2>Construction Solutions for Healthcare Institutions</h2>
            </div>
            <div className="ip-grid-2">
              {PROJECT_TYPES.map((item) => (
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
              <p className="ip-eyebrow">OUR CONSTRUCTION AND EPC SERVICES</p>
              <h2>Integrated Civil, Interior and MEP Project Execution</h2>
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
              <p className="ip-eyebrow">PROJECT DELIVERY APPROACH</p>
              <h2>Coordinated Execution for Complex Healthcare Institutions</h2>
            </div>
            <div className="ip-grid-3">
              {DELIVERY_APPROACH.map((step) => (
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
                <p className="ip-eyebrow">HEALTHCARE INFRASTRUCTURE REQUIREMENTS</p>
                <h2>Key Planning Considerations for Institutional Healthcare Projects</h2>
                <ul className="ip-list">
                  {REQUIREMENTS.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.description}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">HEALTHCARE PROJECT LOCATIONS</p>
                <h2>Chennai and Surrounding Regions</h2>
                <p>
                  AARAA welcomes project enquiries from healthcare developers, hospital management organisations,
                  educational institutions, consultants and procurement teams operating across:
                </p>
                <ul className="ip-list">
                  <li>Guindy and Ekkattuthangal</li>
                  <li>Kilpauk and Poonamallee</li>
                  <li>Anna Nagar and Mogappair</li>
                  <li>Porur and Manapakkam</li>
                  <li>Adyar and OMR</li>
                  <li>Perungudi and Sholinganallur</li>
                  <li>Tambaram and Chromepet</li>
                  <li>Chengalpattu and surrounding districts</li>
                  <li>Sriperumbudur and other Tamil Nadu project locations</li>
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
              <h2>Institutional Healthcare Construction FAQs</h2>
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
                <h2>Planning an Institutional Healthcare Construction Project in Chennai?</h2>
                <p>
                  Partner with AARAA Infrastructure for coordinated civil, interior and MEP construction execution.
                  Whether you are planning a hospital building, medical college, healthcare campus, diagnostic
                  facility, research centre or institutional renovation, share your project requirements with our team.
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
                    Request a Project Consultation
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Project Enquiry</h3>
                <InstitutionalHealthcareForm />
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
            <Link href="/healthcare-infrastructure-contractors-chennai/">Healthcare Infrastructure</Link>
            <Link href="/hospital-construction-company-chennai/">Hospital Construction</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
