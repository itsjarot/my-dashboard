import { NextRequest, NextResponse } from "next/server";
import Parser from "rss-parser";

const parser = new Parser({
  timeout: 10000,
  headers: {
    "User-Agent": "ApengDashboard/1.0",
  },
});

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");
  if (!url) {
    return NextResponse.json({ error: "Missing ?url=" }, { status: 400 });
  }

  try {
    const feed = await parser.parseURL(url);
    return NextResponse.json({
      title: feed.title || "",
      items: (feed.items || []).slice(0, 5).map((item) => ({
        title: item.title || "",
        link: item.link || "",
        pubDate: item.pubDate || item.isoDate || "",
        summary: item.contentSnippet?.replace(/\s+/g, " ").trim().slice(0, 120) || "",
      })),
    });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Gagal memuat feed" },
      { status: 502 }
    );
  }
}
