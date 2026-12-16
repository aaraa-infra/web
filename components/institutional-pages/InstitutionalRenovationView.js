import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import InstitutionalRenovationForm from '@/components/institutional-pages/InstitutionalRenovationForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    number: '01',
    title: 'Institutional Civil Repair and Rehabilitation',
    items: [
      'Concrete surface repair, plastering and masonry repairs',
      'Flooring replacement, restoration, cracked wall and ceiling repair',
      'Damaged staircase and corridor finishes, waterproofing and external civil repairs',
    ],
  },
  {
    number: '02',
    title: 'Structural Repair and Strengthening Coordination',
    items: [
      'Concrete deterioration assessment coordination and reinforcement corrosion repair',
      'Concrete jacketing, strengthening works, beam, column and slab repair packages',
      'Structural modifications for approved layouts with structural consultants',
    ],
  },
  {
    number: '03',
    title: 'Educational Building Renovation',
    items: [
      'School building refurbishment, college and university block renovation',
      'Classroom, lecture hall, laboratory, library and auditorium upgrades',
      'Hostel, dining facility upgrades and educational campus civil repairs',
    ],
  },
  {
    number: '04',
    title: 'Healthcare Building Renovation',
    items: [
      'Hospital building refurbishment, patient room and ward upgrades',
      'Administrative area renovation, healthcare interior refurbishment',
      'Plumbing, sanitary, electrical and HVAC modifications in support facilities',
    ],
  },
  {
    number: '05',
    title: 'Institutional Interior Refurbishment',
    items: [
      'Classroom and office reconfiguration, partition and ceiling renovation',
      'Flooring upgrades, painting, wall finishes, door and window replacement',
      'Reception, common-area, auditorium and multipurpose hall upgrades',
    ],
  },
  {
    number: '06',
    title: 'MEP Modernisation and Replacement',
    items: [
      'Electrical system upgrades, lighting replacement, distribution board and cabling',
      'Plumbing and sanitary upgrades, HVAC replacement and ventilation improvements',
      'Fire and life-safety system coordination and building services renewal',
    ],
  },
  {
    number: '07',
    title: 'Institutional Expansion and Additional Facilities',
    items: [
      'Additional classroom blocks, new administrative facilities and hostel extensions',
      'Additional healthcare support spaces, new dining and common facilities',
      'Building extensions and external infrastructure upgrades',
    ],
  },
];

const FACILITIES = [
  {
    title: 'Schools and Educational Campuses',
    description: 'Existing school buildings, classrooms, laboratories, libraries, auditoriums, sanitation facilities and administrative areas.',
    href: '/educational-construction-chennai/',
    linkLabel: 'Educational Construction in Chennai',
  },
  {
    title: 'Colleges and Universities',
    description: 'Academic blocks, lecture halls, laboratories, workshops, hostels, libraries, faculty offices and common facilities.',
    href: '/college-building-construction-chennai/',
    linkLabel: 'College Building Construction in Chennai',
  },
  {
    title: 'Hospitals and Healthcare Facilities',
    description: 'Wards, patient areas, administrative blocks, support buildings, common areas and associated MEP infrastructure.',
    href: '/healthcare-infrastructure-contractors-chennai/',
    linkLabel: 'Healthcare Infrastructure Contractors in Chennai',
  },
  {
    title: 'Hostels and Residential Institutions',
    description: 'Student rooms, corridors, toilets, dining facilities, common rooms, service areas and building systems.',
    href: '/hostel-building-contractors-chennai/',
    linkLabel: 'Hostel Building Contractors in Chennai',
  },
  {
    title: 'Government and Public Institutional Buildings',
    description: 'Administrative offices, public educational facilities, institutional support buildings and associated refurbishment packages, subject to project-specific procurement and eligibility requirements.',
    href: '/government-building-contractors-chennai/',
    linkLabel: 'Government Building Contractors in Chennai',
  },
  {
    title: 'Research and Laboratory Facilities',
    description: 'Research buildings, laboratory interiors, technical rooms and supporting infrastructure. Specialist laboratory services must be planned with qualified technical consultants.',
    href: '/laboratory-building-contractors-chennai/',
    linkLabel: 'Laboratory Building Contractors in Chennai',
  },
];

const PROCESS_STAGES = [
  {
    number: '01',
    title: 'Initial Site and Requirement Review',
    description: 'Understand the building type, age, current usage, visible defects, proposed upgrades and operational restrictions.',
  },
  {
    number: '02',
    title: 'Existing Condition and Scope Assessment',
    description: 'Review available drawings, site conditions, visible defects, existing services and renovation requirements.',
  },
  {
    number: '03',
    title: 'BOQ and Cost Estimation',
    description: 'Prepare the proposed work scope, quantities, material specifications and commercial estimate based on the information available.',
  },
  {
    number: '04',
    title: 'Renovation Planning and Mobilisation',
    description: "Establish work zones, access arrangements, sequencing, procurement requirements, safety measures and coordination with the institution's management team.",
  },
  {
    number: '05',
    title: 'Civil and Structural Repair Execution',
    description: 'Carry out the agreed civil repair, waterproofing, masonry, concrete repair and approved structural work packages.',
  },
  {
    number: '06',
    title: 'Interior and MEP Upgrades',
    description: 'Coordinate interior refurbishment, electrical, plumbing, HVAC and other agreed building service upgrades.',
  },
  {
    number: '07',
    title: 'Quality Review and Completion',
    description: 'Coordinate inspections, snag rectification, applicable testing by responsible specialists, documentation and handover requirements.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
  { label: 'Institutional Building Contractors in Chennai', href: '/institutional-building-contractors-chennai/' },
  { label: 'Institutional Infrastructure Contractors in Chennai', href: '/institutional-infrastructure-contractors-chennai/' },
  { label: 'Institutional Project Contractors in Chennai', href: '/institutional-project-contractors-chennai/' },
  { label: 'Educational Infrastructure Contractors in Chennai', href: '/educational-infrastructure-contractors-chennai/' },
  { label: 'Healthcare Infrastructure Contractors in Chennai', href: '/healthcare-infrastructure-contractors-chennai/' },
  { label: 'Hospital Construction Company in Chennai', href: '/hospital-construction-company-chennai/' },
  { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
  { label: 'Auditorium Construction Contractors in Chennai', href: '/auditorium-construction-contractors-chennai/' },
];

const FAQS = [
  {
    question: 'Who provides institutional renovation services in Chennai?',
    answer:
      'AARAA Infrastructure provides institutional renovation and refurbishment contracting services in Chennai, including civil repair, interior upgrades, MEP modernisation and expansion-related work packages.',
  },
  {
    question: 'Which institutional buildings can be renovated?',
    answer:
      'Renovation enquiries can include schools, colleges, universities, hospitals, hostels, laboratories, administrative buildings, auditoriums and other institutional facilities.',
  },
  {
    question: 'Does AARAA undertake school and college renovation?',
    answer:
      'AARAA considers educational building refurbishment, classroom upgrades, laboratory renovation, hostel improvements, civil repairs, waterproofing and associated MEP works.',
  },
  {
    question: 'Can renovation be carried out while a building remains operational?',
    answer:
      'Depending on site conditions, work may be divided into phases or isolated zones to reduce disruption. The feasibility of occupied-building renovation must be assessed before finalising the execution plan.',
  },
  {
    question: 'Does institutional renovation include structural repairs?',
    answer:
      'Civil repair and structural repair packages can be considered. Structural defects and strengthening requirements must be assessed and specified by a qualified structural engineer before execution.',
  },
  {
    question: 'Can AARAA upgrade electrical and plumbing systems during renovation?',
    answer:
      'Electrical, plumbing, sanitary and other MEP upgrades can be included in the agreed scope, subject to technical assessment and applicable specialist requirements.',
  },
  {
    question: 'Does AARAA undertake hospital renovation?',
    answer:
      'AARAA considers hospital and healthcare facility renovation enquiries. Work planning must account for patient safety, operational continuity, infection-control requirements and specialist healthcare systems.',
  },
  {
    question: 'How is institutional renovation cost calculated?',
    answer:
      'Cost depends on the existing building condition, work quantities, materials, structural requirements, MEP modifications, access constraints and execution phasing. A site assessment and BOQ review help establish a project-specific estimate.',
  },
  {
    question: 'Can AARAA undertake institutional building extensions?',
    answer:
      'Yes. Building extensions, additional facilities and related civil, interior and MEP work packages can be considered subject to structural assessment, design and applicable approvals.',
  },
  {
    question: 'What information is required for a renovation quotation?',
    answer:
      'Share the building location, facility type, approximate area, existing condition, photographs, drawings, BOQ if available, proposed upgrades and expected project timeline.',
  },
];

export default function InstitutionalRenovationView() {
  const canonicalUrl = `${SITE_URL}/institutional-renovation-contractors-chennai/`;
  const whatsappUrl =
    'https://wa.me/918681003111?text=Hello%20AARAA%20Infrastructure%2C%20I%20am%20looking%20for%20institutional%20renovation%20contractors%20in%20Chennai.%20I%20would%20like%20to%20discuss%20our%20building%20renovation%20requirements%20and%20arrange%20a%20project%20assessment.';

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
      { '@type': 'ListItem', position: 2, name: 'Institutional Renovation Contractors in Chennai', item: canonicalUrl },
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
              <span>Institutional Renovation Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">INSTITUTIONAL RENOVATION | REPAIR | REFURBISHMENT | MEP UPGRADES</p>
            <h1>Institutional Renovation Contractors in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Renovating institutional buildings. Improving existing facilities. Extending the useful life of your
              infrastructure.
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure provides institutional renovation and refurbishment contracting services in Chennai
              for schools, colleges, universities, hospitals, hostels, administrative buildings and other institutional
              facilities. From civil repairs and waterproofing to interior refurbishment, structural repair
              coordination and MEP modernisation, we undertake project-specific renovation packages designed around the
              building&apos;s existing condition and operational requirements.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Request a Renovation Assessment
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ip-btn ip-btn--secondary"
              >
                Chat with AARAA Infrastructure
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/institutional-renovation-contractors-chennai.webp"
                  alt="institutional-renovation-contractors-chennai"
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
              <p className="ip-eyebrow">INSTITUTIONAL RENOVATION SERVICES</p>
              <h2>Complete Refurbishment and Modernisation Work Packages</h2>
            </div>
            <div className="ip-grid-2">
              {SERVICES.map((service) => (
                <div key={service.number} className="ip-card">
                  <h3>
                    {service.number}. {service.title}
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

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">INSTITUTIONAL FACILITIES WE RENOVATE</p>
              <h2>Renovation Solutions Across Institutional Building Types</h2>
            </div>
            <div className="ip-grid-2">
              {FACILITIES.map((fac) => (
                <div key={fac.title} className="ip-card">
                  <h3>{fac.title}</h3>
                  <p>{fac.description}</p>
                  <Link href={fac.href} className="ip-link-pill">
                    {fac.linkLabel}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">OUR INSTITUTIONAL RENOVATION PROCESS</p>
              <h2>From Existing Building Assessment to Refurbishment Completion</h2>
            </div>
            <div className="ip-grid-3">
              {PROCESS_STAGES.map((stage) => (
                <div key={stage.number} className="ip-card">
                  <span className="ip-step-num">{stage.number}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-grid-2">
              <div className="ip-card">
                <p className="ip-eyebrow">RENOVATION IN OCCUPIED INSTITUTIONAL BUILDINGS</p>
                <h2>Plan Construction Around Institutional Operations</h2>
                <ul className="ip-list">
                  <li>
                    <strong>Phased Work Execution:</strong> Divide renovation activities into defined work zones and
                    stages.
                  </li>
                  <li>
                    <strong>Access and Circulation Planning:</strong> Coordinate contractor access, material movement
                    and safe circulation around occupied areas.
                  </li>
                  <li>
                    <strong>Service Continuity Coordination:</strong> Plan electrical, plumbing and other service
                    interruptions with the institution&apos;s facility team.
                  </li>
                  <li>
                    <strong>Academic Calendar Coordination:</strong> Consider examination periods, holidays and
                    academic schedules when planning educational building refurbishment.
                  </li>
                  <li>
                    <strong>Healthcare Facility Coordination:</strong> Plan work around patient movement, operational
                    areas, hygiene and specialist service requirements.
                  </li>
                  <li>
                    <strong>Site Safety and Housekeeping:</strong> Maintain agreed site segregation, housekeeping and
                    construction safety arrangements.
                  </li>
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">EXPLORE RELATED RENOVATION AND CONSTRUCTION SERVICES</p>
                <h2>Related Institutional Services</h2>
                <div className="ip-links-grid" style={{ marginTop: '0.75rem' }}>
                  {RELATED_SERVICES.map((service) => (
                    <Link key={service.href} href={service.href} className="ip-link-pill">
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Institutional Renovation FAQs</h2>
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

        <section id="enquiry" className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-enquiry-grid">
              <div>
                <p className="ip-eyebrow">FINAL CALL TO ACTION</p>
                <h2>Planning to Renovate an Institutional Building in Chennai?</h2>
                <p>
                  Upgrade your existing educational, healthcare or institutional facility with a project-specific
                  construction and refurbishment plan. From civil repairs and waterproofing to interior refurbishment,
                  MEP upgrades and building extensions, connect with AARAA Infrastructure to discuss your requirements.
                </p>
                <div className="ip-contact-box">
                  <p>
                    <strong>AARAA Infrastructure Pvt Ltd</strong>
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
                <h3>Request a Renovation Consultation</h3>
                <InstitutionalRenovationForm />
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
