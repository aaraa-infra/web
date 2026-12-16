import crypto from 'node:crypto';
import { getClientIp, checkRateLimit, validateUploadedFile } from '@/lib/security-validation';
import { getIpGeolocation } from '@/lib/geolocation';

const MAX_COMBINED_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB total to stay under Vercel 4.5 MB limit

function sanitizeString(str) {
  if (typeof str !== 'string') return str;
  return str
    .trim()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

function sanitizeUrl(url) {
  if (typeof url !== 'string') return 'Unknown';
  const trimmed = url.trim();
  if (!trimmed) return 'Unknown';
  return trimmed.replace(/[<>"'\r\n]/g, '');
}

function isValidPhone(phone) {
  if (!phone) return false;
  const clean = phone.replace(/[-+ ]/g, '').slice(-10);
  return /^[6789]\d{9}$/.test(clean);
}

function isValidEmail(email) {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidGst(gst) {
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gst);
}

function isValidPan(pan) {
  return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan);
}

function isValidIfsc(ifsc) {
  return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc);
}

function generateVendorSubmissionId() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const suffix = String(crypto.randomInt(100, 1000));
  return `AAVN${year}${month}${day}-${suffix}`;
}

function row(label, value, shaded = false) {
  const bg = shaded ? ' style="background-color:#f8fafc;"' : '';
  return `<tr${bg}><td style="padding:8px 10px;border:1px solid #cbd5e1;font-weight:600;width:38%;color:#1e293b;">${label}</td><td style="padding:8px 10px;border:1px solid #cbd5e1;color:#0f172a;">${value || '—'}</td></tr>`;
}

export async function POST(request) {
  try {
    const ipAddress = getClientIp(request);

    const rateLimit = await checkRateLimit(ipAddress, 'vendor', 5, 10 * 60 * 1000);
    if (!rateLimit.allowed) {
      return Response.json(
        {
          success: false,
          message: `Too many vendor applications. Please try again in ${rateLimit.retryAfter} seconds.`,
        },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfter) } }
      );
    }

    const contentType = request.headers.get('content-type') || '';
    let fields = {};
    const uploads = [];

    if (contentType.includes('application/json')) {
      fields = await request.json();
    } else if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      for (const [key, value] of formData.entries()) {
        if (value instanceof File) {
          if (value.name && value.size > 0) {
            const buffer = Buffer.from(await value.arrayBuffer());
            uploads.push({
              fieldname: key,
              originalname: value.name,
              mimetype: value.type,
              size: value.size,
              buffer,
            });
          }
        } else {
          fields[key] = value;
        }
      }
    }

    if (
      (fields._honeypot && fields._honeypot.trim() !== '') ||
      (fields.company_website_hp && fields.company_website_hp.trim() !== '')
    ) {
      return Response.json({ success: false, message: 'Spam detected.' }, { status: 400 });
    }

    const company = sanitizeString(fields.company || fields.company_name || fields.companyName || '');
    const contactPerson = sanitizeString(
      fields.contact_person || fields.contactPerson || fields.name || ''
    );
    const email = sanitizeString(fields.email || '');
    const phone = sanitizeString(fields.phone || fields.mobile || '');
    const address = sanitizeString(fields.address || '');
    const gst = sanitizeString(fields.gst || fields.gst_number || fields.gstNumber || '').toUpperCase();
    const pan = sanitizeString(fields.pan || fields.pan_number || fields.panNumber || '').toUpperCase();
    const cin = sanitizeString(fields.cin || '');
    const msme = sanitizeString(fields.msme || '');
    const bankAccount = sanitizeString(fields.bankAccount || fields.bank_account || '');
    const ifsc = sanitizeString(fields.ifsc || '').toUpperCase();
    const bankName = sanitizeString(fields.bankName || fields.bank_name || '');
    const bankBranch = sanitizeString(fields.bankBranch || fields.bank_branch || '');
    const signatoryName = sanitizeString(fields.signatoryName || fields.signatory_name || '');
    const signatoryDesignation = sanitizeString(
      fields.signatoryDesignation || fields.signatory_designation || ''
    );
    const signatoryContact = sanitizeString(
      fields.signatoryContact || fields.signatory_contact || ''
    );
    const category = sanitizeString(
      fields.vendor_category || fields.vendorCategory || fields.category || 'General Vendor'
    );
    const services = sanitizeString(fields.services || fields.productDetails || fields.message || '');

    if (!company || !contactPerson || !phone || !email) {
      return Response.json(
        { success: false, message: 'Company Name, Contact Person, Phone, and Email are required.' },
        { status: 400 }
      );
    }
    if (!isValidPhone(phone)) {
      return Response.json(
        { success: false, message: 'Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }
    if (!isValidEmail(email)) {
      return Response.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }
    if (gst && !isValidGst(gst)) {
      return Response.json(
        { success: false, message: 'Please enter a valid 15-character GSTIN.' },
        { status: 400 }
      );
    }
    if (pan && !isValidPan(pan)) {
      return Response.json(
        { success: false, message: 'Please enter a valid 10-character PAN.' },
        { status: 400 }
      );
    }
    if (ifsc && !isValidIfsc(ifsc)) {
      return Response.json(
        { success: false, message: 'Please enter a valid 11-character IFSC code.' },
        { status: 400 }
      );
    }

    let totalUploadBytes = 0;
    for (const up of uploads) {
      const check = validateUploadedFile(up);
      if (!check.valid) {
        return Response.json(
          { success: false, message: check.message },
          { status: check.status || 400 }
        );
      }
      totalUploadBytes += up.size;
    }

    if (totalUploadBytes > MAX_COMBINED_UPLOAD_BYTES) {
      return Response.json(
        {
          success: false,
          message: 'Combined size of all uploaded documents must not exceed 4 MB.',
        },
        { status: 413 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = parseInt(process.env.SMTP_PORT || '465', 10);
    const smtpSecure = process.env.SMTP_SECURE !== 'false';
    const smtpTo = process.env.SMTP_TO || 'aaraainfrastructure@gmail.com';

    if (!smtpUser || !smtpPass) {
      console.error('[SMTP Config Error] Missing SMTP_USER or SMTP_PASS for /api/vendor.');
      return Response.json(
        {
          success: false,
          message: 'Email service is temporarily unavailable. Please try again later.',
        },
        { status: 500 }
      );
    }

    const submissionId = generateVendorSubmissionId();
    const timestamp = new Date().toISOString();
    const geo = await getIpGeolocation(ipAddress);

    const submissionMetadata = {
      visitor_ip: geo.visitor_ip || ipAddress,
      visitor_country: geo.visitor_country || 'Unavailable',
      visitor_state: geo.visitor_state || 'Unavailable',
      visitor_city: geo.visitor_city || 'Unavailable',
      visitor_isp: geo.visitor_isp || 'Unavailable',
      submission_page_url: sanitizeUrl(
        fields.submission_page_url || fields.sourceUrl || fields._pageUrl || 'Unknown'
      ),
    };

    const htmlBody = `
      <div style="font-family:Arial,sans-serif;max-width:680px;margin:0 auto;border:1px solid #e2e8f0;border-radius:8px;padding:24px;color:#0f172a;">
        <div style="border-bottom:3px solid #dc2626;padding-bottom:12px;margin-bottom:20px;">
          <h2 style="margin:0;color:#0f172a;">New Vendor Registration — AARAA Infrastructure</h2>
          <p style="margin:6px 0 0;font-size:13px;color:#475569;">
            <strong>Submission ID:</strong> ${submissionId} &nbsp;|&nbsp; <strong>Timestamp:</strong> ${timestamp}
          </p>
        </div>

        <h3 style="margin:18px 0 8px;color:#1e293b;font-size:15px;">A. Registration Information</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          ${row('Vendor Submission ID', submissionId, true)}
          ${row('Company Name', company)}
          ${row('Contact Person', contactPerson, true)}
          ${row('Email Address', `<a href="mailto:${email}">${email}</a>`)}
          ${row('Phone Number', `<a href="tel:${phone}">${phone}</a>`, true)}
          ${row('Registered Office Address', address)}
        </table>

        <h3 style="margin:18px 0 8px;color:#1e293b;font-size:15px;">B. Statutory &amp; Tax Details</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          ${row('GST Number', gst, true)}
          ${row('PAN Number', pan)}
          ${row('CIN', cin, true)}
          ${row('MSME / Udyam Number', msme)}
        </table>

        <h3 style="margin:18px 0 8px;color:#1e293b;font-size:15px;">C. Banking Details</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          ${row('Bank Account Number', bankAccount, true)}
          ${row('IFSC Code', ifsc)}
          ${row('Bank Name', bankName, true)}
          ${row('Bank Branch', bankBranch)}
        </table>

        <h3 style="margin:18px 0 8px;color:#1e293b;font-size:15px;">D. Authorised Signatory</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          ${row('Signatory Name', signatoryName, true)}
          ${row('Designation', signatoryDesignation)}
          ${row('Contact Number', signatoryContact, true)}
        </table>

        <h3 style="margin:18px 0 8px;color:#1e293b;font-size:15px;">E. Business Information</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          ${row('Vendor Category', category, true)}
          ${row('Products / Services Offered', services)}
          ${row('Attached Documents', uploads.length > 0 ? uploads.map((u) => sanitizeString(u.originalname)).join(', ') : 'None', true)}
        </table>

        <div style="margin-top:18px;padding:12px;background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;font-size:12px;color:#475569;">
          <strong>Submission Metadata:</strong> IP ${submissionMetadata.visitor_ip} (${submissionMetadata.visitor_city}, ${submissionMetadata.visitor_state}, ${submissionMetadata.visitor_country}) • ISP: ${submissionMetadata.visitor_isp} • Page: ${submissionMetadata.submission_page_url}
        </div>
      </div>
    `;

    const nodemailer = await import('nodemailer');
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: { user: smtpUser, pass: smtpPass },
    });

    const attachments = uploads.map((up) => ({
      filename: up.originalname,
      content: up.buffer,
      contentType: up.mimetype || undefined,
    }));

    await transporter.sendMail({
      from: `"AARAA Infrastructure" <${smtpUser}>`,
      replyTo: email,
      to: smtpTo,
      subject: `New Vendor Registration | AARAA | ${submissionId} | ${company}`,
      html: htmlBody,
      attachments,
    });

    console.log(`[SMTP Success] Vendor Registration ${submissionId} sent to ${smtpTo} (${attachments.length} attachments).`);
    return Response.json({
      success: true,
      submission_id: submissionId,
      message: 'Vendor registration submitted successfully. Our procurement team will review and reach out.',
    });
  } catch (err) {
    console.error('Error in /api/vendor route handler:', err.message);
    return Response.json(
      {
        success: false,
        message: 'Unable to deliver your vendor registration at this moment. Please try again shortly.',
      },
      { status: 502 }
    );
  }
}
