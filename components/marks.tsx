import { siGooglecalendar, siWhatsapp } from "simple-icons";

function Brand({ icon }: { icon: { title: string; path: string } }) {
  return (
    <svg role="img" aria-label={icon.title} viewBox="0 0 24 24" className="h-7 w-7 fill-current">
      <path d={icon.path} />
    </svg>
  );
}

export function ToolMarks() {
  return (
    <div className="flex items-center gap-8 text-muted">
      <Brand icon={siWhatsapp} />
      <Brand icon={siGooglecalendar} />
    </div>
  );
}
