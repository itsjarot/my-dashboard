"use client";

import { useEffect, useRef } from "react";

export function usePolling(fn: () => () => void, intervalMs: number) {
  const saved = useRef(fn);

  useEffect(() => {
    saved.current = fn;
  });

  useEffect(() => {
    const cleanup = saved.current();
    const id = setInterval(() => saved.current(), intervalMs);
    return () => {
      cleanup();
      clearInterval(id);
    };
  }, [intervalMs]);
}
