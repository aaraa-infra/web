import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import HealthcareFitoutForm from '@/components/institutional-pages/HealthcareFitoutForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const FITOUT_TYPES = [
  {
    number: '1',
    title: 'Hospital Interior Fit-Out',
    description:
      'Interior construction and refurbishment for general hospitals, multispeciality hospitals and specialty healthcare facilities, including patient rooms, wards, reception, OPD departments, consultation rooms, nursing stations, corridors and administrative areas.',
  },
  {
    number: '2',
    title: 'Clinic Interior Fit-Out',
    description:
      'Fit-out execution for general physician clinics, dental clinics, dermatology clinics, eye care clinics, physiotherapy centres, paediatric clinics and specialty consultation facilities.',
  },
  {
    number: '3',
    title: 'Diagnostic Centre Fit-Out',
    description:
      'Infrastructure and interior execution for pathology laboratories, sample collection areas, imaging centre reception, radiology support areas, consultation, reporting and patient preparation spaces.',
  },
  {
    number: '4',
    title: 'Day-Care and Specialty Treatment Facilities',
    description:
      'Fit-out packages for day-care treatment centres, specialty clinics, outpatient procedures and associated patient-support areas.',
  },
  {
    number: '5',
    title: 'Medical Laboratory Fit-Out',
    description:
      'Interior and infrastructure provisions for clinical laboratories, testing facilities, sample processing areas and laboratory workspaces.',
  },
  {
    number: '6',
    title: 'Hospital Department Renovation',
    description:
      'Modernisation and refurbishment of selected hospital departments, including OPD, wards, waiting spaces, consultation rooms and support facilities.',
  },
  {
    number: '7',
    title: 'Healthcare Administrative and Support Facilities',
    description:
      'Fit-outs for hospital offices, medical records departments, staff rooms, billing areas, training rooms and operational support spaces.',
  },
];

const SERVICES = [
  {
    code: 'A',
    title: 'Healthcare Interior Construction',
    items: [
      'Reception, front-office interiors and patient waiting areas',
      'Consultation room, patient room, ward, OPD and treatment room fit-outs',
      'Ceiling, partition, flooring, wall finishes, doors and joinery',
      'Built-in furniture, signage and wayfinding coordination',
    ],
  },
  {
    code: 'B',
    title: 'Civil Modification and Renovation',
    items: [
      'Internal partition modifications, flooring replacement and waterproofing',
      'Wall and ceiling refurbishment, door and opening modifications',
      'Plumbing-related civil works, additional rooms and structural modifications subject to engineering assessment',
    ],
  },
  {
    code: 'C',
    title: 'Healthcare MEP Fit-Out',
    items: [
      'Electrical distribution, wiring, lighting, emergency lighting and dedicated power',
      'Plumbing, water supply, drainage and sanitation',
      'HVAC, ventilation, fire detection, firefighting interfaces and data/communication',
    ],
  },
  {
    code: 'D',
    title: 'Clinical and Treatment Area Coordination',
    items: [
      'Consultation, examination, treatment and minor procedure areas',
      'Nursing stations, patient preparation, recovery and observation spaces',
      'Medical equipment utility interfaces',
    ],
  },
  {
    code: 'E',
    title: 'Specialist Healthcare Infrastructure Coordination',
    items: [
      'Medical gas pipeline, modular OT, ICU and critical-care engineering interfaces',
      'Specialised ventilation, filtration, radiation shielding and nurse call interfaces',
      'Medical equipment power, utility connections and controlled-environment interfaces',
    ],
  },
  {
    code: 'F',
    title: 'Healthcare Renovation and Modernisation',
    items: [
      'Existing hospital refurbishment, clinic renovation and diagnostic facility upgrades',
      'Interior modernisation, MEP infrastructure upgrades and additional clinical rooms',
      'Phased refurbishment of operational facilities',
    ],
  },
];

const CONSIDERATIONS = [
  {
    title: 'Clinical Workflow and Space Planning',
    description: 'Interior layouts should support patient movement, staff operations, clinical activities, equipment access and appropriate circulation.',
  },
  {
    title: 'Hygienic and Durable Finishes',
    description: 'Select flooring, wall finishes, ceilings, work surfaces and joinery based on cleaning requirements, durability and the intended clinical use.',
  },
  {
    title: 'Infection Prevention',
    description: 'Construction methods, work-area segregation, dust control, material selection and cleaning arrangements require careful coordination, particularly in operational healthcare facilities.',
  },
  {
    title: 'Electrical and Medical Equipment Coordination',
    description: 'Plan suitable power distribution, earthing, equipment connections, data points and backup provisions based on the approved equipment schedule.',
  },
  {
    title: 'HVAC and Ventilation',
    description: 'Ventilation, temperature, humidity and pressure requirements vary by room type. Specialist clinical spaces must follow their approved engineering design.',
  },
  {
    title: 'Plumbing and Drainage',
    description: "Coordinate handwashing, clinical sinks, utility connections, wet areas and drainage provisions according to the facility's functions.",
  },
  {
    title: 'Accessibility and Patient Comfort',
    description: 'Consider accessible circulation, suitable door clearances, lighting, wayfinding, seating and patient privacy.',
  },
  {
    title: 'Fire and Life Safety',
    description: 'Coordinate fire detection, firefighting systems, emergency lighting, escape routes and applicable safety requirements with the approved design.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Initial Consultation',
    description: 'Understand the healthcare facility, project location, area, operational requirements and proposed fit-out scope.',
  },
  {
    number: '02',
    title: 'Site and Drawing Review',
    description: 'Review available architectural, interior, structural and MEP drawings, BOQs and technical specifications.',
  },
  {
    number: '03',
    title: 'Scope and Commercial Proposal',
    description: 'Prepare an itemised project-specific proposal covering the agreed civil, interior and MEP works.',
  },
  {
    number: '04',
    title: 'Material and Engineering Coordination',
    description: 'Coordinate finishes, utility provisions, specialist systems and equipment interfaces with the client and appointed consultants.',
  },
  {
    number: '05',
    title: 'Fit-Out Execution',
    description: 'Carry out civil modifications, interior construction, finishing and MEP works in accordance with the approved scope.',
  },
  {
    number: '06',
    title: 'Inspection and Handover',
    description: 'Complete quality checks, applicable testing, documentation and handover activities within the contractual scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Healthcare Infrastructure Contractors in Chennai', href: '/healthcare-infrastructure-contractors-chennai/' },
  { label: 'Healthcare Construction in Chennai', href: '/healthcare-construction-chennai/' },
  { label: 'Hospital Construction Company in Chennai', href: '/hospital-construction-company-chennai/' },
  { label: 'Hospital Construction Contractors in Chennai', href: '/hospital-construction-contractors-chennai/' },
  { label: 'Hospital MEP Contractors in Chennai', href: '/hospital-mep-contractors-chennai/' },
  { label: 'Hospital Renovation and Expansion in Chennai', href: '/hospital-renovation-expansion-chennai/' },
  { label: 'Diagnostic Centre Construction in Chennai', href: '/diagnostic-centre-construction-chennai/' },
  { label: 'Medical Research Centre Construction in Chennai', href: '/medical-research-centre-construction-chennai/' },
  { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
];

const FAQS = [
  {
    question: 'Which company provides healthcare facility fit-out services in Chennai?',
    answer:
      'AARAA Infrastructure is a Chennai-based civil, interior and MEP contracting company offering healthcare facility fit-out, renovation and infrastructure execution packages.',
  },
  {
    question: 'Does AARAA undertake hospital interior fit-outs?',
    answer:
      'Yes. AARAA welcomes enquiries for hospital reception areas, OPD departments, consultation rooms, patient rooms, wards, corridors, administrative areas and associated interior works.',
  },
  {
    question: 'Does AARAA provide clinic interior fit-out services?',
    answer:
      'Yes. Clinic fit-out enquiries may include reception, waiting areas, consultation rooms, treatment spaces, flooring, ceilings, partitions, electrical and plumbing works.',
  },
  {
    question: 'Can AARAA undertake diagnostic centre interior fit-outs?',
    answer:
      'Yes. AARAA can undertake agreed interior and infrastructure packages for diagnostic facilities, including reception, sample collection, laboratory support and imaging centre spaces.',
  },
  {
    question: 'Does healthcare fit-out include MEP works?',
    answer:
      'Depending on the agreed scope, MEP works can include electrical distribution, lighting, plumbing, drainage, HVAC, ventilation, fire-safety coordination and associated utility infrastructure.',
  },
  {
    question: 'Can AARAA renovate an operational hospital?',
    answer:
      'Selected renovation works can be planned in phases, subject to site conditions, operational constraints, patient safety and approved work-area segregation arrangements.',
  },
  {
    question: 'Does AARAA undertake modular OT and ICU fit-outs?',
    answer:
      'AARAA can consider associated civil, interior and MEP construction interfaces. Specialist modular OT systems, medical gas installations, clinical engineering and commissioning must be undertaken by qualified specialist agencies within a clearly defined scope.',
  },
  {
    question: 'Can AARAA provide turnkey healthcare fit-out execution?',
    answer:
      'AARAA can provide coordinated civil, interior and MEP execution packages. The exact turnkey scope, specialist vendors, supply responsibilities and commissioning obligations should be defined in the project agreement.',
  },
  {
    question: 'What information is required for a healthcare fit-out quotation?',
    answer:
      'Share the facility location, approximate area, room schedule, existing layout, proposed drawings, BOQ, MEP requirements, finish specifications and expected completion timeline.',
  },
  {
    question: 'Does AARAA provide healthcare design and regulatory certification?',
    answer:
      "Design consultancy, clinical planning, statutory approvals and healthcare accreditation are separate professional responsibilities unless specifically included through qualified appointed consultants. AARAA's construction execution follows the approved project documentation and agreed scope.",
  },
];

export default function HealthcareFitoutView() {
  const canonicalUrl = `${SITE_URL}/healthcare-facility-fitout-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a healthcare facility fit-out project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Healthcare Facility Fit-Out Contractors in Chennai', item: canonicalUrl },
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
              <span>Healthcare Facility Fit-Out Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">HEALTHCARE INTERIORS &amp; FACILITY FIT-OUT</p>
            <h1>Healthcare Facility Fit-Out Contractors in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Functional, Hygienic and Efficient Healthcare Spaces with Integrated Civil, Interior &amp; MEP Execution
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure undertakes healthcare facility fit-out and renovation packages for hospitals,
              clinics, diagnostic centres, medical laboratories, day-care facilities and specialty healthcare
              environments. From reception and patient areas to clinical rooms, treatment spaces, laboratory interiors,
              electrical infrastructure, plumbing, HVAC coordination and finishing works, we provide coordinated fit-out
              execution based on project requirements.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Discuss Your Healthcare Fit-Out Project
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
                  src="/image/blog/AARAA_Institutional_Images_16x9/healthcare-facility-fitout-chennai.webp"
                  alt="healthcare-facility-fitout-chennai"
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
              <p className="ip-eyebrow">TYPES OF HEALTHCARE FIT-OUT PROJECTS</p>
              <h2>Fit-Out Solutions for Different Healthcare Facilities</h2>
            </div>
            <div className="ip-grid-2">
              {FITOUT_TYPES.map((item) => (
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
              <p className="ip-eyebrow">OUR HEALTHCARE FIT-OUT SERVICES</p>
              <h2>Integrated Interior, Civil and MEP Execution</h2>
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
              <h2>From Site Assessment to Healthcare Fit-Out Handover</h2>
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
                <p className="ip-eyebrow">KEY CONSIDERATIONS</p>
                <h2>What Makes Healthcare Facility Fit-Out Different?</h2>
                <ul className="ip-list">
                  {CONSIDERATIONS.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.description}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">HEALTHCARE FIT-OUT MARKET IN CHENNAI</p>
                <h2>Relevant Project Locations</h2>
                <p>
                  AARAA welcomes enquiries from hospital management teams, clinic owners, diagnostic service
                  providers, healthcare developers, architects, interior consultants and project procurement teams
                  across:
                </p>
                <ul className="ip-list">
                  <li>Guindy and Ekkattuthangal</li>
                  <li>Anna Nagar and Kilpauk</li>
                  <li>T. Nagar and Vadapalani</li>
                  <li>Adyar and Mylapore</li>
                  <li>Porur and Manapakkam</li>
                  <li>OMR and Perungudi</li>
                  <li>Sholinganallur and Tambaram</li>
                  <li>Chromepet and Chengalpattu</li>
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
              <h2>Healthcare Facility Fit-Out FAQs</h2>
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
                <h2>Planning a Healthcare Facility Fit-Out or Hospital Renovation in Chennai?</h2>
                <p>
                  Upgrade your healthcare space with coordinated civil, interior and MEP execution. AARAA
                  Infrastructure welcomes enquiries for hospital interiors, clinic fit-outs, diagnostic centres,
                  medical laboratories, treatment areas and healthcare facility refurbishment.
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
                    Discuss Your Healthcare Fit-Out Project
                  </a>
                </div>
              </div>
              <div>
                <h3>Request a Project Consultation</h3>
                <HealthcareFitoutForm />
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
            <Link href="/healthcare-interior-fitout-chennai/">Healthcare Interiors</Link>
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
