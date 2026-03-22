import { useState, useEffect } from "react";
import { Flame } from "lucide-react";

export default function Nav({ onSignUp }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const linkStyle = {
    color: "#555", textDecoration: "none", fontSize: 10,
    letterSpacing: ".2em", textTransform: "uppercase",
    transition: "color .2s", fontFamily: "var(--mono)",
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 48px", height: 64,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(8,8,8,0.96)" : "transparent",
      borderBottom: scrolled ? "1px solid #1a1a1a" : "1px solid transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      transition: "all .3s",
    }}>
      {/* Logo */}
      <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
        <div style={{
          width: 30, height: 30, background: "var(--y)",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <Flame size={16} color="#000" />
        </div>
        <span style={{
          fontFamily: "var(--serif)", fontSize: 21, fontWeight: 900,
          fontStyle: "italic", color: "#fff", letterSpacing: -.5,
        }}>
          torched
        </span>
      </a>

      {/* Links */}
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        <a href="#archive" style={linkStyle}
          onMouseEnter={e => e.target.style.color = "var(--y)"}
          onMouseLeave={e => e.target.style.color = "#555"}
        >Examples</a>
        <a href="#how" style={linkStyle}
          onMouseEnter={e => e.target.style.color = "var(--y)"}
          onMouseLeave={e => e.target.style.color = "#555"}
        >How it works</a>
        <a href="#faq" style={linkStyle}
          onMouseEnter={e => e.target.style.color = "var(--y)"}
          onMouseLeave={e => e.target.style.color = "#555"}
        >FAQ</a>
        <button
          onClick={onSignUp}
          style={{
            background: "transparent", border: "1px solid var(--y)", color: "var(--y)",
            padding: "8px 22px", fontSize: 10, fontWeight: 700, cursor: "pointer",
            letterSpacing: ".2em", textTransform: "uppercase", transition: "all .2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "var(--y)"; e.currentTarget.style.color = "#000"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--y)"; }}
        >
          Sign Up — Free
        </button>
      </div>
    </nav>
  );
}
