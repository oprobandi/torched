import { Flame } from "lucide-react";

export default function Hero({ onScrollToDemo, onSignUp }) {
  return (
    <section style={{
      paddingTop: 170, paddingBottom: 80, padding: "170px 48px 80px",
      maxWidth: 1100, margin: "0 auto", textAlign: "center", position: "relative",
    }}>
      {/* Grid bg */}
      <div style={{
        position: "absolute", inset: 0, opacity: .03, pointerEvents: "none",
        backgroundImage: "linear-gradient(#d4f53c 1px,transparent 1px),linear-gradient(90deg,#d4f53c 1px,transparent 1px)",
        backgroundSize: "56px 56px",
      }} />

      {/* Badge */}
      <div className="fade-up" style={{
        display: "inline-block", background: "rgba(212,245,60,0.08)",
        border: "1px solid rgba(212,245,60,0.25)", color: "var(--y)",
        padding: "6px 20px", fontSize: 10, letterSpacing: ".32em",
        textTransform: "uppercase", marginBottom: 36,
      }}>
        AI-Powered Resume Honesty Engine
      </div>

      {/* Headline */}
      <h1 className="fade-up-1" style={{
        fontFamily: "var(--serif)", fontSize: "clamp(52px, 8.5vw, 100px)",
        fontWeight: 900, fontStyle: "italic", lineHeight: .95,
        letterSpacing: -2, marginBottom: 32,
      }}>
        Your resume<br />
        <span style={{ color: "var(--y)", animation: "flicker 5s 2s infinite", display: "inline-block" }}>
          deserves
        </span>{" "}the truth.
      </h1>

      {/* Sub */}
      <p className="fade-up-2" style={{
        fontSize: 14, color: "#777", maxWidth: 500,
        margin: "0 auto 48px", lineHeight: 1.9,
      }}>
        Paste your resume. We'll roast every weak line — then hand you the rewrite.
        Used by <strong style={{ color: "#aaa" }}>2.4 million</strong> job seekers who got honest.
      </p>

      {/* CTAs */}
      <div className="fade-up-3" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
        <button
          onClick={onScrollToDemo}
          style={{
            background: "var(--y)", color: "#000", border: "none",
            padding: "18px 44px", fontSize: 12, fontWeight: 900,
            cursor: "pointer", letterSpacing: ".2em", textTransform: "uppercase",
            transition: "all .2s", display: "flex", alignItems: "center", gap: 10,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#eeff60"; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "var(--y)"; e.currentTarget.style.transform = "translateY(0)"; }}
        >
          <Flame size={15} /> Roast My Resume — Free
        </button>

        <button
          onClick={onSignUp}
          style={{
            background: "transparent", color: "#fff", border: "1px solid #2a2a2a",
            padding: "18px 32px", fontSize: 12, cursor: "pointer",
            letterSpacing: ".1em", transition: "all .2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--y)"; e.currentTarget.style.color = "var(--y)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#fff"; }}
        >
          Create free account ↓
        </button>
      </div>

      {/* Scroll hint */}
      <div style={{ marginTop: 64, display: "flex", justifyContent: "center" }}>
        <div style={{
          width: 1, height: 56, background: "linear-gradient(to bottom, rgba(212,245,60,0.4), transparent)",
          animation: "pulse 2s infinite",
        }} />
      </div>
    </section>
  );
}
