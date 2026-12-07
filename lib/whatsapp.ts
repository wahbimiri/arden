export function buildWaLink(raw: string | undefined, text: string): string | null {
  const digits = (raw ?? "").replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

function checkBuildWaLink() {
  if (buildWaLink("+33 6 12", "a b") !== "https://wa.me/33612?text=a%20b") {
    throw new Error("buildWaLink digits");
  }
  if (buildWaLink("  ", "a") !== null) throw new Error("buildWaLink empty");
  if (buildWaLink(undefined, "a") !== null) throw new Error("buildWaLink missing");
}

checkBuildWaLink();
