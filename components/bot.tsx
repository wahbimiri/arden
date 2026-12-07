"use client";

import { useEffect, useRef } from "react";

export function Bot({ story = false }: { story?: boolean }) {
  const face = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = face.current;
    if (!el) return;
    const pupils = el.querySelectorAll<HTMLElement>(".bot-pupil");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;

    const onMove = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      tx = (dx / dist) * Math.min(2.4, dist / 90);
      ty = (dy / dist) * Math.min(1.8, dist / 110);
    };

    const frame = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      pupils.forEach((pupil) => {
        pupil.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.style.transform = `translate(${x * 0.45}px, ${y * 0.45}px)`;
      raf = requestAnimationFrame(frame);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <span className={story ? "bot story-face" : "bot"} ref={face} aria-hidden="true">
      <span className="bot-eye">
        <span className="bot-pupil" />
      </span>
      <span className="bot-eye">
        <span className="bot-pupil" />
      </span>
      <span className="bot-mouth" />
    </span>
  );
}
