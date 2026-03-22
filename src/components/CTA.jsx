export default function CTA({ onSignUp }) {
  return (
    <section style={{ padding: "0 48px 100px" }}>
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        background: "var(--y)", padding: "100px 80px",
        textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        {/* Hatch texture overlay */}
        <div style={{
          position: "absolute", inset: 0, opacity: .06, pointerEvents: "none",
          backgroundImage: "repeating-linear-gradient(45deg,#000 0,#000 1px,transparent 0,transparent 50%)",
          backgroundSize: "10px 10px",
        }} />

        <div style={{ position: "relative" }}>
          <div style={{
            fontSize: 9, color: "rgba(0,0,0,0.5)", letterSpacing: ".4em",
            textTransform: "uppercase", marginBottom: 20,
          }}>
            Ready to get honest?
          </div>

          <h2 style={{
            fontFamily: "var(--serif)", fontSize: "clamp(36px,6vw,80px)",
            fontWeight: 900, fontStyle: "italic", color: "#000",
            lineHeight: .95, marginBottom: 20, letterSpacing: -2,
          }}>
            Stop submitting<br />into the void.
          </h2>

          <p style={{
            fontSize: 14, color: "rgba(0,0,0,0.6)", fontWeight: 700,
            fontStyle: "italic", maxWidth: 460, margin: "0 auto 44px", lineHeight: 1.7,
          }}>
            The market doesn't care about your feelings. It cares about results.
            Get torched and get hired.
          </p>

          <button
            onClick={onSignUp}
            style={{
              background: "#000", color: "var(--y)", border: "none",
              padding: "20px 56px", fontSize: 12, fontWeight: 900,
              cursor: "pointer", letterSpacing: ".2em", textTransform: "uppercase",
              transition: "all .2s", boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "#111";
              e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "#000";
              e.currentTarget.style.transform = "translateY(0) scale(1)";
            }}
          >
            Ignite My Career Now
          </button>

          {/* Social proof strip */}
          <div style={{
            marginTop: 40, display: "flex", justifyContent: "center",
            gap: 40, opacity: .4, flexWrap: "wrap",
          }}>
            {["FAANG", "Y Combinator", "HedgeFunds", "HyperGrowth Startups"].map(tag => (
              <span key={tag} style={{
                fontSize: 9, fontWeight: 700,
                letterSpacing: ".22em", textTransform: "uppercase",
              }}>
                {tag} Target
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
