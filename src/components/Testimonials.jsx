import { TESTIMONIALS } from "../constants";

export default function Testimonials() {
  return (
    <section style={{
      background: "var(--bg3)", borderTop: "1px solid #181818",
      borderBottom: "1px solid #181818", padding: "100px 48px",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{
            fontSize: 9, color: "var(--y)", letterSpacing: ".4em",
            textTransform: "uppercase", marginBottom: 14,
          }}>
            Survivor Stories
          </div>
          <h2 style={{
            fontFamily: "var(--serif)", fontSize: "clamp(28px,4vw,48px)",
            fontWeight: 900, fontStyle: "italic",
          }}>
            They got torched. They got hired.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              style={{
                border: "1px solid var(--border2)", padding: "32px",
                position: "relative", transition: "border-color .2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(212,245,60,0.3)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border2)"}
            >
              {/* Score badge */}
              <div style={{
                position: "absolute", top: 24, right: 24,
                fontFamily: "var(--serif)", fontSize: 13, fontWeight: 900,
                fontStyle: "italic", color: "var(--red)",
                background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.18)",
                padding: "4px 10px",
              }}>
                {t.score}/10 → hired
              </div>

              {/* Avatar */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                <div style={{
                  width: 40, height: 40, background: "rgba(212,245,60,0.1)",
                  border: "1px solid rgba(212,245,60,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700, color: "var(--y)", flexShrink: 0,
                }}>
                  {t.avatar}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#ddd" }}>{t.name}</div>
                  <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 2, lineHeight: 1.4 }}>{t.role}</div>
                </div>
              </div>

              {/* Before */}
              <div style={{ marginBottom: 16 }}>
                <div style={{
                  fontSize: 9, color: "var(--red)", letterSpacing: ".25em",
                  textTransform: "uppercase", marginBottom: 8,
                }}>
                  Before
                </div>
                <p style={{
                  fontSize: 12, color: "#666", lineHeight: 1.75,
                  fontStyle: "italic", borderLeft: "2px solid #2a2a2a",
                  paddingLeft: 12,
                }}>
                  "{t.before}"
                </p>
              </div>

              {/* After */}
              <div style={{
                padding: "12px 14px",
                background: "rgba(212,245,60,0.04)",
                borderLeft: "2px solid var(--y)",
              }}>
                <div style={{
                  fontSize: 9, color: "var(--y)", letterSpacing: ".25em",
                  textTransform: "uppercase", marginBottom: 6,
                }}>
                  After
                </div>
                <p style={{ fontSize: 12, color: "#aaa", lineHeight: 1.7 }}>{t.after}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
