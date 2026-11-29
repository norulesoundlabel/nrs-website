/* Cloudflare Pages Function — GET /api/presave
   Legge la pagina pubblica Hypeddit (sempre lo stesso link, aggiornato a mano
   ad ogni uscita) e restituisce titolo + copertina in JSON. Cache 5 minuti. */
const SOURCE = "https://hypeddit.com/site-presave";
const IMG_HOST = "hypeddit-gates-prod.s3.amazonaws.com";

const HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "public, max-age=120, s-maxage=300, stale-while-revalidate=3600",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer"
};

const decode = s => String(s || "")
  .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).trim();

function meta(html, prop) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const t of tags) {
    const k = /(?:property|name)\s*=\s*["']([^"']+)["']/i.exec(t);
    if (!k || k[1].toLowerCase() !== prop) continue;
    const c = /content\s*=\s*"([^"]*)"|content\s*=\s*'([^']*)'/i.exec(t);
    if (c) return decode(c[1] ?? c[2]);
  }
  return "";
}

export function parse(html) {
  let title = meta(html, "og:title") || meta(html, "twitter:title");
  if (!title) { const m = /<title[^>]*>([^<]*)<\/title>/i.exec(html); title = m ? decode(m[1]) : ""; }
  title = title.replace(/\s+/g, " ").slice(0, 160);
  let track = title, artist = "";
  const i = title.lastIndexOf(" by ");
  if (i > 0) { track = title.slice(0, i).trim(); artist = title.slice(i + 4).trim(); }
  let cover = meta(html, "og:image");
  try { const u = new URL(cover); cover = u.protocol === "https:" && u.hostname === IMG_HOST ? u.href : ""; } catch { cover = ""; }
  return { ok: !!track, title, track, artist, cover, url: SOURCE };
}

export async function onRequestGet() {
  try {
    const r = await fetch(SOURCE, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; NRS-site/1.0; +https://norulesound.com)", "Accept": "text/html", "Accept-Language": "en" },
      redirect: "follow",
      cf: { cacheTtl: 300, cacheEverything: true }
    });
    if (!r.ok) throw new Error("upstream " + r.status);
    const html = (await r.text()).slice(0, 400000);
    const data = parse(html);
    if (!data.ok) throw new Error("no title");
    return new Response(JSON.stringify(data), { headers: HEADERS });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, url: SOURCE }), {
      status: 200, headers: { ...HEADERS, "Cache-Control": "public, max-age=30, s-maxage=60" }
    });
  }
}
