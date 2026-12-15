import Link from 'next/link';
import '../industrial-projects/industrial-projects.css';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import IndustrialEnquiryForm from '@/components/industrial-projects/IndustrialEnquiryForm';
import { AARAA_CONTACT, SITE_URL } from '@/data/industrial-projects';
import { getEducationalStories } from '@/lib/educational-stories';
import RelatedStoriesCarousel from '@/components/educational-construction/RelatedStoriesCarousel';

const CANONICAL_URL = `${SITE_URL}/educational-construction-chennai/`;
const SEO_TITLE = 'Educational Construction Company in Chennai | AARAA Infrastructure';
const META_DESCRIPTION =
  'AARAA Infrastructure delivers school, college, university and educational campus construction in Chennai and Tamil Nadu. Civil, MEP, renovation and turnkey execution.';

export const metadata = {
  title: { absolute: SEO_TITLE },
  description: META_DESCRIPTION,
  keywords: [
    'Educational construction company Chennai',
    'School construction contractors Chennai',
    'College construction company Chennai',
    'University campus construction Tamil Nadu',
    'Educational infrastructure contractors Chennai',
    'Educational institution building construction',
    'School building renovation Chennai',
    'College academic block construction',
    'Educational campus development Tamil Nadu',
    'Polytechnic college building contractors',
    'School civil contractors Chennai',
    'Educational building MEP contractors',
    'Classroom and laboratory construction',
    'College hostel construction contractors',
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: SEO_TITLE,
    description: META_DESCRIPTION,
    url: CANONICAL_URL,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/educational-construction-chennai.webp`,
        width: 1200,
        height: 675,
        alt: 'Educational Construction Contractors in Chennai - AARAA Infrastructure',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: META_DESCRIPTION,
    images: [`${SITE_URL}/image/blog/AARAA_Institutional_Images_16x9/educational-construction-chennai.webp`],
  },
};

const SERVICES = [
  {
    number: '01',
    title: 'School Building Construction',
    description:
      'School academic blocks, classrooms, administrative buildings, activity areas and supporting campus infrastructure.',
  },
  {
    number: '02',
    title: 'College Building Construction',
    description:
      'College buildings, lecture halls, academic blocks, faculty areas, circulation spaces and institutional facilities.',
  },
  {
    number: '03',
    title: 'University Campus Development',
    description:
      'Campus buildings, academic infrastructure, common facilities, external development and supporting civil works.',
  },
  {
    number: '04',
    title: 'Laboratory Construction',
    description:
      'Laboratory civil works, utility coordination, flooring, finishes and service provisions according to institutional requirements.',
  },
  {
    number: '05',
    title: 'Educational Hostel Construction',
    description:
      'Student accommodation, dining facilities, washrooms, common areas and associated infrastructure.',
  },
  {
    number: '06',
    title: 'Auditorium & Academic Facilities',
    description:
      'Auditoriums, multipurpose halls, libraries, seminar halls and supporting institutional spaces.',
  },
  {
    number: '07',
    title: 'Educational Building Renovation',
    description:
      'Structural repairs, civil renovation, flooring, waterproofing, painting and facility upgrades.',
  },
  {
    number: '08',
    title: 'Electrical, Plumbing & MEP Works',
    description:
      'Building electrical systems, plumbing, HVAC, fire protection and coordinated MEP installations.',
  },
];

const WHY_CHOOSE_AARAA = [
  'Experience across institutional and infrastructure construction projects.',
  'Integrated civil, interior and MEP execution capabilities.',
  'Quality-focused project execution and site supervision.',
  'Coordination with institutional management and project consultants.',
  'Phased construction planning for operational campuses.',
  'Project delivery across multiple locations in India.',
];

const FEATURED_EXPERIENCE = [
  {
    title: 'Orchids International School – Oragadam, Chennai',
    description:
      'Campus amenities development and civil infrastructure works for K12 Techno Services.',
    href: '/blog/orchids-international-school-oragadam-chennai',
    cta: 'View project story',
    image: '/image/thumb/orgadam.png',
    alt: 'Orchids International School Oragadam Chennai civil infrastructure project',
  },
  {
    title: 'MGR Adarsh School – Mogappair, Chennai',
    description:
      'Civil renovation and structural repair works for The Punjab Association.',
    href: '/blog/mgr-adarsh-school-renovation-structural-repair-mogappair',
    cta: 'View project story',
    image: '/image/project-item/punjab2.jpg',
    alt: 'MGR Adarsh School Mogappair Chennai renovation and structural repair',
  },
  {
    title: 'VIBGYOR Group of Schools – Hinjewadi, Pune',
    description:
      'G+7 institutional development involving masonry, plastering, flooring, tiling, plumbing, painting and joinery.',
    href: '/blog/institutional-development-vibgyor-group-hinjewadi',
    cta: 'View project story',
    image: '/image/blog/AARAA_Institutional_Images_16x9/educational-construction-chennai.webp',
    alt: 'VIBGYOR Group of Schools Hinjewadi Pune institutional development',
  },
  {
    title: 'SRM University – Andhra Pradesh',
    description:
      'Institutional development and precast works, including masonry, flooring, tiling, plumbing, waterproofing and joinery.',
    href: '/blog/srm-green-pearl-research-block-andhra-pradesh',
    cta: 'View project story',
    image: '/image/blog/AARAA_Institutional_Images_16x9/educational-construction-chennai.webp',
    alt: 'SRM University Andhra Pradesh institutional development and precast works',
  },
];

const SERVICE_LOCATIONS = [
  {
    city: 'Chennai',
    detail: 'Guindy, Tambaram, OMR, Perungudi, Porur and Pallikaranai.',
  },
  {
    city: 'Chengalpattu',
    detail: 'Kelambakkam, Vandalur and surrounding areas.',
  },
  {
    city: 'Kanchipuram',
    detail: 'Educational and institutional development.',
  },
  {
    city: 'Coimbatore',
    detail: 'College and university infrastructure.',
  },
  {
    city: 'Madurai',
    detail: 'Educational building development.',
  },
  {
    city: 'Trichy',
    detail: 'Institutional construction.',
  },
  {
    city: 'Salem',
    detail: 'School and college infrastructure.',
  },
  {
    city: 'Tirunelveli',
    detail: 'Educational campus development.',
  },
];

const FAQS = [
  {
    question: 'Which educational construction services does AARAA provide in Chennai?',
    answer:
      'AARAA provides civil construction, academic block development, school and college infrastructure, laboratory works, hostel construction, renovation, interior and MEP execution.',
  },
  {
    question: 'Does AARAA undertake school building construction?',
    answer:
      'Yes. AARAA undertakes school infrastructure and related civil construction works, subject to project requirements and agreed scope.',
  },
  {
    question: 'Does AARAA undertake college and university construction?',
    answer:
      'Yes. AARAA has institutional project experience involving college, university and educational campus infrastructure.',
  },
  {
    question: 'Can AARAA execute renovation works in an operational school?',
    answer:
      'Yes. Renovation and repair work can be planned in phases with appropriate site segregation, safety measures and coordination with institutional management.',
  },
  {
    question: 'Does AARAA provide MEP services for educational buildings?',
    answer:
      'Yes. Electrical, plumbing, HVAC and other MEP services can be coordinated and executed as part of the agreed project scope.',
  },
  {
    question: 'Does AARAA undertake educational construction outside Chennai?',
    answer:
      'Yes. AARAA undertakes projects across Tamil Nadu and other locations in India, depending on project requirements.',
  },
  {
    question: 'How can a school or college request a construction quotation?',
    answer:
      'Share the project location, building type, approximate built-up area, drawings and scope requirements through the enquiry form or contact our team.',
  },
  {
    question: 'Does AARAA handle complete turnkey educational projects?',
    answer:
      'Turnkey execution can be discussed based on the project requirements, design responsibilities, approvals and agreed contractual scope.',
  },
];

export default function EducationalConstructionChennaiPage() {
  const relatedStories = getEducationalStories();

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: AARAA_CONTACT.companyName,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      foundingDate: '2012',
      telephone: AARAA_CONTACT.phoneHref,
      email: 'info@aaraainfrastructure.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: AARAA_CONTACT.addressLine,
        addressLocality: 'Guindy, Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600032',
        addressCountry: 'IN',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Educational Construction Contractors in Chennai',
      serviceType: 'Educational Institution Building Construction, Civil, Interior & MEP Execution',
      provider: {
        '@id': `${SITE_URL}/#organization`,
      },
      areaServed: [
        'Chennai',
        'Chengalpattu',
        'Kanchipuram',
        'Coimbatore',
        'Madurai',
        'Trichy',
        'Salem',
        'Tirunelveli',
        'Tamil Nadu',
      ],
      url: CANONICAL_URL,
      description: META_DESCRIPTION,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Educational Construction Chennai',
          item: CANONICAL_URL,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="ip-shell">
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <IndustrialHeader />

      <main>
        <section className="ip-hero">
          <div className="ip-wrap">
            <nav className="ip-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Educational Construction Chennai</span>
            </nav>

            <div className="ip-hero-grid">
              <div>
                <p className="ip-eyebrow">Educational Infrastructure • Chennai &amp; Tamil Nadu</p>
                <h1>Educational Construction Contractors in Chennai</h1>
                <p className="ip-hero-lead">
                  <strong>
                    Building better learning environments through quality engineering and construction.
                  </strong>
                </p>
                <p className="ip-hero-lead" style={{ marginTop: '12px' }}>
                  AARAA Infrastructure delivers educational infrastructure construction solutions for
                  schools, colleges, universities, polytechnic institutions and academic campuses
                  across Chennai and Tamil Nadu. From academic blocks and classrooms to
                  laboratories, hostels, auditoriums and campus infrastructure, we execute civil
                  construction, interior and MEP works with a focus on safety, functionality,
                  durability and quality.
                </p>

                <div
                  className="ip-cta-row"
                  style={{ marginTop: '24px', marginBottom: '20px', gap: '14px' }}
                >
                  <a href="#enquiry-form" className="ip-btn ip-btn--primary">
                    Request a Project Consultation
                  </a>
                  <a
                    href={AARAA_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ip-btn ip-btn--secondary"
                  >
                    Discuss Your Project on WhatsApp
                  </a>
                </div>

                <div className="ip-meta-pills" style={{ marginTop: '20px', gap: '10px' }}>
                  <span className="ip-pill ip-pill--accent">School Infrastructure</span>
                  <span className="ip-pill">College Buildings</span>
                  <span className="ip-pill">University Campuses</span>
                </div>

                <div
                  style={{
                    marginTop: '18px',
                    paddingTop: '14px',
                    borderTop: '1px solid var(--ip-border)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px 24px',
                    fontSize: '0.92rem',
                    color: 'var(--ip-muted)',
                  }}
                >
                  <span>
                    <strong style={{ color: 'var(--ip-ink)' }}>Phone:</strong>{' '}
                    <a
                      href={`tel:${AARAA_CONTACT.phoneHref}`}
                      style={{ color: 'var(--ip-red)', fontWeight: 600, textDecoration: 'none' }}
                    >
                      {AARAA_CONTACT.phoneDisplay}
                    </a>
                  </span>
                  <span>
                    <strong style={{ color: 'var(--ip-ink)' }}>Email:</strong>{' '}
                    <a
                      href="mailto:info@aaraainfrastructure.com"
                      style={{ color: 'var(--ip-ink)', fontWeight: 600, textDecoration: 'none' }}
                    >
                      info@aaraainfrastructure.com
                    </a>
                  </span>
                  <span>
                    <strong style={{ color: 'var(--ip-ink)' }}>Location:</strong> Guindy, Chennai,
                    Tamil Nadu
                  </span>
                </div>
              </div>

              <div className="ip-media-frame ip-media-frame--hero">
                <img
                  src="/image/blog/AARAA_Institutional_Images_16x9/educational-construction-chennai.webp"
                  alt="Educational Construction Contractors in Chennai - AARAA Infrastructure"
                  width="1200"
                  height="675"
                  loading="eager"
                  decoding="sync"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Institutional Approach</p>
              <h2>Building infrastructure for the future of education</h2>
              <p>
                Educational institutions need buildings that support learning, safety, accessibility
                and long-term operational performance. AARAA Infrastructure works with educational
                institutions, developers, management trusts and project consultants to execute
                infrastructure development and improvement works.
              </p>
              <p style={{ marginTop: '12px' }}>
                Our construction approach considers classroom functionality, laboratory
                requirements, circulation, ventilation, campus access, structural durability and
                coordination of building services. Whether it is a new academic block, an existing
                school expansion or campus infrastructure improvement, we focus on delivering work
                aligned with approved drawings, specifications and project requirements.
              </p>
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Capabilities</p>
              <h2>Our educational construction services</h2>
            </div>

            <div className="ip-steps">
              {SERVICES.map((service) => (
                <article key={service.number} className="ip-step-card">
                  <span className="ip-step-num">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Execution Standards</p>
              <h2>Why educational institutions choose AARAA Infrastructure</h2>
            </div>

            <div className="ip-grid-3">
              {WHY_CHOOSE_AARAA.map((point, idx) => (
                <div key={idx} className="ip-card">
                  <span className="ip-step-num">0{idx + 1}</span>
                  <p style={{ marginTop: '8px' }}>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section ip-section--soft">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Project Portfolio</p>
              <h2>Our educational project experience</h2>
              <p>
                AARAA&apos;s existing institutional project portfolio provides supporting evidence of
                educational infrastructure execution.
              </p>
            </div>

            <div className="ip-grid-2">
              {FEATURED_EXPERIENCE.map((project) => (
                <Link key={project.href} href={project.href} className="ip-link-card">
                  <div className="ip-link-card-thumb">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="ip-link-card-body">
                    <span className="ip-link-card-kicker">{project.cta} →</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">Service Coverage</p>
              <h2>Educational construction across Chennai and Tamil Nadu</h2>
              <p>
                AARAA Infrastructure serves educational infrastructure requirements across Chennai and
                other Tamil Nadu locations, subject to project scope and availability.
              </p>
            </div>

            <div className="ip-grid-3">
              {SERVICE_LOCATIONS.map((loc) => (
                <div key={loc.city} className="ip-card">
                  <h3>{loc.city}</h3>
                  <p>{loc.detail}</p>
                </div>
              ))}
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

            <RelatedStoriesCarousel stories={relatedStories} />
          </div>
        </section>

        <section className="ip-section">
          <div className="ip-wrap">
            <div className="ip-sec-header">
              <p className="ip-eyebrow">FAQs</p>
              <h2>Frequently asked questions</h2>
            </div>

            <div className="ip-faq-list">
              {FAQS.map((faq, idx) => (
                <details key={idx} className="ip-faq-item">
                  <summary>{faq.question}</summary>
                  <div className="ip-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="enquiry-form" className="ip-conversion">
          <div className="ip-wrap">
            <div className="ip-conversion-grid">
              <div>
                <p className="ip-eyebrow">Project Enquiries Welcome</p>
                <h2>Start your educational infrastructure project</h2>
                <p style={{ marginTop: '12px', color: 'rgba(255, 255, 255, 0.85)', fontSize: '1.05rem', lineHeight: 1.65 }}>
                  Planning a new school, college or university campus? Partner with AARAA
                  Infrastructure for civil construction, institutional development, renovation and
                  integrated building services.
                </p>

                <ul className="ip-contact-list">
                  <li>
                    <strong>Company:</strong> {AARAA_CONTACT.companyName}
                  </li>
                  <li>
                    <strong>Phone:</strong>{' '}
                    <a href={`tel:${AARAA_CONTACT.phoneHref}`}>{AARAA_CONTACT.phoneDisplay}</a>
                  </li>
                  <li>
                    <strong>Email:</strong>{' '}
                    <a href="mailto:info@aaraainfrastructure.com">info@aaraainfrastructure.com</a>
                  </li>
                  <li>
                    <strong>Location:</strong> Guindy, Chennai, Tamil Nadu
                  </li>
                </ul>
              </div>

              <div className="ip-form-card">
                <h3>Request an Educational Construction Consultation</h3>
                <IndustrialEnquiryForm
                  pageTitle="Educational Construction Chennai"
                  pageUrl={CANONICAL_URL}
                  submitLabel="Submit Your Project Enquiry"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
