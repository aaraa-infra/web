'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  facilityType: 'Hospital Infrastructure',
  builtUpArea: '',
  projectDetails: '',
};

export default function HealthcareInfraForm() {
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
          _formType: 'Healthcare Infrastructure Contractors Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          facility_type: form.facilityType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'healthcare-infrastructure-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your healthcare infrastructure enquiry
          and get in touch with you.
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
            <label htmlFor="hi-fullName">Full Name *</label>
            <input
              id="hi-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hi-company">Hospital / Institution *</label>
            <input
              id="hi-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Hospital, medical college, or trust"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hi-phone">Phone Number *</label>
            <input
              id="hi-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hi-email">Email Address *</label>
            <input
              id="hi-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@hospital.com"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hi-projectLocation">Project Location *</label>
            <input
              id="hi-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hi-facilityType">Healthcare Facility Type *</label>
            <select
              id="hi-facilityType"
              name="facilityType"
              value={form.facilityType}
              onChange={handleChange}
            >
              <option value="Hospital Infrastructure">Hospital Infrastructure</option>
              <option value="Medical College Infrastructure">Medical College Infrastructure</option>
              <option value="Multispeciality Healthcare Facility">Multispeciality Healthcare Facility</option>
              <option value="Diagnostic & Imaging Centre">Diagnostic &amp; Imaging Centre</option>
              <option value="Emergency & Critical-Care Block">Emergency &amp; Critical-Care Block</option>
              <option value="Healthcare Support Infrastructure">Healthcare Support Infrastructure</option>
              <option value="Healthcare Renovation & Expansion">Healthcare Renovation &amp; Expansion</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="hi-builtUpArea">Approximate Built-up Area</label>
            <input
              id="hi-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 60,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="hi-projectDetails">Project Details *</label>
          <textarea
            id="hi-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share bed capacity, clinical/utility scope, MEP requirements, and target timeline"
          />
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <button type="submit" className="ip-btn ip-btn--primary">
            Submit Your Project Enquiry
          </button>
        </div>
      </form>
    </div>
  );
}
