"use client";
import { useState, useEffect, useRef, useCallback, createContext } from "react";
import type { RefObject } from "react";
import { useDeckLocale } from "@/components/pitch-deck";
import { SECTION_IDS, contentMap, ContentType } from "./constants";
import en from "./locale/en.json";
export const PageNavCtx = createContext<(idx: number) => void>(() => {});
export const ActiveSlideCtx = createContext<number>(0);
export function useContent(): ContentType { const { deckLocale } = useDeckLocale(); return (contentMap as Record<string, ContentType>)[deckLocale] ?? en; }
export function usePageNav(rootRef: RefObject<HTMLElement | null>) {
  const [activeIdx, setActiveIdx] = useState(0); const [exitingIdx, setExitingIdx] = useState<number | null>(null); const [direction, setDirection] = useState<1 | -1 | 0>(0);
  const active = useRef(0); const locked = useRef(false); const timer = useRef<ReturnType<typeof setTimeout> | null>(null); const exit = useRef<ReturnType<typeof setTimeout> | null>(null);
  const goTo = useCallback((idx: number) => { const next = Math.max(0, Math.min(SECTION_IDS.length - 1, idx)); if (next === active.current || locked.current) return; const dir = next > active.current ? 1 : -1; setExitingIdx(active.current); setDirection(dir); active.current = next; setActiveIdx(next); locked.current = true; if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => { locked.current = false; }, 850); if (exit.current) clearTimeout(exit.current); exit.current = setTimeout(() => setExitingIdx(null), 800); }, []);
  useEffect(() => { const root = rootRef.current; if (!root) return; let acc = 0; const wheel = (e: WheelEvent) => { const sc = (e.target as HTMLElement)?.closest?.("[data-scrollable]") as HTMLElement | null; if (sc) { const top = sc.scrollTop <= 1; const bottom = sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 1; if ((e.deltaY > 0 && !bottom) || (e.deltaY < 0 && !top)) { acc = 0; return; } } e.preventDefault(); if (locked.current) return; acc += e.deltaY; if (Math.abs(acc) < 50) return; const dir = acc > 0 ? 1 : -1; acc = 0; goTo(active.current + dir); }; const key = (e: KeyboardEvent) => { if (["ArrowDown", "PageDown"].includes(e.key)) { e.preventDefault(); goTo(active.current + 1); } if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); goTo(active.current - 1); } if (e.key === "Home") goTo(0); if (e.key === "End") goTo(SECTION_IDS.length - 1); }; root.addEventListener("wheel", wheel, { passive: false }); root.addEventListener("keydown", key); return () => { root.removeEventListener("wheel", wheel); root.removeEventListener("keydown", key); }; }, [rootRef, goTo]);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let y = 0;
    let t = 0;
    let atTop = true;
    let atBottom = true;
    const start = (e: TouchEvent) => {
      y = e.touches[0].clientY;
      t = Date.now();
      const sc = (e.target as HTMLElement)?.closest?.("[data-scrollable]") as HTMLElement | null;
      atTop = !sc || sc.scrollTop <= 1;
      atBottom = !sc || sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 1;
    };
    const end = (e: TouchEvent) => {
      const dy = e.changedTouches[0].clientY - y;
      if ((dy < 0 && !atBottom) || (dy > 0 && !atTop)) return;
      if (Date.now() - t < 650 && Math.abs(dy) > 50) goTo(active.current + (dy < 0 ? 1 : -1));
    };
    root.addEventListener("touchstart", start, { passive: true });
    root.addEventListener("touchend", end, { passive: true });
    return () => { root.removeEventListener("touchstart", start); root.removeEventListener("touchend", end); };
  }, [rootRef, goTo]);
  return { activeIdx, exitingIdx, direction, goTo };
}
