export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === "/api/flight") {
      const n = (u.searchParams.get("number") || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
      const d = u.searchParams.get("date") || "";
      // Only allow lookups inside your trip dates so nobody can burn your quota.
      if (!/^[A-Z0-9]{3,8}$/.test(n) || d < "2026-12-19" || d > "2026-12-28") return new Response("bad request", { status: 400 });
      if (!env.FLIGHT_API_KEY) return new Response("missing key", { status: 501 });
      const r = await fetch(`https://aerodatabox.p.rapidapi.com/flights/number/${n}/${d}`, {
        headers: { "x-rapidapi-key": env.FLIGHT_API_KEY, "x-rapidapi-host": "aerodatabox.p.rapidapi.com" },
        cf: { cacheTtl: 120, cacheEverything: true },
      });
      return new Response(r.body, { status: r.status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
    }
    return env.ASSETS.fetch(req);
  },
};
