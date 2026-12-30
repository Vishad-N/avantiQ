/* Demo request endpoint. Confirms receipt only after delivery has been accepted.
   With BREVO_API_KEY set, Brevo sends the enquiry to the team and an acknowledgment to the visitor.
   Without it, the enquiry is posted to DEMO_WEBHOOK_URL. Settings live in the host's environment variables. */
const FIELDS = ['name', 'email', 'company', 'country', 'process', 'source'];

const reply = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const fail = (error, status) => reply({ error }, status);

/* it becomes the Reply-To header, so only a single plain address passes */
const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;
const oneLine = value => value.replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, ' ');

/* the API base can be moved to a stand-in on this machine for testing, never to another host */
const brevoBase = () => {
  const local = process.env.BREVO_API_BASE;
  return /^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(local ?? '') ? local : 'https://api.brevo.com';
};

const post = (url, headers, body) => fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
  body: JSON.stringify(body),
  redirect: 'manual',
  signal: AbortSignal.timeout(10000),
});

/* DEMO_FROM_EMAIL is "address" or "Name <address>" */
const sender = () => {
  const from = process.env.DEMO_FROM_EMAIL.trim();
  const named = from.match(/^(.*?)\s*<([^<>]+)>$/);
  return named ? { name: named[1] || 'AvantiQ', email: named[2] } : { name: 'AvantiQ', email: from };
};
const recipients = () => (process.env.DEMO_TO_EMAIL || 'info@soothsayeranalytics.com,eric@soothsayeranalytics.com')
  .split(',').map(email => email.trim()).filter(Boolean);

async function brevo(message) {
  const res = await post(`${brevoBase()}/v3/smtp/email`, { 'api-key': process.env.BREVO_API_KEY }, { sender: sender(), ...message });
  const result = await res.json().catch(() => ({}));
  if (!res.ok || !result.messageId) throw new Error(`brevo ${res.status} ${result.code ?? ''}: ${result.message ?? 'no message id'}`);
}

/* the acknowledgment goes to an address anyone can type, so only something that looks like a name is repeated in it */
const greeting = name => (/^[\p{L}\p{M}' .-]{1,60}$/u.test(name) && !/\.\p{L}{2}/u.test(name) ? `Hi ${name},` : 'Hi,');

async function sendEmail(data) {
  const line = key => oneLine(data[key]) || 'Not provided';
  /* indented, so that typed line breaks cannot pass for another field */
  const process_ = data.process.split(/\r\n|[\r\n\u2028\u2029]/).join('\n    ') || 'Not provided';
  const team = recipients();
  await brevo({
    to: team.map(email => ({ email })),
    replyTo: { email: data.email },
    subject: `New AvantiQ demo request: ${oneLine(data.company)}, ${oneLine(data.name)}`,
    textContent: [
      `Name: ${line('name')}`,
      `Work email: ${data.email}`,
      `Company: ${line('company')}`,
      `Country or region: ${line('country')}`,
      `Process they want to improve: ${process_}`,
      `Source (page and section): ${line('source')}`,
      `Submitted (UTC): ${data.submittedAt}`,
      `Submitted (US Eastern): ${data.submittedEastern}`,
    ].join('\n'),
  });
  /* the team has the enquiry by now: a failed acknowledgment is logged, not reported as a failed request */
  try {
    await brevo({
      to: [{ email: data.email }],
      replyTo: { email: team[0] },
      subject: 'Your AvantiQ demo request',
      textContent: [
        greeting(data.name),
        'Thank you for your interest in AvantiQ. We will contact you to arrange a demonstration.',
        'Best regards,',
        'Gaurav Agrawal, Chief Executive Officer, gaurav@soothsayeranalytics.com',
        'Eric Christopher, AI Strategy and Growth Lead, eric@soothsayeranalytics.com',
        'AvantiQ, developed by Soothsayer Analytics | AvantiQ.ai',
      ].join('\n'),
    });
  } catch (e) {
    console.error('Demo acknowledgment not sent:', e.message);
  }
}

async function sendWebhook(data) {
  const res = await post(process.env.DEMO_WEBHOOK_URL, {}, { ...data, process: data.process || 'Not provided' });
  if (!res.ok) throw new Error(`webhook ${res.status}`);
}

export async function POST(request) {
  let body = null;
  try {
    const text = await request.text();
    if (text.length <= 20000) body = JSON.parse(text);
  } catch {}
  if (!body || typeof body !== 'object') return fail('The request could not be read.', 400);

  const data = Object.fromEntries(FIELDS.map(key => {
    const value = typeof body[key] === 'string' ? body[key].trim() : '';
    return [key, value.slice(0, key === 'process' ? 1000 : 300)];
  }));
  if (!data.name || !data.email || !data.company) return fail('Please complete the required fields.', 400);
  if (!EMAIL.test(data.email)) return fail('Please enter a valid work email address.', 400);
  if (body.website) return fail('Your request could not be sent.', 400); // honeypot

  const { BREVO_API_KEY, DEMO_FROM_EMAIL, DEMO_WEBHOOK_URL } = process.env;
  const send = BREVO_API_KEY ? DEMO_FROM_EMAIL && sendEmail : DEMO_WEBHOOK_URL && sendWebhook;
  if (!send) {
    if (BREVO_API_KEY) console.error('Demo request not delivered: DEMO_FROM_EMAIL is not set');
    return fail('This form is not connected to a delivery service yet, so nothing was sent.', 503);
  }

  const now = new Date();
  const submittedEastern = `${now.toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' })} Eastern Time`;
  try {
    await send({ ...data, submittedAt: now.toISOString(), submittedEastern });
  } catch (e) {
    console.error('Demo request not delivered:', e.message);
    return fail('Your request could not be sent. Please try again.', 502);
  }
  return reply({ ok: true });
}
