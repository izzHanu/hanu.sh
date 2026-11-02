import { NextRequest, NextResponse } from "next/server";

import { fetchXProfile, toHandle } from "@/lib/x-profile";

const CACHE_CONTROL = "public, max-age=60, s-maxage=300";

/**
 * The upstream proxy allows `*`, so the browser could call it directly — going
 * through here instead buys a shared 5-minute cache across every visitor, one
 * normalized shape, and one place where the field bounds live.
 */
export async function GET(request: NextRequest) {
  const handle = toHandle(request.nextUrl.searchParams.get("user") ?? "");

  if (!handle) {
    return NextResponse.json({ error: "invalid_handle" }, { status: 400 });
  }

  // Workers-only; absent under `next dev`, where every request goes upstream.
  const cache = (globalThis.caches as (CacheStorage & { default?: Cache }) | undefined)?.default;
  const key = new URL(`/api/x-profile?user=${handle}`, request.url).toString();

  const cached = await cache?.match(key);
  if (cached) {
    // Cache hits come back with max-age raised to the zone's Browser Cache TTL.
    const hit = new Response(cached.body, cached);
    hit.headers.set("Cache-Control", CACHE_CONTROL);
    return hit;
  }

  const profile = await fetchXProfile(handle);

  if (!profile) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const response = NextResponse.json(profile, {
    headers: { "Cache-Control": CACHE_CONTROL },
  });

  await cache?.put(key, response.clone());

  return response;
}
