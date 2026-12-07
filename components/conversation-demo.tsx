import {
  BatteryHigh,
  CaretLeft,
  CellSignalFull,
  LockSimple,
  WifiHigh,
} from "@phosphor-icons/react";
import type { Line } from "@/lib/copy";

function TypingDots({ beat }: { beat: number }) {
  return (
    <div className={`dots dots-${beat} absolute end-0 top-5`} aria-hidden="true">
      <div className="flex items-center gap-1 rounded-2xl bg-bubble px-3.5 py-3 shadow-sm">
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#667085]" />
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#667085]" />
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#667085]" />
      </div>
    </div>
  );
}

export function ConversationDemo({
  messages,
  calendar,
  example,
  client,
  agent,
  online,
}: {
  messages: readonly Line[];
  calendar: string;
  example: string;
  client: string;
  agent: string;
  online: string;
}) {
  return (
    <div className="rounded-[2.6rem] border border-line bg-[#0d1117] p-2.5 shadow-[0_32px_80px_-32px_rgba(0,0,0,0.7)]">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#ece5dd]">
        <div className="flex items-center justify-between px-5 pt-3 text-[#1c2421]">
          <p className="text-xs font-medium">9:41</p>
          <span className="h-4 w-16 rounded-full bg-[#0d1117]" aria-hidden="true" />
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <CellSignalFull size={13} weight="fill" />
            <WifiHigh size={13} weight="bold" />
            <BatteryHigh size={15} weight="fill" />
          </span>
        </div>

        <div className="appbar mt-2 flex items-center gap-2.5 bg-[#075e54] px-3 py-2.5 text-white">
          <CaretLeft size={16} weight="bold" aria-hidden="true" />
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-medium">
            {agent.charAt(0)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{agent}</p>
            <p className="text-[11px] text-white/70">{online}</p>
          </div>
        </div>

        <div className="px-4 pb-5 pt-4">
          <div className="flex flex-col">
            {messages.map((message, index) => (
              <div key={message.text} className="step">
                <div className="relative pb-3.5">
                  <div
                    className={`beat-msg beat-${index + 1} ${
                      message.from === "client" ? "flex justify-start" : "flex justify-end"
                    }`}
                  >
                    <div className="max-w-[85%]">
                      <p className="mb-1 text-[11px] text-[#667085]">
                        {message.from === "client" ? client : agent}
                      </p>
                      <p
                        className={
                          message.from === "client"
                            ? "rounded-2xl bg-white px-4 py-2.5 text-[15px] leading-relaxed text-[#1c2421] shadow-sm"
                            : "rounded-2xl bg-bubble px-4 py-2.5 text-[15px] leading-relaxed text-[#1c2421] shadow-sm"
                        }
                      >
                        {message.text}
                        <span className="mt-1 block text-end text-[10px] text-[#667085]">
                          {["18:41", "18:41", "18:42", "18:42"][index]}
                        </span>
                      </p>
                    </div>
                  </div>
                  {message.from === "desk" ? <TypingDots beat={index + 1} /> : null}
                </div>
              </div>
            ))}
            <div className="step">
              <div className="relative">
                <p className="beat-msg beat-5 border-t border-[#d5cabb] pt-3.5 text-sm font-medium text-[#1c2421]">
                  {calendar}
                </p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-[#667085]">{example}</p>
        </div>

        <div className="lockbeat absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#10161f]">
          <LockSimple size={20} weight="regular" aria-hidden="true" className="text-white/60" />
          <p className="text-5xl font-semibold tracking-tight text-white">9:41</p>
        </div>
      </div>
    </div>
  );
}
