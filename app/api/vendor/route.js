import crypto from 'node:crypto';
import { getClientIp, checkRateLimit, validateUploadedFile } from '@/lib/security-validation';
import { getIpGeolocation } from '@/lib/geolocation';

const FORMBOLD_URL = 'https://formbold.com/s/oYAAv';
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

function generateVendorSubmissionId() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const suffix = String(crypto.randomInt(100, 1000));
  return `AAVN${year}${month}${day}-${suffix}`;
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
      fields.contact_person || fields.contactPerson || fields.name || fields.signatory_name || ''
    );
    const email = sanitizeString(fields.email || '');
    const phone = sanitizeString(fields.phone || fields.mobile || fields.signatory_contact || '');
    const category = sanitizeString(
      fields.vendor_category || fields.vendorCategory || fields.category || 'General Vendor'
    );
    const cityState = sanitizeString(fields.city_state || fields.cityState || fields.location || '');
    const gst = sanitizeString(fields.gst || fields.gst_number || fields.gstNumber || '');
    const pan = sanitizeString(fields.pan || fields.pan_number || fields.panNumber || '');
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

    const submissionId = generateVendorSubmissionId();
    const timestamp = new Date().toISOString();
    const geo = await getIpGeolocation(ipAddress);

    const submissionMetadata = {
      visitor_ip: geo.visitor_ip || ipAddress,
      visitor_country: geo.visitor_country || 'Unavailable',
      visitor_country_code: geo.visitor_country_code || 'Unavailable',
      visitor_state: geo.visitor_state || 'Unavailable',
      visitor_city: geo.visitor_city || 'Unavailable',
      visitor_postal_code: geo.visitor_postal_code || 'Unavailable',
      visitor_latitude: geo.visitor_latitude || 'Unavailable',
      visitor_longitude: geo.visitor_longitude || 'Unavailable',
      visitor_isp: geo.visitor_isp || 'Unavailable',
      visitor_asn: geo.visitor_asn || 'Unavailable',
      visitor_timezone: geo.visitor_timezone || 'Unavailable',
      submission_timestamp: timestamp,
      submission_page_url: sanitizeUrl(
        fields.submission_page_url || fields.sourceUrl || fields._pageUrl || 'Unknown'
      ),
      submission_page_title: sanitizeString(
        fields.submission_page_title || fields.pageTitle || 'AARAA Infrastructure — Vendor Registration'
      ),
      submission_referrer: sanitizeUrl(fields.submission_referrer || fields.referrer || 'Direct / Unknown'),
      form_type: 'vendor',
      submission_id: submissionId,
    };

    const fbFormData = new FormData();
    fbFormData.append('subject', `AARAA Vendor Registration — ${company} (${category}) — [${submissionId}]`);
    fbFormData.append('_subject', `AARAA Vendor Registration — ${company} (${category}) — [${submissionId}]`);
    fbFormData.append('submission_id', submissionId);
    fbFormData.append('form_type', 'Vendor Registration');
    fbFormData.append('company_name', company);
    fbFormData.append('contact_person', contactPerson);
    fbFormData.append('name', contactPerson);
    fbFormData.append('_name', contactPerson);
    fbFormData.append('email', email);
    fbFormData.append('_replyto', email);
    fbFormData.append('phone', phone);
    fbFormData.append('vendor_category', category);
    if (cityState) fbFormData.append('city_state', cityState);
    if (gst) fbFormData.append('gst_number', gst);
    if (pan) fbFormData.append('pan_number', pan);
    if (services) {
      fbFormData.append('services_provided', services);
      fbFormData.append('message', services);
      fbFormData.append('_message', services);
    }

    for (const [metaKey, metaVal] of Object.entries(submissionMetadata)) {
      if (!fbFormData.has(metaKey) && metaVal !== undefined && metaVal !== null) {
        fbFormData.append(metaKey, String(metaVal));
      }
    }

    for (const [k, v] of Object.entries(fields)) {
      if (typeof v === 'string' && v.trim() !== '' && !fbFormData.has(k) && !k.startsWith('_')) {
        fbFormData.append(k, v.trim());
      }
    }

    for (const up of uploads) {
      const blob = new Blob([up.buffer], { type: up.mimetype || 'application/octet-stream' });
      fbFormData.append(up.fieldname, blob, up.originalname);
    }

    const fbResponse = await fetch(FORMBOLD_URL, {
      method: 'POST',
      body: fbFormData,
      headers: { Accept: 'application/json' },
    });

    if (!fbResponse.ok) {
      console.error(`[FormBold Error] Vendor ${submissionId} rejected with status ${fbResponse.status}`);
      return Response.json(
        {
          success: false,
          message: 'Unable to deliver your vendor registration at this moment. Please try again shortly.',
        },
        { status: 502 }
      );
    }

    console.log(`[FormBold Success] Vendor Registration ${submissionId} accepted.`);
    return Response.json({
      success: true,
      submission_id: submissionId,
      message: 'Vendor registration submitted successfully. Our procurement team will review and reach out.',
    });
  } catch (err) {
    console.error('Error in /api/vendor route handler:', err.message);
    return Response.json(
      { success: false, message: 'Failed to process vendor registration.' },
      { status: 500 }
    );
  }
}
