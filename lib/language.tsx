"use client";

import { createContext, useContext, useLayoutEffect, useSyncExternalStore } from "react";
import { copy, type Copy, type Lang } from "./copy";

const KEY = "hermess-lang";
const EVENT = "hermess-lang";

type LanguageContextValue = {
  lang: Lang;
  copy: Copy;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLang(value: string | null): value is Lang {
  return value === "fr" || value === "en" || value === "ar";
}

function readLang(): Lang {
  const stored = localStorage.getItem(KEY);
  if (isLang(stored)) return stored;
  const nav = (navigator.language || "").toLowerCase();
  if (nav.startsWith("ar")) return "ar";
  if (nav.startsWith("en")) return "en";
  return "fr";
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function apply(lang: Lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "fr");

  useLayoutEffect(() => {
    apply(lang);
    if (lang === readLang()) document.documentElement.removeAttribute("data-boot");
  }, [lang]);

  function setLang(next: Lang) {
    localStorage.setItem(KEY, next);
    apply(next);
    window.dispatchEvent(new Event(EVENT));
  }

  return (
    <LanguageContext.Provider value={{ lang, copy: copy[lang], setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage outside provider");
  return value;
}
