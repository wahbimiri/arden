import { ChatsCircle } from "@phosphor-icons/react";

export function GroupPanel({
  title,
  you,
  agent,
  owner,
  reply,
}: {
  title: string;
  you: string;
  agent: string;
  owner: string;
  reply: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card">
      <div className="flex items-center gap-3 border-b border-line px-5 py-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue text-white">
          <ChatsCircle size={18} weight="regular" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium">{title}</p>
      </div>
      <div className="flex flex-col gap-5 px-5 py-6">
        <div className="max-w-[85%] self-start">
          <p className="mb-1 text-xs text-muted">{you}</p>
          <p className="rounded-2xl bg-paper px-4 py-3 text-lg leading-relaxed">{owner}</p>
        </div>
        <div className="max-w-[85%] self-end">
          <p className="mb-1 text-end text-xs text-muted">{agent}</p>
          <p className="rounded-2xl border border-blue/40 bg-blue/15 px-4 py-3 text-lg leading-relaxed">
            {reply}
          </p>
        </div>
      </div>
    </div>
  );
}
