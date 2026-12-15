'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  projectType: 'Educational Institution Project',
  builtUpArea: '',
  contractScope: 'Civil, Interior & MEP',
  projectDetails: '',
};

export default function InstitutionalProjectContractorsForm() {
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
          _formType: 'Institutional Project Contractors Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          project_type: form.projectType,
          built_up_area: form.builtUpArea,
          contract_scope: form.contractScope,
          message: form.projectDetails,
          source_page_slug: 'institutional-project-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your institutional project enquiry and get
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
            <label htmlFor="ipc-fullName">Name *</label>
            <input
              id="ipc-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ipc-company">Institution / Company *</label>
            <input
              id="ipc-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Institution, trust, or developer"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ipc-phone">Phone Number *</label>
            <input
              id="ipc-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ipc-email">Email Address *</label>
            <input
              id="ipc-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@institution.org"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ipc-projectLocation">Project Location *</label>
            <input
              id="ipc-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ipc-projectType">Institutional Project Type *</label>
            <select
              id="ipc-projectType"
              name="projectType"
              value={form.projectType}
              onChange={handleChange}
            >
              <option value="Educational Institution Project">Educational Institution Project</option>
              <option value="Healthcare Institution Project">Healthcare Institution Project</option>
              <option value="Government & Public Institution">Government &amp; Public Institution</option>
              <option value="Hostel & Campus Residential">Hostel &amp; Campus Residential</option>
              <option value="Research & Technical Institution">Research &amp; Technical Institution</option>
              <option value="Renovation & Expansion">Renovation &amp; Expansion</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="ipc-builtUpArea">Approximate Built-up Area</label>
            <input
              id="ipc-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 50,000 sq. ft."
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ipc-contractScope">Required Contracting Scope *</label>
            <select
              id="ipc-contractScope"
              name="contractScope"
              value={form.contractScope}
              onChange={handleChange}
            >
              <option value="Civil, Interior & MEP">Civil, Interior &amp; MEP</option>
              <option value="Civil & Structural Only">Civil &amp; Structural Only</option>
              <option value="Interior Fit-Out Only">Interior Fit-Out Only</option>
              <option value="MEP Works Only">MEP Works Only</option>
              <option value="Renovation & Expansion">Renovation &amp; Expansion</option>
            </select>
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="ipc-projectDetails">Project Description *</label>
          <textarea
            id="ipc-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share drawings/BOQ readiness, scope, and target timeline"
          />
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <button type="submit" className="ip-btn ip-btn--primary">
            Submit Project Enquiry
          </button>
        </div>
      </form>
    </div>
  );
}
