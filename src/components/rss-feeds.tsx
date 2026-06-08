"use client";

import { useState } from "react";
import { usePolling } from "@/lib/use-polling";

type Item = {
  title: string;
  link: string;
  pubDate: string;
  summary: string;
};

type FeedData = {
  title: string;
  items: Item[];
};

const FEEDS = [
  { id: "cnbc",     url: "https://www.cnbcindonesia.com/rss",              label: "CNBC Indonesia" },
  { id: "detikfin", url: "https://finance.detik.com/rss",                   label: "Detik Finance" },
  { id: "antara",   url: "https://en.antaranews.com/rss/news.xml",         label: "ANTARA News" },
  { id: "antarams", url: "https://makassar.antaranews.com/rss/terkini.xml", label: "ANTARA Makassar" },
  { id: "bbc",      url: "https://feeds.bbci.co.uk/news/world/rss.xml",    label: "BBC World News" },
  { id: "hn",       url: "https://news.ycombinator.com/rss",               label: "Hacker News" },
  { id: "verge",    url: "https://www.theverge.com/rss/index.xml",         label: "The Verge" },
];

function relativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return "baru saja";
  if (min < 60) return `${min} menit lalu`;
  const hour = Math.floor(diff / 3600000);
  if (hour < 24) return `${hour} jam lalu`;
  const day = Math.floor(diff / 86400000);
  if (day < 7) return `${day} hari lalu`;
  return new Date(dateStr).toLocaleDateString("id-ID", { day: "numeric", month: "short" });
}

function useFeeds() {
  const [data, setData] = useState<Record<string, FeedData | null>>({});
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const load = () => {
    let cancelled = false;

    async function fetchAll() {
      setLoading(true);
      const results = await Promise.allSettled(
        FEEDS.map((f) =>
          fetch(`/api/rss?url=${encodeURIComponent(f.url)}`).then(async (r) => {
            if (!r.ok) {
              const body = await r.json().catch(() => null);
              throw new Error(body?.error || `HTTP ${r.status}`);
            }
            return r.json();
          })
        )
      );

      if (cancelled) return;

      const newData: Record<string, FeedData | null> = {};
      const newErrors: Record<string, string | null> = {};

      results.forEach((r, i) => {
        const id = FEEDS[i].id;
        if (r.status === "fulfilled") {
          newData[id] = { title: r.value.title, items: r.value.items };
        } else {
          newErrors[id] = r.reason?.message || "Gagal memuat";
        }
      });

      setData(newData);
      setErrors(newErrors);
      setLastUpdated(new Date());
      setLoading(false);
    }

    fetchAll();
    return () => {
      cancelled = true;
    };
  };

  usePolling(load, 15 * 60 * 1000);

  return { data, errors, loading, lastUpdated, retry: load };
}

export default function RssFeeds() {
  const { data, errors, loading, lastUpdated, retry } = useFeeds();

  return (
    <div className="col-span-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700/40 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h2 className="text-xs font-semibold text-amber-400 uppercase tracking-[0.15em]">
            RSS Feeds
          </h2>
          {lastUpdated && !loading && (
            <span className="text-[10px] text-gray-600">
              {lastUpdated.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
            </span>
          )}
        </div>
        {!loading && (
          <button
            onClick={retry}
            className="text-[10px] text-gray-600 hover:text-white transition-colors"
          >
            Refresh
          </button>
        )}
      </div>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEEDS.map((f) => (
            <div key={f.id} className="animate-pulse bg-gray-900/50 rounded-xl p-4 border border-gray-700/50 min-h-[230px] flex flex-col">
              <div className="h-4 w-28 bg-gray-700/60 rounded mb-4" />
              <div className="flex-1 space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="space-y-1">
                    <div className="h-3 w-full bg-gray-700/40 rounded" />
                    <div className="h-3 w-3/4 bg-gray-700/30 rounded" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEEDS.map((f) => (
            <div key={f.id} className="bg-gray-900/50 rounded-xl p-4 border border-gray-700/50 min-h-[230px] flex flex-col">
              <h3 className="text-sm font-medium text-gray-300 mb-3 truncate">
                {data[f.id]?.title || f.label}
              </h3>

              {errors[f.id] && (
                <p className="text-xs text-red-400/70 mb-1">{errors[f.id]}</p>
              )}

              {data[f.id] && (
                <ul className="space-y-3 flex-1">
                  {data[f.id]!.items.map((item, i) => (
                    <li key={`${item.link}-${i}`}>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gray-400 hover:text-white transition-colors leading-snug block line-clamp-2"
                      >
                        {item.title}
                      </a>
                      {item.summary && (
                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2 leading-relaxed">
                          {item.summary}
                        </p>
                      )}
                      <p className="text-[10px] text-gray-600 mt-0.5">
                        {relativeTime(item.pubDate)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}

              {!data[f.id] && !errors[f.id] && (
                <p className="text-xs text-gray-600">Belum ada artikel</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
