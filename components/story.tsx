import { BatteryHigh, CaretLeft, CellSignalFull, WifiHigh } from "@phosphor-icons/react";
import { Bot } from "@/components/bot";

function Bubble({
  text,
  time,
  side,
  beat,
}: {
  text: string;
  time: string;
  side: "client" | "desk";
  beat: string;
}) {
  return (
    <div className={`story-msg ${beat} absolute max-w-[85%] ${side === "desk" ? "end-0" : "start-0"}`}>
      <p
        className={
          side === "client"
            ? "rounded-2xl bg-white px-3 py-2 text-[13px] leading-snug text-[#1c2421] shadow-sm"
            : "rounded-2xl bg-bubble px-3 py-2 text-[13px] leading-snug text-[#1c2421] shadow-sm"
        }
      >
        {text}
        <span className="mt-1 block text-end text-[10px] text-[#667085]">{time}</span>
      </p>
    </div>
  );
}

export function Story({
  bad,
  good,
  miss,
  book,
  desk,
  online,
}: {
  bad: string;
  good: string;
  miss: [string, string, string];
  book: [string, string, string];
  desk: string;
  online: string;
}) {
  return (
    <div className="flex w-full max-w-[20rem] flex-col items-center">
      <div className="intro-bot mb-3">
        <Bot story />
      </div>
      <div className="relative mb-2 h-5 w-full text-center">
        <p className="story-cap story-cap-bad absolute inset-x-0 text-sm text-muted">{bad}</p>
        <p className="story-cap story-cap-good absolute inset-x-0 text-sm font-medium">{good}</p>
      </div>
      <div className="w-full rounded-[2rem] border border-line bg-[#0d1117] p-2 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.8)]">
        <div className="overflow-hidden rounded-[1.6rem] bg-[#ece5dd]">
          <div className="flex items-center justify-between px-4 pt-2.5 text-[#1c2421]">
            <p className="text-[11px] font-medium">9:41</p>
            <span className="h-3.5 w-12 rounded-full bg-[#0d1117]" aria-hidden="true" />
            <span className="flex items-center gap-1" aria-hidden="true">
              <CellSignalFull size={12} weight="fill" />
              <WifiHigh size={12} weight="bold" />
              <BatteryHigh size={13} weight="fill" />
            </span>
          </div>
          <div className="mt-1.5 flex items-center gap-2 bg-[#075e54] px-3 py-2 text-white">
            <CaretLeft size={14} weight="bold" aria-hidden="true" />
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-[11px]">
              {desk.charAt(0)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium">{desk}</p>
              <p className="text-[10px] text-white/70">{online}</p>
            </div>
          </div>
          <div className="relative h-60 px-3 py-3">
            <Bubble text={miss[0]} time="18:41" side="client" beat="m1" />
            <Bubble text={miss[1]} time="18:44" side="client" beat="m2" />
            <Bubble text={miss[2]} time="18:46" side="client" beat="m3" />
            <Bubble text={book[0]} time="09:02" side="client" beat="n1" />
            <Bubble text={book[1]} time="09:02" side="desk" beat="n2" />
            <p className="story-msg n3 absolute inset-x-3 bottom-3 border-t border-[#d5cabb] pt-2 text-xs font-medium text-[#1c2421]">
              {book[2]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
