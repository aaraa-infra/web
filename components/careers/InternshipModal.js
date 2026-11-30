'use client';

import React, { useState, useEffect } from 'react';

const FORMBOLD_ENDPOINT = 'https://formbold.com/s/oYAAv';
const NOTIFICATION_EMAIL = 'aaraainfrastructure@gmail.com';

const DISCIPLINES = [
  'Civil Site Execution',
  'Quantity Surveying & Estimation',
  'Solar EPC & Renewable Engineering',
  'Pre-Engineered Buildings (PEB) & Structures',
  'Quality Control & Assurance (QA/QC)',
  'Planning & Scheduling'
];

const DURATIONS = [
  '1 Month (Practical Site Exposure)',
  '2 Months (Summer / Winter Training)',
  '3 Months (Project / Semester Internship)',
  '6 Months (Full Industrial Training Programme)'
];

const LOCATIONS = [
  'Chennai & Tamil Nadu Sites',
  'Bengaluru & Karnataka Sites',
  'Pune & Maharashtra Sites',
  'Any Active Project Site across India'
];

const DEGREES = [
  'Diploma in Civil Engineering',
  'B.E / B.Tech Civil Engineering',
  'B.E / B.Tech Mechanical Engineering',
  'B.E / B.Tech Electrical / Renewable Energy',
  'M.E / M.Tech Structural / Construction Engineering',
  'Other Polytechnic / Technical Degree'
];

const YEARS = [
  '1st Year',
  '2nd Year',
  '3rd Year (Pre-Final Year)',
  '4th Year (Final Year)',
  'Recent Graduate (Fresher)'
];

export default function InternshipModal({ isOpen, onClose, initialDiscipline = '' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    degree: 'B.E / B.Tech Civil Engineering',
    yearOfStudy: '3rd Year (Pre-Final Year)',
    discipline: initialDiscipline || 'Civil Site Execution',
    duration: '6 Months (Full Industrial Training Programme)',
    location: 'Chennai & Tamil Nadu Sites',
    startDate: 'Immediate',
    message: '',
    consent: true,
    _honeypot: ''
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null,
    submissionId: null
  });

  useEffect(() => {
    if (initialDiscipline) {
      setFormData(prev => ({ ...prev, discipline: initialDiscipline }));
    }
  }, [initialDiscipline]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
    if (!file) {
      setResumeFile(null);
      setFileError(null);
      return;
    }

    const allowedExts = ['.pdf', '.doc', '.docx'];
    const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();

    if (!allowedExts.includes(ext)) {
      setFileError('Invalid file type. Only PDF, DOC, or DOCX allowed.');
      setResumeFile(null);
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFileError(`File size (${(file.size / (1024 * 1024)).toFixed(1)}MB) exceeds the 5MB limit.`);
      setResumeFile(null);
      e.target.value = '';
      return;
    }

    setFileError(null);
    setResumeFile(file);
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    setFileError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData._honeypot && formData._honeypot.trim() !== '') {
      return;
    }

    const phoneClean = formData.phone.replace(/[-+ ]/g, '').slice(-10);
    if (!/^[6789]\d{9}$/.test(phoneClean)) {
      alert('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      alert('Please enter a valid email address.');
      return;
    }

    if (!formData.consent) {
      alert('Please confirm your consent to submit the application.');
      return;
    }

    setStatus({ loading: true, success: false, error: null, submissionId: null });

    const submissionId = `AARAA-INT-${Date.now().toString(36).toUpperCase()}`;
    const timestamp = new Date().toISOString();

    try {
      // 1. Prepare FormBold payload
      const fbData = new FormData();

      // FormBold routing headers
      fbData.append('_to', NOTIFICATION_EMAIL);
      fbData.append('_subject', `New Internship Application — ${formData.fullName} — ${formData.discipline} [${submissionId}]`);
      fbData.append('_replyto', formData.email.trim());
      fbData.append('_name', formData.fullName.trim());

      // Business fields formatted clearly for FormBold email notification
      fbData.append('Application ID', submissionId);
      fbData.append('Applicant Name', formData.fullName.trim());
      fbData.append('Email Address', formData.email.trim());
      fbData.append('Mobile Number', formData.phone.trim());
      fbData.append('College / University', formData.college.trim());
      fbData.append('Degree & Branch', formData.degree);
      fbData.append('Year of Study', formData.yearOfStudy);
      fbData.append('Selected Discipline', formData.discipline);
      fbData.append('Preferred Duration', formData.duration);
      fbData.append('Preferred Site Location', formData.location);
      fbData.append('Tentative Start Date', formData.startDate);
      if (formData.message && formData.message.trim()) {
        fbData.append('Statement / Notes', formData.message.trim());
      }
      fbData.append('Submission Source', 'AARAA Internship Program Portal (/careers/internships)');
      fbData.append('Forwarded To', NOTIFICATION_EMAIL);
      fbData.append('Submission Time', timestamp);

      if (resumeFile) {
        fbData.append('resume', resumeFile);
        fbData.append('attachment', resumeFile);
      }

      // Execute FormBold POST
      const fbResponse = await fetch(FORMBOLD_ENDPOINT, {
        method: 'POST',
        body: fbData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (!fbResponse.ok && fbResponse.status !== 0) {
        throw new Error(`FormBold returned status: ${fbResponse.status}`);
      }

      // 2. Dual-dispatch backup to internal API for Nodemailer SMTP & local record
      try {
        const backupData = new FormData();
        backupData.append('formType', 'internship');
        backupData.append('full_name', formData.fullName.trim());
        backupData.append('email', formData.email.trim());
        backupData.append('phone', formData.phone.trim());
        backupData.append('position', `Internship: ${formData.discipline}`);
        backupData.append('job_title', `Internship: ${formData.discipline}`);
        backupData.append('jobCode', `INT-${formData.discipline.slice(0, 4).toUpperCase()}`);
        backupData.append('qualification', `${formData.degree} (${formData.yearOfStudy})`);
        backupData.append('company', formData.college.trim());
        backupData.append('location', formData.location);
        backupData.append('experience', 'Student / Fresher');
        backupData.append('cover_message', `[Internship Application]\nCollege: ${formData.college}\nDegree: ${formData.degree}\nYear: ${formData.yearOfStudy}\nDuration: ${formData.duration}\nStart Date: ${formData.startDate}\nLocation: ${formData.location}\nNotes: ${formData.message || 'N/A'}`);
        backupData.append('consent', 'true');
        backupData.append('sourceUrl', window.location.href);
        if (resumeFile) {
          backupData.append('resume', resumeFile);
        }

        fetch('/api/careers/apply', {
          method: 'POST',
          body: backupData
        }).catch(err => console.warn('Internal SMTP backup notice:', err.message));
      } catch (backupErr) {
        // Non-blocking fallback
      }

      setStatus({
        loading: false,
        success: true,
        error: null,
        submissionId
      });
    } catch (err) {
      console.error('FormBold submission error:', err);
      setStatus({
        loading: false,
        success: false,
        error: 'Unable to connect to FormBold service. Please check your internet connection or email aaraainfrastructure@gmail.com directly.',
        submissionId: null
      });
    }
  };

  const handleResetAndClose = () => {
    setStatus({ loading: false, success: false, error: null, submissionId: null });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="internship-modal-title"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
        padding: '16px',
        fontFamily: "'Montserrat', sans-serif"
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '20px',
          maxWidth: '680px',
          width: '100%',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.35)',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        {/* Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #ed2f39 0%, #991b1b 100%)',
            color: '#ffffff',
            padding: '24px 28px',
            position: 'relative'
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{
              position: 'absolute',
              top: '18px',
              right: '20px',
              background: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              color: '#ffffff',
              fontSize: '22px',
              lineHeight: '1',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.35)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)')}
          >
            &times;
          </button>

          <span
            style={{
              display: 'inline-block',
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '11px',
              fontWeight: '700',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
              marginBottom: '8px'
            }}
          >
            AARAA Infrastructure Industrial Internship
          </span>
          <h2
            id="internship-modal-title"
            style={{
              fontSize: '24px',
              fontWeight: '800',
              margin: '0 0 6px',
              color: '#ffffff'
            }}
          >
            Internship Application Form
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: '13px',
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: '1.4'
            }}
          >
            Submit your credentials below. Applications are forwarded directly to{' '}
            <strong>aaraainfrastructure@gmail.com</strong> via FormBold.
          </p>
        </div>

        {/* Body */}
        <div style={{ padding: '24px 28px', overflowY: 'auto', flex: 1 }}>
          {status.success ? (
            <div style={{ textAlign: 'center', padding: '32px 16px' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  background: '#dcfce7',
                  color: '#16a34a',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  margin: '0 auto 18px',
                  boxShadow: '0 4px 12px rgba(22, 163, 74, 0.15)'
                }}
              >
                &#10003;
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', margin: '0 0 8px' }}>
                Application Submitted Successfully!
              </h3>
              <p style={{ color: '#475569', fontSize: '14px', lineHeight: '1.6', maxWidth: '480px', margin: '0 auto 16px' }}>
                Thank you, <strong>{formData.fullName}</strong>. Your internship application has been delivered to{' '}
                <strong>aaraainfrastructure@gmail.com</strong> via FormBold.
              </p>
              <div
                style={{
                  display: 'inline-block',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  color: '#334155',
                  marginBottom: '24px'
                }}
              >
                Reference ID: <strong style={{ color: '#ed2f39' }}>{status.submissionId}</strong>
              </div>
              <p style={{ color: '#64748b', fontSize: '13px', margin: '0 0 24px' }}>
                Our HR and project mentorship team will review your academic profile and contact you regarding site placement and onboarding.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                style={{
                  background: '#ed2f39',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 32px',
                  borderRadius: '25px',
                  fontWeight: '700',
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Anti-spam honeypot */}
              <input
                type="text"
                name="_honeypot"
                value={formData._honeypot}
                onChange={handleChange}
                style={{ display: 'none' }}
                tabIndex="-1"
                autoComplete="off"
              />

              {status.error && (
                <div
                  style={{
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    color: '#991b1b',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    fontSize: '13px',
                    marginBottom: '20px',
                    lineHeight: '1.5'
                  }}
                >
                  &#9888; {status.error}
                </div>
              )}

              {/* Grid 1: Name & Phone */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                    Student Full Name <span style={{ color: '#ed2f39' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                    Mobile / WhatsApp Number <span style={{ color: '#ed2f39' }}>*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              {/* Grid 2: Email & College */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                    Email Address <span style={{ color: '#ed2f39' }}>*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                    College / Institution Name <span style={{ color: '#ed2f39' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="college"
                    required
                    value={formData.college}
                    onChange={handleChange}
                    placeholder="e.g. Adhiparasakthi Engineering College"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              {/* Grid 3: Degree & Year */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                    Degree & Branch <span style={{ color: '#ed2f39' }}>*</span>
                  </label>
                  <select
                    name="degree"
                    value={formData.degree}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      fontSize: '14px',
                      background: '#fff',
                      boxSizing: 'border-box'
                    }}
                  >
                    {DEGREES.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                    Current Year of Study <span style={{ color: '#ed2f39' }}>*</span>
                  </label>
                  <select
                    name="yearOfStudy"
                    value={formData.yearOfStudy}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      fontSize: '14px',
                      background: '#fff',
                      boxSizing: 'border-box'
                    }}
                  >
                    {YEARS.map(y => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Grid 4: Discipline & Duration */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                    Internship Discipline Track <span style={{ color: '#ed2f39' }}>*</span>
                  </label>
                  <select
                    name="discipline"
                    value={formData.discipline}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      fontSize: '14px',
                      background: '#fff',
                      boxSizing: 'border-box'
                    }}
                  >
                    {DISCIPLINES.map(disp => (
                      <option key={disp} value={disp}>{disp}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                    Preferred Duration <span style={{ color: '#ed2f39' }}>*</span>
                  </label>
                  <select
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      fontSize: '14px',
                      background: '#fff',
                      boxSizing: 'border-box'
                    }}
                  >
                    {DURATIONS.map(dur => (
                      <option key={dur} value={dur}>{dur}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Grid 5: Location & Start Date */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                    Preferred Site Location <span style={{ color: '#ed2f39' }}>*</span>
                  </label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      fontSize: '14px',
                      background: '#fff',
                      boxSizing: 'border-box'
                    }}
                  >
                    {LOCATIONS.map(loc => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                    Availability to Start <span style={{ color: '#ed2f39' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    placeholder="e.g. Immediate / Next Month / Dec 2026"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              {/* Statement of Purpose */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                  Statement of Interest / Learning Goals <span style={{ fontWeight: '400', color: '#64748b' }}>(Optional)</span>
                </label>
                <textarea
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share any specific areas of interest (e.g. shuttering, reinforcement inspection, BBS, solar foundations, billing)..."
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    fontSize: '14px',
                    resize: 'vertical',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* Resume / Bonafide upload */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>
                  Resume / Bonafide Certificate / College ID <span style={{ fontWeight: '400', color: '#64748b' }}>(PDF, DOC, DOCX up to 5MB)</span>
                </label>
                {!resumeFile ? (
                  <div>
                    <input
                      type="file"
                      id="internship_file_input"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      style={{ display: 'none' }}
                    />
                    <label
                      htmlFor="internship_file_input"
                      style={{
                        display: 'inline-block',
                        padding: '10px 18px',
                        background: '#f1f5f9',
                        border: '1px dashed #94a3b8',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#334155',
                        transition: 'background 0.2s'
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = '#e2e8f0')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = '#f1f5f9')}
                    >
                      &#128206; Choose File to Attach
                    </label>
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: '#f8fafc',
                      border: '1px solid #cbd5e1',
                      padding: '8px 14px',
                      borderRadius: '8px'
                    }}
                  >
                    <span style={{ fontSize: '13px', color: '#0f172a', fontWeight: '600' }}>
                      &#128196; {resumeFile.name} ({(resumeFile.size / 1024).toFixed(0)} KB)
                    </span>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#ed2f39',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '700'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                )}
                {fileError && (
                  <div style={{ color: '#dc2626', fontSize: '12px', marginTop: '6px' }}>
                    {fileError}
                  </div>
                )}
              </div>

              {/* Consent checkbox */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '24px' }}>
                <input
                  type="checkbox"
                  id="internship_consent"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  style={{ marginTop: '3px', cursor: 'pointer' }}
                />
                <label htmlFor="internship_consent" style={{ fontSize: '12px', color: '#475569', lineHeight: '1.5', cursor: 'pointer' }}>
                  I confirm that the details provided are accurate and authorize AARAA Infrastructure to process my application and contact me via phone/email regarding the internship.
                </label>
              </div>

              {/* Submit Buttons */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    padding: '12px 20px',
                    borderRadius: '25px',
                    background: '#f1f5f9',
                    border: 'none',
                    color: '#475569',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status.loading}
                  style={{
                    padding: '12px 28px',
                    borderRadius: '25px',
                    background: status.loading ? '#94a3b8' : 'linear-gradient(135deg, #ed2f39 0%, #b91c1c 100%)',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: status.loading ? 'not-allowed' : 'pointer',
                    boxShadow: '0 4px 14px rgba(237, 47, 57, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  {status.loading ? 'Submitting to FormBold...' : 'Submit Application →'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
