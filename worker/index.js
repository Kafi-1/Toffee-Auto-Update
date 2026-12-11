const SOURCE_PLAYLIST = "https://raw.githubusercontent.com/sm-monirulislam/Toffee-Auto-Update/main/toffee_playlist.m3u";
const PUBLIC_REPO = "https://raw.githubusercontent.com/Kafi-1/Toffee-Auto-Update/main";

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "channel";
}
function cors(headers = {}) {
  const h = new Headers(headers);
  h.set("Access-Control-Allow-Origin", "*");
  h.set("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
  h.set("Access-Control-Allow-Headers", "Range, Content-Type, Origin, Accept");
  h.set("Access-Control-Expose-Headers", "Content-Length, Content-Range, Accept-Ranges");
  return h;
}
async function getChannels() {
  const response = await fetch(SOURCE_PLAYLIST, { headers: { "Cache-Control": "no-cache" } });
  if (!response.ok) throw new Error("Unable to load the upstream Toffee playlist: " + response.status);
  const text = await response.text();
  if (!text.startsWith("#EXTM3U")) throw new Error("Invalid upstream M3U playlist");
  const channels = [];
  const used = new Set();
  let pending = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith("#EXTINF:")) {
      const match = line.match(/,([^,]+)$/);
      const name = match ? match[1].trim() : "Unknown Channel";
      const group = (line.match(/group-title="([^"]*)"/) || [,""])[1];
      const logo = (line.match(/tvg-logo="([^"]*)"/) || [,""])[1];
      pending = { name, group, logo };
    } else if (pending && /^https?:\/\//i.test(line)) {
      const base = slugify(pending.name);
      let id = base, n = 2;
      while (used.has(id)) id = base + "-" + n++;
      used.add(id);
      channels.push({ ...pending, id, url: line });
      pending = null;
    }
  }
  return channels;
}
function allowed(url) {
  const host = new URL(url).hostname.toLowerCase();
  return host === "toffeelive.com" || host.endsWith(".toffeelive.com");
}
function proxyUrl(origin, target) {
  return origin + "/__proxy?url=" + encodeURIComponent(target);
}
function rewriteManifest(body, baseUrl, origin) {
  const base = new URL(baseUrl);
  const inheritToken = base.searchParams.get("edge-cache-token");
  const resolve = (value) => {
    let target;
    try { target = new URL(value, base); } catch { return value; }
    if (!target.search && inheritToken) target.searchParams.set("edge-cache-token", inheritToken);
    return proxyUrl(origin, target.toString());
  };
  return body.split(/\r?\n/).map((line) => {
    const trimmed = line.trim();
    if (!trimmed) return line;
    if (trimmed.startsWith("#")) {
      return line.replace(/URI="([^"]+)"/g, (_, uri) => 'URI="' + resolve(uri) + '"');
    }
    return resolve(trimmed);
  }).join("\n");
}
async function proxy(request, target, origin) {
  const url = new URL(target);
  if (!allowed(url.toString())) return new Response("Upstream host is not allowed", { status: 403 });
  const headers = new Headers();
  const range = request.headers.get("Range");
  if (range) headers.set("Range", range);
  headers.set("User-Agent", "Mozilla/5.0");
  const upstream = await fetch(url.toString(), { method: request.method === "HEAD" ? "HEAD" : "GET", headers, redirect: "follow" });
  const type = upstream.headers.get("Content-Type") || "";
  const looksPlaylist = type.includes("mpegurl") || url.pathname.toLowerCase().endsWith(".m3u8");
  if (looksPlaylist && request.method !== "HEAD") {
    const body = rewriteManifest(await upstream.text(), upstream.url || url.toString(), origin);
    return new Response(body, { status: upstream.status, headers: cors({
      "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8",
      "Cache-Control": "no-store",
    }) });
  }
  return new Response(upstream.body, { status: upstream.status, headers: cors({
    "Content-Type": type || "application/octet-stream",
    "Cache-Control": "no-store",
    "Accept-Ranges": upstream.headers.get("Accept-Ranges") || "bytes",
    ...(upstream.headers.get("Content-Length") ? { "Content-Length": upstream.headers.get("Content-Length") } : {}),
    ...(upstream.headers.get("Content-Range") ? { "Content-Range": upstream.headers.get("Content-Range") } : {}),
  }) });
}
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: cors() });
    if (!["GET", "HEAD"].includes(request.method)) return new Response("Method not allowed", { status: 405 });

    try {
      if (url.pathname === "/__proxy") {
        const target = url.searchParams.get("url");
        if (!target) return new Response("Missing url", { status: 400 });
        return await proxy(request, target, url.origin);
      }

      if (url.pathname.startsWith("/c/") && url.pathname.endsWith(".m3u8")) {
        const id = decodeURIComponent(url.pathname.slice(3, -5));
        const channels = await getChannels();
        const channel = channels.find((item) => item.id === id);
        if (!channel) return new Response("Channel not found", { status: 404 });
        return await proxy(request, channel.url, url.origin);
      }

      if (url.pathname === "/playlists.m3u" || url.pathname === "/index.json") {
        const target = PUBLIC_REPO + url.pathname;
        const response = await fetch(target, { headers: { "Cache-Control": "no-cache" } });
        return new Response(response.body, { status: response.status, headers: cors({
          "Content-Type": url.pathname.endsWith(".json") ? "application/json; charset=utf-8" : "audio/x-mpegurl; charset=utf-8",
          "Cache-Control": "no-store",
        }) });
      }

      if (url.pathname === "/" ) {
        return new Response("Toffee HLS proxy is running. Use /playlists.m3u or /c/<channel>.m3u8", {
          headers: cors({ "Content-Type": "text/plain; charset=utf-8" })
        });
      }
      return new Response("Not found", { status: 404, headers: cors() });
    } catch (error) {
      return new Response("Proxy error: " + (error?.message || "unknown error"), {
        status: 502, headers: cors({ "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" })
      });
    }
  }
};
