"use client";

import { useState } from "react";
import { usePolling } from "@/lib/use-polling";

interface WeatherData {
  temp: string;
  feelsLike: string;
  humidity: string;
  wind: string;
  code: string;
  desc: string;
}

const ICON_MAP: Record<string, string> = {
  "113": "☀️",
  "116": "🌤️",
  "119": "☁️",
  "122": "☁️",
  "143": "🌫️",
  "176": "🌦️",
  "179": "🌨️",
  "182": "🌧️",
  "185": "🌧️",
  "200": "⛈️",
  "227": "🌨️",
  "230": "🌨️",
  "248": "🌫️",
  "260": "🌫️",
  "263": "🌦️",
  "266": "🌦️",
  "293": "🌦️",
  "296": "🌦️",
  "299": "🌧️",
  "302": "🌧️",
  "305": "🌧️",
  "308": "🌧️",
  "311": "🌧️",
  "314": "🌧️",
  "317": "🌧️",
  "320": "🌨️",
  "323": "🌨️",
  "326": "🌨️",
  "329": "❄️",
  "332": "❄️",
  "335": "❄️",
  "338": "❄️",
  "350": "🌧️",
  "353": "🌦️",
  "356": "🌧️",
  "359": "🌧️",
  "362": "🌧️",
  "365": "🌧️",
  "368": "🌨️",
  "371": "❄️",
  "374": "🌧️",
  "377": "🌧️",
  "386": "⛈️",
  "389": "⛈️",
  "392": "⛈️",
  "395": "❄️",
};

function icon(code: string): string {
  return ICON_MAP[code] || "🌤️";
}

function useWeather() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    let cancelled = false;

    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://wttr.in/Makassar?format=j1");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const c = json.current_condition?.[0];
        if (!c) throw new Error("Respon cuaca tidak valid");

        if (!cancelled) {
          setData({
            temp: c.temp_C ?? "—",
            feelsLike: c.FeelsLikeC ?? "—",
            humidity: c.humidity ?? "—",
            wind: c.windspeedKmph ?? "—",
            code: c.weatherCode ?? "116",
            desc: c.weatherDesc?.[0]?.value ?? "—",
          });
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Gagal memuat cuaca");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => { cancelled = true; };
  };

  usePolling(load, 10 * 60 * 1000);

  return { data, error, loading, retry: load };
}

export default function Weather() {
  const { data, error, loading, retry } = useWeather();

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/40 rounded-xl p-6">
      <h2 className="text-xs font-semibold text-blue-400 uppercase tracking-[0.15em] mb-4">
        Cuaca
      </h2>

      {loading && (
        <div className="animate-pulse space-y-3">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-gray-700/60 rounded-full" />
            <div className="space-y-2">
              <div className="h-7 w-16 bg-gray-700/60 rounded" />
              <div className="h-3 w-28 bg-gray-700/60 rounded" />
            </div>
          </div>
          <div className="h-3 w-36 bg-gray-700/60 rounded" />
        </div>
      )}

      {error && (
        <div className="text-center py-2">
          <p className="text-red-400/80 text-xs mb-2">{error}</p>
          <button
            onClick={retry}
            className="text-[11px] text-gray-500 hover:text-white transition-colors underline underline-offset-2"
          >
            Coba lagi
          </button>
        </div>
      )}

      {data && !loading && !error && (
        <div className="flex items-start gap-4">
          <span className="text-3xl leading-none">{icon(data.code)}</span>
          <div>
            <div className="flex items-baseline gap-0.5">
              <span className="text-3xl font-bold tracking-tight">
                {data.temp}°
              </span>
              <span className="text-[10px] text-gray-600 font-medium">C</span>
            </div>
            <p className="text-sm text-gray-300 mt-0.5 leading-tight">
              {data.desc}
            </p>
            <p className="text-[11px] text-gray-500 mt-2 tracking-wide">
              💧 {data.humidity}% &nbsp;·&nbsp; 💨 {data.wind} km/j
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
