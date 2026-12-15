'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  facilityType: 'Medical Research Centre',
  builtUpArea: '',
  projectDetails: '',
};

export default function MedicalResearchForm() {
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
          _formType: 'Medical Research Centre Construction Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          facility_type: form.facilityType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'medical-research-centre-construction-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your medical research centre construction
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
            <label htmlFor="mr-fullName">Full Name *</label>
            <input
              id="mr-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="mr-company">Institution / Organisation *</label>
            <input
              id="mr-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Research institute, medical college, or company"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="mr-phone">Phone Number *</label>
            <input
              id="mr-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="mr-email">Email Address *</label>
            <input
              id="mr-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@institution.org"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="mr-projectLocation">Project Location *</label>
            <input
              id="mr-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="mr-facilityType">Research Facility Type *</label>
            <select
              id="mr-facilityType"
              name="facilityType"
              value={form.facilityType}
              onChange={handleChange}
            >
              <option value="Medical Research Centre">Medical Research Centre</option>
              <option value="Biomedical Research Laboratory">Biomedical Research Laboratory</option>
              <option value="Clinical Research Centre">Clinical Research Centre</option>
              <option value="Translational Research Centre">Translational Research Centre</option>
              <option value="Medical College Research Infrastructure">Medical College Research Infrastructure</option>
              <option value="Pharmaceutical & Drug Discovery Research">Pharmaceutical &amp; Drug Discovery Research</option>
              <option value="Medical Research Facility Renovation & Expansion">Medical Research Facility Renovation &amp; Expansion</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="mr-builtUpArea">Approximate Built-up Area</label>
            <input
              id="mr-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 45,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="mr-projectDetails">Project Details *</label>
          <textarea
            id="mr-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share laboratory/biosafety/cleanroom interfaces, MEP scope, and target timeline"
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
