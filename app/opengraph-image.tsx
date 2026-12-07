import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Arden";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0a0e16",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#3563e0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 20, height: 20, borderRadius: 9999, background: "#ffffff" }} />
          </div>
          <div style={{ color: "#e9edf5", fontSize: 44, fontWeight: 600 }}>Arden</div>
        </div>
        <div
          style={{
            color: "#e9edf5",
            fontSize: 72,
            fontWeight: 600,
            letterSpacing: -2,
            lineHeight: 1.08,
            marginTop: 56,
            maxWidth: 920,
          }}
        >
          Vos clients écrivent sur votre WhatsApp.
        </div>
        <div style={{ color: "#9aa7bd", fontSize: 36, marginTop: 28 }}>
          Un agent leur répond, comme une personne.
        </div>
      </div>
    ),
    size,
  );
}
