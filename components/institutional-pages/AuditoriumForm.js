'use client';

import { useState } from 'react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  projectLocation: '',
  auditoriumType: 'Educational Institution Auditorium',
  seatingCapacity: '',
  projectDetails: '',
};

export default function AuditoriumForm() {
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
          _formType: 'Auditorium Construction Contractors Enquiry',
          forward_to: 'aaraainfrastructure@gmail.com',
          name: form.fullName,
          company: form.company,
          phone: form.phone,
          email: form.email,
          project_location: form.projectLocation,
          auditorium_type: form.auditoriumType,
          seating_capacity: form.seatingCapacity,
          message: form.projectDetails,
          source_page_slug: 'auditorium-construction-contractors-chennai',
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
          Thank you for contacting AARAA Infrastructure. Our team will review your auditorium construction enquiry and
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
            <label htmlFor="au-fullName">Full Name *</label>
            <input
              id="au-fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="au-company">Institution / Organisation *</label>
            <input
              id="au-company"
              name="company"
              type="text"
              required
              value={form.company}
              onChange={handleChange}
              placeholder="School, college, corporate, or trust"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="au-phone">Phone Number *</label>
            <input
              id="au-phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98XXX XXXXX"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="au-email">Email Address *</label>
            <input
              id="au-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="name@organisation.com"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="au-projectLocation">Project Location *</label>
            <input
              id="au-projectLocation"
              name="projectLocation"
              type="text"
              required
              value={form.projectLocation}
              onChange={handleChange}
              placeholder="Chennai / Tamil Nadu location"
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="au-auditoriumType">Auditorium Type *</label>
            <select
              id="au-auditoriumType"
              name="auditoriumType"
              value={form.auditoriumType}
              onChange={handleChange}
            >
              <option value="Educational Institution Auditorium">Educational Institution Auditorium</option>
              <option value="Corporate Auditorium">Corporate Auditorium</option>
              <option value="Government & Public Auditorium">Government &amp; Public Auditorium</option>
              <option value="Multipurpose Auditorium">Multipurpose Auditorium</option>
              <option value="Performing Arts Auditorium">Performing Arts Auditorium</option>
              <option value="Institutional Assembly Hall">Institutional Assembly Hall</option>
              <option value="Auditorium Renovation & Upgrading">Auditorium Renovation &amp; Upgrading</option>
            </select>
          </div>
          <div className="ip-field-group">
            <label htmlFor="au-seatingCapacity">Expected Seating Capacity</label>
            <input
              id="au-seatingCapacity"
              name="seatingCapacity"
              type="text"
              value={form.seatingCapacity}
              onChange={handleChange}
              placeholder="e.g. 800 seats"
            />
          </div>
        </div>

        <div className="ip-field-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="au-projectDetails">Project Details *</label>
          <textarea
            id="au-projectDetails"
            name="projectDetails"
            rows={4}
            required
            value={form.projectDetails}
            onChange={handleChange}
            placeholder="Share clear-span requirements, stage/acoustic/AV interfaces, MEP scope, and target timeline"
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
