"use client";

import { CaretDown, Check, Globe } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { LANGS, type Lang } from "@/lib/copy";
import { useLanguage } from "@/lib/language";

const NAMES: Record<Lang, { short: string; full: string }> = {
  fr: { short: "FR", full: "Français" },
  en: { short: "EN", full: "English" },
  ar: { short: "عربي", full: "العربية" },
};

export function LanguageSwitch() {
  const { lang, copy, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (root.current && !root.current.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={copy.language}
        onClick={() => setOpen((value) => !value)}
        className="flex h-9 items-center gap-2 rounded-full border border-line bg-card px-3.5 text-sm text-ink transition-colors hover:border-muted"
      >
        <Globe size={16} weight="regular" aria-hidden="true" className="text-muted" />
        <span>{NAMES[lang].short}</span>
        <CaretDown
          size={12}
          weight="bold"
          aria-hidden="true"
          className={`text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? (
        <div
          role="menu"
          aria-label={copy.language}
          className="menu absolute end-0 top-full z-50 mt-2 min-w-[10.5rem] rounded-2xl border border-line bg-card p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]"
        >
          {LANGS.map((id) => (
            <button
              key={id}
              type="button"
              role="menuitemradio"
              aria-checked={lang === id}
              onClick={() => {
                setLang(id);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-start text-sm transition-colors hover:bg-band ${
                lang === id ? "font-medium text-ink" : "text-muted"
              }`}
            >
              <span className="w-8 text-xs text-muted">{NAMES[id].short}</span>
              <span>{NAMES[id].full}</span>
              {lang === id ? (
                <Check size={14} weight="bold" aria-hidden="true" className="ms-auto text-blue" />
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
