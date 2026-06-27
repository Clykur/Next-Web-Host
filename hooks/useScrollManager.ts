"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const KEY_PREFIX = "Clykur Manufacturing_scroll_";
const DEBOUNCE_MS = 100;

function storageKey(path: string) {
  return KEY_PREFIX + encodeURIComponent(path);
}

function saveY(path: string, y: number) {
  try {
    sessionStorage.setItem(storageKey(path), String(Math.round(y)));
  } catch {}
}

function loadY(path: string): number {
  try {
    const v = sessionStorage.getItem(storageKey(path));
    return v ? parseInt(v, 10) : 0;
  } catch {
    return 0;
  }
}

function jumpTo(y: number) {
  requestAnimationFrame(() =>
    requestAnimationFrame(() =>
      window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior })
    )
  );
}

export function useScrollManager() {
  const location = usePathname();
  const prevLocation = useRef<string | null>(null);
  const isPopState = useRef(false);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      isPopState.current = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(
        () => saveY(location, window.scrollY),
        DEBOUNCE_MS
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [location]);

  useEffect(() => {
    if (prevLocation.current === null) {
      const saved = loadY(location);
      if (saved > 0) jumpTo(saved);
    } else if (isPopState.current) {
      jumpTo(loadY(location));
      isPopState.current = false;
    } else {
      jumpTo(0);
    }
    prevLocation.current = location;
  }, [location]);
}
