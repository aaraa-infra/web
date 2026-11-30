import React from 'react';
import { BASE_URL } from '@/lib/careers-seo';
import InternshipsView from '@/components/careers/InternshipsView';

export const metadata = {
  title: 'Civil Engineering & Construction Internships | AARAA Infrastructure',
  description: 'Apply for civil engineering, site execution, quantity surveying, and solar EPC internships at AARAA Infrastructure. Practical site exposure and project experience.',
  alternates: { canonical: `${BASE_URL}/careers/internships` },
  openGraph: {
    title: 'Civil Engineering & Construction Internships | AARAA Infrastructure',
    description: 'Apply for civil engineering, site execution, quantity surveying, and solar EPC internships at AARAA Infrastructure. Hands-on site training in Chennai, Bengaluru, and Pune.',
    url: `${BASE_URL}/careers/internships`,
    siteName: 'AARAA Infrastructure',
    images: [
      {
        url: `${BASE_URL}/image/blog/adhiparasakthi-engineering-college-internship-selection-banner.jpg`,
        width: 1024,
        height: 723,
        alt: 'AARAA Infrastructure Civil Engineering Internship Program'
      }
    ],
    type: 'website'
  }
};

export default function InternshipsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalProgram",
    "name": "AARAA Infrastructure Industrial Internship Programme",
    "description": "Six-month and semester industrial training program for Diploma, B.E, and M.E civil engineering students across active infrastructure, EPC, and PEB construction sites.",
    "provider": {
      "@type": "Organization",
      "name": "AARAA Infrastructure Pvt. Ltd.",
      "sameAs": BASE_URL,
      "logo": `${BASE_URL}/image/logo/logo-white.png`
    },
    "educationalProgramMode": "In-Person (On-Site Execution)",
    "timeToComplete": "P6M",
    "occupationalCategory": "17-2051.00 - Civil Engineers",
    "offers": {
      "@type": "Offer",
      "category": "Industrial Internship",
      "price": "0",
      "priceCurrency": "INR"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <InternshipsView />
    </>
  );
}
