'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  buildingType: 'Educational Institution Building',
  builtUpArea: '',
  projectDetails: '',
};

export default function InstitutionalBuildingForm() {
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
          _formType: 'Institutional Building Contractors Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          building_type: form.buildingType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'institutional-building-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your institutional building enquiry and get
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
            <label htmlFor="ib-fullName">Full Name *</label>
            <input
              id="ib-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ib-company">Institution / Organisation *</label>
            <input
              id="ib-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="School, college, hospital, or trust"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ib-phone">Phone Number *</label>
            <input
              id="ib-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ib-email">Email Address *</label>
            <input
              id="ib-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@institution.org"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ib-projectLocation">Project Location *</label>
            <input
              id="ib-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ib-buildingType">Building Category *</label>
            <select
              id="ib-buildingType"
              name="buildingType"
              value={form.buildingType}
              onChange={handleChange}
            >
              <option value="Educational Institution Building">Educational Institution Building</option>
              <option value="Healthcare Institution Building">Healthcare Institution Building</option>
              <option value="Government & Public Institutional Building">Government &amp; Public Institutional Building</option>
              <option value="Research & Laboratory Building">Research &amp; Laboratory Building</option>
              <option value="Institutional Hostel Building">Institutional Hostel Building</option>
              <option value="Training & Skill Development Building">Training &amp; Skill Development Building</option>
              <option value="Assembly & Multipurpose Building">Assembly &amp; Multipurpose Building</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="ib-builtUpArea">Approximate Built-up Area</label>
            <input
              id="ib-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 50,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="ib-projectDetails">Project Details *</label>
          <textarea
            id="ib-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share building scope (civil/interior/MEP/turnkey), drawings/BOQ readiness, and target timeline"
          />
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <button type="submit" className="ip-btn ip-btn--primary">
            Request a Construction Quotation
          </button>
        </div>
      </form>
    </div>
  );
}
