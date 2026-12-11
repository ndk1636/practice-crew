import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#102943",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "12px",
              backgroundColor: "#007F7A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: "34px",
              fontWeight: 800,
            }}
          >
            +
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: "36px", fontWeight: 800 }}>
              <span style={{ color: "#FFFFFF" }}>Practice</span>
              <span style={{ color: "#7CE0DB" }}>Crew</span>
            </div>
            <div style={{ fontSize: "16px", color: "#CFE6E4", marginTop: "2px" }}>
              Healthcare Virtual Assistants
            </div>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "880px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            An extra teammate for your practice
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#D6E3E6",
              marginTop: "22px",
              lineHeight: 1.4,
            }}
          >
            Patient calls, scheduling, referrals, insurance verification, and
            back-office support for US practices and home-based care agencies.
          </div>
        </div>

        {/* Bottom Accent */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: "24px",
          }}
        >
          <div style={{ fontSize: "20px", color: "#7CE0DB", fontWeight: 600 }}>
            practicecrew.net
          </div>
          <div
            style={{
              backgroundColor: "#007F7A",
              color: "#FFFFFF",
              fontSize: "20px",
              fontWeight: 700,
              padding: "12px 24px",
              borderRadius: "10px",
            }}
          >
            Book a 15-Minute Call
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
