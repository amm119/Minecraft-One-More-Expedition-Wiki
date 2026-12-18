// GET /api/snapshot
// Serves the latest full stats snapshot from R2 (latest.json.gz, written by
// POST /api/archive every 5 minutes) so the existing stats page can keep
// consuming the exact same JSON shape it used to load from
// data/server_stats_snapshot.json in the repo — no page rewrite needed, and
// the snapshot file can leave the repo (and the repo can go private).
//
// The stored bytes are gzip; they are returned as-is with
// content-encoding: gzip, so browsers decompress transparently and
// fetch(...).json() works unchanged. ~311 KB on the wire instead of 2.44 MB.
//
// Cached at the edge for 5 minutes (the snapshot cadence) via the Cache API,
// so repeat views do not invoke the Function or read R2.
//
// Binding: SNAPSHOT_R2 (R2 bucket, private).

export async function onRequestGet({ request, env, waitUntil }) {
  if (!env.SNAPSHOT_R2) {
    return new Response(JSON.stringify({ ok: false, error: "R2 binding SNAPSHOT_R2 not configured" }), {
      status: 500,
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
    });
  }

  const cache = caches.default;
  const cacheKey = new Request(new URL("/api/snapshot", request.url), { method: "GET" });
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  const object = await env.SNAPSHOT_R2.get("latest.json.gz");
  if (!object) {
    // Nothing archived yet (before the first push). The stats page falls
    // back to the repo JSON file while this returns 503.
    return new Response(JSON.stringify({ ok: false, error: "no snapshot yet" }), {
      status: 503,
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
    });
  }

  const response = new Response(object.body, {
    // Without encodeBody:"manual" the Workers runtime strips the
    // content-encoding header and browsers receive raw gzip bytes.
    encodeBody: "manual",
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-encoding": "gzip",
      "cache-control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
      ...(object.httpEtag ? { etag: object.httpEtag } : {}),
    },
  });
  waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}
