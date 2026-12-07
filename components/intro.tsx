"use client";

import { useEffect, useState } from "react";
import { Story } from "@/components/story";
import { useLanguage } from "@/lib/language";

export function useGate() {
  const [play, setPlay] = useState(false);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-no-intro")) {
      setPlay(true);
      setGone(true);
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const enter = () => {
    try {
      sessionStorage.setItem("arden-intro", "1");
    } catch {
      /* private mode */
    }
    document.body.style.overflow = "";
    setPlay(true);
    setOut(true);
    window.setTimeout(() => setGone(true), 520);
  };

  return { play, out, gone, enter };
}

export function Intro({ out, enter }: { out: boolean; enter: () => void }) {
  const { copy } = useLanguage();

  return (
    <div className={out ? "intro is-out" : "intro"} role="dialog" aria-modal="true" aria-label={copy.intro[0]}>
      <Story
        bad={copy.storyBad}
        good={copy.storyGood}
        miss={copy.storyMiss}
        book={copy.storyBook}
        desk={copy.desk}
        online={copy.online}
      />
      <button
        type="button"
        className="intro-go mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-blue px-8 text-base font-medium text-white hover:bg-blue-press"
        onClick={enter}
      >
        {copy.open}
      </button>
    </div>
  );
}
