'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  buildingType: 'Government Administrative Building',
  builtUpArea: '',
  projectDetails: '',
};

export default function AdminContractorsForm() {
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
          _formType: 'Administrative Building Contractors Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          building_type: form.buildingType,
          built_up_area: form.builtUpArea,
          message: form.projectDetails,
          source_page_slug: 'administrative-building-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your administrative building enquiry and
          get in touch with you.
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
            <label htmlFor="ac-fullName">Full Name *</label>
            <input
              id="ac-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ac-company">Organisation / Department *</label>
            <input
              id="ac-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="Department, company, or institution"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ac-phone">Phone Number *</label>
            <input
              id="ac-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ac-email">Email Address *</label>
            <input
              id="ac-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@organisation.com"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ac-projectLocation">Project Location *</label>
            <input
              id="ac-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ac-buildingType">Building Type *</label>
            <select
              id="ac-buildingType"
              name="buildingType"
              value={form.buildingType}
              onChange={handleChange}
            >
              <option value="Government Administrative Building">Government Administrative Building</option>
              <option value="Corporate Office Building">Corporate Office Building</option>
              <option value="Institutional Administration Block">Institutional Administration Block</option>
              <option value="Departmental Office Complex">Departmental Office Complex</option>
              <option value="Multi-Storey Office Building">Multi-Storey Office Building</option>
              <option value="Office Renovation & Expansion">Office Renovation &amp; Expansion</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="ac-builtUpArea">Approximate Built-up Area</label>
            <input
              id="ac-builtUpArea"
              name="builtUpArea"
              type="text"
              value={form.builtUpArea}
              onChange={handleChange}
              placeholder="e.g. 25,000 sq. ft."
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="ac-projectDetails">Project Details *</label>
          <textarea
            id="ac-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share number of floors, civil/interior/MEP scope, and target timeline"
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
