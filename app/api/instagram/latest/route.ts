import { NextResponse } from "next/server";

export const revalidate = 3600; // ISR 1h

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;
  const pinnedRaw = process.env.PINNED_POST_IDS || "";
  const pinnedIds = pinnedRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (!token || !userId) {
    return NextResponse.json(
      {
        error: "Instagram not configured",
        hint: "Set INSTAGRAM_ACCESS_TOKEN and INSTAGRAM_USER_ID in .env.local. See FeaturedPost.tsx comments.",
      },
      { status: 503 }
    );
  }

  try {
    const url = `https://graph.facebook.com/v19.0/${userId}/media?fields=id,caption,media_url,media_type,permalink,timestamp,thumbnail_url&limit=12&access_token=${encodeURIComponent(token)}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    const json = await res.json();

    if (!res.ok) {
      return NextResponse.json({ error: "Instagram API error", details: json }, { status: 502 });
    }

    const items: Array<{
      id: string;
      caption?: string;
      media_url?: string;
      media_type?: string;
      permalink?: string;
      timestamp?: string;
      thumbnail_url?: string;
    }> = json.data || [];

    const filtered = items.filter((it) => !pinnedIds.includes(it.id));
    const latest = filtered[0] || items[0];

    if (!latest) {
      return NextResponse.json({ error: "No Instagram media found" }, { status: 404 });
    }

    // Normalize image: for VIDEO use thumbnail_url
    const image = latest.media_type === "VIDEO" ? latest.thumbnail_url || latest.media_url : latest.media_url;

    return NextResponse.json({
      id: latest.id,
      caption: latest.caption || "",
      media_url: image || "",
      permalink: latest.permalink || `https://www.instagram.com/p/${latest.id}/`,
      timestamp: latest.timestamp || null,
      handle: "kundalini_aura",
      profileUrl: "https://www.instagram.com/kundalini_aura/",
    });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: "Unexpected Instagram fetch error", details: msg }, { status: 500 });
  }
}
