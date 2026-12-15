'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  facilityType: 'Examination Hall',
  projectDetails: '',
};

export default function ExaminationCentreForm() {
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
          _formType: 'Examination Centre Construction Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          facility_type: form.facilityType,
          message: form.projectDetails,
          source_page_slug: 'examination-centre-construction-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your examination centre construction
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
            <label htmlFor="ec-fullName">Full Name *</label>
            <input
              id="ec-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ec-company">Organisation / Institution *</label>
            <input
              id="ec-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="University, agency, or organisation"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ec-phone">Phone Number *</label>
            <input
              id="ec-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ec-email">Email Address *</label>
            <input
              id="ec-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@organisation.com"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ec-projectLocation">Project Location *</label>
            <input
              id="ec-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ec-facilityType">Facility Type *</label>
            <select
              id="ec-facilityType"
              name="facilityType"
              value={form.facilityType}
              onChange={handleChange}
            >
              <option value="Examination Hall">Examination Hall</option>
              <option value="Computer-Based Testing (CBT) Centre">Computer-Based Testing (CBT) Centre</option>
              <option value="University / College Examination Building">University / College Examination Building</option>
              <option value="Government Examination Centre">Government Examination Centre</option>
              <option value="Competitive Examination & Recruitment Centre">Competitive Examination &amp; Recruitment Centre</option>
              <option value="Examination Centre Renovation & Expansion">Examination Centre Renovation &amp; Expansion</option>
            </select>
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="ec-projectDetails">Project Details *</label>
          <textarea
            id="ec-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share candidate capacity, built-up area, IT/MEP requirements, and target timeline"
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
