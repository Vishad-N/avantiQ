const REQUIRED = ['name', 'email', 'company', 'role', 'area'];
const fail = (error, status) => Response.json({ error }, { status });

/* Confirms receipt only after the configured endpoint has accepted the request. */
export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return fail('The request could not be read.', 400);

  const data = {};
  for (const key of [...REQUIRED, 'description', 'page']) data[key] = String(body[key] ?? '').trim().slice(0, key === 'description' ? 1000 : 300);
  if (REQUIRED.some(k => !data[k])) return fail('Please complete the required fields.', 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return fail('Please enter a valid work email address.', 400);
  if (body.website) return fail('Your request could not be sent.', 400); // honeypot

  const url = process.env.DEMO_WEBHOOK_URL;
  if (!url) return fail('This form is not connected to a delivery service yet, so nothing was sent.', 503);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return fail('Your request could not be sent. Please try again.', 502);
  }
  return Response.json({ ok: true });
}
