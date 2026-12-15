'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  infraType: 'Educational Campus Infrastructure',
  builtUpArea: '',
  projectDetails: '',
};

export default function InstitutionalInfraContractorsForm() {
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
          _formType: 'Institutional Infrastructure Contractors Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          infra_type: form.infraType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'institutional-infrastructure-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your institutional infrastructure
          enquiry and get in touch with you.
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
            <label htmlFor="iic-fullName">Full Name *</label>
            <input
              id="iic-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="iic-company">Institution / Organisation *</label>
            <input
              id="iic-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Institution, trust, hospital, or department"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="iic-phone">Phone Number *</label>
            <input
              id="iic-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="iic-email">Email Address *</label>
            <input
              id="iic-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@institution.org"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="iic-projectLocation">Project Location *</label>
            <input
              id="iic-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="iic-infraType">Infrastructure Category *</label>
            <select
              id="iic-infraType"
              name="infraType"
              value={form.infraType}
              onChange={handleChange}
            >
              <option value="Educational Campus Infrastructure">Educational Campus Infrastructure</option>
              <option value="Healthcare Infrastructure">Healthcare Infrastructure</option>
              <option value="Government & Public Institutional">Government &amp; Public Institutional</option>
              <option value="Research & Scientific Infrastructure">Research &amp; Scientific Infrastructure</option>
              <option value="Institutional Residential Infrastructure">Institutional Residential Infrastructure</option>
              <option value="Training & Skill Development">Training &amp; Skill Development</option>
              <option value="Assembly, Sports & Community">Assembly, Sports &amp; Community</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="iic-builtUpArea">Approximate Built-up Area</label>
            <input
              id="iic-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 80,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="iic-projectDetails">Project Details *</label>
          <textarea
            id="iic-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share campus/building/external development scope, MEP requirements, and target timeline"
          />
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <button type="submit" className="ip-btn ip-btn--primary">
            Request an Infrastructure Quotation
          </button>
        </div>
      </form>
    </div>
  );
}
