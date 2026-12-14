const REPO = "Kafi-1/Toffee-Auto-Update";
const BRANCH = "main";
const RAW = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/`;

const FILES = {
  "/": "index.json",
  "/index.json": "index.json",
  "/playlists.m3u": "playlists.m3u",
  "/toffee_playlist.m3u": "toffee_playlist.m3u",
  "/toffee_data.json": "toffee_data.json",
};

function response(body, status, type, extra = {}) {
  const headers = new Headers({
    "Content-Type": type,
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    "Cache-Control": "public, max-age=30, s-maxage=30",
    "X-Content-Type-Options": "nosniff",
    ...extra,
  });
  return new Response(body, { status, headers });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return response(null, 204, "text/plain; charset=utf-8");
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return response("Method Not Allowed", 405, "text/plain; charset=utf-8", { Allow: "GET, HEAD, OPTIONS" });
    }

    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (path === "/health") {
      return response(JSON.stringify({ ok: true, service: "Toffee Auto Update Worker", source: REPO }), 200, "application/json; charset=utf-8");
    }

    const file = FILES[path];
    if (!file) return response("Not Found", 404, "text/plain; charset=utf-8");

    const upstream = await fetch(RAW + file, {
      headers: { "Accept": file.endsWith(".m3u") ? "audio/x-mpegurl, text/plain" : "application/json, text/plain" },
      cf: { cacheTtl: 30, cacheEverything: true },
    });

    if (!upstream.ok) {
      return response("Playlist source is temporarily unavailable", 502, "text/plain; charset=utf-8");
    }

    const type = file.endsWith(".m3u")
      ? "application/vnd.apple.mpegurl; charset=utf-8"
      : "application/json; charset=utf-8";
    const body = request.method === "HEAD" ? null : await upstream.text();
    return response(body, 200, type, { "X-Source-File": file });
  },
};
