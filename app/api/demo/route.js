/* Demo request endpoint. Confirms receipt only after the webhook has accepted it.
   Set DEMO_WEBHOOK_URL in the host's environment variables. */
const FIELDS = ['name', 'email', 'company', 'role', 'area', 'description', 'page'];

const reply = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const fail = (error, status) => reply({ error }, status);

export async function POST(request) {
  let body = null;
  try {
    const text = await request.text();
    if (text.length <= 20000) body = JSON.parse(text);
  } catch {}
  if (!body || typeof body !== 'object') return fail('The request could not be read.', 400);

  const data = Object.fromEntries(FIELDS.map(key => {
    const value = typeof body[key] === 'string' ? body[key].trim() : '';
    return [key, value.slice(0, key === 'description' ? 1000 : 300)];
  }));
  if (!data.name || !data.email || !data.company) return fail('Please complete the required fields.', 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return fail('Please enter a valid work email address.', 400);
  if (body.website) return fail('Your request could not be sent.', 400); // honeypot

  const url = process.env.DEMO_WEBHOOK_URL;
  if (!url) return fail('This form is not connected to a delivery service yet, so nothing was sent.', 503);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString() }),
      redirect: 'manual',
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
  } catch (e) {
    console.error('Demo request not delivered:', e.message);
    return fail('Your request could not be sent. Please try again.', 502);
  }
  return reply({ ok: true });
}
