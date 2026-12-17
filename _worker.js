// Cloudflare Pages advanced-mode Worker: POST /api/apply -> Notion database; everything else = static files.
const DAYS = ["Mon - Speak at the table","Tue - Cook at the table","Wed - Discover the regions","Thu - Live the table","Fri - Travel around the table"];
const txt = (v, n = 1900) => [{ text: { content: String(v || "").slice(0, n) } }];
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/apply") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return json({ error: "method" }, 405);

    let d;
    try { d = await request.json(); } catch { return json({ error: "bad json" }, 400); }
    if (d.company) return json({ ok: true }); // honeypot: pretend success
    if (!d.name || !d.email || !d.title || !d.pitch || !d.video) return json({ error: "missing" }, 400);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return json({ error: "email" }, 400);
    for (const k of ["video", "site"]) if (d[k] && !/^https?:\/\//i.test(d[k])) return json({ error: k }, 400);

    const p = {
      "Full name": { title: txt(d.name, 200) },
      "Email": { email: d.email },
      "Session topic working title": { rich_text: txt(d.title) },
      "Talk pitch": { rich_text: txt(d.pitch) },
      "Sample of your work": { url: d.video },
      "Where in Italy": { rich_text: txt(d.italy) },
      "Anything else we should know": { rich_text: txt(d.more) },
      "I can record my own talk": { checkbox: !!d.c1 },
      "I will promote the summit": { checkbox: !!d.c2 },
      "I understand selection": { checkbox: !!d.c3 },
      "I agree to the privacy notice": { checkbox: !!d.c4 },
      "Application status": { select: { name: "Received" } },
    };
    if (d.site) p["Website or main channel"] = { url: d.site };
    if (d.size !== "" && d.size != null && !isNaN(+d.size)) p["Audience size"] = { number: +d.size };
    if (DAYS.includes(d.day)) p["Which day fits your talk"] = { select: { name: d.day } };

    const r = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.NOTION_TOKEN}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ parent: { database_id: env.NOTION_DATABASE_ID }, properties: p }),
    });
    if (!r.ok) return json({ error: "notion" }, 502);
    return json({ ok: true });
  },
};
