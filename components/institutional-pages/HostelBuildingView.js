import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import HostelBuildingForm from '@/components/institutional-pages/HostelBuildingForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const HOSTEL_TYPES = [
  {
    number: '1',
    title: "Boys' Hostel Building Construction",
    description:
      "Construction packages for boys' hostel blocks, including accommodation rooms, common facilities, washrooms, circulation spaces and supporting infrastructure.",
  },
  {
    number: '2',
    title: "Girls' Hostel Building Construction",
    description:
      "Construction of girls' hostel facilities with coordinated residential layouts, common areas, sanitation infrastructure and building services.",
  },
  {
    number: '3',
    title: 'College and University Hostel Construction',
    description:
      'Hostel buildings for higher educational institutions, universities, engineering colleges, medical colleges and polytechnic campuses.',
  },
  {
    number: '4',
    title: 'Student Accommodation Building Construction',
    description:
      'Residential accommodation facilities with room blocks, common areas, study spaces, dining facilities and supporting services.',
  },
  {
    number: '5',
    title: "Working Men's and Working Women's Hostel Construction",
    description:
      'Construction solutions for organised residential accommodation facilities, including rooms, shared amenities, common spaces and service areas.',
  },
  {
    number: '6',
    title: 'Institutional Residential Buildings',
    description:
      'Residential buildings for institutional campuses, training centres, educational organisations and other eligible developments.',
  },
  {
    number: '7',
    title: 'Existing Hostel Renovation and Expansion',
    description:
      'Renovation, refurbishment, additional floors or new hostel blocks, subject to structural assessment, approved design and project requirements.',
  },
];

const SERVICES = [
  {
    title: 'Civil and Structural Construction',
    items: [
      'Site preparation and earthwork.',
      'Foundation and reinforced concrete works.',
      'Columns, beams and slab construction.',
      'Structural frameworks and staircases.',
      'Masonry and partition works.',
      'Plastering and waterproofing.',
      'External development and access infrastructure.',
    ],
  },
  {
    title: 'MEP Construction',
    items: [
      'Electrical distribution and internal wiring.',
      'Lighting and power systems.',
      'Plumbing and water-supply networks.',
      'Sanitary and drainage systems.',
      'Fire protection and life-safety coordination.',
      'Ventilation and HVAC systems, where required.',
      'Utility and building-services integration.',
    ],
  },
  {
    title: 'Interior and Finishing Works',
    items: [
      'Internal wall and ceiling finishes.',
      'Floor finishes and tiling.',
      'Doors, windows and hardware.',
      'Room and corridor finishing.',
      'Washroom and common-area finishing.',
      'Reception and administrative spaces.',
      'Dining and recreational area interiors.',
    ],
  },
  {
    title: 'Hostel Support Infrastructure',
    items: [
      'Kitchen and dining facilities.',
      'Laundry and utility spaces.',
      'Common rooms and study areas.',
      'Security and reception spaces.',
      'Water storage and distribution systems.',
      'Wastewater and drainage infrastructure.',
      'External lighting and pedestrian access.',
    ],
  },
  {
    title: 'Renovation and Expansion Works',
    items: [
      'Existing building refurbishment.',
      'Additional hostel blocks.',
      'Structural modifications subject to engineering approval.',
      'Washroom and plumbing upgrades.',
      'Electrical and MEP system improvements.',
      'Interior refurbishment and finishing.',
    ],
  },
];

const CONSIDERATIONS = [
  {
    number: '1',
    title: 'Accommodation Planning',
    description:
      'Room configurations, occupancy requirements, circulation and common spaces must align with the project brief and applicable standards.',
  },
  {
    number: '2',
    title: 'Structural Durability',
    description:
      'Foundations, structural frames, slabs and building materials must be designed and executed according to approved engineering specifications.',
  },
  {
    number: '3',
    title: 'Plumbing and Sanitation',
    description:
      'Water supply, washrooms, drainage and wastewater systems require careful capacity planning for the intended occupancy.',
  },
  {
    number: '4',
    title: 'Electrical and Building Services',
    description:
      'Lighting, power distribution, ventilation, fire protection and other MEP systems must be coordinated with the building layout.',
  },
  {
    number: '5',
    title: 'Fire and Life Safety',
    description:
      'Means of escape, fire protection, emergency systems and occupancy-related provisions must comply with applicable regulations and approved designs.',
  },
  {
    number: '6',
    title: 'Accessibility and Circulation',
    description:
      'Building access, corridors, staircases, lifts and common facilities must address applicable accessibility and circulation requirements.',
  },
  {
    number: '7',
    title: 'Long-Term Maintenance',
    description:
      'Material selection, waterproofing, plumbing access and maintainable building services are important for reducing operational issues.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Project Brief and Site Assessment',
    description:
      'Understand the project location, accommodation capacity, proposed built-up area, site conditions and delivery requirements.',
  },
  {
    number: '02',
    title: 'Drawing and Technical Coordination',
    description:
      'Review architectural, structural, electrical, plumbing and fire-safety requirements with the appointed consultants.',
  },
  {
    number: '03',
    title: 'Scope and Commercial Proposal',
    description:
      'Prepare the construction scope, quantity assessment and commercial proposal based on available drawings and specifications.',
  },
  {
    number: '04',
    title: 'Civil and Structural Execution',
    description:
      'Execute foundations, RCC works, masonry, structural systems and associated building construction.',
  },
  {
    number: '05',
    title: 'MEP and Interior Execution',
    description:
      'Coordinate electrical, plumbing, drainage, fire protection, ventilation, interiors and finishing works.',
  },
  {
    number: '06',
    title: 'Quality Checks and Handover',
    description:
      'Complete the contracted scope, coordinate inspections, address agreed observations and support handover documentation.',
  },
];

const FAQS = [
  {
    question: 'Does AARAA Infrastructure undertake hostel building construction in Chennai?',
    answer:
      'AARAA Infrastructure provides civil, structural, interior and MEP contracting services that can be coordinated for hostel buildings and institutional residential facilities, subject to project requirements and agreed scope.',
  },
  {
    question: 'What types of hostel buildings can be constructed?',
    answer:
      "Projects may include boys' hostels, girls' hostels, university accommodation, college hostels, student residential blocks, working men's hostels and working women's hostels.",
  },
  {
    question: 'Can AARAA undertake turnkey hostel construction?',
    answer:
      'Turnkey construction packages can be considered where design responsibilities, specialist services, technical specifications, approvals and commercial terms are clearly defined and agreed.',
  },
  {
    question: 'Does hostel construction include plumbing and electrical works?',
    answer:
      'Yes. Depending on the contract, the MEP scope can include electrical distribution, lighting, water supply, plumbing, sanitary systems, drainage, ventilation and fire protection coordination.',
  },
  {
    question: 'Can an existing hostel building be renovated or expanded?',
    answer:
      'Renovation and expansion packages can be considered after reviewing the existing building condition, structural assessment, approved modifications and project scope.',
  },
  {
    question: 'Can hostel buildings include dining halls and common facilities?',
    answer:
      'Yes. Supporting facilities may include dining areas, kitchens, study rooms, common rooms, laundry areas, reception spaces and utility rooms.',
  },
  {
    question: 'What documents are required to obtain a hostel construction quotation?',
    answer:
      'Share the site location, proposed accommodation capacity, built-up area, architectural and structural drawings, MEP requirements and expected project timeline. AARAA can review the information and discuss the construction scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Educational Construction Contractors in Chennai', href: '/educational-construction-chennai/' },
  { label: 'Educational Hostel Construction in Chennai', href: '/educational-hostel-construction-chennai/' },
  { label: 'Polytechnic College Construction in Chennai', href: '/polytechnic-college-construction-chennai/' },
  { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
];

export default function HostelBuildingView() {
  const canonicalUrl = `${SITE_URL}/hostel-building-contractors-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a hostel building construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Hostel Building Contractors in Chennai', item: canonicalUrl },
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
              <span>Hostel Building Contractors in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">INSTITUTIONAL | RESIDENTIAL | CAMPUS INFRASTRUCTURE</p>
            <h1>Hostel Building Contractors in Chennai</h1>
            <p className="ip-hero-lead">
              Planning a new hostel building or expanding an existing residential campus? AARAA Infrastructure provides
              integrated civil, structural, interior and MEP contracting solutions for hostel buildings, student
              accommodation blocks and institutional residential facilities in Chennai and across Tamil Nadu.
            </p>
            <p className="ip-hero-lead">
              From foundations and structural construction to electrical, plumbing, fire protection, interiors and
              finishing works, we coordinate project execution around approved drawings, specifications and operational
              requirements.
            </p>

            <div className="ip-cta-row" style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}>
              <a href="#enquiry" className="ip-btn ip-btn--primary">
                Request a Hostel Construction Proposal
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ip-btn ip-btn--secondary"
              >
                Discuss Your Project on WhatsApp
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/hostel-building-contractors-chennai.webp"
                  alt="hostel-building-contractors-chennai"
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
              <p className="ip-eyebrow">HOSTEL &amp; RESIDENTIAL INFRASTRUCTURE</p>
              <h2>Hostel Building Construction in Chennai</h2>
            </div>
            <div className="ip-card">
              <p>
                Hostel buildings are high-occupancy residential facilities that require durable construction, efficient
                space planning and coordinated building services. Their design and execution must support everyday
                accommodation, common activities, sanitation, safety, accessibility and long-term maintenance.
              </p>
              <p>
                AARAA Infrastructure undertakes construction packages for hostel and institutional residential buildings,
                coordinating civil, structural, interior and MEP works according to the project requirements. We
                support construction planning and execution for:
              </p>
              <ul className="ip-list">
                <li>Educational institution hostels.</li>
                <li>University and college accommodation blocks.</li>
                <li>Boys&apos; and girls&apos; hostel buildings.</li>
                <li>Private student accommodation.</li>
                <li>Working men&apos;s and working women&apos;s hostels.</li>
                <li>Institutional residential facilities.</li>
                <li>Staff and campus accommodation buildings.</li>
                <li>Hostel renovation and expansion projects.</li>
              </ul>
              <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                Our scope is defined according to the approved design, technical specifications, site conditions and
                contract requirements.
              </p>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">ACCOMMODATION CATEGORIES</p>
              <h2>Types of Hostel Buildings We Support</h2>
            </div>
            <div className="ip-grid-2">
              {HOSTEL_TYPES.map((item) => (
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

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">CONSTRUCTION PACKAGES</p>
              <h2>Hostel Building Construction Services</h2>
              <p>AARAA Infrastructure provides coordinated construction packages across the following work categories.</p>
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

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">PLANNING &amp; ENGINEERING</p>
              <h2>Key Considerations in Hostel Building Construction</h2>
              <p>
                A well-planned hostel must balance accommodation capacity, user comfort, safety, maintainability and
                operating efficiency.
              </p>
            </div>
            <div className="ip-grid-2">
              {CONSIDERATIONS.map((item) => (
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

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">EXECUTION PROCESS</p>
              <h2>Hostel Construction Process</h2>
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
                <p className="ip-eyebrow">WHY CHOOSE AARAA INFRASTRUCTURE?</p>
                <h2>Integrated EPC Contracting Since 2012</h2>
                <p>
                  AARAA Infrastructure is an EPC turnkey civil, interior and MEP contracting company established in
                  2012, supporting construction and infrastructure projects across Tamil Nadu and other parts of
                  India.
                </p>
                <ul className="ip-list">
                  <li>
                    <strong>Integrated contracting:</strong> Civil, structural, interior and MEP work coordination.
                  </li>
                  <li>
                    <strong>Institutional construction understanding:</strong> Experience supporting building
                    requirements for educational and institutional environments.
                  </li>
                  <li>
                    <strong>Coordinated execution:</strong> Construction planning, site coordination and work
                    sequencing.
                  </li>
                  <li>
                    <strong>Quality-focused delivery:</strong> Material, workmanship and progress checks within the
                    agreed scope.
                  </li>
                  <li>
                    <strong>Project-specific proposals:</strong> Commercial and technical scope based on drawings and
                    project requirements.
                  </li>
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">SERVICE LOCATIONS</p>
                <h2>Hostel Building Contractors Across Chennai and Tamil Nadu</h2>
                <p>
                  AARAA Infrastructure considers hostel construction and institutional residential building
                  opportunities across Chennai and surrounding development corridors:
                </p>
                <ul className="ip-list">
                  <li>Guindy and central Chennai.</li>
                  <li>Taramani and the institutional corridor.</li>
                  <li>OMR and the IT corridor.</li>
                  <li>Tambaram and southern Chennai.</li>
                  <li>Ambattur and western Chennai.</li>
                  <li>Poonamallee and surrounding growth areas.</li>
                  <li>Sriperumbudur and nearby institutional developments.</li>
                  <li>Oragadam and the industrial growth corridor.</li>
                  <li>Chengalpattu and surrounding educational locations.</li>
                </ul>
                <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                  We also consider suitable hostel construction projects across Tamil Nadu based on location, scope
                  and commercial requirements.
                </p>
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
              <h2>Hostel Building Construction FAQs</h2>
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
                <p className="ip-eyebrow">DEVELOP YOUR HOSTEL PROJECT WITH AARAA</p>
                <h2>Request a Hostel Construction Proposal</h2>
                <p>
                  Planning a student hostel, university accommodation block, institutional residential facility or
                  working professionals&apos; hostel in Chennai? Connect with AARAA Infrastructure to discuss your
                  construction requirements and receive a project-specific proposal.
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
                    Discuss Your Hostel Project
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Hostel Building Enquiry</h3>
                <HostelBuildingForm />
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
            <Link href="/educational-hostel-construction-chennai/">Educational Hostels</Link>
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
