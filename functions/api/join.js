/**
 * Cloudflare Pages Function: POST /api/join
 *
 * Configure one of these in Cloudflare Pages -> Settings -> Environment Variables:
 *   Option A (Resend email):
 *     - RESEND_API_KEY   = re_xxxxxxxxx
 *     - CONTACT_TO_EMAIL = sales@palm-consult.com  (optional, defaults to sales@palm-consult.com)
 *     - CONTACT_FROM_EMAIL = Palm Consult Website <noreply@palm-consult.com>
 *
 *   Option B (Webhook / Formspree / Make / Zapier):
 *     - FORM_WEBHOOK_URL = https://formspree.io/f/your_id  (or any JSON POST webhook)
 */

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
};

export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const {
      firstName = '',
      lastName = '',
      email = '',
      country = '',
      phone = '',
      jobTitle = '',
      website = '', // honeypot
    } = body || {};

    // Silent honeypot drop for bots
    if (website && String(website).trim() !== '') {
      return new Response(JSON.stringify({ ok: true, message: 'Thank you!' }), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }

    const cleanFirst = String(firstName).trim();
    const cleanLast = String(lastName).trim();
    const cleanEmail = String(email).trim();
    const cleanCountry = String(country).trim();
    const cleanPhone = String(phone).trim();
    const cleanJob = String(jobTitle).trim();

    if (!cleanFirst || !cleanLast) {
      return new Response(
        JSON.stringify({ ok: false, error: 'First Name and Last Name are required.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please enter a valid email address.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    const env = context.env || {};
    const toEmail = env.CONTACT_TO_EMAIL || 'sales@palm-consult.com';
    const fromEmail = env.CONTACT_FROM_EMAIL || 'Palm Consult Website <noreply@palm-consult.com>';

    const payload = {
      firstName: cleanFirst,
      lastName: cleanLast,
      fullName: `${cleanFirst} ${cleanLast}`,
      email: cleanEmail,
      country: cleanCountry,
      phone: cleanPhone,
      jobTitle: cleanJob,
      submittedAt: new Date().toISOString(),
      source: 'https://www.palm-consult.com/join',
    };

    // Option A: Forward via Resend
    if (env.RESEND_API_KEY) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: cleanEmail,
          subject: `New Palm Consult Inquiry: ${payload.fullName}`,
          text: [
            'New contact submission from palm-consult.com/join',
            '',
            `Name: ${payload.fullName}`,
            `Email: ${payload.email}`,
            `Phone: ${payload.phone || '—'} (${payload.country || '—'})`,
            `Job Title: ${payload.jobTitle || '—'}`,
            `Submitted: ${payload.submittedAt}`,
          ].join('\n'),
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error('Resend error:', errText);
        return new Response(
          JSON.stringify({ ok: false, error: 'Unable to send message right now. Please email sales@palm-consult.com directly.' }),
          { status: 502, headers: JSON_HEADERS }
        );
      }

      return new Response(JSON.stringify({ ok: true, message: 'Thank you!' }), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }

    // Option B: Forward via Formspree / Webhook
    if (env.FORM_WEBHOOK_URL) {
      const whRes = await fetch(env.FORM_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!whRes.ok) {
        console.error('Webhook error:', whRes.status);
        return new Response(
          JSON.stringify({ ok: false, error: 'Unable to submit form right now. Please try again later.' }),
          { status: 502, headers: JSON_HEADERS }
        );
      }

      return new Response(JSON.stringify({ ok: true, message: 'Thank you!' }), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }

    // Fallback when no env var is configured yet (logs to Cloudflare Function logs)
    console.log('Palm Consult form submission (configure RESEND_API_KEY or FORM_WEBHOOK_URL to deliver emails):', JSON.stringify(payload));
    return new Response(
      JSON.stringify({ ok: true, message: 'Thank you!' }),
      { status: 200, headers: JSON_HEADERS }
    );
  } catch (err) {
    console.error('Join function error:', err);
    return new Response(
      JSON.stringify({ ok: false, error: 'Unable to submit form. Please try again later.' }),
      { status: 500, headers: JSON_HEADERS }
    );
  }
}
