import { STATS } from "../constants";

export default function Stats() {
  return (
    <section style={{ padding: "0 48px 80px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {STATS.map((s, i) => (
          <div
            key={i}
            style={{
              border: "1px solid var(--border)", padding: "28px 20px",
              textAlign: "center", transition: "all .22s", cursor: "default",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--y)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <div style={{
              fontFamily: "var(--serif)", fontSize: 38, fontWeight: 900,
              fontStyle: "italic", color: "var(--y)", marginBottom: 8,
            }}>
              {s.value}
            </div>
            <div style={{
              fontSize: 9, color: "var(--muted)", letterSpacing: ".22em", textTransform: "uppercase",
            }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
