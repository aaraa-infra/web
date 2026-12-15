'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  projectType: 'Hospital Building Construction',
  builtUpArea: '',
  projectDetails: '',
};

export default function InstitutionalHealthcareForm() {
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
          _formType: 'Institutional Healthcare Construction Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          project_type: form.projectType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'institutional-healthcare-construction-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your institutional healthcare
          construction enquiry and get in touch with you.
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
            <label htmlFor="ih-fullName">Full Name *</label>
            <input
              id="ih-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ih-company">Institution / Healthcare Group *</label>
            <input
              id="ih-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Hospital, medical college, or trust"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ih-phone">Phone Number *</label>
            <input
              id="ih-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ih-email">Email Address *</label>
            <input
              id="ih-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@institution.org"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ih-projectLocation">Project Location *</label>
            <input
              id="ih-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ih-projectType">Project Type *</label>
            <select
              id="ih-projectType"
              name="projectType"
              value={form.projectType}
              onChange={handleChange}
            >
              <option value="Hospital Building Construction">Hospital Building Construction</option>
              <option value="Medical College Construction">Medical College Construction</option>
              <option value="Healthcare Campus Construction">Healthcare Campus Construction</option>
              <option value="Government Healthcare Institution">Government Healthcare Institution</option>
              <option value="Medical Research & Laboratory Infrastructure">Medical Research &amp; Laboratory Infrastructure</option>
              <option value="Nursing & Allied Healthcare Education">Nursing &amp; Allied Healthcare Education</option>
              <option value="Healthcare Renovation & Expansion">Healthcare Renovation &amp; Expansion</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="ih-builtUpArea">Approximate Built-up Area</label>
            <input
              id="ih-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 75,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="ih-projectDetails">Project Details *</label>
          <textarea
            id="ih-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share campus/building scope, civil/interior/MEP requirements, and target timeline"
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
