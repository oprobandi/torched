import { useEffect, useState } from "react";

export default function Toast({ message, icon = "✅", onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 2400);
    const t2 = setTimeout(() => onDone?.(), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div style={{
      position: "fixed", bottom: 32, left: "50%", transform: "translateX(-50%)",
      zIndex: 9999, animation: leaving ? "toastOut .4s ease forwards" : "toastIn .35s ease both",
      background: "#111", border: "1px solid #2a2a2a",
      boxShadow: "0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,245,60,0.12)",
      padding: "14px 24px", display: "flex", alignItems: "center", gap: 12,
      minWidth: 240, pointerEvents: "none",
    }}>
      <span style={{ fontSize: 16 }}>{icon}</span>
      <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "#ccc", letterSpacing: ".05em" }}>
        {message}
      </span>
      <div style={{
        position: "absolute", bottom: 0, left: 0,
        height: 2, background: "var(--y)",
        animation: "toastBar 2.4s linear forwards",
      }} />
      <style>{`
        @keyframes toastBar {
          from { width: 100%; }
          to   { width: 0%; }
        }
      `}</style>
    </div>
  );
}
