// Fonction serverless Vercel — toute la validation est refaite côté serveur.
const MAX = { name: 100, email: 254, message: 2000 } as const;
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;
const WINDOW_MS = 10 * 60_000;
const MAX_HITS = 5;
// Rate limit « best effort » en mémoire (par instance). Pour une garantie forte : Upstash/Vercel KV ou Vercel WAF.
const hits = new Map<string, number[]>();

const json = (status: number, body: Record<string, unknown>): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const isLimited = (ip: string): boolean => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
};

const clean = (v: unknown, max: number, multiline: boolean): string => {
  if (typeof v !== 'string') return '';
  const re = multiline ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return v.replace(re, ' ').trim().slice(0, max);
};

export async function POST(request: Request): Promise<Response> {
  const allowed = process.env.ALLOWED_ORIGIN;
  if (!allowed || request.headers.get('origin') !== allowed) return json(403, { ok: false });
  if (!request.headers.get('content-type')?.startsWith('application/json')) return json(415, { ok: false });
  if (Number(request.headers.get('content-length') ?? 0) > 8_000) return json(413, { ok: false });

  const ip = (request.headers.get('x-forwarded-for') ?? 'unknown').split(',')[0]?.trim() ?? 'unknown';
  if (isLimited(ip)) return json(429, { ok: false });

  let raw: unknown;
  try { raw = JSON.parse(await request.text()); } catch { return json(400, { ok: false }); }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return json(400, { ok: false });
  const body = raw as Record<string, unknown>;

  if (typeof body.website === 'string' && body.website.length > 0) return json(200, { ok: true }); // honeypot : leurre les bots

  const name = clean(body.name, MAX.name, false);
  const email = clean(body.email, MAX.email, false);
  const message = clean(body.message, MAX.message, true);
  if (!name || !EMAIL_RE.test(email) || message.length < 10) return json(422, { ok: false });

  const token = clean(body.turnstileToken, 2048, false);
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) { console.error('contact: TURNSTILE_SECRET_KEY manquante'); return json(500, { ok: false }); }
  if (!token) return json(422, { ok: false });
  try {
    const v = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token, remoteip: ip }),
    });
    const result: unknown = await v.json();
    const verified = typeof result === 'object' && result !== null && 'success' in result && result.success === true;
    if (!verified) return json(403, { ok: false });
  } catch {
    console.error('contact: vérification Turnstile indisponible');
    return json(502, { ok: false });
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error('contact: configuration serveur incomplète');
    return json(500, { ok: false });
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: email,
        subject: 'Nouveau message depuis le portfolio',
        text: `Nom : ${name}\nEmail : ${email}\n\n${message}`, // texte brut : pas d'injection HTML
      }),
    });
    if (!res.ok) { console.error(`contact: fournisseur email status=${res.status}`); return json(502, { ok: false }); }
    return json(200, { ok: true });
  } catch {
    console.error('contact: erreur réseau fournisseur email'); // aucune donnée personnelle journalisée
    return json(502, { ok: false });
  }
}
