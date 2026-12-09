"use client";

import { useEffect, useRef, useState } from "react";

interface UseStickyVerticalListOptions {
  enabled: boolean;
  visibleCount?: number;
}

/**
 * Shared vertical sticky scroll-driven list hook.
 * Dynamically sizes the viewport to fit the first `visibleCount` items,
 * pins the stage while vertical page scroll reveals overflow items,
 * and reports when the user reaches the end of the list.
 */
export function useStickyVerticalList({
  enabled,
  visibleCount = 4,
}: UseStickyVerticalListOptions) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const rail = railRef.current;

    if (!enabled || !track || !stage || !viewport || !rail) {
      setAtEnd(true);
      return;
    }

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v: number, a: number, b: number) =>
      Math.max(a, Math.min(b, v));

    let cur = 0;
    let target = 0;
    let maxShift = 0;
    let isVisible = true;
    let lastAtEnd = false;

    const measure = () => {
      if (window.innerWidth < 1024) {
        viewport.style.height = "";
        maxShift = 0;
        return;
      }

      const items = rail.children;
      if (items.length >= visibleCount) {
        const nth = items[visibleCount - 1] as HTMLElement;
        const targetH = nth.offsetTop + nth.offsetHeight + 10;
        viewport.style.height = `${targetH}px`;
      }

      const viewH = viewport.clientHeight;
      const railH = rail.scrollHeight;
      maxShift = Math.max(0, railH - viewH);
    };

    const updateTarget = () => {
      const max = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const p = clamp(-track.getBoundingClientRect().top / max, 0, 1);
      target = rm ? 0 : -p * maxShift;

      const nextAtEnd = p >= 0.94 || maxShift === 0;
      if (nextAtEnd !== lastAtEnd) {
        lastAtEnd = nextAtEnd;
        setAtEnd(nextAtEnd);
      }
    };

    const onResize = () => {
      measure();
      updateTarget();
      cur = target;
      rail.style.transform = `translate3d(0, ${cur.toFixed(1)}px, 0)`;
    };
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(track);

    measure();
    updateTarget();
    cur = target;
    rail.style.transform = `translate3d(0, ${cur.toFixed(1)}px, 0)`;

    let rafId = 0;
    const loop = () => {
      if (isVisible) {
        updateTarget();
        const d = target - cur;
        if (Math.abs(d) > 0.05) {
          cur += d * 0.14;
          rail.style.transform = `translate3d(0, ${cur.toFixed(1)}px, 0)`;
        }
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      viewport.style.height = "";
    };
  }, [enabled, visibleCount]);

  return {
    trackRef,
    stageRef,
    viewportRef,
    railRef,
    atEnd,
  };
}
