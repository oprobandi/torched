const STEPS = [
  {
    n: "01",
    title: "Paste your resume",
    desc: "Drop in your text or describe your experience. No formatting needed. No signup yet — just go.",
  },
  {
    n: "02",
    title: "Get torched",
    desc: "Our AI reads like a brutal hiring manager. Every weak phrase, every cliché, every gap — exposed.",
  },
  {
    n: "03",
    title: "Fix & win",
    desc: "Every burn includes a rewrite. Apply them, go back to market, and watch your response rate climb.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <div style={{
          fontSize: 9, color: "var(--y)", letterSpacing: ".4em",
          textTransform: "uppercase", marginBottom: 14,
        }}>
          The Process
        </div>
        <h2 style={{
          fontFamily: "var(--serif)", fontSize: "clamp(28px,4vw,52px)",
          fontWeight: 900, fontStyle: "italic",
        }}>
          Three steps to not getting ignored.
        </h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2 }}>
        {STEPS.map((step, i) => (
          <div
            key={i}
            style={{
              padding: "44px 36px", border: "1px solid var(--border2)",
              position: "relative", overflow: "hidden", transition: "border-color .2s",
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(212,245,60,0.3)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border2)"}
          >
            {/* Ghost number */}
            <div style={{
              position: "absolute", top: -16, right: 12,
              fontFamily: "var(--serif)", fontSize: 110, fontWeight: 900,
              color: "#111", lineHeight: 1, userSelect: "none", fontStyle: "italic",
            }}>
              {step.n}
            </div>

            <div style={{
              fontSize: 9, color: "var(--y)", letterSpacing: ".3em",
              textTransform: "uppercase", marginBottom: 16,
            }}>
              Step {step.n}
            </div>
            <div style={{
              fontFamily: "var(--serif)", fontSize: 22,
              fontWeight: 700, fontStyle: "italic", marginBottom: 14,
            }}>
              {step.title}
            </div>
            <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.85 }}>
              {step.desc}
            </div>

            {/* Connector line (not on last) */}
            {i < STEPS.length - 1 && (
              <div style={{
                position: "absolute", top: "50%", right: -1,
                width: 2, height: 40, marginTop: -20,
                background: "linear-gradient(to bottom, transparent, var(--y), transparent)",
                opacity: 0.3,
              }} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
