'use client';

import React, { useState } from 'react';
import InternshipModal from './InternshipModal';

export default function InternshipsView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDiscipline, setSelectedDiscipline] = useState('Civil Site Execution');

  const handleOpenModal = (discipline = 'Civil Site Execution') => {
    setSelectedDiscipline(discipline);
    setIsModalOpen(true);
  };

  const tracks = [
    {
      title: 'Civil Site Execution',
      desc: 'Learn shuttering, reinforcement inspection, concrete pour management, and drawing interpretation on live construction sites.',
      duration: 'Duration: 1 to 6 Months',
      skills: ['Reinforcement & Shuttering', 'Leveling & Total Station', 'Pour Management', 'Concrete Cube Testing']
    },
    {
      title: 'Quantity Surveying & Estimation',
      desc: 'Gain hands-on skills in joint measurement, BOQ verification, material reconciliation, and rate analysis.',
      duration: 'Duration: 2 to 6 Months',
      skills: ['Bar Bending Schedule (BBS)', 'BOQ Verification', 'Subcontractor Billing', 'Material Reconciliation']
    },
    {
      title: 'Solar EPC & Renewable Engineering',
      desc: 'Understand solar module mounting structures, inverter station civil works, and grid connectivity.',
      duration: 'Duration: 1 to 3 Months',
      skills: ['MMS Pile Foundations', 'Inverter Room Civil Works', 'Earthing & Cabling Layout', 'Grid Commissioning']
    }
  ];

  const highlights = [
    {
      icon: '🏗️',
      title: 'Active Live Project Sites',
      desc: 'Work on actual high-value EPC, commercial warehouses, PEB structures, and utility solar sites in Chennai, Bengaluru, and Pune.'
    },
    {
      icon: '👷',
      title: 'Chief Engineer Mentorship',
      desc: 'Direct one-on-one guidance from seasoned project managers with 15+ years of real infrastructure delivery experience.'
    },
    {
      icon: '📜',
      title: 'Verified Industrial Certificate',
      desc: 'Receive official project completion credentials and performance evaluation certificates endorsed by AARAA Infrastructure.'
    },
    {
      icon: '🎯',
      title: 'Pre-Placement Offer (PPO) Pathway',
      desc: 'High-performing interns receive fast-track interview pathways for Junior Site Engineer and Graduate Trainee roles.'
    }
  ];

  const faqs = [
    {
      q: 'Who is eligible to apply for the internship programme?',
      a: 'We welcome students pursuing Diploma in Civil Engineering, B.E / B.Tech (Civil, Mechanical, Electrical), M.E / M.Tech (Structural, Construction Management), and recent fresh graduates looking for site exposure.'
    },
    {
      q: 'How does the application and selection process work?',
      a: 'Once you submit your application through the popup form, your credentials are submitted to FormBold and forwarded to aaraainfrastructure@gmail.com. Our engineering leadership reviews applications and contacts shortlisted candidates for a brief technical interaction.'
    },
    {
      q: 'What site locations are available for internship training?',
      a: 'Interns are deployed across our active construction project sites in Chennai, Sriperumbudur, Bengaluru, Davangere, Kudligi, Pune, and ongoing industrial development corridors.'
    },
    {
      q: 'Is safety equipment provided during site training?',
      a: 'Yes. AARAA operates under strict Zero-Incident safety protocols. All interns receive mandatory site safety induction, standard personal protective equipment (helmets, high-visibility safety vests, and safety glasses).'
    }
  ];

  return (
    <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '40px 20px', fontFamily: "'Montserrat', sans-serif" }}>
      {/* Hero Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #ed2f39 0%, #991b1b 100%)',
          color: '#fff',
          padding: '48px 36px',
          borderRadius: '24px',
          marginBottom: '40px',
          boxShadow: '0 20px 40px -15px rgba(237, 47, 57, 0.35)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <span
          style={{
            display: 'inline-block',
            background: 'rgba(255,255,255,0.2)',
            padding: '4px 14px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: '700',
            letterSpacing: '0.5px'
          }}
        >
          INTERNSHIP PROGRAM
        </span>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 38px)', fontWeight: '800', margin: '16px 0 12px', lineHeight: '1.2' }}>
          Construction & Engineering Internships
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: '17px', lineHeight: '1.6', maxWidth: '750px', margin: '0 0 28px' }}>
          Gain hands-on industry training on active EPC, PEB, commercial construction, and solar infrastructure project sites in Chennai, Bengaluru, and Pune.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => handleOpenModal('Civil Site Execution')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: '#ffffff',
              color: '#991b1b',
              padding: '14px 32px',
              borderRadius: '25px',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '15px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 6px 16px rgba(0, 0, 0, 0.15)',
              transition: 'transform 0.15s, box-shadow 0.15s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            Apply For Internship →
          </button>
          <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)', fontWeight: '500' }}>
            ⚡ Fast-track review via FormBold &bull; Applications open for 2026-2027 cohorts
          </span>
        </div>
      </div>

      {/* Program Quick Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '56px'
        }}
      >
        {[
          { label: 'Site Immersion', value: '500+ Hours', sub: 'Live ground execution' },
          { label: 'Cohort Durations', value: '1 to 6 Months', sub: 'Flexible academic terms' },
          { label: 'Technical Disciplines', value: '3 Specializations', sub: 'Site, QS & Solar EPC' },
          { label: 'Placement Path', value: 'PPO Pathway', sub: 'Full-time junior roles' }
        ].map((stat, i) => (
          <div
            key={i}
            style={{
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '20px 24px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
            }}
          >
            <div style={{ fontSize: '24px', fontWeight: '800', color: '#ed2f39', marginBottom: '4px' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>{stat.label}</div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Internship Tracks */}
      <section style={{ marginBottom: '60px' }}>
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 36px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', margin: '0 0 10px' }}>
            Available Internship Disciplines
          </h2>
          <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.5' }}>
            Choose your area of specialization. Each track provides structured site exposure and direct interaction with project engineers.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {tracks.map((track, i) => (
            <div
              key={i}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '18px',
                padding: '30px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
                transition: 'border-color 0.2s, box-shadow 0.2s'
              }}
            >
              <div>
                <h3 style={{ fontSize: '19px', fontWeight: '700', color: '#0f172a', margin: '0 0 10px' }}>
                  {track.title}
                </h3>
                <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.6', margin: '0 0 18px' }}>
                  {track.desc}
                </p>
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px' }}>
                    Key Competencies
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {track.skills.map((s, idx) => (
                      <span
                        key={idx}
                        style={{
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          color: '#334155',
                          fontSize: '11px',
                          padding: '3px 8px',
                          borderRadius: '6px'
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: '#ed2f39' }}>
                  {track.duration}
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenModal(track.title)}
                  style={{
                    background: '#fef2f2',
                    color: '#991b1b',
                    border: '1px solid #fecaca',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#ed2f39';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#fef2f2';
                    e.currentTarget.style.color = '#991b1b';
                  }}
                >
                  Apply for Track →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Program Highlights */}
      <section style={{ marginBottom: '60px', background: '#f8fafc', borderRadius: '24px', padding: '40px 32px' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 36px' }}>
          <h2 style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a', margin: '0 0 10px' }}>
            Why Intern at AARAA Infrastructure?
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.6' }}>
            We bridge the gap between theoretical textbook formulas and live on-site engineering execution.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          {highlights.map((h, i) => (
            <div
              key={i}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '24px 20px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
              }}
            >
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>{h.icon}</div>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: '0 0 8px' }}>
                {h.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.6', margin: 0 }}>
                {h.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section style={{ marginBottom: '60px' }}>
        <h2 style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a', marginBottom: '24px', textAlign: 'center' }}>
          Frequently Asked Questions
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
              }}
            >
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: '0 0 8px', lineHeight: '1.4' }}>
                {faq.q}
              </h3>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.6', margin: 0 }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Card */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          borderRadius: '20px',
          padding: '36px 32px',
          textAlign: 'center',
          boxShadow: '0 12px 30px rgba(0,0,0,0.15)'
        }}
      >
        <h3 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 10px' }}>
          Ready to Start Your Civil Engineering Journey?
        </h3>
        <p style={{ color: '#94a3b8', fontSize: '14px', maxWidth: '560px', margin: '0 auto 24px', lineHeight: '1.6' }}>
          Fill out the quick popup application. Your details are forwarded directly to our engineering leadership at{' '}
          <span style={{ color: '#ffffff', fontWeight: '600' }}>aaraainfrastructure@gmail.com</span> via FormBold.
        </p>
        <button
          type="button"
          onClick={() => handleOpenModal('Civil Site Execution')}
          style={{
            background: 'linear-gradient(135deg, #ed2f39 0%, #b91c1c 100%)',
            color: '#ffffff',
            border: 'none',
            padding: '14px 36px',
            borderRadius: '25px',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(237, 47, 57, 0.4)'
          }}
        >
          Open Internship Form →
        </button>
      </div>

      {/* The FormBold Popup Form Modal */}
      <InternshipModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialDiscipline={selectedDiscipline}
      />
    </div>
  );
}
