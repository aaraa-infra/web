import Link from 'next/link';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';
import { getEducationalStories } from '@/lib/educational-stories';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import ExaminationCentreForm from '@/components/institutional-pages/ExaminationCentreForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';

const SERVICES = [
  {
    number: '01',
    title: 'Examination Hall Construction',
    description:
      'Construction of large and medium-sized examination halls with appropriate space planning, circulation, lighting and ventilation provisions.',
  },
  {
    number: '02',
    title: 'Computer-Based Testing Centre Construction',
    description:
      'Building facilities designed to accommodate computer-based examinations, including computer stations, electrical distribution, structured networking provisions and technical support areas.',
  },
  {
    number: '03',
    title: 'University and College Examination Buildings',
    description:
      'Construction of dedicated examination facilities within educational campuses, including examination halls, administrative offices, waiting areas and supporting spaces.',
  },
  {
    number: '04',
    title: 'Government Examination Centre Construction',
    description:
      'Civil and infrastructure execution for examination facilities proposed by government departments and institutional organisations, subject to project requirements and applicable tender conditions.',
  },
  {
    number: '05',
    title: 'Competitive Examination and Recruitment Centres',
    description:
      'Construction of assessment facilities for competitive examinations, recruitment tests, professional assessments and certification programmes.',
  },
  {
    number: '06',
    title: 'Examination Centre Interior Fit-Out',
    description:
      'Interior works for examination halls, computer laboratories, reception areas, administrative rooms, waiting spaces and staff facilities.',
  },
  {
    number: '07',
    title: 'Electrical and MEP Infrastructure',
    description:
      'Electrical distribution, lighting, power outlets, plumbing, ventilation, air-conditioning and associated building services according to approved technical specifications.',
  },
  {
    number: '08',
    title: 'Examination Centre Renovation and Expansion',
    description:
      'Modernisation of existing examination halls, upgrading of computer laboratories, expansion of candidate capacity and improvement of building infrastructure.',
  },
];

const KEY_FACILITIES = [
  'Main examination halls',
  'Computer-based examination laboratories',
  'Candidate registration and verification areas',
  'Candidate waiting halls',
  'Invigilator and examination supervisor rooms',
  'Examination administration offices',
  'Server and IT equipment rooms',
  'Network and electrical equipment areas',
  'Secure document storage rooms',
  'Staff facilities and meeting rooms',
  'Washrooms and accessible facilities',
  'Corridors, staircases and circulation spaces',
  'Parking and external development works',
];

const CONSIDERATIONS = [
  {
    title: 'Candidate Circulation and Space Planning',
    description:
      'Plan entry, registration, waiting, examination and exit areas to support organised candidate movement and minimise congestion.',
  },
  {
    title: 'Electrical Infrastructure',
    description:
      'Provide suitable electrical distribution, power outlets, lighting and backup-power provisions based on the examination equipment and operational requirements.',
  },
  {
    title: 'Networking and IT Readiness',
    description:
      'Coordinate structured cabling routes, network points, equipment rooms, server infrastructure and connectivity requirements with the designated IT team.',
  },
  {
    title: 'Lighting and Ventilation',
    description:
      'Create a comfortable examination environment with suitable lighting, ventilation and thermal comfort.',
  },
  {
    title: 'Security and Access Coordination',
    description:
      'Provide infrastructure for controlled entry, designated access points, surveillance equipment installation and secure administrative areas as required by the examination operator.',
  },
  {
    title: 'Fire and Life Safety',
    description:
      'Coordinate applicable fire detection, fire protection, emergency exits and life-safety provisions with qualified professionals and relevant authorities.',
  },
  {
    title: 'Accessibility',
    description:
      'Consider accessible circulation, suitable facilities and inclusive access requirements in the building design.',
  },
  {
    title: 'Future Capacity',
    description:
      'Plan infrastructure with consideration for additional computer stations, examination halls, equipment and future expansion.',
  },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Project Requirement Assessment',
    description:
      'Understand the examination format, proposed candidate capacity, facility type, site conditions and client requirements.',
  },
  {
    number: '02',
    title: 'Technical and Design Coordination',
    description:
      'Coordinate architectural, structural, civil, electrical, IT infrastructure, HVAC and interior requirements with the appointed consultants and client team.',
  },
  {
    number: '03',
    title: 'Construction Planning',
    description:
      'Develop the execution methodology, procurement requirements, work programme and site coordination plan.',
  },
  {
    number: '04',
    title: 'Civil and Structural Execution',
    description:
      'Execute approved structural and civil works, masonry, plastering, flooring and associated construction activities.',
  },
  {
    number: '05',
    title: 'MEP and Interior Execution',
    description:
      'Coordinate electrical, plumbing, HVAC, lighting, interiors and supporting building services.',
  },
  {
    number: '06',
    title: 'Testing and Handover',
    description:
      'Complete agreed construction activities, coordinate relevant inspections and testing, and provide handover documentation within the defined project scope.',
  },
];

const FAQS = [
  {
    question: 'Does AARAA Infrastructure undertake examination centre construction in Chennai?',
    answer:
      'AARAA Infrastructure evaluates construction enquiries for examination facilities, institutional buildings and associated infrastructure. The proposed project is assessed based on location, drawings, scope and technical requirements.',
  },
  {
    question: 'What types of examination centres can be constructed?',
    answer:
      'Projects may include university examination halls, government examination facilities, competitive examination centres, recruitment assessment facilities and computer-based testing centres.',
  },
  {
    question: 'Can you construct computer-based testing centres?',
    answer:
      'Yes. Construction and building infrastructure for CBT facilities can be considered, including civil works, interiors, electrical provisions and coordination of networking infrastructure according to the approved design.',
  },
  {
    question: 'Can AARAA execute electrical and HVAC works?',
    answer: 'Electrical, plumbing, HVAC, lighting and associated MEP works can be included in the agreed project scope.',
  },
  {
    question: 'Can you construct large examination halls?',
    answer:
      'Examination hall construction can be evaluated according to the proposed seating capacity, structural design, site conditions and applicable building requirements.',
  },
  {
    question: 'Do you undertake renovation of existing examination centres?',
    answer:
      'Yes. Existing examination halls, computer laboratories and institutional assessment facilities can be evaluated for renovation, modernisation and expansion.',
  },
  {
    question: 'Does AARAA undertake government examination centre projects?',
    answer:
      'Government-sector project enquiries can be evaluated. Participation in specific tenders is subject to the relevant registration, eligibility, financial and technical requirements.',
  },
  {
    question: 'How can I request an examination centre construction quotation?',
    answer:
      'Share the proposed location, approximate built-up area, candidate capacity, facility requirements, available drawings and expected timeline. Our team can review the information and discuss the project scope.',
  },
];

const RELATED_SERVICES = [
  { label: 'Institutional Construction Company in Chennai', href: '/institutional-epc-contractors-chennai/' },
  { label: 'Educational Construction in Chennai', href: '/educational-construction-chennai/' },
  { label: 'Training Centre Construction in Chennai', href: '/training-centre-construction-chennai/' },
  { label: 'Polytechnic College Construction in Chennai', href: '/polytechnic-college-construction-chennai/' },
  { label: 'Academic Block and Auditorium Construction in Chennai', href: '/academic-block-auditorium-construction-chennai/' },
  { label: 'Government Building Contractors in Chennai', href: '/government-building-contractors-chennai/' },
  { label: 'Administrative Building Construction in Chennai', href: '/administrative-building-construction-chennai/' },
];

export default function ExaminationCentreView() {
  const canonicalUrl = `${SITE_URL}/examination-centre-construction-chennai/`;
  const whatsappUrl = `https://wa.me/${AARAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello AARAA Infrastructure, we would like to discuss an examination centre construction project in Chennai.'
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
      { '@type': 'ListItem', position: 2, name: 'Examination Centre Construction Company in Chennai', item: canonicalUrl },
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
              <h2>Examination Centre Construction FAQs</h2>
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
                <h2>Planning an Examination Centre in Chennai?</h2>
                <p>
                  Build an examination facility designed around candidate capacity, operational requirements, technology
                  infrastructure and future expansion. Contact AARAA Infrastructure for civil construction, structural
                  works, interior fit-outs and integrated MEP execution.
                </p>
                <div className="ip-contact-box">
                  <p>
                    <strong>AARAA Infrastructure Pvt. Ltd.</strong>
                  </p>
                  <p>Corporate Office: #85, Lotus Tower, 4th Floor, Guindy, Chennai, Tamil Nadu.</p>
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
                <h3>Submit Your Examination Centre Enquiry</h3>
                <ExaminationCentreForm />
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
            <Link href="/training-centre-construction-chennai/">Training Centres</Link>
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
