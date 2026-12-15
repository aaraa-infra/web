'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  buildingLocation: '',
  facilityType: 'School / Educational Campus',
  buildingArea: '',
  renovationScope: 'Civil, Interior & MEP Renovation',
  projectDetails: '',
};

export default function InstitutionalRenovationForm() {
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
          _formType: 'Institutional Renovation Contractors Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.buildingLocation,
          facility_type: form.facilityType,
          built_up_area: form.buildingArea,
          renovation_scope: form.renovationScope,
          message: form.projectDetails,
          source_page_slug: 'institutional-renovation-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your institutional renovation enquiry and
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
            <label htmlFor="ir-fullName">Name *</label>
            <input
              id="ir-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ir-company">Institution / Organisation *</label>
            <input
              id="ir-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="School, college, hospital, or trust"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ir-phone">Phone Number *</label>
            <input
              id="ir-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ir-email">Email Address *</label>
            <input
              id="ir-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@institution.org"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ir-buildingLocation">Building Location *</label>
            <input
              id="ir-buildingLocation"
              name="buildingLocation"
              type="text"
              required
              value={form.buildingLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ir-facilityType">Institutional Facility Type *</label>
            <select
              id="ir-facilityType"
              name="facilityType"
              value={form.facilityType}
              onChange={handleChange}
            >
              <option value="School / Educational Campus">School / Educational Campus</option>
              <option value="College / University">College / University</option>
              <option value="Hospital / Healthcare Facility">Hospital / Healthcare Facility</option>
              <option value="Hostel / Residential Institution">Hostel / Residential Institution</option>
              <option value="Government / Public Institutional Building">Government / Public Institutional Building</option>
              <option value="Research / Laboratory Facility">Research / Laboratory Facility</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="ir-buildingArea">Approximate Building Area</label>
            <input
              id="ir-buildingArea"
              name="buildingArea"
              type="text"
              value={form.buildingArea}
              onChange={handleChange}
              placeholder="e.g. 30,000 sq. ft."
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ir-renovationScope">Required Renovation Scope *</label>
            <select
              id="ir-renovationScope"
              name="renovationScope"
              value={form.renovationScope}
              onChange={handleChange}
            >
              <option value="Civil, Interior & MEP Renovation">Civil, Interior &amp; MEP Renovation</option>
              <option value="Civil & Structural Repair">Civil &amp; Structural Repair</option>
              <option value="Interior Refurbishment">Interior Refurbishment</option>
              <option value="MEP Modernisation">MEP Modernisation</option>
              <option value="Building Extension & Expansion">Building Extension &amp; Expansion</option>
            </select>
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="ir-projectDetails">Project Description *</label>
          <textarea
            id="ir-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share existing building condition, occupied/phased constraints, and target timeline"
          />
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <button type="submit" className="ip-btn ip-btn--primary">
            Request a Renovation Consultation
          </button>
        </div>
      </form>
    </div>
  );
}
