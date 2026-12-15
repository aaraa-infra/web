'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  fitoutType: 'Hospital Interior Fit-Out',
  builtUpArea: '',
  projectDetails: '',
};

export default function HealthcareFitoutForm() {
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
          _formType: 'Healthcare Facility Fit-Out Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          fitout_type: form.fitoutType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'healthcare-facility-fitout-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your healthcare facility fit-out enquiry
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
            <label htmlFor="hf-fullName">Full Name *</label>
            <input
              id="hf-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hf-company">Hospital / Clinic / Group *</label>
            <input
              id="hf-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Hospital, clinic, or diagnostic centre"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hf-phone">Phone Number *</label>
            <input
              id="hf-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hf-email">Email Address *</label>
            <input
              id="hf-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@hospital.com"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hf-projectLocation">Project Location *</label>
            <input
              id="hf-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hf-fitoutType">Fit-Out Type *</label>
            <select
              id="hf-fitoutType"
              name="fitoutType"
              value={form.fitoutType}
              onChange={handleChange}
            >
              <option value="Hospital Interior Fit-Out">Hospital Interior Fit-Out</option>
              <option value="Clinic Interior Fit-Out">Clinic Interior Fit-Out</option>
              <option value="Diagnostic Centre Fit-Out">Diagnostic Centre Fit-Out</option>
              <option value="Day-Care & Specialty Treatment Facility">Day-Care &amp; Specialty Treatment Facility</option>
              <option value="Medical Laboratory Fit-Out">Medical Laboratory Fit-Out</option>
              <option value="Hospital Department Renovation">Hospital Department Renovation</option>
              <option value="Healthcare Administrative & Support Facility">Healthcare Administrative &amp; Support Facility</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="hf-builtUpArea">Approximate Area</label>
            <input
              id="hf-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 15,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="hf-projectDetails">Project Details *</label>
          <textarea
            id="hf-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share room schedule, clinical/MEP requirements, and target timeline"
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
