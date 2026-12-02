/* GET /api/img?u=<https url> — serve le immagini di terze parti (SoundCloud, Hypeddit) dal nostro dominio,
   così il browser dell'utente non contatta quei server prima del consenso (niente IP verso terzi). */
const ALLOW = new Set(["i1.sndcdn.com", "i2.sndcdn.com", "hypeddit-gates-prod.s3.amazonaws.com"]);
export async function onRequestGet({ request }) {
  const u = new URL(request.url).searchParams.get("u") || "";
  let t; try { t = new URL(u); } catch { return new Response("bad", { status: 400 }); }
  if (t.protocol !== "https:" || !ALLOW.has(t.hostname) || t.username || t.password) return new Response("forbidden", { status: 403 });
  const r = await fetch(t.href, { headers: { "User-Agent": "NRS-site/1.0", Accept: "image/*" }, cf: { cacheTtl: 86400, cacheEverything: true } });
  const ct = r.headers.get("content-type") || "";
  if (!r.ok || !/^image\/(jpeg|png|webp|gif|avif)/.test(ct)) return new Response("not found", { status: 404 });
  return new Response(r.body, { headers: { "Content-Type": ct, "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'", "Cross-Origin-Resource-Policy": "same-origin" } });
}
