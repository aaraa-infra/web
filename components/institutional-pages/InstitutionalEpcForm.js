'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  organisation: '',
  designation: '',
  mobile: '',
  email: '',
  projectType: 'Educational Campus / University',
  projectLocation: '',
  builtUpArea: '',
  projectStage: 'Planning',
  requirements: '',
  attachmentName: '',
};

export default function InstitutionalEpcForm() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    setForm((prev) => ({ ...prev, attachmentName: file ? file.name : '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _formType: 'Institutional EPC Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.organisation,
          designation: form.designation,
          phone: form.mobile,
          email: form.email,
          project_type: form.projectType,
          project_location: form.projectLocation,
          built_up_area: form.builtUpArea,
          project_stage: form.projectStage,
          message: form.requirements,
          attachment_name: form.attachmentName,
          source_page_slug: 'institutional-epc-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your project enquiry and get in touch with you.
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
          <label htmlFor="epc-fullName">Full Name *</label>
          <input
            id="epc-fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="epc-organisation">Organisation / Institution *</label>
          <input
            id="epc-organisation"
            name="organisation"
            type="text"
            required
            value={form.organisation}
            onChange={handleChange}
            placeholder="University, trust, hospital or department"
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="epc-designation">Designation</label>
          <input
            id="epc-designation"
            name="designation"
            type="text"
            value={form.designation}
            onChange={handleChange}
            placeholder="Director, Trustee, Project Head, etc."
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="epc-mobile">Mobile Number *</label>
          <input
            id="epc-mobile"
            name="mobile"
            type="tel"
            required
            value={form.mobile}
            onChange={handleChange}
            placeholder="+91 98XXX XXXXX"
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="epc-email">Business Email *</label>
          <input
            id="epc-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="name@institution.edu.in"
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="epc-projectType">Project Type *</label>
          <select
            id="epc-projectType"
            name="projectType"
            value={form.projectType}
            onChange={handleChange}
          >
            <option value="Educational Campus / University">Educational Campus / University</option>
            <option value="College / School Building">College / School Building</option>
            <option value="Healthcare / Hospital Facility">Healthcare / Hospital Facility</option>
            <option value="Government / Public Institutional Building">Government / Public Institutional Building</option>
            <option value="Research & Specialised Facility">Research &amp; Specialised Facility</option>
            <option value="Institutional Interior & MEP Fit-Out">Institutional Interior &amp; MEP Fit-Out</option>
            <option value="Renovation / Campus Expansion">Renovation / Campus Expansion</option>
          </select>
        </div>
        <div className="ip-field-group">
          <label htmlFor="epc-projectLocation">Project Location *</label>
          <input
            id="epc-projectLocation"
            name="projectLocation"
            type="text"
            required
            value={form.projectLocation}
            onChange={handleChange}
            placeholder="Chennai / Tamil Nadu location"
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="epc-builtUpArea">Approximate Built-up Area</label>
          <input
            id="epc-builtUpArea"
            name="builtUpArea"
            type="text"
            value={form.builtUpArea}
            onChange={handleChange}
            placeholder="e.g. 50,000 sq. ft."
          />
        </div>
        <div className="ip-field-group">
          <label htmlFor="epc-projectStage">Project Stage *</label>
          <select
            id="epc-projectStage"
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
        <div className="ip-field-group">
          <label htmlFor="epc-attachment">Upload Drawings / BOQ (Optional)</label>
          <input
            id="epc-attachment"
            name="attachment"
            type="file"
            accept=".pdf,.dwg,.dxf,.xls,.xlsx,.doc,.docx,.zip"
            onChange={handleFileChange}
          />
          {form.attachmentName ? (
            <small style={{ color: '#475569' }}>Selected: {form.attachmentName}</small>
          ) : null}
        </div>
      </div>

      <div className="ip-field-group" style={{ marginTop: '1rem' }}>
        <label htmlFor="epc-requirements">Project Requirements *</label>
        <textarea
          id="epc-requirements"
          name="requirements"
          rows={4}
          required
          value={form.requirements}
          onChange={handleChange}
          placeholder="Share scope of work, timeline, and key deliverables"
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
