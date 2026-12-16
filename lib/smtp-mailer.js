function escapeHtml(val) {
  if (val === undefined || val === null) return '';
  return String(val)
    .trim()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

export function buildBrandedEmailHtml({
  title,
  submissionId,
  timestamp,
  sections = [],
  metadata = null,
}) {
  const sectionsHtml = sections
    .filter((sec) => sec && sec.rows && sec.rows.length > 0)
    .map((sec) => {
      const rowsHtml = sec.rows
        .map(([label, value], idx) => {
          const bg = idx % 2 === 0 ? ' style="background-color:#f8fafc;"' : '';
          const displayVal = value ? String(value) : '—';
          return `<tr${bg}><td style="padding:8px 10px;border:1px solid #cbd5e1;font-weight:600;width:38%;color:#1e293b;">${escapeHtml(label)}</td><td style="padding:8px 10px;border:1px solid #cbd5e1;color:#0f172a;">${displayVal}</td></tr>`;
        })
        .join('');

      return `
        <h3 style="margin:18px 0 8px;color:#1e293b;font-size:15px;">${escapeHtml(sec.heading)}</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          ${rowsHtml}
        </table>
      `;
    })
    .join('');

  const metaHtml = metadata
    ? `
      <div style="margin-top:18px;padding:12px;background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;font-size:12px;color:#475569;">
        <strong>Submission Metadata:</strong> IP ${escapeHtml(metadata.visitor_ip || 'Unavailable')} (${escapeHtml(metadata.visitor_city || 'Unavailable')}, ${escapeHtml(metadata.visitor_state || 'Unavailable')}, ${escapeHtml(metadata.visitor_country || 'Unavailable')}) • ISP: ${escapeHtml(metadata.visitor_isp || 'Unavailable')} • Page: ${escapeHtml(metadata.submission_page_url || 'Unknown')}
      </div>
    `
    : '';

  return `
    <div style="font-family:Arial,sans-serif;max-width:680px;margin:0 auto;border:1px solid #e2e8f0;border-radius:8px;padding:24px;color:#0f172a;">
      <div style="border-bottom:3px solid #ed2f39;padding-bottom:12px;margin-bottom:20px;">
        <h2 style="margin:0;color:#0f172a;">${escapeHtml(title)}</h2>
        <p style="margin:6px 0 0;font-size:13px;color:#475569;">
          ${submissionId ? `<strong>Submission ID:</strong> ${escapeHtml(submissionId)} &nbsp;|&nbsp; ` : ''}<strong>Timestamp:</strong> ${escapeHtml(timestamp || new Date().toISOString())}
        </p>
      </div>
      ${sectionsHtml}
      ${metaHtml}
      <p style="margin-top:20px;font-size:12px;color:#64748b;text-align:center;border-top:1px solid #e2e8f0;padding-top:10px;">
        AARAA Infrastructure Pvt. Ltd. • Automated Website Notification
      </p>
    </div>
  `;
}

export async function sendSmtpEmail({ subject, replyTo, html, attachments = [] }) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = parseInt(process.env.SMTP_PORT || '465', 10);
  const smtpSecure = process.env.SMTP_SECURE !== 'false';
  const smtpTo = process.env.SMTP_TO || 'aaraainfrastructure@gmail.com';

  if (!smtpUser || !smtpPass) {
    throw new Error('Missing SMTP_USER or SMTP_PASS environment variables.');
  }

  const nodemailer = await import('nodemailer');
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: { user: smtpUser, pass: smtpPass },
  });

  await transporter.sendMail({
    from: `"AARAA Infrastructure" <${smtpUser}>`,
    replyTo: replyTo || undefined,
    to: smtpTo,
    subject,
    html,
    attachments,
  });

  return { to: smtpTo };
}
