import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import HospitalCompanyForm from '@/components/institutional-pages/HospitalCompanyForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const PROJECT_TYPES = [
  {
    number: '1',
    title: 'Multispeciality Hospital Construction',
    description:
      'Construction and infrastructure execution for multispeciality hospitals with multiple clinical departments, patient facilities, diagnostic services, treatment areas and support infrastructure.',
  },
  {
    number: '2',
    title: 'General Hospital Construction',
    description:
      'Civil, structural, interior and MEP execution for general hospitals, community healthcare facilities and secondary-care buildings.',
  },
  {
    number: '3',
    title: 'Super Speciality Hospital Construction',
    description:
      'Building and infrastructure packages for specialised healthcare facilities, with coordinated provisions for clinical areas, diagnostic facilities, critical-care spaces and engineering services.',
  },
  {
    number: '4',
    title: 'Medical College and Teaching Hospital Infrastructure',
    description:
      'Construction packages for medical colleges, teaching hospitals, academic blocks, clinical training facilities and associated institutional infrastructure.',
  },
  {
    number: '5',
    title: 'Diagnostic and Medical Centre Construction',
    description:
      'Infrastructure development and interior fit-outs for diagnostic centres, imaging facilities, consultation spaces and healthcare service buildings.',
  },
  {
    number: '6',
    title: 'Hospital Expansion and Additional Blocks',
    description:
      'Construction of additional hospital floors or blocks, service areas, patient facilities and supporting infrastructure, subject to structural feasibility and project approvals.',
  },
  {
    number: '7',
    title: 'Hospital Renovation and Modernisation',
    description:
      'Renovation, refurbishment and infrastructure upgrades for existing healthcare facilities, including selected civil, interior and MEP packages.',
  },
];

const SERVICES = [
  {
    title: 'Civil and Structural Construction',
    items: [
      'Hospital building civil works',
      'RCC structural construction',
      'Foundation and superstructure works',
      'Masonry and partition works',
      'Flooring, plastering and finishing',
      'External development and infrastructure',
      'Structural modifications subject to engineering assessment',
    ],
  },
  {
    title: 'Hospital Interior Construction and Fit-Out',
    items: [
      'Patient rooms and wards',
      'Reception and waiting areas',
      'Consultation rooms',
      'OPD and administrative spaces',
      'Corridors and circulation areas',
      'Nursing stations',
      'Ceiling, flooring and wall finishes',
      'Joinery and built-in furniture coordination',
    ],
  },
  {
    title: 'Hospital MEP Works',
    items: [
      'Electrical distribution and infrastructure',
      'Lighting and power systems',
      'Plumbing and drainage',
      'HVAC and ventilation coordination',
      'Fire detection and firefighting coordination',
      'Water supply and utility infrastructure',
      'Electrical and mechanical service rooms',
      'Equipment utility coordination',
    ],
  },
  {
    title: 'Hospital Renovation and Expansion',
    items: [
      'Existing hospital refurbishment',
      'Ward and department upgrades',
      'Interior modernisation',
      'MEP infrastructure upgrades',
      'Additional facility construction',
      'Phased construction coordination',
      'Selected works in operational healthcare buildings',
    ],
  },
];

const CONSIDERATIONS = [
  {
    title: 'Clinical zoning and circulation',
    description: 'Plan patient, staff, visitor, service and material movement according to the approved hospital layout.',
  },
  {
    title: 'MEP coordination',
    description: 'Coordinate electrical, HVAC, plumbing, drainage and other engineering services with the clinical functions of each area.',
  },
  {
    title: 'Infection-control considerations',
    description: 'Construction sequencing, material selection, dust control and work-area segregation require particular attention, especially during renovation of operational hospitals.',
  },
  {
    title: 'Fire and life safety',
    description: 'Coordinate escape routes, fire detection, firefighting infrastructure and other safety requirements with the approved design and applicable regulations.',
  },
  {
    title: 'Medical equipment coordination',
    description: 'Consider equipment dimensions, service connections, access requirements and installation sequencing before executing relevant building packages.',
  },
  {
    title: 'Accessibility and patient comfort',
    description: 'Incorporate accessibility, lighting, ventilation, acoustic comfort and suitable finishes into the design and execution process.',
  },
  {
    title: 'Regulatory coordination',
    description: 'Hospital approvals and compliance requirements depend on the facility type, occupancy, location and applicable regulations. The client and appointed consultants must establish the relevant approval pathway.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Initial Project Discussion',
    description: 'Understand the proposed hospital, project location, building requirements, scope and expected execution model.',
  },
  {
    number: '02',
    title: 'Drawings and Scope Review',
    description: 'Review available architectural, structural, interior and MEP drawings, BOQs, technical specifications and project documentation.',
  },
  {
    number: '03',
    title: 'Estimation and Proposal',
    description: 'Develop a project-specific scope, commercial proposal, execution assumptions and resource requirements.',
  },
  {
    number: '04',
    title: 'Planning and Coordination',
    description: 'Coordinate construction sequencing, procurement, manpower, engineering interfaces and specialist packages.',
  },
  {
    number: '05',
    title: 'Site Execution',
    description: 'Execute the agreed civil, interior and MEP works with site-level coordination and quality checks.',
  },
  {
    number: '06',
    title: 'Testing, Inspection and Handover',
    description: 'Complete applicable inspections, testing, documentation and handover activities within the contracted scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Healthcare Infrastructure Contractors in Chennai', href: '/healthcare-infrastructure-contractors-chennai/' },
  { label: 'Healthcare Construction in Chennai', href: '/healthcare-construction-chennai/' },
  { label: 'Hospital Construction Contractors in Chennai', href: '/hospital-construction-contractors-chennai/' },
  { label: 'Multispeciality Hospital Construction in Chennai', href: '/multispeciality-hospital-construction-chennai/' },
  { label: 'Hospital MEP Contractors in Chennai', href: '/hospital-mep-contractors-chennai/' },
  { label: 'Hospital Renovation and Expansion in Chennai', href: '/hospital-renovation-expansion-chennai/' },
  { label: 'Healthcare Interior Fit-Out in Chennai', href: '/healthcare-interior-fitout-chennai/' },
  { label: 'Medical College Construction in Chennai', href: '/medical-college-construction-chennai/' },
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
];

const FAQS = [
  {
    question: 'Which is a hospital construction company in Chennai?',
    answer:
      'AARAA Infrastructure is a Chennai-based civil, interior and MEP contracting company offering construction and infrastructure execution services for hospital and healthcare projects.',
  },
  {
    question: 'Does AARAA undertake turnkey hospital construction?',
    answer:
      'AARAA can undertake coordinated civil, interior and MEP construction packages based on the project scope, approved drawings, specifications and contractual requirements.',
  },
  {
    question: 'Does AARAA provide hospital MEP construction services?',
    answer:
      'Yes. AARAA undertakes electrical, plumbing, drainage and HVAC-related execution packages, along with coordination of other engineering services within the agreed scope.',
  },
  {
    question: 'Can AARAA undertake multispeciality hospital construction?',
    answer:
      'AARAA welcomes enquiries for multispeciality hospital construction and associated civil, interior and MEP packages. The scope and delivery model are assessed against the project requirements.',
  },
  {
    question: 'Does AARAA handle hospital renovation and expansion?',
    answer:
      'Yes. AARAA undertakes enquiries for hospital renovation, refurbishment, selected infrastructure upgrades and additional building works, subject to site conditions and project scope.',
  },
  {
    question: 'Can AARAA execute construction in an operational hospital?',
    answer:
      "Selected works may be planned in phases with appropriate coordination, work-area segregation and safety arrangements. Feasibility depends on the hospital's operational requirements and the nature of the work.",
  },
  {
    question: 'Does hospital construction include medical gas and operating theatre systems?',
    answer:
      'These are specialist healthcare engineering systems. Their design, installation, testing and commissioning require qualified specialist agencies. AARAA can coordinate the relevant construction interfaces where included in the project scope.',
  },
  {
    question: 'How can I request a hospital construction quotation in Chennai?',
    answer:
      "Share the project location, approximate built-up area, drawings, BOQ, specifications and expected project timeline. AARAA's team can review the information and discuss the suitable execution scope.",
  },
];

export default function HospitalCompanyView() {
  const canonicalUrl = `${SITE_URL}/hospital-construction-company-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we are looking for a hospital construction company in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Hospital Construction Company in Chennai', item: canonicalUrl },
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
              <span>Hospital Construction Company in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">HOSPITAL &amp; HEALTHCARE INFRASTRUCTURE</p>
            <h1>Hospital Construction Company in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Building Healthcare Infrastructure with Integrated Civil, Interiors &amp; MEP Execution
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure provides construction and project execution solutions for hospitals, multispeciality
              healthcare facilities, medical institutions and healthcare infrastructure developments in Chennai and
              across Tamil Nadu. From structural and civil construction to interior fit-outs, electrical systems,
              plumbing, HVAC coordination and infrastructure upgrades, we support healthcare projects with an
              integrated execution approach.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Request a Project Consultation
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ip-btn ip-btn--secondary"
              >
                Discuss Your Hospital Project
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/hospital-construction-company-chennai.webp"
                  alt="hospital-construction-company-chennai"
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
              <p className="ip-eyebrow">TYPES OF HOSPITAL PROJECTS</p>
              <h2>Hospital Construction Solutions for Different Healthcare Facilities</h2>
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
              <p className="ip-eyebrow">OUR CONSTRUCTION SERVICES</p>
              <h2>Integrated Hospital Construction Services in Chennai</h2>
            </div>
            <div className="ip-grid-2">
              {SERVICES.map((service) => (
                <div key={service.title} className="ip-card">
                  <h3>{service.title}</h3>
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
              <p className="ip-eyebrow">HOSPITAL CONSTRUCTION PROCESS</p>
              <h2>Our Approach to Hospital Project Execution</h2>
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
                <p className="ip-eyebrow">IMPORTANT CONSIDERATIONS</p>
                <h2>What Makes Hospital Construction Different?</h2>
                <ul className="ip-list">
                  {CONSIDERATIONS.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.description}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">CHENNAI HEALTHCARE INFRASTRUCTURE MARKET</p>
                <h2>Supporting Healthcare Development Across Chennai &amp; Tamil Nadu</h2>
                <p>Healthcare infrastructure opportunities extend across:</p>
                <ul className="ip-list">
                  <li>Guindy and Taramani</li>
                  <li>Anna Salai and Royapettah</li>
                  <li>Kilpauk and Poonamallee High Road</li>
                  <li>Perambur and North Chennai</li>
                  <li>OMR and Sholinganallur</li>
                  <li>Tambaram and Chromepet</li>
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
              <h2>Hospital Construction FAQs</h2>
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
                <h2>Planning a Hospital Construction or Healthcare Infrastructure Project in Chennai?</h2>
                <p>
                  Partner with AARAA Infrastructure for coordinated civil construction, interior fit-out, MEP
                  execution, hospital renovation and healthcare infrastructure works.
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
                    Contact AARAA Infrastructure
                  </a>
                </div>
              </div>
              <div>
                <h3>Request a Project Consultation</h3>
                <HospitalCompanyForm />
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
            <Link href="/hospital-construction-contractors-chennai/">Hospital Contractors</Link>
            <Link href="/healthcare-infrastructure-contractors-chennai/">Healthcare Infrastructure</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
