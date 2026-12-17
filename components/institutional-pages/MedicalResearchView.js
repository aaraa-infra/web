import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import MedicalResearchForm from '@/components/institutional-pages/MedicalResearchForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const FACILITY_TYPES = [
  {
    number: '1',
    title: 'Medical Research Centre Construction',
    description:
      'Building infrastructure for dedicated medical research institutions, healthcare research centres and multidisciplinary medical research facilities.',
  },
  {
    number: '2',
    title: 'Biomedical Research Laboratory Construction',
    description:
      'Construction and fit-out packages for laboratories supporting biomedical science, cellular research, molecular biology, genetics and related research disciplines.',
  },
  {
    number: '3',
    title: 'Clinical Research Centre Construction',
    description:
      'Infrastructure for clinical research facilities, including investigator workspaces, participant areas, sample handling, monitoring rooms and supporting facilities.',
  },
  {
    number: '4',
    title: 'Translational Research Centre Construction',
    description:
      'Building and infrastructure packages for research environments connecting laboratory research with clinical and healthcare applications.',
  },
  {
    number: '5',
    title: 'Medical College Research Infrastructure',
    description:
      'Research blocks, multidisciplinary research units, postgraduate research facilities, seminar rooms, laboratories and academic research infrastructure.',
  },
  {
    number: '6',
    title: 'Pharmaceutical and Drug Discovery Research Facilities',
    description:
      'Construction and infrastructure coordination for research buildings supporting pharmaceutical science, drug discovery, formulation research and biomedical innovation.',
  },
  {
    number: '7',
    title: 'Public Health and Epidemiology Research Centres',
    description:
      'Facilities for population health research, epidemiology, public health studies, research administration and associated laboratory infrastructure.',
  },
  {
    number: '8',
    title: 'Clinical Trial and Research Support Facilities',
    description:
      'Building and interior packages for clinical trial support areas, participant facilities, sample processing, data management and research coordination.',
  },
  {
    number: '9',
    title: 'Medical Research Facility Renovation and Expansion',
    description:
      'Modernisation, laboratory upgrades, additional research spaces, utility improvements and expansion of existing research buildings.',
  },
];

const SERVICES = [
  {
    code: 'A',
    title: 'Medical Research Building Construction',
    items: [
      'Foundation, structural and RCC building construction',
      'Research block, laboratory and academic building construction',
      'Masonry, internal partitions, roofing, waterproofing, flooring and finishing',
      'External development, building renovation and extensions',
    ],
  },
  {
    code: 'B',
    title: 'Research Laboratory Construction',
    items: [
      'Biomedical, molecular biology, cell biology and microbiology laboratories',
      'Biochemistry, analytical, genetics and genomics research facilities',
      'Tissue engineering, sample processing and instrumentation laboratories',
    ],
  },
  {
    code: 'C',
    title: 'Laboratory Interior Fit-Out',
    items: [
      'Laboratory flooring, wall finishes, workstations and counters',
      'Storage, cabinetry, equipment placement and utility connection points',
      'Wash stations, plumbing, electrical, data, ventilation and HVAC coordination',
    ],
  },
  {
    code: 'D',
    title: 'Clinical Research Facility Construction',
    items: [
      'Research administration, investigator rooms and participant waiting areas',
      'Consultation, assessment, sample collection, monitoring and documentation rooms',
      'Research staff workspaces and supporting utility facilities',
    ],
  },
  {
    code: 'E',
    title: 'MEP and Building Services',
    items: [
      'Electrical distribution, lighting, earthing and electrical safety coordination',
      'HVAC, ventilation, plumbing, drainage and water supply infrastructure',
      'Fire detection, firefighting, data/communication and utility rooms',
    ],
  },
  {
    code: 'F',
    title: 'Specialist Research Infrastructure Coordination',
    items: [
      'Laboratory exhaust, extraction, fume hoods and biosafety cabinet provisions',
      'Controlled-temperature environments, cold rooms and specialised gas supply',
      'Cleanroom/controlled-environment interfaces, effluent treatment and backup power',
    ],
  },
  {
    code: 'G',
    title: 'Renovation and Research Facility Expansion',
    items: [
      'Existing laboratory refurbishment and research building modernisation',
      'Additional laboratory construction, electrical and HVAC upgrades',
      'Research equipment utility upgrades and phased expansion',
    ],
  },
];

const CONSIDERATIONS = [
  {
    title: 'Research Programme and Space Planning',
    description: 'The building layout should reflect the research activities, equipment, personnel, material flows and operational requirements of the institution.',
  },
  {
    title: 'Laboratory Zoning',
    description: 'Plan suitable separation between laboratory activities, sample handling, storage, support areas and administrative spaces according to the research programme and applicable biosafety requirements.',
  },
  {
    title: 'Equipment Coordination',
    description: 'Consider equipment dimensions, floor loading, access routes, power requirements, cooling, exhaust, service clearances and installation sequencing before construction.',
  },
  {
    title: 'HVAC and Environmental Control',
    description: 'Research laboratories may require specialised ventilation, temperature control, pressure relationships, filtration or humidity management. These requirements depend on the research activity and must be established by qualified design specialists.',
  },
  {
    title: 'Electrical Reliability',
    description: 'Plan electrical capacity, distribution, earthing, UPS and backup power provisions according to the equipment schedule and critical research operations.',
  },
  {
    title: 'Laboratory Utilities',
    description: 'Coordinate water supply, drainage, specialised gases, exhaust, laboratory waste and other utility requirements with the appointed laboratory consultants.',
  },
  {
    title: 'Biosafety and Operational Segregation',
    description: 'Biosafety levels and containment requirements must be determined by the research institution and qualified biosafety specialists. Building provisions should follow the approved facility design.',
  },
  {
    title: 'Fire Safety and Accessibility',
    description: 'Integrate applicable fire protection, emergency access, safe circulation and accessibility provisions into the approved building design.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Project Requirement Discussion',
    description: 'Understand the research programme, facility type, project location, approximate built-up area and proposed laboratory requirements.',
  },
  {
    number: '02',
    title: 'Drawing and Technical Review',
    description: 'Review architectural, structural, interior and MEP drawings, research equipment schedules, BOQs and technical specifications.',
  },
  {
    number: '03',
    title: 'Scope and Commercial Proposal',
    description: 'Prepare a project-specific proposal for agreed civil, structural, interior and MEP execution packages.',
  },
  {
    number: '04',
    title: 'Specialist Coordination',
    description: 'Coordinate with architects, laboratory planners, MEP consultants, equipment vendors and biosafety specialists appointed by the client.',
  },
  {
    number: '05',
    title: 'Construction and Fit-Out',
    description: 'Execute the agreed building construction, laboratory interiors, utility provisions and engineering services.',
  },
  {
    number: '06',
    title: 'Inspection and Handover',
    description: 'Complete applicable quality checks, inspections, documentation and handover activities within the contractual scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Research Centre Construction in Chennai', href: '/research-centre-construction-chennai/' },
  { label: 'Research Institution Construction in Chennai', href: '/research-institution-construction-chennai/' },
  { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
  { label: 'Diagnostic Centre Construction in Chennai', href: '/diagnostic-centre-construction-chennai/' },
  { label: 'Healthcare Infrastructure Contractors in Chennai', href: '/healthcare-infrastructure-contractors-chennai/' },
  { label: 'Hospital Construction Company in Chennai', href: '/hospital-construction-company-chennai/' },
  { label: 'Medical College Construction in Chennai', href: '/medical-college-construction-chennai/' },
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
  { label: 'Educational Infrastructure Contractors in Chennai', href: '/educational-infrastructure-contractors-chennai/' },
];

const FAQS = [
  {
    question: 'Which company undertakes medical research centre construction in Chennai?',
    answer:
      'AARAA Infrastructure is a Chennai-based civil, interior and MEP contracting company offering construction and infrastructure execution packages for medical research centres, biomedical laboratories and healthcare research facilities.',
  },
  {
    question: 'Does AARAA undertake turnkey medical research centre construction?',
    answer:
      'AARAA can undertake coordinated civil, interior and MEP construction packages based on the approved project drawings, technical specifications and agreed contractual scope.',
  },
  {
    question: 'What facilities can be included in a medical research centre?',
    answer:
      'A medical research centre may include biomedical laboratories, clinical research rooms, sample processing areas, research administration, specialised testing facilities, equipment rooms, utilities and supporting infrastructure.',
  },
  {
    question: 'Does AARAA provide biomedical laboratory construction?',
    answer:
      'Yes. AARAA welcomes enquiries for biomedical laboratory building works, interior fit-outs, workstations, electrical infrastructure, plumbing, ventilation and associated utility provisions.',
  },
  {
    question: 'Can AARAA undertake clinical research facility construction?',
    answer:
      'Yes. AARAA can execute agreed building, interior and MEP packages for clinical research facilities, subject to the approved layout, clinical requirements and project scope.',
  },
  {
    question: 'Does medical research centre construction include cleanrooms and controlled environments?',
    answer:
      'Such facilities require specialist design and engineering. AARAA can coordinate associated building and construction interfaces based on approved specifications prepared by qualified cleanroom and engineering specialists.',
  },
  {
    question: 'Can AARAA undertake laboratory renovation and expansion?',
    answer:
      'Yes. Enquiries are welcome for existing research laboratory upgrades, additional research spaces, MEP improvements, interior refurbishment and facility expansion.',
  },
  {
    question: 'Does AARAA supply research laboratory equipment?',
    answer:
      "Research equipment, laboratory instruments, specialised systems, calibration and scientific commissioning should be separately defined. AARAA's construction scope can include associated building, interior and utility provisions.",
  },
  {
    question: 'What documents are required for a medical research centre construction quotation?',
    answer:
      'Useful documents include project location, approximate built-up area, architectural drawings, structural drawings, MEP drawings, laboratory layouts, equipment schedules, BOQ and expected completion timeline.',
  },
  {
    question: 'Are biosafety and research facility approvals included in construction?',
    answer:
      'Regulatory and institutional approvals depend on the research activity, facility classification and applicable requirements. The client and appointed specialists should establish the approval pathway. AARAA can execute the relevant construction provisions within the approved scope.',
  },
];

export default function MedicalResearchView() {
  const canonicalUrl = `${SITE_URL}/medical-research-centre-construction-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a medical research centre construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Medical Research Centre Construction Company in Chennai', item: canonicalUrl },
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
              <span>Medical Research Centre Construction Company in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">MEDICAL &amp; BIOMEDICAL RESEARCH INFRASTRUCTURE</p>
            <h1>Medical Research Centre Construction Company in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Building Advanced Medical Research Infrastructure with Integrated Civil, Interiors &amp; MEP Execution
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure undertakes construction and infrastructure execution packages for medical research
              centres, biomedical research facilities, clinical research buildings, specialised laboratories and
              healthcare research campuses. From research building construction and laboratory fit-outs to electrical
              infrastructure, HVAC coordination, utilities, interiors and specialist equipment provisions, we support
              medical research infrastructure projects through coordinated execution.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Discuss Your Medical Research Project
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
                  src="/image/blog/AARAA_Institutional_Images_16x9/medical-research-centre-construction-chennai.webp"
                  alt="medical-research-centre-construction-chennai"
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
              <p className="ip-eyebrow">TYPES OF MEDICAL RESEARCH FACILITIES</p>
              <h2>Construction Solutions for Medical and Biomedical Research Institutions</h2>
            </div>
            <div className="ip-grid-2">
              {FACILITY_TYPES.map((item) => (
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
              <p className="ip-eyebrow">OUR MEDICAL RESEARCH CENTRE CONSTRUCTION SERVICES</p>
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
              <h2>From Research Facility Planning to Construction Handover</h2>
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
                <h2>What Makes Medical Research Centre Construction Different?</h2>
                <ul className="ip-list">
                  {CONSIDERATIONS.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.description}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">MEDICAL RESEARCH INFRASTRUCTURE IN CHENNAI</p>
                <h2>Regional Research Development Corridors</h2>
                <p>
                  AARAA welcomes project enquiries from research institutions, medical colleges, healthcare groups,
                  universities, research park developers, architects and project consultants across:
                </p>
                <ul className="ip-list">
                  <li>Guindy and Taramani</li>
                  <li>Adyar and Omandurar</li>
                  <li>Porur and Manapakkam</li>
                  <li>Potheri and Kattankulathur</li>
                  <li>Sholinganallur and OMR</li>
                  <li>Tambaram and Chengalpattu</li>
                  <li>Other medical and academic research locations across Tamil Nadu</li>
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
              <h2>Medical Research Centre Construction FAQs</h2>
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
                <h2>Planning a Medical Research Centre or Biomedical Laboratory in Chennai?</h2>
                <p>
                  Develop your research infrastructure with an integrated civil, interior and MEP construction partner.
                  AARAA Infrastructure welcomes enquiries for medical research buildings, biomedical laboratories,
                  clinical research facilities, research campus development and specialised laboratory infrastructure.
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
                    Discuss Your Research Facility Project
                  </a>
                </div>
              </div>
              <div>
                <h3>Request a Project Consultation</h3>
                <MedicalResearchForm />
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
            <Link href="/research-centre-construction-chennai/">Research Centres</Link>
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
