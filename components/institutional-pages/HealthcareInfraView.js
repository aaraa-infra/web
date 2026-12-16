import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import HealthcareInfraForm from '@/components/institutional-pages/HealthcareInfraForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const PROJECT_TYPES = [
  {
    code: 'A',
    title: 'Hospital Infrastructure',
    description:
      'Construction and upgrading of hospital buildings, additional blocks, patient-care facilities, outpatient departments and supporting infrastructure.',
  },
  {
    code: 'B',
    title: 'Medical College Infrastructure',
    description:
      'Academic buildings, teaching facilities, medical training blocks, laboratories, libraries, hostels and associated campus infrastructure.',
  },
  {
    code: 'C',
    title: 'Multispeciality Healthcare Facilities',
    description:
      'Building infrastructure for multispeciality hospitals, specialist treatment blocks, outpatient facilities and supporting services.',
  },
  {
    code: 'D',
    title: 'Diagnostic & Imaging Centres',
    description:
      'Construction and fit-out packages for diagnostic facilities, imaging centres, testing spaces and associated technical rooms. Specialist shielding and equipment requirements must follow approved designs.',
  },
  {
    code: 'E',
    title: 'Emergency & Critical-Care Infrastructure',
    description:
      'Construction and upgrading of emergency departments, critical-care blocks, intensive-care facilities and associated service areas.',
  },
  {
    code: 'F',
    title: 'Healthcare Support Infrastructure',
    description:
      'Hospital kitchens and food-service facilities, laundry and linen-processing buildings, medical stores, staff facilities, utility and plant rooms, and medical administration and records facilities.',
  },
  {
    code: 'G',
    title: 'Healthcare Renovation & Expansion',
    description:
      'Renovation, refurbishment, additional construction, MEP upgrades and infrastructure improvement for operational healthcare facilities.',
  },
];

const SERVICES = [
  {
    code: '5.1',
    title: 'Civil & Structural Construction',
    items: [
      'Site development and earthwork.',
      'Foundation and substructure works.',
      'RCC framed structures.',
      'Structural steel construction.',
      'Masonry and partition works.',
      'Plastering and waterproofing.',
      'Flooring and finishing.',
      'External development and utility structures.',
      'Additional building and expansion works.',
    ],
  },
  {
    code: '5.2',
    title: 'Hospital Interior & Fit-Out',
    items: [
      'Patient rooms and wards.',
      'Consultation and examination rooms.',
      'Reception and waiting areas.',
      'OPD and administrative spaces.',
      'Corridors and circulation areas.',
      'Nursing stations and staff facilities.',
      'Ceilings, flooring, wall finishes, doors, partitions and glazing.',
    ],
  },
  {
    code: '5.3',
    title: 'Mechanical, Electrical & Plumbing (MEP)',
    items: [
      'Electrical distribution, panels, lighting, earthing and emergency power interfaces.',
      'HVAC, air-conditioning, ventilation, exhaust and equipment-room cooling.',
      'Water supply, sanitary installations, drainage, hot-water and pump rooms.',
      'Fire detection, firefighting systems, emergency lighting and exit interfaces.',
    ],
  },
  {
    code: '5.4',
    title: 'Healthcare Utility Infrastructure',
    items: [
      'Electrical and mechanical plant rooms.',
      'Water storage and pumping facilities.',
      'Sewage and wastewater infrastructure.',
      'Stormwater drainage and utility distribution systems.',
      'Service access, maintenance areas, external roads and circulation.',
    ],
  },
  {
    code: '5.5',
    title: 'Specialist Healthcare System Coordination',
    items: [
      'Medical gas pipeline infrastructure.',
      'Operating theatre, ICU and critical-care service interfaces.',
      'Isolation-room ventilation and imaging/diagnostic equipment interfaces.',
      'Laboratory utility coordination and cleanroom/controlled-environment systems.',
    ],
  },
  {
    code: '5.6',
    title: 'Turnkey EPC & Project Execution',
    items: [
      'Scope and BOQ review.',
      'Civil, structural and MEP package coordination.',
      'Procurement, material planning and construction scheduling.',
      'Site execution management, quality checks, testing, commissioning and handover.',
    ],
  },
];

const CONSIDERATIONS = [
  {
    title: 'Functional zoning',
    description: 'Separate patient-care areas, public circulation, clinical support, staff areas, administration and utility spaces according to approved healthcare planning.',
  },
  {
    title: 'Patient and staff circulation',
    description: 'Coordinate entrances, waiting areas, service movement, emergency access and internal circulation.',
  },
  {
    title: 'MEP reliability',
    description: "Plan electrical distribution, backup power, HVAC, ventilation, plumbing and essential services around the facility's operational needs.",
  },
  {
    title: 'Infection prevention',
    description: 'Coordinate appropriate material finishes, ventilation arrangements, cleaning access and separation of functional zones with healthcare planners.',
  },
  {
    title: 'Fire and life safety',
    description: 'Provide appropriate fire detection, firefighting, evacuation and emergency provisions as required by the approved design.',
  },
  {
    title: 'Medical equipment interfaces',
    description: 'Review equipment dimensions, service requirements, access routes, floor loading and installation coordination before construction.',
  },
  {
    title: 'Future expansion',
    description: 'Consider utility capacity, service access, additional building provisions and maintainability.',
  },
  {
    title: 'Operational continuity',
    description: 'For renovation projects in active hospitals, construction sequencing, work-zone segregation, safety and coordination with hospital management are particularly important.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Project Enquiry & Consultation',
    description: 'Understand the facility type, project location, proposed built-up area, operational requirements and construction scope.',
  },
  {
    number: '02',
    title: 'Technical & BOQ Review',
    description: 'Review architectural drawings, structural designs, MEP specifications, BOQ, equipment interfaces and tender documentation.',
  },
  {
    number: '03',
    title: 'Execution Planning',
    description: 'Prepare construction schedules, procurement plans, manpower requirements, site logistics and coordination procedures.',
  },
  {
    number: '04',
    title: 'Civil & Structural Construction',
    description: 'Execute foundations, structural works, masonry, roofing and architectural construction according to approved drawings.',
  },
  {
    number: '05',
    title: 'MEP & Interior Integration',
    description: 'Coordinate electrical, HVAC, plumbing, fire-safety interfaces, utility systems and interior fit-outs.',
  },
  {
    number: '06',
    title: 'Quality & Handover Coordination',
    description: 'Complete inspections, documentation, testing and commissioning coordination as required under the agreed contract.',
  },
];

const RELATED_SERVICES = [
  { label: 'Healthcare Construction in Chennai', href: '/healthcare-construction-chennai/' },
  { label: 'Hospital Construction Contractors in Chennai', href: '/hospital-construction-contractors-chennai/' },
  { label: 'Multispeciality Hospital Construction in Chennai', href: '/multispeciality-hospital-construction-chennai/' },
  { label: 'Medical College Construction in Chennai', href: '/medical-college-construction-chennai/' },
  { label: 'Hospital MEP Contractors in Chennai', href: '/hospital-mep-contractors-chennai/' },
  { label: 'Hospital Renovation & Expansion in Chennai', href: '/hospital-renovation-expansion-chennai/' },
  { label: 'Healthcare Interior Fit-Out in Chennai', href: '/healthcare-interior-fitout-chennai/' },
  { label: 'Government Hospital Construction in Tamil Nadu', href: '/government-hospital-construction-tamil-nadu/' },
];

const FAQS = [
  {
    question: 'What do healthcare infrastructure contractors undertake?',
    answer:
      'Healthcare infrastructure contractors execute construction and associated packages for hospitals, medical colleges, diagnostic facilities, healthcare campuses, utility buildings and support infrastructure.',
  },
  {
    question: 'Does AARAA Infrastructure undertake hospital infrastructure construction?',
    answer:
      'AARAA provides civil, structural, interior and MEP construction capabilities relevant to hospital and healthcare infrastructure projects, subject to the agreed project scope.',
  },
  {
    question: 'Can you undertake medical college infrastructure projects?',
    answer:
      'Yes. Relevant construction packages can include academic blocks, laboratories, teaching facilities, hostels, administrative buildings and associated campus infrastructure.',
  },
  {
    question: 'Do you provide healthcare MEP services?',
    answer:
      'AARAA undertakes electrical, HVAC, plumbing and related building-services construction and coordination. Specialist healthcare systems require project-specific engineering and qualified specialist coordination.',
  },
  {
    question: 'Can you undertake renovation of operational hospitals?',
    answer:
      'Existing healthcare facilities can be assessed for renovation and upgrading. Execution in operational hospitals requires careful phasing, work-zone segregation and coordination with hospital management.',
  },
  {
    question: 'Do you provide turnkey healthcare construction?',
    answer:
      'Integrated civil, structural, interior and MEP execution can be coordinated under an agreed project scope. Specialist equipment and clinical systems are handled according to approved technical responsibilities.',
  },
  {
    question: 'Which locations do you serve?',
    answer:
      'AARAA Infrastructure is based in Chennai and evaluates projects across Tamil Nadu and other operating regions, subject to project requirements and commercial feasibility.',
  },
  {
    question: 'How can I obtain a healthcare construction quotation?',
    answer:
      'Share your project location, drawings, BOQ, proposed area and technical requirements through our enquiry channels. Our team can review the scope and discuss the next steps.',
  },
];

export default function HealthcareInfraView() {
  const canonicalUrl = `${SITE_URL}/healthcare-infrastructure-contractors-chennai/`;
  const whatsappUrl =
    'https://wa.me/918681003111?text=I%20am%20looking%20for%20healthcare%20infrastructure%20construction%20contractors%20in%20Chennai.';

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
      { '@type': 'ListItem', position: 2, name: 'Healthcare Infrastructure Contractors in Chennai', item: canonicalUrl },
    ],
  };

  return (
    <div className="ip-shell">
      <IndustrialHeader />

      <main>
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
              <h2>Healthcare Infrastructure Construction FAQs</h2>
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
                <h2>Planning a Healthcare Infrastructure Project in Chennai?</h2>
                <p>
                  Work with AARAA Infrastructure for integrated civil, structural, interior and MEP construction
                  solutions. Whether you are planning a hospital building, medical college, healthcare campus,
                  diagnostic facility or infrastructure expansion, contact our team to discuss your project
                  requirements.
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
                    Discuss Your Project on WhatsApp
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Project Enquiry</h3>
                <HealthcareInfraForm />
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
            <Link href="/healthcare-construction-chennai/">Healthcare Construction</Link>
            <Link href="/hospital-construction-contractors-chennai/">Hospital Contractors</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
