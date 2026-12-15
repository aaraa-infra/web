'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  facilityType: 'School Infrastructure',
  builtUpArea: '',
  projectDetails: '',
};

export default function EducationalInfraForm() {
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
          _formType: 'Educational Infrastructure Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          facility_type: form.facilityType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'educational-infrastructure-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your educational infrastructure enquiry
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
            <label htmlFor="ei-fullName">Full Name *</label>
            <input
              id="ei-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ei-company">Institution / Trust *</label>
            <input
              id="ei-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="School, college, university, or trust"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ei-phone">Phone Number *</label>
            <input
              id="ei-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ei-email">Email Address *</label>
            <input
              id="ei-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@institution.edu.in"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ei-projectLocation">Project Location *</label>
            <input
              id="ei-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ei-facilityType">Facility Type *</label>
            <select
              id="ei-facilityType"
              name="facilityType"
              value={form.facilityType}
              onChange={handleChange}
            >
              <option value="School Infrastructure">School Infrastructure</option>
              <option value="College & University Infrastructure">College &amp; University Infrastructure</option>
              <option value="Polytechnic & Technical Education">Polytechnic &amp; Technical Education</option>
              <option value="Research & Laboratory Infrastructure">Research &amp; Laboratory Infrastructure</option>
              <option value="Student Residential / Hostel">Student Residential / Hostel</option>
              <option value="Campus Renovation & Expansion">Campus Renovation &amp; Expansion</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="ei-builtUpArea">Approximate Built-up Area</label>
            <input
              id="ei-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 50,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="ei-projectDetails">Project Details *</label>
          <textarea
            id="ei-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share academic/hostel/lab requirements, scope, and target timeline"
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
