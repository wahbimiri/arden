"use client";

import { useMemo } from "react";
import { Bot } from "@/components/bot";
import type { Lang } from "@/lib/copy";

const TOPS = ["18%", "46%", "68%", "30%", "56%"] as const;

const BOOKS: Record<Lang, { time: string; label: string }[]> = {
  fr: [
    { time: "09:30", label: "Détartrage" },
    { time: "11:00", label: "Contrôle" },
    { time: "14:15", label: "Urgence" },
    { time: "16:00", label: "Couronne" },
    { time: "17:30", label: "Bilan" },
  ],
  en: [
    { time: "9:30", label: "Cleaning" },
    { time: "11:00", label: "Check-up" },
    { time: "2:15", label: "Urgent" },
    { time: "4:00", label: "Crown" },
    { time: "5:30", label: "Visit" },
  ],
  ar: [
    { time: "09:30", label: "تنظيف" },
    { time: "11:00", label: "فحص" },
    { time: "14:15", label: "طارئ" },
    { time: "16:00", label: "تاج" },
    { time: "17:30", label: "زيارة" },
  ],
};

export function CalendarProof({ lang }: { lang: Lang }) {
  const { days, month } = useMemo(() => {
    const now = new Date();
    const list = Array.from({ length: 5 }, (_, i) => {
      const day = new Date(now);
      day.setDate(day.getDate() + i + 1);
      return {
        name: new Intl.DateTimeFormat(lang, { weekday: "short" }).format(day),
        full: `${new Intl.DateTimeFormat(lang, { weekday: "long" }).format(day)} ${new Intl.DateTimeFormat(lang, { day: "numeric" }).format(day)}`,
        num: new Intl.DateTimeFormat(lang, { day: "numeric" }).format(day),
        key: day.toDateString(),
      };
    });
    const anchor = new Date(now);
    anchor.setDate(anchor.getDate() + 1);
    return {
      days: list,
      month: new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" }).format(anchor),
    };
  }, [lang]);

  const books = BOOKS[lang];

  return (
    <div className="relative rounded-2xl border border-line bg-card p-4 md:p-6">
      <p className="text-sm text-muted">{month}</p>
      <ul className="relative mt-3 md:hidden">
        <span className="cal-bot cal-bot-list" aria-hidden="true">
          <Bot />
        </span>
        {days.map((day, index) => {
          const book = books[index];
          return (
            <li
              key={day.key}
              className="flex items-center justify-between gap-4 border-t border-line py-3.5 first:border-t-0"
            >
              <div className="min-w-0">
                <p className="text-sm capitalize text-muted">{day.full}</p>
                <p className={`slot slot-${index + 1} mt-0.5 text-lg font-medium leading-tight`}>{book.label}</p>
              </div>
              <p className={`slot slot-${index + 1} shrink-0 text-lg font-semibold tabular-nums text-blue`}>
                {book.time}
              </p>
            </li>
          );
        })}
      </ul>
      <div className="relative mt-4 hidden grid-cols-5 md:grid">
        {days.map((day, index) => {
          const book = books[index];
          return (
            <div key={day.key} className="border-s border-line ps-3 first:border-s-0 first:ps-0">
              <p className="text-xs text-muted">{day.name}</p>
              <p className="mt-1 text-lg">{day.num}</p>
              <div className="relative mt-3 h-64 border-t border-line">
                <span className="absolute inset-x-0 top-1/3 border-t border-line/60" aria-hidden="true" />
                <span className="absolute inset-x-0 top-2/3 border-t border-line/60" aria-hidden="true" />
                <div
                  className={`slot slot-${index + 1} absolute inset-x-0 rounded-md border border-blue/50 bg-blue/15 px-1.5 py-1.5`}
                  style={{ top: TOPS[index] }}
                >
                  <p className="text-xs font-semibold leading-none text-blue">{book.time}</p>
                  <p className="mt-1 text-xs leading-none text-blue/80">{book.label}</p>
                </div>
              </div>
            </div>
          );
        })}
        <span className="cal-bot cal-bot-week" aria-hidden="true">
          <Bot />
        </span>
      </div>
    </div>
  );
}
