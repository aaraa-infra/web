'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  organisation: '',
  contactPerson: '',
  phone: '',
  email: '',
  projectLocation: '',
  projectType: 'Convention Centre',
  builtUpArea: '',
  seatingCapacity: '',
  projectStage: 'Planning',
  projectDetails: '',
};

export default function ConventionCentreForm() {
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
          _formType: 'Convention Centre Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          company: form.organisation,
          name: form.contactPerson,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          project_type: form.projectType,
          built_up_area: form.builtUpArea,
          seating_capacity: form.seatingCapacity,
          project_stage: form.projectStage,
          message: form.projectDetails,
          source_page_slug: 'convention-centre-construction-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your convention centre project enquiry and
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
    <div className="ip-form-card"><form onSubmit={handleSubmit}>
      <div className="ip-form-grid">
        <div className="ip-field-group">
          <label htmlFor="cc-organisation">Organisation / Client Name *</label>
          <input
            id="cc-organisation"
            name="organisation"
            type="text"
            required
            value={form.organisation}
            onChange={handleChange}
            placeholder="Organisation or client name"
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="cc-contactPerson">Contact Person *</label>
          <input
            id="cc-contactPerson"
            name="contactPerson"
            type="text"
            required
            value={form.contactPerson}
            onChange={handleChange}
            placeholder="Your full name"
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="cc-phone">Phone Number *</label>
          <input
            id="cc-phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98XXX XXXXX"
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="cc-email">Email Address *</label>
          <input
            id="cc-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="name@company.com"
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="cc-projectLocation">Project Location *</label>
          <input
            id="cc-projectLocation"
            name="projectLocation"
            type="text"
            required
            value={form.projectLocation}
            onChange={handleChange}
            placeholder="Chennai / Tamil Nadu location"
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="cc-projectType">Project Type *</label>
          <select
            id="cc-projectType"
            name="projectType"
            value={form.projectType}
            onChange={handleChange}
          >
            <option value="Convention Centre">Convention Centre</option>
            <option value="Banquet Hall">Banquet Hall</option>
            <option value="Marriage Hall">Marriage Hall</option>
            <option value="Exhibition Facility">Exhibition Facility</option>
          </select>
        </div>
        <div className="ip-field-group">
          <label htmlFor="cc-builtUpArea">Proposed Built-up Area</label>
          <input
            id="cc-builtUpArea"
            name="builtUpArea"
            type="text"
            value={form.builtUpArea}
            onChange={handleChange}
            placeholder="e.g. 25,000 sq. ft."
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="cc-seatingCapacity">Expected Seating Capacity</label>
          <input
            id="cc-seatingCapacity"
            name="seatingCapacity"
            type="text"
            value={form.seatingCapacity}
            onChange={handleChange}
            placeholder="e.g. 1,500 guests"
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="cc-projectStage">Project Stage *</label>
          <select
            id="cc-projectStage"
            name="projectStage"
            value={form.projectStage}
            onChange={handleChange}
          >
            <option value="Planning">Planning</option>
            <option value="Design">Design</option>
            <option value="Tender">Tender</option>
            <option value="Construction">Construction</option>
          </select>
        </div>
      </div>

      <div className="ip-field-group" style={{ marginTop: '1rem' }}>
        <label htmlFor="cc-projectDetails">Project Details *</label>
        <textarea
          id="cc-projectDetails"
          name="projectDetails"
          rows={4}
          required
          value={form.projectDetails}
          onChange={handleChange}
          placeholder="Share hall dimensions, clear-span requirements, MEP scope, and target timeline"
        />
      </div>

      <div style={{ marginTop: '1.25rem' }}>
        <button type="submit" className="ip-btn ip-btn--primary">
          Request Project Consultation
        </button>
      </div>
    </form></div>
  );
}
