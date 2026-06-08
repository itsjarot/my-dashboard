"use client";

import { useState, useEffect } from "react";

export default function DataTime() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) {
    return (
      <div className="col-span-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700/40 rounded-xl p-8">
        <div className="text-center text-6xl md:text-7xl font-mono font-bold tracking-widest tabular-nums text-white">
          <span className="opacity-0">88:88</span>
          <span className="text-3xl md:text-4xl align-middle opacity-0 ml-2">88</span>
        </div>
        <p className="text-center mt-3 text-xs text-gray-500 uppercase tracking-[0.25em]">
          <span className="opacity-0">Memuat...</span>
        </p>
      </div>
    );
  }

  const hh = time.getHours().toString().padStart(2, "0");
  const mm = time.getMinutes().toString().padStart(2, "0");
  const ss = time.getSeconds().toString().padStart(2, "0");
  const colonOn = time.getSeconds() % 2 === 0;

  const dateStr = time.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="col-span-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700/40 rounded-xl p-8">
      <div className="text-center text-6xl md:text-7xl font-mono font-bold tracking-widest tabular-nums text-white">
        {hh}
        <span
          className={`transition-opacity duration-200 ${
            colonOn ? "opacity-100" : "opacity-20"
          }`}
        >
          :
        </span>
        {mm}
        <span className="text-3xl md:text-4xl align-middle opacity-50 ml-2">
          {ss}
        </span>
      </div>
      <p className="text-center mt-3 text-xs text-gray-500 uppercase tracking-[0.25em]">
        {dateStr}
      </p>
    </div>
  );
}
