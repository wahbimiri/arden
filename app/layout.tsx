import type { Metadata } from "next";
import { Geist, Noto_Sans_Arabic } from "next/font/google";
import { LanguageProvider } from "@/lib/language";
import "./globals.css";

const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-sans",
});

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  // prototype domain: replace with the real one before launch
  metadataBase: new URL("https://arden.app"),
  title: "Arden — l'accueil WhatsApp de votre commerce",
  description:
    "Vos clients écrivent sur votre WhatsApp. Un agent leur répond, comme une personne, et note chaque rendez-vous dans Google Calendar.",
};

const boot = `
(function () {
  try {
    var l = localStorage.getItem("hermess-lang");
    if (l !== "fr" && l !== "en" && l !== "ar") {
      var n = (navigator.language || "").toLowerCase();
      l = n.indexOf("ar") === 0 ? "ar" : n.indexOf("en") === 0 ? "en" : "fr";
    }
    if (l !== "fr") {
      document.documentElement.lang = l;
      document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
      document.documentElement.setAttribute("data-boot", "");
    }
    if (sessionStorage.getItem("arden-intro")) {
      document.documentElement.setAttribute("data-no-intro", "");
    }
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    var goTop = function () {
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      scrollTo(0, 0);
    };
    var pins = 0;
    var pin = setInterval(function () {
      goTop();
      if (++pins > 10) clearInterval(pin);
    }, 50);
    addEventListener("pageshow", goTop);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      dir="ltr"
      className={`${geist.variable} ${arabic.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <noscript>
          <style>{`
            html[data-boot] body { visibility: visible; }
            [style] { opacity: 1 !important; transform: none !important; filter: none !important; }
          `}</style>
        </noscript>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
