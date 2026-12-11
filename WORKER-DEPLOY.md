# Toffee HLS proxy

The repository's GitHub Pages files are static. They cannot fetch a fresh signed Toffee URL and return the upstream HLS manifest at request time. For native HLS playback at `/c/<channel>.m3u8`, deploy the Cloudflare Worker in `worker/index.js`.

## Deploy

1. Install Wrangler: `npm install -g wrangler`
2. Authenticate: `wrangler login`
3. From the repository root run: `wrangler deploy`
4. Test the generated `https://kafi-toffee-hls.<your-subdomain>.workers.dev/c/somoy-tv.m3u8` URL in NS Player.

The Worker reads the upstream M3U on every channel request, finds the current signed URL, fetches the real HLS manifest, and rewrites playlist/segment/key URLs through the proxy. It also serves `/playlists.m3u` and `/index.json`.

## Custom hostname

To make `https://coffe.kafi-tv.xyz.ci` use this Worker, that hostname must be attached to the Worker as a Cloudflare Custom Domain or route. This requires the parent zone `kafi-tv.xyz.ci` to be managed by Cloudflare. A GitHub Pages custom domain alone cannot run this proxy. Do not change DNS until Cloudflare confirms the zone is active and the Worker custom hostname is configured.
