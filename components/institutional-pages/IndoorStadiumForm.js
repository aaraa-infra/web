'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  organisation: '',
  phone: '',
  email: '',
  projectLocation: '',
  stadiumType: 'Multi-Purpose Indoor Stadium',
  builtUpArea: '',
  projectStage: 'Planning',
  requirements: '',
};

export default function IndoorStadiumForm() {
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
          _formType: 'Indoor Stadium Construction Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.organisation,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          stadium_type: form.stadiumType,
          built_up_area: form.builtUpArea,
          project_stage: form.projectStage,
          message: form.requirements,
          source_page_slug: 'indoor-stadium-construction-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your indoor stadium construction enquiry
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
            <label htmlFor="is-fullName">Full Name *</label>
            <input
              id="is-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="is-organisation">Organisation / Institution</label>
            <input
              id="is-organisation"
              name="organisation"
              type="text"
              value={form.organisation}
              onChange={handleChange}
              placeholder="Institution, club, trust or department"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="is-phone">Mobile Number *</label>
            <input
              id="is-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="is-email">Business Email *</label>
            <input
              id="is-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@organisation.com"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="is-projectLocation">Project Location *</label>
            <input
              id="is-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="is-stadiumType">Stadium / Arena Type *</label>
            <select
              id="is-stadiumType"
              name="stadiumType"
              value={form.stadiumType}
              onChange={handleChange}
            >
              <option value="Multi-Purpose Indoor Stadium">Multi-Purpose Indoor Stadium</option>
              <option value="Indoor Basketball Stadium">Indoor Basketball Stadium</option>
              <option value="Indoor Badminton Stadium">Indoor Badminton Stadium</option>
              <option value="Indoor Volleyball Stadium">Indoor Volleyball Stadium</option>
              <option value="Indoor Athletics & Training Facility">Indoor Athletics &amp; Training Facility</option>
              <option value="Gymnasium & Sports Arena">Gymnasium &amp; Sports Arena</option>
              <option value="Institutional Indoor Stadium">Institutional Indoor Stadium</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="is-builtUpArea">Approximate Built-up Area</label>
            <input
              id="is-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 30,000 sq. ft."
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="is-projectStage">Project Stage *</label>
            <select
              id="is-projectStage"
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
          <label htmlFor="is-requirements">Project Requirements *</label>
          <textarea
            id="is-requirements"
            name="requirements"
            rows={4}
            required
            value={form.requirements}
            onChange={handleChange}
            placeholder="Share clear-span requirements, seating capacity, MEP scope, and target timeline"
          />
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <button type="submit" className="ip-btn ip-btn--primary">
            Request an Indoor Stadium Construction Proposal
          </button>
        </div>
      </form>
    </div>
  );
}
