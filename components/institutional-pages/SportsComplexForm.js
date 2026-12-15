'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  organisation: '',
  phone: '',
  email: '',
  projectLocation: '',
  facilityType: 'Indoor Sports Complex',
  builtUpArea: '',
  projectStage: 'Planning',
  requirements: '',
};

export default function SportsComplexForm() {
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
          _formType: 'Sports Complex Construction Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.organisation,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          facility_type: form.facilityType,
          built_up_area: form.builtUpArea,
          project_stage: form.projectStage,
          message: form.requirements,
          source_page_slug: 'sports-complex-construction-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your sports complex construction enquiry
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
            <label htmlFor="sc-fullName">Full Name *</label>
            <input
              id="sc-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="sc-organisation">Organisation / Institution</label>
            <input
              id="sc-organisation"
              name="organisation"
              type="text"
              value={form.organisation}
              onChange={handleChange}
              placeholder="School, college, club or academy"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="sc-phone">Mobile Number *</label>
            <input
              id="sc-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="sc-email">Business Email *</label>
            <input
              id="sc-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@organisation.com"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="sc-projectLocation">Project Location *</label>
            <input
              id="sc-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="sc-facilityType">Facility Type *</label>
            <select
              id="sc-facilityType"
              name="facilityType"
              value={form.facilityType}
              onChange={handleChange}
            >
              <option value="Indoor Sports Complex">Indoor Sports Complex</option>
              <option value="Multi-Purpose Sports Hall">Multi-Purpose Sports Hall</option>
              <option value="School / College Sports Facility">School / College Sports Facility</option>
              <option value="Sports Academy & Training Centre">Sports Academy &amp; Training Centre</option>
              <option value="Gymnasium & Fitness Centre">Gymnasium &amp; Fitness Centre</option>
              <option value="Outdoor Sports Infrastructure">Outdoor Sports Infrastructure</option>
              <option value="Stadium & Spectator Facility">Stadium &amp; Spectator Facility</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="sc-builtUpArea">Approximate Built-up Area</label>
            <input
              id="sc-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 20,000 sq. ft."
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="sc-projectStage">Project Stage *</label>
            <select
              id="sc-projectStage"
              name="projectStage"
              value={form.projectStage}
              onChange={handleChange}
            >
              <option value="Planning">Planning</option>
              <option value="Design">Design</option>
              <option value="Tender">Tender</option>
              <option value="Execution">Execution</option>
            </select>
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="sc-requirements">Project Requirements *</label>
          <textarea
            id="sc-requirements"
            name="requirements"
            rows={4}
            required
            value={form.requirements}
            onChange={handleChange}
            placeholder="Share sport types, clear-span requirements, MEP scope, and target timeline"
          />
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <button type="submit" className="ip-btn ip-btn--primary">
            Enquire About Your Sports Complex Project
          </button>
        </div>
      </form>
    </div>
  );
}
