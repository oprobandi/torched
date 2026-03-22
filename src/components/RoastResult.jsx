import { useEffect, useState } from "react";
import { Share2 } from "lucide-react";
import ScoreBreakdown from "./ScoreBreakdown";

export default function RoastResult({ items, onSave, onToast }) {
  const [revealed, setRevealed] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (revealed < items.length) {
      const t = setTimeout(() => setRevealed(r => r + 1), 900);
      return () => clearTimeout(t);
    } else {
      setTimeout(() => setDone(true), 400);
    }
  }, [revealed, items.length]);

  const handleShare = () => {
    navigator.clipboard?.writeText("I got a 3.2/10 on my resume 💀 — torched.ai")
      .then(() => onToast?.("Roast copied to clipboard!", "🔥"))
      .catch(() => onToast?.("Share link ready!", "🔗"));
  };

  return (
    <div>
      <ScoreBreakdown />

      {items.slice(0, revealed).map((item, i) => (
        <div key={i} style={{
          display: "flex", gap: 14, marginBottom: 14, alignItems: "flex-start",
          animation: "fadeUp .4s ease both",
        }}>
          <span style={{ fontSize: 17, marginTop: 15, flexShrink: 0 }}>
            {item.type === "burn" ? "🔥" : "✅"}
          </span>
          <div style={{
            flex: 1, padding: "14px 18px",
            background: item.type === "burn" ? "rgba(212,245,60,0.03)" : "rgba(60,245,140,0.03)",
            borderLeft: `3px solid ${item.type === "burn" ? "var(--y)" : "var(--green)"}`,
          }}>
            <div style={{
              fontSize: 9, fontWeight: 700, letterSpacing: ".3em",
              textTransform: "uppercase", marginBottom: 6,
              color: item.type === "burn" ? "var(--y)" : "var(--green)",
            }}>
              {item.type === "burn" ? "The Burn" : "The Fix"}
            </div>
            <div style={{
              color: item.type === "burn" ? "var(--text2)" : "#b0f0c8",
              fontSize: 13, lineHeight: 1.8,
            }}>
              {item.text}
            </div>
          </div>
        </div>
      ))}

      {done && (
        <div style={{
          marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap",
          animation: "fadeUp .5s ease both",
        }}>
          <button
            onClick={onSave}
            style={{
              background: "var(--y)", color: "#000", border: "none",
              padding: "13px 28px", fontSize: 11, fontWeight: 900,
              cursor: "pointer", letterSpacing: ".2em", textTransform: "uppercase",
              display: "flex", alignItems: "center", gap: 8, transition: "all .2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#eeff60"}
            onMouseLeave={e => e.currentTarget.style.background = "var(--y)"}
          >
            💾 Save Full Report
          </button>
          <button
            onClick={handleShare}
            style={{
              background: "transparent", color: "var(--y)", border: "2px solid var(--y)",
              padding: "13px 28px", fontSize: 11, fontWeight: 900,
              cursor: "pointer", letterSpacing: ".2em", textTransform: "uppercase",
              display: "flex", alignItems: "center", gap: 8, transition: "all .2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(212,245,60,0.08)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            <Share2 size={13} /> Share My Roast
          </button>
        </div>
      )}
    </div>
  );
}
