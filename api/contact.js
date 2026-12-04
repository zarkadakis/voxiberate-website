// Vercel serverless function behind the contact form (contact-us.html).
// Emails each submission to CONTACT_TO (default info@voxiberate.com) through Resend,
// with Reply-To set to the person who filled in the form.
//
// Environment variables (set in Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY  required  API key from resend.com
//   CONTACT_TO      optional  where submissions go (default info@voxiberate.com)
//   CONTACT_FROM    optional  sender, e.g. "Voxiberate website <website@voxiberate.com>"
//                             (default "Voxiberate website <onboarding@resend.dev>")

const LIMITS = { firstName: 100, lastName: 100, email: 254, organization: 200, reason: 200, message: 5000 };
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const oneLine = s => s.replace(/[\r\n]+/g, ' ');

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

module.exports = async function handler(req, res) {
  const reply = (status, payload) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(payload));
  };

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(405, { ok: false, error: 'Method not allowed.' });
  }

  let body;
  try { body = await readBody(req); } catch (e) { return reply(400, { ok: false, error: 'Invalid request.' }); }

  // Honeypot: real visitors never see or fill the hidden "website" field.
  if (clean(body.website, 200)) return reply(200, { ok: true });

  const f = {};
  for (const k of Object.keys(LIMITS)) f[k] = clean(body[k], LIMITS[k]);

  if (!f.firstName || !f.lastName || !f.email || !f.message) {
    return reply(400, { ok: false, error: 'Please fill in your name, email and message.' });
  }
  if (!EMAIL_RE.test(f.email)) return reply(400, { ok: false, error: 'Please enter a valid email address.' });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('contact: RESEND_API_KEY is not set');
    return reply(500, { ok: false, error: 'The contact form is not available right now. Please email info@voxiberate.com.' });
  }
  const to = process.env.CONTACT_TO || 'info@voxiberate.com';
  // CONTACT_FORM is accepted as an alias because the variable was first created under that name.
  const from = process.env.CONTACT_FROM || process.env.CONTACT_FORM || 'Voxiberate website <onboarding@resend.dev>';

  const name = oneLine(`${f.firstName} ${f.lastName}`);
  const rows = [
    ['Name', name],
    ['Email', f.email],
    ['Organization', f.organization || '—'],
    ['Reaching out about', f.reason || '—'],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\nMessage:\n${f.message}\n`;
  const html =
    '<table cellpadding="4" style="font-family:sans-serif;font-size:14px">' +
    rows.map(([k, v]) => `<tr><td style="color:#6b6b7a">${esc(k)}</td><td>${esc(v)}</td></tr>`).join('') +
    '</table>' +
    `<p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${esc(f.message)}</p>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: f.email,
        subject: oneLine(`Website enquiry from ${name}${f.organization ? ` (${f.organization})` : ''}`).slice(0, 200),
        text,
        html,
      }),
    });
    if (!r.ok) {
      console.error('contact: Resend error', r.status, await r.text().catch(() => ''));
      return reply(502, { ok: false, error: 'Your message could not be sent. Please try again, or email info@voxiberate.com.' });
    }
  } catch (e) {
    console.error('contact: send failed', e);
    return reply(502, { ok: false, error: 'Your message could not be sent. Please try again, or email info@voxiberate.com.' });
  }

  return reply(200, { ok: true });
};
