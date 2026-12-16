import Link from 'next/link';
import '../industrial-projects/industrial-projects.css';
import IndustrialHeader from '@/components/industrial-projects/IndustrialHeader';
import VendorRegistrationForm from '@/components/vendor/VendorRegistrationForm';
import { SITE_URL } from '@/data/industrial-projects';

export const metadata = {
  title: 'Vendor Registration | AARAA Infrastructure Pvt. Ltd.',
  description:
    'Register as an approved vendor, supplier, or subcontractor with AARAA Infrastructure Pvt. Ltd. Submit your company, statutory, bank, and supporting documents online.',
  alternates: {
    canonical: `${SITE_URL}/vendor-registration/`,
  },
  openGraph: {
    title: 'Vendor Registration | AARAA Infrastructure Pvt. Ltd.',
    description:
      'Register as an approved vendor, supplier, or subcontractor with AARAA Infrastructure Pvt. Ltd.',
    url: `${SITE_URL}/vendor-registration/`,
    siteName: 'AARAA Infrastructure',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function VendorRegistrationPage() {
  return (
    <div className="ip-shell">
      <IndustrialHeader />

      <main>
        <section className="ip-hero" style={{ paddingBottom: '32px' }}>
          <div className="ip-wrap">
            <nav className="ip-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Vendor Registration</span>
            </nav>

            <p className="ip-eyebrow">Procurement &amp; Empanelment</p>
            <h1>Vendor Registration</h1>
            <p className="ip-hero-lead" style={{ maxWidth: '760px' }}>
              Partner with AARAA Infrastructure Pvt. Ltd. as an approved supplier or subcontractor.
              Complete the form below and attach your statutory documents to register with our
              procurement team.
            </p>
          </div>
        </section>

        <section className="ip-section ip-section--soft" style={{ paddingTop: '32px' }}>
          <div className="ip-wrap" style={{ maxWidth: '920px' }}>
            <VendorRegistrationForm />
          </div>
        </section>
      </main>
    </div>
  );
}
