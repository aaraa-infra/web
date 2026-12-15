'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  projectType: 'B.Sc Nursing College',
  builtUpArea: '',
  projectDetails: '',
};

export default function NursingCollegeForm() {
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
          _formType: 'Nursing College Construction Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          project_type: form.projectType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'nursing-college-construction-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your nursing college construction enquiry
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
            <label htmlFor="nc-fullName">Full Name *</label>
            <input
              id="nc-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="nc-company">Trust / Institution *</label>
            <input
              id="nc-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Educational trust or nursing college"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="nc-phone">Phone Number *</label>
            <input
              id="nc-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="nc-email">Email Address *</label>
            <input
              id="nc-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@institution.edu.in"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="nc-projectLocation">Project Location *</label>
            <input
              id="nc-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="nc-projectType">Project Type *</label>
            <select
              id="nc-projectType"
              name="projectType"
              value={form.projectType}
              onChange={handleChange}
            >
              <option value="B.Sc Nursing College">B.Sc Nursing College</option>
              <option value="General Nursing & Midwifery">General Nursing &amp; Midwifery</option>
              <option value="Post Basic / M.Sc Nursing">Post Basic / M.Sc Nursing</option>
              <option value="Nursing Skill & Simulation Centre">Nursing Skill &amp; Simulation Centre</option>
              <option value="Nursing College Campus Development">Nursing College Campus Development</option>
              <option value="Nursing College Renovation & Expansion">Nursing College Renovation &amp; Expansion</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="nc-builtUpArea">Approximate Built-up Area</label>
            <input
              id="nc-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 40,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="nc-projectDetails">Project Details *</label>
          <textarea
            id="nc-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share academic/lab/hostel requirements, MEP scope, and target timeline"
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
