'use client';

import { useState } from 'react';
import { AARAA_CONTACT } from '@/data/industrial-projects';

export default function IndustrialEnquiryForm({ pageTitle, locationTarget, slug }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    packageScope: 'Civil & Structural Works',
    message: '',
    _honeypot: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: null, message: '' });

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    const phoneOk = /^[0-9+\-\s()]{8,18}$/.test(form.phone.trim());
    if (!form.name.trim()) {
      setStatus({ type: 'err', message: 'Please enter your name.' });
      return;
    }
    if (!emailOk) {
      setStatus({ type: 'err', message: 'Please enter a valid business email address.' });
      return;
    }
    if (!phoneOk) {
      setStatus({ type: 'err', message: 'Please enter a valid phone number.' });
      return;
    }
    if (!form.message.trim()) {
      setStatus({ type: 'err', message: 'Please briefly describe your project scope or package.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _formType: 'Industrial Project Enquiry',
          name: form.name.trim(),
          company: form.company.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          project_location: locationTarget,
          package_scope: form.packageScope,
          message: form.message.trim(),
          source_page_slug: slug || 'hub',
          source_page_title: pageTitle,
          submission_page_url: typeof window !== 'undefined' ? window.location.href : '',
          _honeypot: form._honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        setStatus({
          type: 'err',
          message:
            data.message ||
            `We could not submit right now. Please email ${AARAA_CONTACT.email} or call ${AARAA_CONTACT.phoneDisplay}.`,
        });
        return;
      }

      if (typeof window !== 'undefined') {
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'generate_lead', {
            event_category: 'industrial_projects',
            event_label: slug || 'hub',
            package_scope: form.packageScope,
          });
        }
        if (typeof window.fbq === 'function') {
          window.fbq('track', 'Lead', {
            content_name: slug || 'industrial_projects_hub',
            content_category: 'Industrial EPC',
          });
        }
      }

      setStatus({
        type: 'ok',
        message:
          data.message ||
          'Thank you. Your industrial project enquiry has been received. Our engineering team will contact you shortly.',
      });
      setForm({
        name: '',
        company: '',
        email: '',
        phone: '',
        packageScope: 'Civil & Structural Works',
        message: '',
        _honeypot: '',
      });
    } catch {
      setStatus({
        type: 'err',
        message: `Network error submitting enquiry. Please email ${AARAA_CONTACT.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="ip-form-card">
      <h3 style={{ color: '#161719', fontSize: '20px', fontWeight: 800, marginBottom: '6px' }}>
        Request an Industrial Scope Discussion
      </h3>
      <p style={{ margin: '0 0 18px', fontSize: '14px', color: '#555962' }}>
        Share your package brief, site location, or drawings/BOQ readiness.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot anti-spam field */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
          <label htmlFor="ip_hp">Leave blank</label>
          <input
            id="ip_hp"
            name="_honeypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form._honeypot}
            onChange={handleChange}
          />
        </div>

        <div className="ip-form-grid">
          <div className="ip-field-group">
            <label htmlFor="ip_name">Your Name *</label>
            <input
              id="ip_name"
              name="name"
              type="text"
              required
              placeholder="Full name"
              value={form.name}
              onChange={handleChange}
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ip_company">Organisation / Consultant</label>
            <input
              id="ip_company"
              name="company"
              type="text"
              placeholder="Company or consultant name"
              value={form.company}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="ip-form-grid">
          <div className="ip-field-group">
            <label htmlFor="ip_email">Business Email *</label>
            <input
              id="ip_email"
              name="email"
              type="email"
              required
              placeholder="name@company.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="ip-field-group">
            <label htmlFor="ip_phone">Phone Number *</label>
            <input
              id="ip_phone"
              name="phone"
              type="tel"
              required
              placeholder="+91 98XXXXXXXX"
              value={form.phone}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="ip-field-group">
          <label htmlFor="ip_scope">Primary Package Scope</label>
          <select id="ip_scope" name="packageScope" value={form.packageScope} onChange={handleChange}>
            <option value="Civil & Structural Works">Civil &amp; Structural Works</option>
            <option value="PEB & Industrial Shed">PEB &amp; Industrial Shed</option>
            <option value="Site Infrastructure & Roads">Site Infrastructure, Roads &amp; Drainage</option>
            <option value="Industrial Interiors & Fit-Out">Industrial Interiors, Labs &amp; Offices</option>
            <option value="MEP & HVAC Coordination">Industrial MEP &amp; HVAC Services</option>
            <option value="Brownfield Expansion / Renovation">Brownfield Expansion / Renovation</option>
            <option value="Turnkey Package Discussion">Turnkey Civil + PEB + MEP Discussion</option>
          </select>
        </div>

        <div className="ip-field-group">
          <label htmlFor="ip_msg">Project Brief &amp; Location *</label>
          <textarea
            id="ip_msg"
            name="message"
            rows={3}
            required
            placeholder="Describe project location, approximate built-up area, drawings/BOQ stage, and target schedule"
            value={form.message}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="ip-btn ip-btn--primary"
          style={{ width: '100%' }}
        >
          {submitting ? 'Submitting Enquiry...' : 'Submit Industrial Enquiry'}
        </button>

        <p style={{ margin: '10px 0 0', fontSize: '12.5px', color: '#555962' }}>
          By submitting, you consent to AARAA Infrastructure reviewing your details to respond regarding your enquiry in line with our{' '}
          <a href="/aaraa-privacy-policy" style={{ color: '#161719', fontWeight: 600 }}>Privacy Policy</a>.
        </p>

        {status.type === 'ok' && (
          <div role="status" className="ip-form-status ip-form-status--ok">
            {status.message}
          </div>
        )}
        {status.type === 'err' && (
          <div role="alert" className="ip-form-status ip-form-status--err">
            {status.message}
          </div>
        )}
      </form>
    </div>
  );
}
