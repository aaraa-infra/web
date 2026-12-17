import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import Link from 'next/link';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import ResearchCentreForm from '@/components/institutional-pages/ResearchCentreForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const CENTRE_TYPES = [
  {
    title: 'Scientific Research Centres',
    description:
      'Infrastructure for scientific research organisations, academic research facilities and specialised scientific development.',
  },
  {
    title: 'Industrial R&D Centres',
    description:
      'Research and development buildings for manufacturing companies, engineering organisations and industrial technology developers.',
  },
  {
    title: 'Technology Innovation Centres',
    description:
      'Buildings supporting technology development, product innovation, prototyping, testing and collaborative research.',
  },
  {
    title: 'Engineering Research Facilities',
    description:
      'Technical infrastructure for mechanical, electrical, civil, automotive, electronics and advanced engineering research.',
  },
  {
    title: 'Energy & Sustainability Research Centres',
    description:
      'Facilities supporting renewable energy, battery storage, hydrogen, environmental research and sustainable technology development.',
  },
  {
    title: 'Biotechnology & Applied Science Facilities',
    description:
      'Building and fit-out packages for specialised research spaces, subject to project-specific design, containment and compliance requirements.',
  },
  {
    title: 'University & Institutional Research Centres',
    description:
      'Dedicated research blocks, innovation hubs, technical buildings and research facilities within educational and institutional campuses.',
  },
];

const SERVICES = [
  {
    title: 'Civil & Structural Construction',
    items: [
      'Foundation and substructure works.',
      'RCC framed structures.',
      'Structural steel works.',
      'Research building construction.',
      'Internal partitions and masonry.',
      'Flooring, waterproofing and finishing.',
      'External development and utility structures.',
    ],
  },
  {
    title: 'Research Facility Interior Fit-Out',
    items: [
      'Technical workspace partitions.',
      'Research office and collaboration areas.',
      'Equipment-room fit-outs.',
      'Flooring and ceiling systems.',
      'Doors, glazing and architectural finishes.',
      'Service-access and maintenance provisions.',
    ],
  },
  {
    title: 'MEP Infrastructure',
    items: [
      'Electrical distribution and lighting.',
      'HVAC and ventilation.',
      'Plumbing and drainage.',
      'Fire detection and firefighting coordination.',
      'Power backup and equipment connections.',
      'ELV, networking and building services coordination.',
    ],
  },
  {
    title: 'Specialised Facility Coordination',
    items: [
      'Laboratory service interfaces.',
      'Equipment foundation and installation coordination.',
      'Technical exhaust and ventilation interfaces.',
      'Cleanroom and controlled-environment coordination.',
      'Utility and process-service interfaces.',
      'Testing, commissioning and handover coordination.',
    ],
  },
  {
    title: 'Turnkey EPC & Project Execution',
    items: [
      'Civil, structural and MEP package coordination.',
      'BOQ and scope-based planning.',
      'Procurement and construction coordination.',
      'Project scheduling and progress monitoring.',
      'Quality control and documentation.',
      'Testing, commissioning coordination and handover.',
    ],
  },
];

const CONSIDERATIONS = [
  {
    title: 'Functional zoning',
    description: 'Separate research areas, offices, equipment rooms, utilities, circulation and support spaces according to the approved layout.',
  },
  {
    title: 'Equipment requirements',
    description: 'Review equipment dimensions, operating loads, access routes, service clearances and foundation requirements before execution.',
  },
  {
    title: 'Electrical infrastructure',
    description: 'Coordinate connected loads, distribution boards, backup power, earthing and critical equipment connections.',
  },
  {
    title: 'HVAC and ventilation',
    description: "Plan air-conditioning, ventilation, pressure relationships and environmental controls based on the facility's intended use.",
  },
  {
    title: 'Safety and compliance',
    description: 'Coordinate fire protection, emergency access, laboratory safety provisions and applicable statutory requirements with qualified consultants.',
  },
  {
    title: 'Future expansion',
    description: 'Consider utility capacity, service access and flexibility for additional research equipment or new functional areas.',
  },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Initial Consultation',
    description: 'Understand the project purpose, location, proposed area, functional requirements and construction scope.',
  },
  {
    number: '02',
    title: 'Scope & Technical Review',
    description: 'Review drawings, BOQ, specifications, equipment requirements and consultant interfaces.',
  },
  {
    number: '03',
    title: 'Planning & Coordination',
    description: 'Develop execution sequencing, resource planning, procurement coordination and project schedules.',
  },
  {
    number: '04',
    title: 'Civil & Structural Execution',
    description: 'Execute approved foundation, structural, masonry and architectural construction packages.',
  },
  {
    number: '05',
    title: 'MEP & Interior Integration',
    description: 'Coordinate electrical, HVAC, plumbing, fire-safety interfaces and interior fit-outs.',
  },
  {
    number: '06',
    title: 'Quality Checks & Handover',
    description: 'Complete inspections, documentation, testing and commissioning coordination as applicable to the awarded scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Research Institution Construction in Chennai', href: '/research-institution-construction-chennai/' },
  { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
  { label: 'Educational Infrastructure Contractors in Chennai', href: '/educational-infrastructure-contractors-chennai/' },
  { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
  { label: 'Skill Development Centre Construction in Chennai', href: '/skill-development-centre-construction-chennai/' },
  { label: 'Government Institutional EPC Contractors in Chennai', href: '/government-institutional-epc-contractors-chennai/' },
];

const FAQS = [
  {
    question: 'Does AARAA Infrastructure undertake research centre construction in Chennai?',
    answer:
      'AARAA Infrastructure offers civil, structural, interior and MEP construction capabilities relevant to research centres and technical institutional facilities. The final scope is assessed against project requirements.',
  },
  {
    question: 'What types of research facilities can be constructed?',
    answer:
      'Research buildings, industrial R&D centres, engineering research facilities, technology innovation centres, scientific research buildings and institutional research blocks can be planned around their specific operational requirements.',
  },
  {
    question: 'Do you provide turnkey construction solutions?',
    answer:
      'AARAA can coordinate civil, structural, interior and MEP packages under an integrated project execution scope, subject to the contract and approved project specifications.',
  },
  {
    question: 'Can you undertake laboratory construction and fit-outs?',
    answer:
      'Yes. Relevant civil, interior and MEP packages can be undertaken for laboratory facilities. Specialist laboratory systems and equipment interfaces require approved technical designs and coordination with qualified specialists.',
  },
  {
    question: 'Do you undertake research centre renovation and expansion?',
    answer:
      'Renovation, upgrading, additional construction and MEP improvement works can be evaluated based on the existing facility, structural condition and proposed scope.',
  },
  {
    question: 'Which locations do you serve?',
    answer:
      'AARAA Infrastructure is based in Chennai and undertakes projects across Tamil Nadu and other operating regions, subject to project scope and commercial evaluation.',
  },
  {
    question: 'How can I request a construction quotation?',
    answer:
      'Share your project location, drawings, proposed built-up area, BOQ and construction requirements through our enquiry channels. Our team can review the scope and discuss the next steps.',
  },
];

export default function ResearchCentreView() {
  const canonicalUrl = `${SITE_URL}/research-centre-construction-chennai/`;
  const whatsappUrl =
    'https://wa.me/918681003111?text=I%20am%20looking%20for%20research%20centre%20construction%20services%20in%20Chennai.';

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
      { '@type': 'ListItem', position: 2, name: 'Research Centre Construction Company in Chennai', item: canonicalUrl },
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
              <span>Research Centre Construction Company in Chennai</span>
            </nav>

            
            <div className="ip-hero-grid">
              <div>
<p className="ip-eyebrow">R&amp;D CENTRES | INNOVATION HUBS | TURNKEY EPC</p>
            <h1>Research Centre Construction Company in Chennai</h1>
            <p className="ip-hero-lead" style={{ fontWeight: 600 }}>
              Building advanced infrastructure for research, innovation and technological development.
            </p>
            <p className="ip-hero-lead">
              AARAA Infrastructure delivers integrated civil construction, structural works, interior fit-outs and MEP
              solutions for research centres, R&amp;D facilities, technology development centres and institutional
              research infrastructure.
            </p>
            <p className="ip-hero-lead">
              From dedicated research buildings to specialised technical facilities, we coordinate construction
              activities around project requirements, equipment layouts, building services and operational needs.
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
                Discuss Your Research Facility
              </a>
            </div>              </div>
              <div style={{ alignSelf: 'center' }}>
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/research-centre-construction-chennai.webp"
                  alt="research-centre-construction-chennai"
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
              <p className="ip-eyebrow">RESEARCH CENTRE CONSTRUCTION &amp; INFRASTRUCTURE</p>
              <h2>Purpose-Built Infrastructure for R&amp;D &amp; Technical Facilities</h2>
            </div>
            <div className="ip-card">
              <p>
                Research centres require more than conventional institutional buildings. Their infrastructure must support
                specialised equipment, controlled environments, technical operations, research teams and future
                expansion. AARAA Infrastructure undertakes construction and fit-out packages for organisations planning
                research and innovation facilities in Chennai and across Tamil Nadu.
              </p>
              <ul className="ip-list">
                <li>Functional space planning and building layouts.</li>
                <li>Structural design coordination and civil execution.</li>
                <li>Laboratory and technical-area infrastructure.</li>
                <li>Electrical distribution and backup-power coordination.</li>
                <li>HVAC, ventilation and plumbing systems.</li>
                <li>Fire and life-safety system coordination.</li>
                <li>Equipment installation interfaces.</li>
                <li>Internal roads, utility areas and external development.</li>
                <li>Interior fit-outs and building services integration.</li>
              </ul>
              <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                Specialist laboratory systems, cleanrooms, research equipment and environmental controls are coordinated
                with the relevant consultants, equipment vendors and approved technical specifications.
              </p>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--alt">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">TYPES OF RESEARCH CENTRES WE SUPPORT</p>
              <h2>Research &amp; Innovation Facilities Across Sectors</h2>
            </div>
            <div className="ip-grid-2">
              {CENTRE_TYPES.map((item) => (
                <div key={item.title} className="ip-card">
                  <h3>{item.title}</h3>
                  <p style={{ marginBottom: 0 }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">OUR RESEARCH CENTRE CONSTRUCTION SERVICES</p>
              <h2>Integrated Civil, Interior, MEP &amp; Turnkey Packages</h2>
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
              <p className="ip-eyebrow">OUR PROJECT EXECUTION APPROACH</p>
              <h2>From Initial Consultation to Handover</h2>
            </div>
            <div className="ip-grid-3">
              {APPROACH_STEPS.map((step) => (
                <div key={step.number} className="ip-card">
                  <span className="ip-step-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-grid-2">
              <div className="ip-card">
                <p className="ip-eyebrow">IMPORTANT CONSIDERATIONS</p>
                <h2>Important Considerations in Research Centre Construction</h2>
                <ul className="ip-list">
                  {CONSIDERATIONS.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.description}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ip-card">
                <p className="ip-eyebrow">RESEARCH &amp; INNOVATION IN CHENNAI</p>
                <h2>Regional Research &amp; Technology Corridors</h2>
                <p>
                  Chennai and its surrounding districts have an expanding research and technology ecosystem, supported
                  by academic institutions, engineering companies, manufacturing industries and technology investments:
                </p>
                <ul className="ip-list">
                  <li>Guindy and the IIT Madras research ecosystem.</li>
                  <li>Taramani and the academic and technology corridor.</li>
                  <li>Thaiyur and the IIT Madras Discovery campus.</li>
                  <li>Sriperumbudur and Oragadam manufacturing corridors.</li>
                  <li>Mahindra World City and surrounding industrial areas.</li>
                  <li>Chengalpattu and the expanding institutional development belt.</li>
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

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Research Centre Construction FAQs</h2>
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
                <p className="ip-eyebrow">FINAL ENQUIRY</p>
                <h2>Planning a Research Centre in Chennai?</h2>
                <p>
                  Build your research infrastructure with an integrated construction partner. Contact AARAA
                  Infrastructure to discuss your proposed research building, R&amp;D facility, technical centre or
                  institutional development project.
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
                    Discuss Your Project
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Project Enquiry</h3>
                <ResearchCentreForm />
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
            <Link href="/research-institution-construction-chennai/">Research Institutions</Link>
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
