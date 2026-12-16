import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import InstitutionalEpcForm from '@/components/institutional-pages/InstitutionalEpcForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const CAPABILITIES = [
  {
    number: '1',
    title: 'Educational Infrastructure Construction',
    description:
      'Construction and development of educational facilities designed around academic operations, student capacity and campus requirements.',
    items: [
      'University campus development',
      'College and school buildings',
      'Academic and administration blocks',
      'Lecture halls and classrooms',
      'Libraries and digital learning centres',
      'Laboratories and research facilities',
      'Student hostels and residential facilities',
    ],
  },
  {
    number: '2',
    title: 'Healthcare Infrastructure Construction',
    description: 'Construction and fit-out solutions for healthcare and medical facilities.',
    items: [
      'Hospital buildings',
      'Medical college infrastructure',
      'Diagnostic centres',
      'Clinical and healthcare facilities',
      'Healthcare interiors and MEP coordination',
      'Renovation and facility expansion',
    ],
  },
  {
    number: '3',
    title: 'Government and Public Institutional Buildings',
    description: 'Construction solutions for public-sector and government institutional developments.',
    items: [
      'Government office buildings',
      'Administrative complexes',
      'Public institutional facilities',
      'Community and civic infrastructure',
      'Public auditoriums and convention facilities',
      'Renovation and rehabilitation works',
    ],
  },
  {
    number: '4',
    title: 'Research and Specialised Institutional Facilities',
    description:
      'Infrastructure solutions for facilities requiring specialised functional planning and building services coordination.',
    items: [
      'Research and development centres',
      'Scientific laboratories',
      'Technical training centres',
      'Testing and quality-control facilities',
      'Innovation and incubation centres',
    ],
  },
  {
    number: '5',
    title: 'Institutional Interior and MEP Fit-Out',
    description: 'Integrated building services and interior execution for operational institutional facilities.',
    items: [
      'Electrical and lighting systems',
      'HVAC and ventilation',
      'Plumbing and drainage',
      'Fire and life-safety coordination',
      'Interior fit-outs',
      'Flooring, ceilings and partitions',
      'Building services integration',
    ],
  },
  {
    number: '6',
    title: 'Campus Infrastructure and External Development',
    description: 'Supporting infrastructure that connects institutional buildings and enables campus operations.',
    items: [
      'Internal roads and pathways',
      'Stormwater drainage',
      'Water supply infrastructure',
      'Sewage and wastewater systems',
      'External electrical works',
      'Site development and landscaping coordination',
      'Campus renovation and expansion',
    ],
  },
];

const EPC_STEPS = [
  {
    number: '01',
    title: 'Project Assessment',
    description:
      'Understand project requirements, proposed scope, site conditions, development objectives and execution constraints.',
  },
  {
    number: '02',
    title: 'Planning and Coordination',
    description:
      'Coordinate construction requirements, technical documentation, work sequencing, material planning and project interfaces.',
  },
  {
    number: '03',
    title: 'Civil and Structural Execution',
    description:
      'Execute approved civil and structural construction works according to project specifications and applicable requirements.',
  },
  {
    number: '04',
    title: 'MEP and Interior Integration',
    description:
      'Coordinate electrical, mechanical, plumbing and interior works with the overall construction programme.',
  },
  {
    number: '05',
    title: 'Quality and Progress Monitoring',
    description:
      'Monitor execution progress, workmanship, material compliance and coordination between project activities.',
  },
  {
    number: '06',
    title: 'Testing, Completion and Handover',
    description:
      'Coordinate applicable inspections, testing, snag rectification, documentation and project handover.',
  },
];

const WHY_CHOOSE = [
  {
    title: 'Integrated Construction Capabilities',
    description: 'Civil, interiors and MEP fit-out capabilities under one project execution framework.',
  },
  {
    title: 'Turnkey EPC Approach',
    description: 'Coordinated execution based on the agreed project scope, specifications and responsibilities.',
  },
  {
    title: 'Multi-Sector Experience',
    description:
      'Construction and infrastructure capabilities relevant to educational, commercial, industrial and institutional developments.',
  },
  {
    title: 'Project Coordination',
    description: 'Structured coordination of work packages, resources, materials and execution activities.',
  },
  {
    title: 'Renovation and Expansion',
    description: 'Solutions for upgrading existing institutional buildings and expanding operational facilities.',
  },
  {
    title: 'Tamil Nadu Project Coverage',
    description:
      'Supporting institutional construction requirements across Chennai and other locations in Tamil Nadu, subject to project assessment.',
  },
];

const SUPPORTED_PROJECTS = [
  'Universities and higher education institutions',
  'Engineering and arts colleges',
  'Schools and educational campuses',
  'Polytechnic and technical institutions',
  'Hospitals and medical colleges',
  'Government departments and public institutions',
  'Research and development organisations',
  'Training and skill development centres',
  'Large institutional campus developments',
];

const SERVICE_LOCATIONS = [
  'Chennai',
  'Chengalpattu',
  'Kanchipuram',
  'Tiruvallur',
  'Vellore',
  'Coimbatore',
  'Tiruchirappalli',
  'Madurai',
  'Salem',
  'Tirunelveli',
  'Thoothukudi',
];

const RELATED_SERVICES = [
  { label: 'University Campus Construction in Tamil Nadu', href: '/university-campus-construction-tamil-nadu/' },
  { label: 'School Construction Contractors in Chennai', href: '/school-construction-contractors-chennai/' },
  { label: 'College Building Construction in Chennai', href: '/college-building-construction-chennai/' },
  { label: 'Academic Block and Auditorium Construction', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
  { label: 'Educational Hostel Construction in Chennai', href: '/educational-hostel-construction-chennai/' },
  { label: 'Hospital Construction Contractors in Chennai', href: '/hospital-construction-contractors-chennai/' },
];

const FAQS = [
  {
    question: 'What does an institutional EPC contractor do?',
    answer:
      'An institutional EPC contractor coordinates engineering, procurement and construction activities for institutional developments. Depending on the agreed contract, the scope may include civil construction, structural works, interiors, MEP systems and project completion.',
  },
  {
    question: 'Does AARAA Infrastructure undertake turnkey institutional construction?',
    answer:
      'AARAA Infrastructure offers integrated civil, interior and MEP construction capabilities. Turnkey execution can be considered based on the project scope, technical requirements and contractual responsibilities.',
  },
  {
    question: 'Which institutional projects does AARAA Infrastructure support?',
    answer:
      'Our capabilities support educational campuses, universities, colleges, schools, healthcare facilities, government buildings, research centres and other institutional developments.',
  },
  {
    question: 'Does AARAA undertake institutional renovation and expansion?',
    answer:
      'Yes. Institutional renovation, refurbishment, interior upgrades and building expansion requirements can be assessed based on the existing facility and proposed scope.',
  },
  {
    question: 'Can AARAA handle institutional MEP works?',
    answer:
      'AARAA provides MEP fit-out and building services execution capabilities, including electrical, plumbing and mechanical coordination, subject to project requirements.',
  },
  {
    question: 'Does AARAA Infrastructure undertake projects outside Chennai?',
    answer:
      'Yes. Project requirements across Tamil Nadu and other operating regions can be evaluated based on location, scope, project size and execution feasibility.',
  },
  {
    question: 'How can we request an institutional construction quotation?',
    answer:
      'Share your project location, proposed built-up area, drawings, BOQ, scope of work and expected timeline. Our team can review the information and discuss the next steps.',
  },
];

export default function InstitutionalEpcView() {
  const canonicalUrl = `${SITE_URL}/institutional-epc-contractors-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss an institutional EPC construction project in Chennai / Tamil Nadu.'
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
      { '@type': 'ListItem', position: 2, name: 'Institutional EPC Contractors in Chennai', item: canonicalUrl },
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
              <span className="ip-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
              <h2>Institutional EPC Construction FAQs</h2>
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
                <span className="ip-eyebrow">LET&apos;S BUILD YOUR NEXT INSTITUTIONAL PROJECT</span>
                <h2>Planning an Institutional Construction or Campus Development Project?</h2>
                <p>
                  Partner with AARAA Infrastructure for coordinated civil construction, interior execution, MEP fit-outs
                  and integrated institutional infrastructure solutions.
                </p>
                <p>
                  Whether you are developing a university campus, expanding an educational institution, constructing a
                  healthcare facility or upgrading an existing institutional building, our team is ready to understand
                  your project requirements.
                </p>
                <div className="ip-contact-box">
                  <p>
                    <strong>Contact AARAA Infrastructure</strong>
                  </p>
                  <p>
                    <strong>Phone:</strong>{' '}
                    <a href="tel:+918681003111">+91 868 100 3111</a>
                  </p>
                  <p>
                    <strong>Email:</strong>{' '}
                    <a href={`mailto:${AARAA_CONTACT.email}`}>{AARAA_CONTACT.email}</a>
                  </p>
                  <p>
                    <strong>Website:</strong>{' '}
                    <a href="https://www.aaraainfrastructure.com/" target="_blank" rel="noopener noreferrer">
                      https://www.aaraainfrastructure.com/
                    </a>
                  </p>
                </div>
              </div>
              <div>
                <h3>Discuss Your Institutional Construction Project</h3>
                <InstitutionalEpcForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ip-footer">
        <div className="ip-wrap ip-footer-inner">
          <div>
            <strong>AARAA Infrastructure Pvt. Ltd.</strong>
            <p>
              Integrated EPC | Civil Construction | Interior | MEP | Renovation | Infrastructure Development
            </p>
            <p>Chennai, Tamil Nadu, India</p>
            <p>
              Phone: +91 868 100 3111 | Email: {AARAA_CONTACT.email} |{' '}
              <a href="https://www.aaraainfrastructure.com/">https://www.aaraainfrastructure.com/</a>
            </p>
          </div>
          <div className="ip-footer-links">
            <Link href="/">Home</Link>
            <Link href="/industrial-projects/">Industrial Projects</Link>
            <Link href="/college-building-construction-chennai/">College Construction</Link>
            <Link href="/school-construction-contractors-chennai/">School Construction</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
