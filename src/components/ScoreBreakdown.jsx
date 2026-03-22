import { useEffect, useState } from "react";
import { SCORE_BREAKDOWN } from "../constants";

export default function ScoreBreakdown() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 200);
    return () => clearTimeout(t);
  }, []);

  const overall = (SCORE_BREAKDOWN.reduce((a, b) => a + b.score, 0) / SCORE_BREAKDOWN.length).toFixed(1);

  return (
    <div style={{
      background: "#0a0a0a", border: "1px solid #1e1e1e",
      padding: "28px 24px", marginBottom: 28,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 9, color: "var(--y)", letterSpacing: ".3em", textTransform: "uppercase" }}>
          Category Breakdown
        </div>
        <div style={{
          fontFamily: "var(--serif)", fontSize: 28, fontWeight: 900,
          fontStyle: "italic", color: "var(--red)", lineHeight: 1,
        }}>
          {overall}<span style={{ fontSize: 14, color: "#333", fontStyle: "normal", fontWeight: 400, fontFamily: "var(--mono)" }}>/10</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {SCORE_BREAKDOWN.map((item, i) => {
          const pct = (item.score / item.max) * 100;
          return (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 10, color: "#888", letterSpacing: ".1em" }}>{item.label}</span>
                <span style={{ fontSize: 10, color: item.color, fontWeight: 700 }}>
                  {item.score}/{item.max}
                </span>
              </div>
              <div style={{ height: 4, background: "#181818", position: "relative", overflow: "hidden" }}>
                <div style={{
                  position: "absolute", left: 0, top: 0, height: "100%",
                  background: item.color,
                  width: animate ? `${pct}%` : "0%",
                  transition: `width .8s ${i * 0.1}s cubic-bezier(.4,0,.2,1)`,
                  boxShadow: `0 0 8px ${item.color}66`,
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
