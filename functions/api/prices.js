// Stores prices in Cloudflare KV (binding: PRICES, secrets: ADMIN_NAME, ADMIN_PASSWORD)
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
});
const allowed = ({ request, env }) =>
  Boolean(env.ADMIN_NAME && env.ADMIN_PASSWORD) &&
  request.headers.get('x-name') === encodeURIComponent(env.ADMIN_NAME) && request.headers.get('x-password') === encodeURIComponent(env.ADMIN_PASSWORD);

export async function onRequestGet({ env }) {
  return json(await env.PRICES.get('prices', 'json') || {});
}
export async function onRequestPost(context) {
  return allowed(context) ? json({ ok: true }) : json({ error: 'Wrong name or password' }, 401);
}
export async function onRequestPut(context) {
  if (!allowed(context)) return json({ error: 'Wrong name or password' }, 401);
  const text = await context.request.text();
  if (text.length > 5000000) return json({ error: 'Too large' }, 413);
  try { JSON.parse(text); } catch { return json({ error: 'Bad data' }, 400); }
  await context.env.PRICES.put('prices', text);
  return json({ ok: true });
}
