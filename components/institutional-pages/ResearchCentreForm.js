'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  centreType: 'Industrial R&D Centre',
  builtUpArea: '',
  projectDetails: '',
};

export default function ResearchCentreForm() {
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
          _formType: 'Research Centre Construction Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          centre_type: form.centreType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'research-centre-construction-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your research centre construction enquiry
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
            <label htmlFor="rc-fullName">Full Name *</label>
            <input
              id="rc-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="rc-company">Organisation / Company *</label>
            <input
              id="rc-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Company, R&D organisation, or university"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="rc-phone">Phone Number *</label>
            <input
              id="rc-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="rc-email">Email Address *</label>
            <input
              id="rc-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@organisation.com"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="rc-projectLocation">Project Location *</label>
            <input
              id="rc-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="rc-centreType">Research Centre Type *</label>
            <select
              id="rc-centreType"
              name="centreType"
              value={form.centreType}
              onChange={handleChange}
            >
              <option value="Industrial R&D Centre">Industrial R&amp;D Centre</option>
              <option value="Scientific Research Centre">Scientific Research Centre</option>
              <option value="Technology Innovation Centre">Technology Innovation Centre</option>
              <option value="Engineering Research Facility">Engineering Research Facility</option>
              <option value="Energy & Sustainability Research Centre">Energy &amp; Sustainability Research Centre</option>
              <option value="Biotechnology & Applied Science Facility">Biotechnology &amp; Applied Science Facility</option>
              <option value="University & Institutional Research Centre">University &amp; Institutional Research Centre</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="rc-builtUpArea">Approximate Built-up Area</label>
            <input
              id="rc-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 35,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="rc-projectDetails">Project Details *</label>
          <textarea
            id="rc-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share research facility requirements, equipment loads, MEP scope, and target timeline"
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
