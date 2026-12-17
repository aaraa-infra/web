import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import DiagnosticCentreForm from '@/components/institutional-pages/DiagnosticCentreForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const PROJECT_TYPES = [
  {
    number: '1',
    title: 'Integrated Diagnostic Centre Construction',
    description:
      'Construction and fit-out for facilities combining pathology, radiology, imaging, consultation and preventive health-check services under one location.',
  },
  {
    number: '2',
    title: 'Pathology Laboratory Construction',
    description:
      'Building and interior execution for clinical pathology, biochemistry, haematology, microbiology and other diagnostic laboratory environments.',
  },
  {
    number: '3',
    title: 'Medical Imaging Centre Construction',
    description:
      'Infrastructure for diagnostic imaging facilities including MRI facility rooms, CT scan rooms, digital X-ray facilities, ultrasound rooms, mammography rooms and DEXA facilities. Imaging equipment selection, shielding design and specialist installation requirements must be coordinated with qualified equipment and radiation-protection specialists.',
  },
  {
    number: '4',
    title: 'Radiology Centre Construction',
    description:
      'Civil, interior and MEP packages for radiology departments and standalone imaging centres, including patient preparation, examination, control and supporting rooms.',
  },
  {
    number: '5',
    title: 'Preventive Health Check-Up Centre Construction',
    description:
      'Construction and fit-out for facilities offering diagnostic testing, health screening, consultation and preventive healthcare services.',
  },
  {
    number: '6',
    title: 'Collection Centre and Sample Processing Facility',
    description:
      'Infrastructure for diagnostic sample collection, patient reception, sample storage, processing and associated operational areas.',
  },
  {
    number: '7',
    title: 'Diagnostic Centre Renovation and Expansion',
    description:
      'Modernisation, refurbishment, additional testing rooms, laboratory upgrades and expansion of existing diagnostic facilities.',
  },
];

const SERVICES = [
  {
    code: 'A',
    title: 'Civil and Structural Construction',
    items: [
      'Diagnostic centre building construction',
      'Foundation and RCC structural works',
      'Masonry, internal partitions, flooring and wall finishing',
      'Waterproofing, roofing, doors, windows and glazing',
      'External development and structural alterations subject to engineering assessment',
    ],
  },
  {
    code: 'B',
    title: 'Diagnostic Laboratory Interior Fit-Out',
    items: [
      'Laboratory flooring, finishes, workstations and counters',
      'Sample reception and processing areas, storage and cabinetry coordination',
      'Staff work areas, wash stations and utility provisions',
      'Electrical, data, plumbing, drainage, ventilation and HVAC coordination',
    ],
  },
  {
    code: 'C',
    title: 'Medical Imaging Facility Construction',
    items: [
      'MRI and CT scan room construction interfaces, X-ray and radiology room provisions',
      'Patient preparation, changing areas and imaging equipment control rooms',
      'Equipment access, movement planning, electrical and cooling infrastructure coordination',
      'Specialist shielding and equipment installation interfaces per approved specialist designs',
    ],
  },
  {
    code: 'D',
    title: 'Electrical and MEP Works',
    items: [
      'Electrical distribution, dedicated equipment power provisions and lighting',
      'Earthing, electrical safety, plumbing, water supply, drainage and sanitation',
      'HVAC, ventilation systems, fire detection and firefighting coordination',
      'Data, networking, communication infrastructure and utility rooms',
    ],
  },
  {
    code: 'E',
    title: 'Specialised Laboratory Infrastructure Coordination',
    items: [
      'Laboratory exhaust, ventilation and controlled temperature environments',
      'Medical-grade water, refrigeration and cold storage utility interfaces',
      'Sample processing areas, gas supply and extraction provisions',
      'Laboratory waste segregation infrastructure and equipment utility connections',
    ],
  },
  {
    code: 'F',
    title: 'Renovation and Facility Expansion',
    items: [
      'Existing diagnostic centre refurbishment, laboratory modernisation and imaging upgrades',
      'Interior renovation and MEP infrastructure replacement',
      'Additional testing room construction and phased work execution in operational facilities',
    ],
  },
];

const CONSIDERATIONS = [
  {
    title: 'Functional Zoning',
    description:
      'Separate patient reception, waiting, sample collection, laboratory processing, imaging, reporting and staff areas according to the operational workflow.',
  },
  {
    title: 'Patient and Sample Movement',
    description:
      "Plan separate or appropriately controlled movement routes for patients, staff, samples, supplies and waste, based on the facility's services.",
  },
  {
    title: 'Imaging Equipment Requirements',
    description:
      'MRI, CT, X-ray and other imaging systems have equipment-specific requirements for room dimensions, structural loading, electrical capacity, cooling, access and installation.',
  },
  {
    title: 'Radiation Protection',
    description:
      'Radiology and imaging facilities require applicable radiation-protection planning and approved shielding specifications. These must be developed and verified by qualified specialists in accordance with applicable regulations.',
  },
  {
    title: 'Laboratory Environment',
    description:
      'Consider suitable ventilation, temperature control, plumbing, drainage, work surfaces, storage and utility arrangements based on the type of testing performed.',
  },
  {
    title: 'Infection Prevention and Waste Management',
    description:
      "Coordinate washable finishes, handwashing facilities, cleaning access, waste segregation and suitable service arrangements with the facility's clinical and operational teams.",
  },
  {
    title: 'Electrical Reliability',
    description:
      'Diagnostic equipment may require dedicated circuits, appropriate earthing, UPS provisions, power conditioning or backup systems as specified by the equipment supplier and engineering consultants.',
  },
  {
    title: 'Fire Safety and Accessibility',
    description:
      'Integrate applicable fire and life-safety provisions, emergency circulation, accessibility and building-code requirements into the approved design.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Project Requirement Discussion',
    description:
      'Understand the proposed diagnostic centre, location, facility type, approximate area, equipment categories and expected project scope.',
  },
  {
    number: '02',
    title: 'Drawing and Equipment Requirement Review',
    description:
      'Review architectural, structural, interior and MEP drawings along with equipment layouts, technical specifications and BOQs.',
  },
  {
    number: '03',
    title: 'Scope and Commercial Proposal',
    description: 'Develop a project-specific proposal covering agreed civil, interior and MEP execution packages.',
  },
  {
    number: '04',
    title: 'Engineering Coordination',
    description:
      'Coordinate with architects, MEP consultants, imaging equipment vendors, laboratory specialists and other appointed agencies.',
  },
  {
    number: '05',
    title: 'Construction and Fit-Out',
    description: 'Execute the agreed building construction, laboratory fit-out, interiors and engineering service packages.',
  },
  {
    number: '06',
    title: 'Inspection and Handover',
    description: 'Complete applicable inspections, quality checks, documentation and handover activities within the contracted scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Hospital Construction Company in Chennai', href: '/hospital-construction-company-chennai/' },
  { label: 'Hospital Construction Contractors in Chennai', href: '/hospital-construction-contractors-chennai/' },
  { label: 'Healthcare Infrastructure Contractors in Chennai', href: '/healthcare-infrastructure-contractors-chennai/' },
  { label: 'Healthcare Construction in Chennai', href: '/healthcare-construction-chennai/' },
  { label: 'Hospital MEP Contractors in Chennai', href: '/hospital-mep-contractors-chennai/' },
  { label: 'Healthcare Interior Fit-Out in Chennai', href: '/healthcare-interior-fitout-chennai/' },
  { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
  { label: 'Research Centre Construction in Chennai', href: '/research-centre-construction-chennai/' },
  { label: 'Research Institution Construction in Chennai', href: '/research-institution-construction-chennai/' },
  { label: 'Medical College Construction in Chennai', href: '/medical-college-construction-chennai/' },
];

const FAQS = [
  {
    question: 'Which company undertakes diagnostic centre construction in Chennai?',
    answer:
      'AARAA Infrastructure is a Chennai-based civil, interior and MEP contracting company offering construction and infrastructure execution packages for diagnostic centres, laboratories and healthcare facilities.',
  },
  {
    question: 'Does AARAA undertake turnkey diagnostic centre construction?',
    answer:
      'AARAA can undertake coordinated civil, interior and MEP construction packages based on the agreed project requirements, approved drawings, technical specifications and contractual scope.',
  },
  {
    question: 'Does AARAA provide pathology laboratory construction?',
    answer:
      'Yes. AARAA welcomes enquiries for pathology laboratory building works, interior fit-outs, flooring, workstations, electrical infrastructure, plumbing, drainage and ventilation coordination.',
  },
  {
    question: 'Can AARAA undertake MRI and CT scan centre construction?',
    answer:
      'AARAA can undertake the associated civil, interior and MEP construction packages. Specialist imaging equipment installation, shielding design, testing and commissioning must be coordinated with qualified equipment vendors and relevant specialists.',
  },
  {
    question: 'Does diagnostic centre construction include X-ray room shielding?',
    answer:
      'Radiation shielding is a specialist design requirement. AARAA can coordinate the associated construction interfaces based on approved shielding drawings and specifications prepared by qualified professionals.',
  },
  {
    question: 'Can AARAA construct an integrated diagnostic centre?',
    answer:
      'Yes. Enquiries are welcome for integrated facilities combining pathology, medical imaging, sample collection, consultation, reception and supporting infrastructure.',
  },
  {
    question: 'Does AARAA undertake diagnostic laboratory renovation?',
    answer:
      'Yes. Existing diagnostic centres can be considered for laboratory refurbishment, additional testing rooms, MEP upgrades, interior modernisation and infrastructure expansion.',
  },
  {
    question: 'Can AARAA execute construction while a diagnostic centre remains operational?',
    answer:
      'Selected renovation packages may be planned in phases, subject to operational feasibility, safety requirements, work-area segregation and client approval.',
  },
  {
    question: 'What information is required for a diagnostic centre construction quotation?',
    answer:
      'Share the project location, approximate built-up area, architectural drawings, equipment list, imaging-room requirements, MEP drawings, BOQ and expected completion timeline.',
  },
  {
    question: 'Does AARAA supply diagnostic equipment?',
    answer:
      "Equipment supply, medical imaging systems, laboratory instruments, calibration and clinical commissioning should be separately defined. AARAA's construction scope can include the associated building and infrastructure provisions.",
  },
];

export default function DiagnosticCentreView() {
  const canonicalUrl = `${SITE_URL}/diagnostic-centre-construction-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a diagnostic centre construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Diagnostic Centre Construction Company in Chennai', item: canonicalUrl },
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
              <span>Diagnostic Centre Construction Company in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">DIAGNOSTIC &amp; MEDICAL IMAGING INFRASTRUCTURE</p>
            <h1>Diagnostic Centre Construction Company in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Building Modern Diagnostic Facilities with Integrated Civil, Interiors &amp; MEP Execution
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure undertakes construction and infrastructure execution packages for diagnostic centres,
              pathology laboratories, medical imaging facilities, radiology centres and integrated healthcare diagnostic
              facilities. From building construction and laboratory fit-outs to electrical infrastructure, HVAC
              coordination, plumbing, interiors and specialised equipment provisions, we support diagnostic facility
              development with a coordinated project execution approach.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Discuss Your Diagnostic Centre Project
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ip-btn ip-btn--secondary"
              >
                Request a Construction Quotation
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/diagnostic-centre-construction-chennai.webp"
                  alt="diagnostic-centre-construction-chennai"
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
              <p className="ip-eyebrow">TYPES OF DIAGNOSTIC CENTRE PROJECTS</p>
              <h2>Construction Solutions for Diagnostic and Medical Imaging Facilities</h2>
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
              <p className="ip-eyebrow">OUR DIAGNOSTIC CENTRE CONSTRUCTION SERVICES</p>
              <h2>Integrated Civil, Interior and MEP Execution</h2>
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
              <p className="ip-eyebrow">OUR PROJECT EXECUTION PROCESS</p>
              <h2>From Diagnostic Facility Planning to Handover</h2>
            </div>
            <div className="ip-grid-3">
              {PROCESS_STEPS.map((step) => (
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
                <p className="ip-eyebrow">KEY DESIGN AND CONSTRUCTION CONSIDERATIONS</p>
                <h2>What Does a Diagnostic Centre Require?</h2>
                <ul className="ip-list">
                  {CONSIDERATIONS.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.description}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">DIAGNOSTIC INFRASTRUCTURE IN CHENNAI</p>
                <h2>Relevant Development Locations</h2>
                <p>
                  AARAA welcomes enquiries from diagnostic service providers, healthcare developers, laboratory
                  operators, imaging centre owners, hospital groups, architects and project consultants across:
                </p>
                <ul className="ip-list">
                  <li>Guindy and Velachery</li>
                  <li>Anna Nagar and Mogappair</li>
                  <li>Vadapalani and Ashok Nagar</li>
                  <li>Tambaram and Chromepet</li>
                  <li>OMR and Sholinganallur</li>
                  <li>Perungudi and Thoraipakkam</li>
                  <li>Poonamallee and Avadi</li>
                  <li>Chengalpattu and surrounding growth corridors</li>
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
              <h2>Diagnostic Centre Construction FAQs</h2>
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
                <h2>Planning a Diagnostic Centre or Imaging Facility in Chennai?</h2>
                <p>
                  Connect with AARAA Infrastructure to discuss civil construction, laboratory fit-outs, imaging-room
                  interfaces and integrated MEP execution.
                </p>
                <div className="ip-contact-box">
                  <p>
                    <strong>AARAA Infrastructure Pvt. Ltd.</strong>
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
                    Discuss Your Diagnostic Centre Project
                  </a>
                </div>
              </div>
              <div>
                <h3>Request a Construction Quotation</h3>
                <DiagnosticCentreForm />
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
            <Link href="/hospital-construction-company-chennai/">Hospital Construction</Link>
            <Link href="/laboratory-building-contractors-chennai/">Laboratory Buildings</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
