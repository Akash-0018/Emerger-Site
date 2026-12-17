"use client";

import { useEffect, useRef, useState } from "react";

interface UseStickyHorizontalRailOptions {
  enabled: boolean;
  grabbingClassName: string;
}

/**
 * Shared scroll-driven + draggable horizontal rail hook.
 * Drives horizontal translation smoothly from vertical page scroll progress
 * while allowing pointer drag on the rail.
 */
export function useStickyHorizontalRail({
  enabled,
  grabbingClassName,
}: UseStickyHorizontalRailOptions) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLSpanElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const rail = railRef.current;
    const prog = progRef.current;

    if (!enabled || !track || !stage || !viewport || !rail) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v: number, a: number, b: number) =>
      Math.max(a, Math.min(b, v));

    let drag = 0;
    let cur = 0;
    let target = 0;
    let maxShift = 0;
    let isVisible = true;

    const measure = () => {
      const cs = getComputedStyle(viewport);
      const padX =
        (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      const viewW = viewport.clientWidth - padX;
      const railW = rail.scrollWidth;
      maxShift = Math.max(0, railW - viewW);
    };

    const updateTarget = () => {
      const max = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      const p = clamp((stickyTop - track.getBoundingClientRect().top) / max, 0, 1);
      const rawTarget = rm ? drag : -p * maxShift + drag;
      target = clamp(rawTarget, -maxShift, 0);
      drag = target - (rm ? 0 : -p * maxShift);
      const visualP = maxShift > 0 ? clamp(-target / maxShift, 0, 1) : p;
      if (prog) prog.style.width = `${(visualP * 100).toFixed(1)}%`;
    };

    let down = false;
    let lx = 0;

    const onDown = (e: PointerEvent) => {
      if (e.target instanceof Element && e.target.closest("button")) return;
      down = true;
      lx = e.clientX;
      setIsDragging(true);
      rail.classList.add(grabbingClassName);
      try {
        rail.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onMove = (e: PointerEvent) => {
      if (!down) return;
      drag += e.clientX - lx;
      lx = e.clientX;
    };

    const onUp = () => {
      down = false;
      setIsDragging(false);
      rail.classList.remove(grabbingClassName);
    };

    rail.addEventListener("pointerdown", onDown);
    rail.addEventListener("pointermove", onMove);
    rail.addEventListener("pointerup", onUp);
    rail.addEventListener("pointercancel", onUp);

    const onResize = () => {
      measure();
      updateTarget();
      cur = target;
      rail.style.transform = `translate3d(${cur.toFixed(1)}px, 0, 0)`;
    };
    window.addEventListener("resize", onResize);

    const ro = new ResizeObserver(() => {
      onResize();
    });
    ro.observe(viewport);
    ro.observe(rail);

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
    rail.style.transform = `translate3d(${cur.toFixed(1)}px, 0, 0)`;

    let rafId = 0;
    const loop = () => {
      if (isVisible) {
        updateTarget();
        const d = target - cur;
        if (Math.abs(d) > 0.05) {
          cur += d * 0.14;
          rail.style.transform = `translate3d(${cur.toFixed(1)}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("resize", onResize);
      rail.removeEventListener("pointerdown", onDown);
      rail.removeEventListener("pointermove", onMove);
      rail.removeEventListener("pointerup", onUp);
      rail.removeEventListener("pointercancel", onUp);
    };
  }, [enabled, grabbingClassName]);

  return {
    trackRef,
    stageRef,
    viewportRef,
    railRef,
    progRef,
    isDragging,
  };
}
