import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import GovInstitutionalEpcForm from '@/components/institutional-pages/GovInstitutionalEpcForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    code: 'A',
    title: 'Government Administrative Building Construction',
    description: 'Construction and upgrading of administrative and public service facilities.',
    items: [
      'Government office buildings',
      'Administrative blocks',
      'Departmental office facilities',
      'Public service centres',
      'Institutional office interiors',
      'Meeting and conference facilities',
      'Renovation and expansion works',
    ],
  },
  {
    code: 'B',
    title: 'Government Educational Infrastructure',
    description: 'Construction and development of public educational facilities.',
    items: [
      'Government school buildings',
      'Government college buildings',
      'Academic blocks',
      'Polytechnic and technical education facilities',
      'Government educational hostels',
      'Libraries and auditoriums',
      'Laboratory buildings',
      'Educational campus expansion',
    ],
  },
  {
    code: 'C',
    title: 'Government Healthcare Infrastructure',
    description: 'Construction and upgrading of healthcare and medical institutional facilities.',
    items: [
      'Government hospital buildings',
      'Hospital academic blocks',
      'Medical college infrastructure',
      'Healthcare administrative buildings',
      'Clinical and diagnostic support facilities',
      'Hospital interior fit-outs',
      'Healthcare MEP infrastructure',
      'Hospital renovation and expansion',
    ],
  },
  {
    code: 'D',
    title: 'Public Institutional Infrastructure',
    description: 'Construction and renovation of buildings serving public institutions and community facilities.',
    items: [
      'Public institutional buildings',
      'Community and multipurpose facilities',
      'Training and skill development centres',
      'Examination and assessment centres',
      'Research and technical facilities',
      'Public utility support buildings',
      'Institutional service facilities',
    ],
  },
  {
    code: 'E',
    title: 'Government Building Renovation and Modernisation',
    description: 'Upgrading existing government and institutional facilities.',
    items: [
      'Building refurbishment',
      'Civil repair and rehabilitation',
      'Interior renovation',
      'Electrical infrastructure upgrades',
      'Plumbing and drainage improvements',
      'HVAC and ventilation coordination',
      'Additional building facilities',
      'Institutional expansion works',
    ],
  },
];

const CAPABILITIES = [
  {
    title: 'Civil and Structural Engineering',
    items: [
      'Foundation and RCC construction',
      'Structural building works',
      'Masonry and plastering',
      'Roofing and waterproofing',
      'Structural modifications',
      'External development works',
      'Civil renovation and repair',
    ],
  },
  {
    title: 'Interior and Fit-Out Execution',
    items: [
      'Administrative office interiors',
      'Institutional classroom fit-outs',
      'Healthcare interior works',
      'Flooring and wall finishes',
      'Ceiling and partition systems',
      'Doors and architectural finishes',
      'Functional space refurbishment',
    ],
  },
  {
    title: 'MEP Engineering and Services',
    items: [
      'Electrical distribution systems',
      'Internal and external lighting',
      'Plumbing and water supply',
      'Drainage and sanitation',
      'HVAC and ventilation coordination',
      'Fire and life-safety coordination',
      'Mechanical service integration',
    ],
  },
  {
    title: 'Turnkey EPC Project Coordination',
    items: [
      'Project requirement assessment',
      'Engineering and drawing coordination',
      'Construction planning',
      'Procurement coordination',
      'Civil and MEP integration',
      'Quality monitoring',
      'Project completion and handover',
    ],
  },
];

const EXECUTION_REQUIREMENTS = [
  'Scope of work and BOQ requirements',
  'Approved architectural and engineering drawings',
  'Structural and technical specifications',
  'Construction methodology',
  'Project schedule and milestones',
  'Material and workmanship specifications',
  'Quality assurance and inspection requirements',
  'Safety and statutory compliance',
  'MEP coordination and commissioning requirements',
  'Documentation and handover requirements',
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Project Scope Assessment',
    description: 'Review the proposed development, project location, building requirements, available drawings and contractual scope.',
  },
  {
    number: '02',
    title: 'Technical and Engineering Coordination',
    description: 'Coordinate civil, structural, architectural, interior and MEP requirements with the approved project documentation.',
  },
  {
    number: '03',
    title: 'Project Planning',
    description: 'Develop execution schedules, resource plans, procurement coordination and quality procedures.',
  },
  {
    number: '04',
    title: 'Civil and Structural Execution',
    description: 'Execute approved construction packages in accordance with drawings, specifications and contractual requirements.',
  },
  {
    number: '05',
    title: 'Interior and MEP Integration',
    description: 'Coordinate building services, electrical systems, plumbing, mechanical installations and interior works.',
  },
  {
    number: '06',
    title: 'Quality Review and Handover',
    description: 'Complete inspections, documentation and handover activities according to the agreed project requirements.',
  },
];

const RELATED_GROUPS = [
  {
    heading: 'Government and Public Infrastructure',
    links: [
      { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
      { label: 'Government School Construction in Tamil Nadu', href: '/government-school-construction-tamil-nadu/' },
      { label: 'Government College Construction in Tamil Nadu', href: '/government-college-construction-tamil-nadu/' },
      { label: 'PWD Building Contractors in Tamil Nadu', href: '/pwd-building-contractors-tamil-nadu/' },
      { label: 'Government Hospital Construction in Tamil Nadu', href: '/government-hospital-construction-tamil-nadu/' },
      { label: 'Administrative Building Construction in Chennai', href: '/administrative-building-construction-chennai/' },
      { label: 'Public Infrastructure Renovation in Tamil Nadu', href: '/public-infrastructure-renovation-tamil-nadu/' },
    ],
  },
  {
    heading: 'Institutional and Educational Infrastructure',
    links: [
      { label: 'Institutional Construction Company in Chennai', href: '/institutional-construction-company-chennai/' },
      { label: 'Institutional EPC Contractors in Chennai', href: '/institutional-epc-contractors-chennai/' },
      { label: 'Educational Infrastructure Contractors in Chennai', href: '/educational-infrastructure-contractors-chennai/' },
      { label: 'Educational Construction in Chennai', href: '/educational-construction-chennai/' },
      { label: 'Laboratory Building Contractors in Chennai', href: '/laboratory-building-contractors-chennai/' },
      { label: 'Research Institution Construction in Chennai', href: '/research-institution-construction-chennai/' },
    ],
  },
  {
    heading: 'Specialist Institutional Facilities',
    links: [
      { label: 'Convention Centre Construction in Chennai', href: '/convention-centre-construction-chennai/' },
      { label: 'Sports Complex Construction in Chennai', href: '/sports-complex-construction-chennai/' },
      { label: 'Indoor Stadium Construction in Chennai', href: '/indoor-stadium-construction-chennai/' },
      { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
      { label: 'Examination Centre Construction in Chennai', href: '/examination-centre-construction-chennai/' },
    ],
  },
];

const FAQS = [
  {
    question: 'What are government institutional EPC contractors responsible for?',
    answer:
      'Government institutional EPC contractors may undertake engineering coordination, procurement and construction activities for public institutional infrastructure, depending on the project delivery model and contractual scope.',
  },
  {
    question: 'Does AARAA Infrastructure undertake government institutional construction in Chennai?',
    answer:
      'AARAA Infrastructure offers civil, interior and MEP construction capabilities for institutional and public infrastructure enquiries. Each opportunity is assessed according to the project scope and applicable contractual requirements.',
  },
  {
    question: 'Which government building projects can be considered?',
    answer:
      'Project enquiries may include administrative buildings, educational facilities, healthcare infrastructure, training centres, public institutional buildings and renovation projects.',
  },
  {
    question: 'Does AARAA provide turnkey EPC solutions?',
    answer:
      'AARAA offers integrated construction capabilities across civil, interior and MEP packages. The exact turnkey EPC responsibilities are defined according to the agreed project scope and contract.',
  },
  {
    question: 'Can AARAA participate in government tenders?',
    answer:
      "Participation depends on the individual tender's registration, technical experience, financial capacity, contractor classification and other eligibility conditions. Interested clients and procurement teams should refer to the applicable tender documents.",
  },
  {
    question: 'Does AARAA undertake government building renovation?',
    answer:
      'Yes. Project enquiries may include civil repairs, building refurbishment, interior upgrades, electrical improvements, plumbing and MEP modernisation.',
  },
  {
    question: 'How can a government department or institutional project team contact AARAA?',
    answer:
      'Share the project location, scope of work, approximate area, drawings, BOQ and tender or contract requirements. Our team can review the details and discuss the relevant construction capabilities.',
  },
];

export default function GovInstitutionalEpcView() {
  const canonicalUrl = `${SITE_URL}/government-institutional-epc-contractors-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss a government institutional EPC construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Government Institutional EPC Contractors in Chennai', item: canonicalUrl },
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

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-section-head">
              <p className="ip-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Government Institutional EPC FAQs</h2>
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
                <h2>Looking for a Government Institutional Construction and EPC Contractor in Chennai?</h2>
                <p>
                  Connect with AARAA Infrastructure to discuss civil construction, institutional building development,
                  interior fit-outs, MEP works, renovation and project execution requirements.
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
                    Discuss Your EPC Requirements
                  </a>
                </div>
              </div>
              <div>
                <h3>Submit Your Project Enquiry</h3>
                <GovInstitutionalEpcForm />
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
            <Link href="/government-building-contractors-chennai/">Government Buildings</Link>
            <Link href="/pwd-building-contractors-tamil-nadu/">PWD Contractors</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
