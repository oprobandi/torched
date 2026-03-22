import { ArrowRight } from "lucide-react";
import { ROAST_EXAMPLES } from "../constants";

export default function Examples() {
  return (
    <section
      id="archive"
      style={{
        background: "var(--bg3)", borderTop: "1px solid #181818",
        borderBottom: "1px solid #181818", padding: "100px 48px",
        overflow: "hidden", position: "relative",
      }}
    >
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: 80, alignItems: "start",
      }}>
        {/* Left — editorial copy */}
        <div>
          <div style={{
            fontSize: 9, color: "var(--y)", letterSpacing: ".4em",
            textTransform: "uppercase", fontWeight: 700, marginBottom: 20,
          }}>
            Archive 001–099
          </div>
          <h2 style={{
            fontFamily: "var(--serif)", fontSize: "clamp(36px,4.5vw,64px)",
            fontWeight: 900, fontStyle: "italic", lineHeight: 1.05, marginBottom: 24,
          }}>
            Evidence of<br />Failed Careers.
          </h2>
          <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.85, marginBottom: 40 }}>
            We've roasted millions. These are the most common ways to ruin your
            chances before the first interview even happens.
          </p>
          <button
            style={{
              background: "#fff", color: "#000", border: "none",
              padding: "14px 32px", fontSize: 11, fontWeight: 700,
              cursor: "pointer", letterSpacing: ".2em", textTransform: "uppercase",
              display: "flex", alignItems: "center", gap: 10, transition: "all .2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "var(--y)"}
            onMouseLeave={e => e.currentTarget.style.background = "#fff"}
          >
            Browse Full Archive <ArrowRight size={14} />
          </button>
        </div>

        {/* Right — example list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {ROAST_EXAMPLES.map((ex, i) => (
            <div
              key={i}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "18px 24px", border: "1px solid #161616",
                background: "rgba(255,255,255,0.01)", cursor: "crosshair",
                transition: "all .2s", gap: 20,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(212,245,60,0.4)";
                e.currentTarget.style.background = "rgba(212,245,60,0.03)";
                e.currentTarget.querySelector(".ex-line").style.color = "#fff";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "#161616";
                e.currentTarget.style.background = "rgba(255,255,255,0.01)";
                e.currentTarget.querySelector(".ex-line").style.color = "var(--muted)";
              }}
            >
              <div
                className="ex-line"
                style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.65, transition: "color .2s" }}
              >
                "{ex.line}"
              </div>
              <span style={{
                flexShrink: 0, fontSize: 9, fontWeight: 700, letterSpacing: ".18em",
                textTransform: "uppercase", color: "var(--red)",
                background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.18)",
                padding: "4px 10px",
              }}>
                {ex.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
