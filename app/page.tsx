"use client";

import dynamic from "next/dynamic";
import {
  CalendarCheck,
  ChatsCircle,
  Eye,
  ForkKnife,
  IdentificationBadge,
  Question,
  Scissors,
  Storefront,
  Stethoscope,
  Translate,
  WhatsappLogo,
  Wrench,
} from "@phosphor-icons/react";
import BlurText from "@/components/bits/BlurText";
import Magnet from "@/components/bits/Magnet";
import { ConversationDemo } from "@/components/conversation-demo";
import { GroupPanel } from "@/components/group-panel";
import { LanguageSwitch } from "@/components/language-switch";
import { ToolMarks } from "@/components/marks";
import { Drift, Item, Reveal, Stagger } from "@/components/reveal";
import { Bot } from "@/components/bot";
import { Intro, useGate } from "@/components/intro";
import { brand } from "@/lib/copy";
import { useLanguage } from "@/lib/language";
import { buildWaLink } from "@/lib/whatsapp";

const CalendarProof = dynamic(
  () => import("@/components/calendar-proof").then((m) => m.CalendarProof),
  { ssr: false },
);

const STEP_ICONS = [WhatsappLogo, ChatsCircle, CalendarCheck] as const;
const RULE_ICONS = [IdentificationBadge, Eye, Question, CalendarCheck, Translate] as const;
const TYPE_ICONS = [Scissors, Stethoscope, Wrench, ForkKnife, Storefront] as const;

function sentences(text: string) {
  const cut = text.indexOf(". ");
  if (cut === -1) return [text];
  return [text.slice(0, cut + 1), text.slice(cut + 2)];
}

function TrialLink({ label, dock = false }: { label: string; dock?: boolean }) {
  const signup = process.env.NEXT_PUBLIC_SIGNUP_URL;
  const classes = `trial-btn relative inline-flex w-full items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-blue px-6 font-medium text-white transition-colors hover:bg-blue-press active:translate-y-px sm:w-auto ${
    dock ? "min-h-11 text-[15px]" : "min-h-12 text-base"
  }`;
  const link = signup ? (
    <a className={classes} href={signup}>
      {label}
    </a>
  ) : (
    <a
      className={classes}
      href="#trial"
      onClick={(event) => {
        event.preventDefault();
        document.getElementById("trial")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {label}
    </a>
  );
  return (
    <Magnet padding={90} magnetStrength={5} wrapperClassName="w-full sm:w-auto">
      {link}
    </Magnet>
  );
}

export default function Home() {
  const { lang, copy } = useLanguage();
  const { play, out, gone, enter } = useGate();
  const teamHref = buildWaLink(process.env.NEXT_PUBLIC_TEAM_WHATSAPP, copy.teamOpener);

  return (
    <>
      {gone ? null : <Intro out={out} enter={enter} />}
      <header className="enter enter-nav sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue">
              <span className="h-2 w-2 rounded-full bg-white" />
            </span>
            <p className="text-base font-semibold tracking-[-0.02em]">{brand}</p>
          </div>
          <LanguageSwitch />
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-ai.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-paper via-paper/88 to-paper/35 rtl:bg-gradient-to-l md:from-paper/90 md:via-paper/55 md:to-paper/20"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-paper"
          />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 pb-16 pt-6 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-20 lg:pt-16">
            <div className="lg:col-start-1 lg:row-start-1">
              <Bot />
              <h1 className="text-[1.35rem] font-semibold leading-[1.22] tracking-[-0.03em] sm:text-4xl lg:text-[clamp(2.25rem,4.6vw,3.6rem)] lg:leading-[1.05]">
                {play ? (
                  <BlurText
                    key={lang}
                    text={copy.line1}
                    trigger="load"
                    animateBy="words"
                    direction="top"
                    delay={70}
                    distance={24}
                    stepDuration={0.5}
                    startDelay={0.2}
                    className="block text-balance"
                  />
                ) : (
                  <span className="block">{copy.line1}</span>
                )}
                {play ? (
                  <BlurText
                    key={`${lang}-2`}
                    text={copy.line2}
                    trigger="load"
                    animateBy="words"
                    direction="top"
                    delay={70}
                    distance={24}
                    stepDuration={0.5}
                    startDelay={0.45}
                    className="mt-2 block text-balance"
                  />
                ) : (
                  <span className="mt-2 block">{copy.line2}</span>
                )}
              </h1>
            </div>
            <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <span className="glow" aria-hidden="true" />
              <Drift className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
                <p className="mb-4 mt-4 max-w-[24rem] text-base leading-relaxed text-pretty text-ink/80 sm:mt-0">
                  {copy.afterHours}
                </p>
                <ConversationDemo
                  key={lang}
                  messages={copy.messages}
                  calendar={copy.calendar}
                  example={copy.example}
                  client={copy.client}
                  agent={copy.desk}
                  online={copy.online}
                />
              </Drift>
            </div>
            <div className="lg:col-start-1">
              <p className="enter enter-1 max-w-[34rem] text-base leading-relaxed text-balance text-muted sm:text-lg">
                {copy.sub}
              </p>
              <p className="enter enter-2 mt-3 text-sm text-muted">{copy.pilot}</p>
              <div className="enter enter-3 mt-6 hidden flex-col items-stretch gap-3 sm:flex sm:items-start">
                <TrialLink label={copy.cta} />
                <p className="text-sm leading-relaxed text-muted sm:max-w-xs">{copy.ctaNote}</p>
              </div>
              <div className="enter enter-3 mt-8">
                <ToolMarks />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pb-12 md:px-6 md:pb-16">
          <ul className="flex gap-2 overflow-x-auto border-y border-line py-4 pe-6 [-ms-overflow-style:none] [mask-image:linear-gradient(to_right,transparent,#000_12px,#000_calc(100%-40px),transparent)] [scrollbar-width:none] sm:flex-wrap sm:gap-x-8 sm:overflow-visible sm:py-6 sm:pe-0 sm:[mask-image:none] sm:[&::-webkit-scrollbar]:hidden [&::-webkit-scrollbar]:hidden">
            {copy.types.map((type, index) => {
              const Icon = TYPE_ICONS[index];
              return (
                <li
                  key={type}
                  className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-card px-3.5 py-2 text-muted sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:gap-2.5"
                >
                  <Icon size={18} weight="regular" aria-hidden="true" className="text-blue" />
                  <span className="text-sm sm:text-base">{type}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pb-16 md:px-6 md:pb-24">
          <Reveal>
            <h2 className="max-w-[18ch] text-balance text-3xl font-semibold leading-[1.15] tracking-[-0.03em] md:text-5xl">
              {copy.calendarTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <CalendarProof lang={lang} />
          </Reveal>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pb-16 md:px-6 md:pb-24">
          <Stagger>
            <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
              {copy.firstDay.map((step, index) => {
                const Icon = STEP_ICONS[index];
                return (
                  <li key={step.title}>
                    <Item>
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-card text-blue">
                        <Icon size={20} weight="regular" aria-hidden="true" />
                      </span>
                      <p className="mt-4 text-xl leading-snug">{step.title}</p>
                      <p className="mt-2 text-base leading-relaxed text-balance text-muted">{step.body}</p>
                    </Item>
                  </li>
                );
              })}
            </ol>
          </Stagger>
        </section>

        <section className="bg-band py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <Reveal>
              <h2 className="max-w-[16ch] text-balance text-3xl font-semibold leading-[1.15] tracking-[-0.03em] md:text-5xl">
                {copy.groupTitle}
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-12">
              <GroupPanel
                title={copy.groupHeader}
                you={copy.you}
                agent={copy.agent}
                owner={copy.groupOwner}
                reply={copy.groupAgent}
              />
            </Reveal>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-24">
          <Reveal>
            <h2 className="text-balance text-3xl font-semibold leading-[1.15] tracking-[-0.03em] md:text-5xl">
              {copy.whatIfTitle}
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-x-12 md:mt-12 md:grid-cols-2">
            {copy.whatIf.map((item) => (
              <Reveal key={item.q} className="border-t border-line py-4 md:py-6">
                <p className="text-base font-medium leading-snug md:text-lg">{item.q}</p>
                <p className="mt-1.5 text-[15px] leading-snug text-pretty text-muted md:mt-2 md:text-base md:leading-relaxed">
                  {item.a}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="pb-10 md:pb-24">
          <Stagger className="mx-auto max-w-6xl px-4 md:px-6">
            <ul className="flex flex-col">
              {copy.rules.map((rule, index) => {
                const Icon = RULE_ICONS[index];
                return (
                  <li key={rule}>
                    <Item className="flex items-center gap-3 border-t border-line py-3.5 last:border-b md:items-start md:gap-4 md:py-7">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-card text-blue">
                        <Icon size={18} weight="regular" aria-hidden="true" />
                      </span>
                      <p className="text-[15px] leading-snug text-pretty md:text-2xl">{rule}</p>
                    </Item>
                  </li>
                );
              })}
            </ul>
          </Stagger>
        </section>

        <section className="bg-band py-6 md:py-10">
          <div className="mx-auto grid max-w-6xl items-center gap-2 px-4 md:grid-cols-[15rem_1fr] md:gap-12 md:px-6">
            <h2 className="text-base font-semibold md:text-lg">{copy.safetyTitle}</h2>
            <ul className="grid gap-1 text-[15px] leading-snug text-muted md:grid-cols-3 md:gap-8 md:text-base">
              {copy.safety.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="trial" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-8 md:px-6 md:py-20">
          <span
            className="glow lg:inset-auto lg:start-[-4rem] lg:top-1/2 lg:h-64 lg:w-[32rem] lg:-translate-y-1/2"
            aria-hidden="true"
          />
          <div className="relative lg:flex lg:items-center lg:justify-between lg:gap-16">
            <div className="max-w-xl">
              <Reveal>
                <p className="text-[15px] leading-snug text-pretty text-muted md:text-lg md:leading-relaxed">{copy.altLine}</p>
              </Reveal>
              <div className="mt-5 flex max-w-[22rem] flex-col gap-1 md:max-w-none">
                {sentences(copy.price).map((line, index) => (
                  <BlurText
                    key={line}
                    text={line}
                    trigger="view"
                    animateBy="words"
                    direction="top"
                    delay={60}
                    distance={20}
                    stepDuration={0.5}
                    startDelay={index * 0.12}
                    className="block text-[1.65rem] font-semibold leading-[1.1] tracking-[-0.03em] text-balance md:text-5xl"
                  />
                ))}
              </div>
              <Reveal delay={0.1}>
                <p className="mt-3 text-[15px] leading-snug text-pretty text-muted md:mt-4 md:text-base md:leading-relaxed">{copy.trial}</p>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="mt-8 hidden sm:block lg:mt-0 lg:shrink-0">
              <TrialLink label={copy.cta} />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-line pb-24 sm:pb-0">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 md:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </span>
            <p className="text-sm font-semibold">{brand}</p>
          </div>
          {/* prototype: replace with the real registration and legal pages when they exist */}
          <p className="hidden text-xs text-muted md:block">{copy.legal}</p>
          {teamHref ? (
            <a
              className="text-muted underline decoration-line underline-offset-4 hover:text-ink"
              href={teamHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.team}
            </a>
          ) : (
            <span className="text-muted">{copy.team}</span>
          )}
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-card/95 px-4 pt-2.5 shadow-[0_-20px_40px_rgba(0,0,0,0.45)] backdrop-blur-md pb-[max(0.6rem,env(safe-area-inset-bottom))] sm:hidden">
        <TrialLink label={copy.cta} dock />
        <p className="mt-1.5 text-center text-[13px] leading-none text-ink/80">{copy.ctaNote}</p>
      </div>
    </>
  );
}
