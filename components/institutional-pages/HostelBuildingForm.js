'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  organisation: '',
  phone: '',
  email: '',
  projectLocation: '',
  hostelType: "Boys' Hostel",
  builtUpArea: '',
  projectStage: 'Planning',
  requirements: '',
};

export default function HostelBuildingForm() {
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
          _formType: 'Hostel Building Construction Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.organisation,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          hostel_type: form.hostelType,
          built_up_area: form.builtUpArea,
          project_stage: form.projectStage,
          message: form.requirements,
          source_page_slug: 'hostel-building-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your hostel building construction enquiry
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
            <label htmlFor="hb-fullName">Full Name *</label>
            <input
              id="hb-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hb-organisation">Organisation / Institution</label>
            <input
              id="hb-organisation"
              name="organisation"
              type="text"
              value={form.organisation}
              onChange={handleChange}
              placeholder="College, university, trust or company"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hb-phone">Mobile Number *</label>
            <input
              id="hb-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hb-email">Business Email *</label>
            <input
              id="hb-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@organisation.com"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hb-projectLocation">Project Location *</label>
            <input
              id="hb-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hb-hostelType">Hostel Type *</label>
            <select
              id="hb-hostelType"
              name="hostelType"
              value={form.hostelType}
              onChange={handleChange}
            >
              <option value="Boys' Hostel">Boys&apos; Hostel</option>
              <option value="Girls' Hostel">Girls&apos; Hostel</option>
              <option value="College / University Hostel">College / University Hostel</option>
              <option value="Student Accommodation Building">Student Accommodation Building</option>
              <option value="Working Men's / Women's Hostel">Working Men&apos;s / Women&apos;s Hostel</option>
              <option value="Institutional Residential Building">Institutional Residential Building</option>
              <option value="Hostel Renovation / Expansion">Hostel Renovation / Expansion</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="hb-builtUpArea">Approximate Built-up Area</label>
            <input
              id="hb-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 25,000 sq. ft."
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="hb-projectStage">Project Stage *</label>
            <select
              id="hb-projectStage"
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
          <label htmlFor="hb-requirements">Project Requirements *</label>
          <textarea
            id="hb-requirements"
            name="requirements"
            rows={4}
            required
            value={form.requirements}
            onChange={handleChange}
            placeholder="Share accommodation capacity, number of floors, MEP scope, and target timeline"
          />
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <button type="submit" className="ip-btn ip-btn--primary">
            Request a Hostel Construction Proposal
          </button>
        </div>
      </form>
    </div>
  );
}
