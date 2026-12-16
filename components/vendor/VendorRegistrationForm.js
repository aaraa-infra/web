'use client';

import { useState, useRef } from 'react';

const MAX_COMBINED_BYTES = 4 * 1024 * 1024; // 4 MB total

export default function VendorRegistrationForm() {
  const formRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submissionId, setSubmissionId] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMsg('');
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    let totalBytes = 0;
    for (const [, value] of formData.entries()) {
      if (value instanceof File && value.size > 0) {
        totalBytes += value.size;
      }
    }

    if (totalBytes > MAX_COMBINED_BYTES) {
      setErrorMsg(
        `Combined size of all uploaded documents (${(totalBytes / (1024 * 1024)).toFixed(2)} MB) exceeds the 4 MB limit. Please compress your files and try again.`
      );
      return;
    }

    formData.append('submission_page_url', window.location.href);
    formData.append('submission_page_title', document.title);
    formData.append('submission_referrer', document.referrer || 'Direct / Unknown');

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/vendor', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        setErrorMsg(
          data.message || 'Submission failed. Please check your details and try again.'
        );
        return;
      }

      setSubmissionId(data.submission_id || '');
      form.reset();
    } catch {
      setErrorMsg('Network error while submitting. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submissionId) {
    return (
      <div
        className="ip-card"
        role="status"
        aria-live="polite"
        style={{ padding: '32px', borderLeft: '4px solid #16a34a' }}
      >
        <p className="ip-eyebrow" style={{ color: '#16a34a' }}>
          Registration Submitted
        </p>
        <h2 style={{ marginTop: '8px' }}>Thank you for registering with AARAA Infrastructure</h2>
        <p style={{ marginTop: '12px', color: 'var(--ip-muted)', lineHeight: 1.65 }}>
          Your vendor registration and supporting documents have been received. Our procurement
          team will review your application and contact you shortly.
        </p>
        <p style={{ marginTop: '16px', fontWeight: 600 }}>
          Reference ID: <span style={{ color: 'var(--ip-red)' }}>{submissionId}</span>
        </p>
        <button
          type="button"
          className="ip-btn ip-btn--secondary"
          style={{ marginTop: '20px' }}
          onClick={() => setSubmissionId('')}
        >
          Submit Another Registration
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      noValidate
      className="ip-card"
      style={{ padding: '32px' }}
    >
      {/* Honeypot */}
      <input
        type="text"
        name="_honeypot"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0 }}
        aria-hidden="true"
      />

      {errorMsg && (
        <div
          role="alert"
          style={{
            padding: '14px 16px',
            marginBottom: '20px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '8px',
            color: '#991b1b',
            fontSize: '0.95rem',
          }}
        >
          {errorMsg}
        </div>
      )}

      <h2 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>1. Company &amp; Contact Details</h2>
      <div className="ip-grid-2" style={{ gap: '16px', marginBottom: '24px' }}>
        <div>
          <label htmlFor="companyName" style={labelStyle}>
            Company Name *
          </label>
          <input type="text" id="companyName" name="companyName" required style={inputStyle} />
        </div>
        <div>
          <label htmlFor="contactPerson" style={labelStyle}>
            Contact Person *
          </label>
          <input type="text" id="contactPerson" name="contactPerson" required style={inputStyle} />
        </div>
        <div>
          <label htmlFor="email" style={labelStyle}>
            Email Address *
          </label>
          <input type="email" id="email" name="email" required style={inputStyle} />
        </div>
        <div>
          <label htmlFor="phone" style={labelStyle}>
            Phone Number (10 digits) *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            pattern="[0-9]{10}"
            placeholder="10-digit mobile number"
            required
            style={inputStyle}
          />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label htmlFor="address" style={labelStyle}>
            Registered Office Address *
          </label>
          <textarea id="address" name="address" rows={3} required style={inputStyle} />
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>2. Statutory &amp; Tax Details</h2>
      <div className="ip-grid-2" style={{ gap: '16px', marginBottom: '24px' }}>
        <div>
          <label htmlFor="gst" style={labelStyle}>
            GST Number *
          </label>
          <input
            type="text"
            id="gst"
            name="gst"
            pattern="[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}"
            placeholder="e.g. 33AAAAA0000A1Z5"
            required
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="pan" style={labelStyle}>
            PAN Number *
          </label>
          <input
            type="text"
            id="pan"
            name="pan"
            pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
            placeholder="e.g. AAAAA0000A"
            required
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="cin" style={labelStyle}>
            CIN (Optional)
          </label>
          <input
            type="text"
            id="cin"
            name="cin"
            pattern="[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}"
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="msme" style={labelStyle}>
            MSME / Udyam Registration Number (Optional)
          </label>
          <input type="text" id="msme" name="msme" style={inputStyle} />
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>3. Bank Details</h2>
      <div className="ip-grid-2" style={{ gap: '16px', marginBottom: '24px' }}>
        <div>
          <label htmlFor="bankAccount" style={labelStyle}>
            Bank Account Number *
          </label>
          <input
            type="text"
            id="bankAccount"
            name="bankAccount"
            pattern="[0-9]{9,18}"
            required
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="ifsc" style={labelStyle}>
            IFSC Code *
          </label>
          <input
            type="text"
            id="ifsc"
            name="ifsc"
            pattern="[A-Z]{4}0[A-Z0-9]{6}"
            placeholder="e.g. SBIN0001234"
            required
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="bankName" style={labelStyle}>
            Bank Name *
          </label>
          <input type="text" id="bankName" name="bankName" required style={inputStyle} />
        </div>
        <div>
          <label htmlFor="bankBranch" style={labelStyle}>
            Bank Branch *
          </label>
          <input type="text" id="bankBranch" name="bankBranch" required style={inputStyle} />
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>4. Authorised Signatory</h2>
      <div className="ip-grid-3" style={{ gap: '16px', marginBottom: '24px' }}>
        <div>
          <label htmlFor="signatoryName" style={labelStyle}>
            Signatory Name *
          </label>
          <input type="text" id="signatoryName" name="signatoryName" required style={inputStyle} />
        </div>
        <div>
          <label htmlFor="signatoryDesignation" style={labelStyle}>
            Designation *
          </label>
          <input
            type="text"
            id="signatoryDesignation"
            name="signatoryDesignation"
            required
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="signatoryContact" style={labelStyle}>
            Signatory Contact (10 digits) *
          </label>
          <input
            type="tel"
            id="signatoryContact"
            name="signatoryContact"
            pattern="[0-9]{10}"
            required
            style={inputStyle}
          />
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>
        5. Supporting Documents &amp; Products
      </h2>
      <p style={{ fontSize: '0.88rem', color: 'var(--ip-muted)', marginBottom: '16px' }}>
        Combined size of all uploaded files must not exceed 4 MB.
      </p>
      <div className="ip-grid-2" style={{ gap: '16px', marginBottom: '24px' }}>
        <div>
          <label htmlFor="incorporationCert" style={labelStyle}>
            Certificate of Incorporation (PDF) *
          </label>
          <input
            type="file"
            id="incorporationCert"
            name="incorporationCert"
            accept=".pdf"
            required
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="identityProof" style={labelStyle}>
            Identity Proof (PDF, JPG, PNG) *
          </label>
          <input
            type="file"
            id="identityProof"
            name="identityProof"
            accept=".pdf,.jpg,.jpeg,.png"
            required
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="addressProof" style={labelStyle}>
            Address Proof (PDF, JPG, PNG) *
          </label>
          <input
            type="file"
            id="addressProof"
            name="addressProof"
            accept=".pdf,.jpg,.jpeg,.png"
            required
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="tradeLicense" style={labelStyle}>
            Trade License (PDF, JPG, PNG — Optional)
          </label>
          <input
            type="file"
            id="tradeLicense"
            name="tradeLicense"
            accept=".pdf,.jpg,.jpeg,.png"
            style={inputStyle}
          />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label htmlFor="productDetails" style={labelStyle}>
            Products / Services Offered *
          </label>
          <textarea
            id="productDetails"
            name="productDetails"
            rows={4}
            required
            placeholder="Describe your materials, equipment, or contracting services..."
            style={inputStyle}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="ip-btn ip-btn--primary"
        style={{ width: '100%', justifyContent: 'center', opacity: isSubmitting ? 0.7 : 1 }}
      >
        {isSubmitting ? 'Submitting Registration...' : 'Submit Vendor Registration'}
      </button>
    </form>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.9rem',
  fontWeight: 600,
  marginBottom: '6px',
  color: 'var(--ip-ink)',
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid var(--ip-border)',
  borderRadius: '6px',
  fontSize: '0.95rem',
  backgroundColor: '#fff',
  color: 'var(--ip-ink)',
};
