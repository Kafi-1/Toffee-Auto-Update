const FILES = {
  "/": { key: "index.json", type: "application/json; charset=utf-8" },
  "/index.json": { key: "index.json", type: "application/json; charset=utf-8" },
  "/channels.json": { key: "index.json", type: "application/json; charset=utf-8" },
  "/playlists.m3u": { key: "playlists.m3u", type: "application/vnd.apple.mpegurl; charset=utf-8" },
  "/health": { health: true, type: "application/json; charset=utf-8" },
};

function reply(body, status, type, extra = {}) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": type,
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "X-Content-Type-Options": "nosniff",
      ...extra,
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return reply(null, 204, "text/plain; charset=utf-8");
    if (request.method !== "GET" && request.method !== "HEAD") {
      return reply("Method Not Allowed", 405, "text/plain; charset=utf-8", { Allow: "GET, HEAD, OPTIONS" });
    }

    let path = url.pathname;
    while (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
    const route = FILES[path || "/"];
    if (!route) return reply("Not Found", 404, "text/plain; charset=utf-8");

    if (route.health) {
      return reply(JSON.stringify({
        ok: true,
        service: "Toffee Auto Update Worker",
        storage: "Cloudflare Workers KV",
      }), 200, route.type);
    }

    if (!env.TOFFEE_DATA) {
      return reply("TOFFEE_DATA KV binding is missing", 503, "text/plain; charset=utf-8");
    }

    const value = await env.TOFFEE_DATA.get(route.key);
    if (value === null) return reply("Playlist data not published yet", 404, "text/plain; charset=utf-8");

    return reply(request.method === "HEAD" ? null : value, 200, route.type, {
      "X-Storage": "Cloudflare-KV",
      "X-Data-Key": route.key,
    });
  },
};
