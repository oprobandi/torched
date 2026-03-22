import { Flame } from "lucide-react";

const LINKS = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap"],
  Company:  ["About", "Blog", "Press", "Careers"],
  Legal:    ["Privacy", "Terms", "Cookie Policy"],
  Connect:  ["Twitter / X", "Discord", "GitHub", "Status"],
};

export default function Footer() {
  const linkStyle = {
    fontSize: 11, color: "#444", textDecoration: "none",
    letterSpacing: ".05em", transition: "color .2s", display: "block",
    marginBottom: 10, cursor: "pointer",
  };

  return (
    <footer style={{
      borderTop: "1px solid #181818", background: "#020202",
      padding: "72px 48px 40px",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Top row */}
        <div style={{
          display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
          gap: 40, marginBottom: 64,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 28, height: 28, background: "var(--y)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Flame size={15} color="#000" />
              </div>
              <span style={{
                fontFamily: "var(--serif)", fontSize: 18,
                fontWeight: 900, fontStyle: "italic",
              }}>
                torched
              </span>
            </div>
            <p style={{ fontSize: 12, color: "#444", lineHeight: 1.8, maxWidth: 240 }}>
              AI-powered resume roasting for job seekers who are done playing it safe.
              Brutal honesty. Real results.
            </p>
            <div style={{ marginTop: 20, fontSize: 10, color: "#333", letterSpacing: ".1em" }}>
              Made with 🔥 for people tired of rejection
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, items]) => (
            <div key={heading}>
              <div style={{
                fontSize: 9, color: "var(--y)", letterSpacing: ".3em",
                textTransform: "uppercase", fontWeight: 700, marginBottom: 16,
              }}>
                {heading}
              </div>
              {items.map(item => (
                <a
                  key={item} href="#"
                  style={linkStyle}
                  onMouseEnter={e => e.target.style.color = "var(--y)"}
                  onMouseLeave={e => e.target.style.color = "#444"}
                >
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div style={{
          borderTop: "1px solid #141414", paddingTop: 24,
          display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: 12,
        }}>
          <div style={{
            fontSize: 9, color: "#2a2a2a", letterSpacing: ".25em", textTransform: "uppercase",
          }}>
            © 2025 Torched AI Inc. · All Burns Intentional · v1.0.0
          </div>
          <div style={{
            fontSize: 9, color: "#2a2a2a", letterSpacing: ".15em",
          }}>
            Built with Vite + React · Deployed on Vercel
          </div>
        </div>
      </div>
    </footer>
  );
}
