'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  hospitalType: 'Multispeciality Hospital',
  builtUpArea: '',
  projectDetails: '',
};

export default function HospitalCompanyForm() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _formType: 'Hospital Construction Company Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          hospital_type: form.hospitalType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'hospital-construction-company-chennai',
          submission_page_url: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });
    } catch {
      // Keep confirmation UX resilient
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="ip-card" role="status" aria-live="polite">
        <p style={{ margin: 0, fontWeight: 600 }}>
          Thank you for contacting AARAA Infrastructure. Our team will review your hospital construction enquiry and get
          in touch with you.
        </p>
        <button
          type="button"
          className="ip-btn ip-btn--secondary"
          style={{ marginTop: '1rem' }}
          onClick={() => {
            setForm(INITIAL_STATE);
            setSubmitted(false);
          }}
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="ip-form-card">
      <form onSubmit={handleSubmit}>
        <div className="ip-form-grid">
          <div className="ip-field-group">
            <label htmlFor="hc-fullName">Full Name *</label>
            <input
              id="hc-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hc-company">Hospital / Healthcare Group *</label>
            <input
              id="hc-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Hospital, trust, or healthcare developer"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hc-phone">Phone Number *</label>
            <input
              id="hc-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hc-email">Email Address *</label>
            <input
              id="hc-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@hospital.com"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hc-projectLocation">Project Location *</label>
            <input
              id="hc-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hc-hospitalType">Hospital Project Type *</label>
            <select
              id="hc-hospitalType"
              name="hospitalType"
              value={form.hospitalType}
              onChange={handleChange}
            >
              <option value="Multispeciality Hospital">Multispeciality Hospital</option>
              <option value="General Hospital">General Hospital</option>
              <option value="Super Speciality Hospital">Super Speciality Hospital</option>
              <option value="Medical College & Teaching Hospital">Medical College &amp; Teaching Hospital</option>
              <option value="Diagnostic & Medical Centre">Diagnostic &amp; Medical Centre</option>
              <option value="Hospital Expansion & Additional Blocks">Hospital Expansion &amp; Additional Blocks</option>
              <option value="Hospital Renovation & Modernisation">Hospital Renovation &amp; Modernisation</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="hc-builtUpArea">Approximate Built-up Area</label>
            <input
              id="hc-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 50,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="hc-projectDetails">Project Details *</label>
          <textarea
            id="hc-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share bed capacity, civil/interior/MEP scope, and target timeline"
          />
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <button type="submit" className="ip-btn ip-btn--primary">
            Request a Project Consultation
          </button>
        </div>
      </form>
    </div>
  );
}
