'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  department: '',
  phone: '',
  email: '',
  projectLocation: '',
  sector: 'Government Administrative Building',
  builtUpArea: '',
  projectDetails: '',
};

export default function GovInstitutionalEpcForm() {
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
          _formType: 'Government Institutional EPC Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.department,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          sector: form.sector,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'government-institutional-epc-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your government institutional EPC enquiry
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
            <label htmlFor="gie-fullName">Full Name *</label>
            <input
              id="gie-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="gie-department">Department / Organisation *</label>
            <input
              id="gie-department"
              name="department"
              type="text"
              required
              value={form.department}
              onChange={handleChange}
              placeholder="Government department, PSU, or institution"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="gie-phone">Phone Number *</label>
            <input
              id="gie-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="gie-email">Official Email *</label>
            <input
              id="gie-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@gov.in / organisation"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="gie-projectLocation">Project Location *</label>
            <input
              id="gie-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="gie-sector">Project Category *</label>
            <select
              id="gie-sector"
              name="sector"
              value={form.sector}
              onChange={handleChange}
            >
              <option value="Government Administrative Building">Government Administrative Building</option>
              <option value="Government Educational Infrastructure">Government Educational Infrastructure</option>
              <option value="Government Healthcare Infrastructure">Government Healthcare Infrastructure</option>
              <option value="Public Institutional Infrastructure">Public Institutional Infrastructure</option>
              <option value="Government Building Renovation & Modernisation">Government Building Renovation &amp; Modernisation</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="gie-builtUpArea">Approximate Built-up Area</label>
            <input
              id="gie-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 50,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="gie-projectDetails">Project Details *</label>
          <textarea
            id="gie-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share tender/project scope, BOQ readiness, MEP requirements, and target timeline"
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
