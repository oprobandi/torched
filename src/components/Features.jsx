import { Flame, Zap, TrendingUp, Share2 } from "lucide-react";
import { FEATURES } from "../constants";

const ICONS = [
  <Flame size={22} />,
  <Zap size={22} />,
  <TrendingUp size={22} />,
  <Share2 size={22} />,
];

export default function Features() {
  return (
    <section style={{ padding: "0 48px 100px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div style={{
          fontSize: 9, color: "var(--y)", letterSpacing: ".4em",
          textTransform: "uppercase", marginBottom: 14,
        }}>
          Why Torched
        </div>
        <h2 style={{
          fontFamily: "var(--serif)", fontSize: "clamp(28px,4vw,48px)",
          fontWeight: 900, fontStyle: "italic",
        }}>
          Built different. Stays brutal.
        </h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {FEATURES.map((f, i) => (
          <div
            key={i}
            style={{
              padding: "36px", border: "1px solid var(--border2)",
              transition: "all .22s", cursor: "default",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgba(212,245,60,0.04)";
              e.currentTarget.style.borderColor = "var(--y)";
              e.currentTarget.querySelector(".feat-icon").style.background = "var(--y)";
              e.currentTarget.querySelector(".feat-icon").style.color = "#000";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "var(--border2)";
              e.currentTarget.querySelector(".feat-icon").style.background = "#141414";
              e.currentTarget.querySelector(".feat-icon").style.color = "#777";
            }}
          >
            <div
              className="feat-icon"
              style={{
                width: 48, height: 48, background: "#141414",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 20, transition: "all .22s", color: "#777",
              }}
            >
              {ICONS[i]}
            </div>
            <div style={{
              fontFamily: "var(--serif)", fontSize: 20,
              fontWeight: 700, fontStyle: "italic", marginBottom: 10,
            }}>
              {f.title}
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.8 }}>
              {f.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
