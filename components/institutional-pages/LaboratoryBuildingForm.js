'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  labType: 'Educational Science Laboratory',
  builtUpArea: '',
  projectDetails: '',
};

export default function LaboratoryBuildingForm() {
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
          _formType: 'Laboratory Building Construction Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          laboratory_type: form.labType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'laboratory-building-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your laboratory building construction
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
            <label htmlFor="lb-fullName">Full Name *</label>
            <input
              id="lb-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="lb-company">Organisation / Institution *</label>
            <input
              id="lb-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="College, company, or research centre"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="lb-phone">Phone Number *</label>
            <input
              id="lb-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="lb-email">Email Address *</label>
            <input
              id="lb-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@organisation.com"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="lb-projectLocation">Project Location *</label>
            <input
              id="lb-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="lb-labType">Laboratory Type *</label>
            <select
              id="lb-labType"
              name="labType"
              value={form.labType}
              onChange={handleChange}
            >
              <option value="Educational Science Laboratory">Educational Science Laboratory</option>
              <option value="Engineering & Polytechnic Laboratory">Engineering &amp; Polytechnic Laboratory</option>
              <option value="Industrial Testing & QC Laboratory">Industrial Testing &amp; QC Laboratory</option>
              <option value="Research & Development Laboratory">Research &amp; Development Laboratory</option>
              <option value="Healthcare & Diagnostic Laboratory">Healthcare &amp; Diagnostic Laboratory</option>
              <option value="Laboratory Renovation & Expansion">Laboratory Renovation &amp; Expansion</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="lb-builtUpArea">Approximate Built-up Area</label>
            <input
              id="lb-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 15,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="lb-projectDetails">Project Details *</label>
          <textarea
            id="lb-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share laboratory requirements, equipment/utility loads, MEP scope, and target timeline"
          />
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <button type="submit" className="ip-btn ip-btn--primary">
            Submit Your Laboratory Project Enquiry
          </button>
        </div>
      </form>
    </div>
  );
}
