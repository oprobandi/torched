import { useState } from "react";
import { FAQS } from "../constants";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" style={{ padding: "100px 48px", maxWidth: 800, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <div style={{
          fontSize: 9, color: "var(--y)", letterSpacing: ".4em",
          textTransform: "uppercase", marginBottom: 14,
        }}>
          Common Questions
        </div>
        <h2 style={{
          fontFamily: "var(--serif)", fontSize: "clamp(28px,4vw,48px)",
          fontWeight: 900, fontStyle: "italic",
        }}>
          Things people ask before getting torched.
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {FAQS.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div
              key={i}
              style={{
                border: "1px solid",
                borderColor: isOpen ? "rgba(212,245,60,0.35)" : "var(--border2)",
                background: isOpen ? "rgba(212,245,60,0.03)" : "transparent",
                transition: "all .25s",
              }}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                style={{
                  width: "100%", background: "none", border: "none",
                  padding: "22px 28px", display: "flex", alignItems: "center",
                  justifyContent: "space-between", gap: 16,
                  cursor: "pointer", textAlign: "left",
                }}
              >
                <span style={{
                  fontFamily: "var(--serif)", fontSize: 17,
                  fontWeight: 700, color: isOpen ? "var(--y)" : "#ddd",
                  lineHeight: 1.3, transition: "color .2s",
                }}>
                  {faq.q}
                </span>
                <span style={{
                  flexShrink: 0, color: isOpen ? "var(--y)" : "#555",
                  transition: "color .2s",
                }}>
                  {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>

              <div style={{
                maxHeight: isOpen ? 300 : 0,
                overflow: "hidden",
                transition: "max-height .35s cubic-bezier(.4,0,.2,1)",
              }}>
                <p style={{
                  padding: "0 28px 22px",
                  fontSize: 13, color: "var(--muted)", lineHeight: 1.85,
                }}>
                  {faq.a}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
