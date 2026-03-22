import { useState } from "react";
import { X, Flame, User, Mail, Check } from "lucide-react";

const PERKS = [
  "Full roast history — unlimited",
  "PDF export of your roast report",
  "Shareable roast card (go viral)",
  "Weekly resume tips via email",
  "Priority access to v1.1 features",
];

export default function SignUpModal({ onClose, onSuccess }) {
  const [step, setStep]       = useState(1);   // 1 = form  2 = success
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit = name.trim().length > 0 && email.includes("@");

  const handleSubmit = () => {
    if (!canSubmit || loading) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 1600);
  };

  /* ── Input helper ─────────────────────────── */
  const InputField = ({ icon: Icon, ...props }) => (
    <div style={{ position: "relative", marginBottom: 12 }}>
      <Icon
        size={14}
        style={{
          position: "absolute", left: 16,
          top: "50%", transform: "translateY(-50%)",
          color: "#444", pointerEvents: "none",
        }}
      />
      <input
        {...props}
        style={{
          width: "100%", background: "#111",
          border: "1px solid #2a2a2a", color: "#fff",
          padding: "14px 16px 14px 44px", fontSize: 14,
          boxSizing: "border-box", transition: "border-color .2s",
          fontFamily: "var(--mono)",
        }}
        onFocus={e  => e.target.style.borderColor = "var(--y)"}
        onBlur={e   => e.target.style.borderColor = "#2a2a2a"}
      />
    </div>
  );

  return (
    <div style={{
      position: "fixed", inset: 0,
      background: "rgba(0,0,0,0.92)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20, backdropFilter: "blur(12px)",
      animation: "fadeIn .25s ease both",
    }}>
      <div style={{
        background: "#0a0a0a", border: "2px solid var(--y)",
        maxWidth: step === 1 ? 820 : 480, width: "100%",
        position: "relative",
        boxShadow: "0 0 80px rgba(212,245,60,0.15)",
        animation: "zoomIn .3s ease both",
        display: step === 1 ? "grid" : "block",
        gridTemplateColumns: step === 1 ? "1fr 1fr" : "1fr",
      }}>

        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: 16, right: 18,
            background: "none", border: "none", color: "#555",
            cursor: "pointer", display: "flex", zIndex: 2,
            transition: "color .2s",
          }}
          onMouseEnter={e => e.currentTarget.style.color = "var(--y)"}
          onMouseLeave={e => e.currentTarget.style.color = "#555"}
        >
          <X size={22} />
        </button>

        {/* ── STEP 1 ── */}
        {step === 1 && (
          <>
            {/* Left panel — perks */}
            <div style={{
              background: "#0d0d0d", padding: "48px 40px",
              borderRight: "1px solid #1a1a1a",
            }}>
              <div style={{
                fontSize: 9, color: "var(--y)", letterSpacing: ".35em",
                textTransform: "uppercase", marginBottom: 16,
              }}>
                Free Forever
              </div>
              <h3 style={{
                fontFamily: "var(--serif)", fontSize: 28,
                fontWeight: 900, fontStyle: "italic", marginBottom: 8, lineHeight: 1.15,
              }}>
                Everything you need to stop getting ignored.
              </h3>
              <p style={{ fontSize: 12, color: "#555", lineHeight: 1.8, marginBottom: 32 }}>
                One account. No card. Immediate access.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {PERKS.map((perk, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 20, height: 20, background: "rgba(212,245,60,0.1)",
                      border: "1px solid rgba(212,245,60,0.25)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <Check size={11} color="var(--y)" />
                    </div>
                    <span style={{ fontSize: 12, color: "#888" }}>{perk}</span>
                  </div>
                ))}
              </div>

              {/* Stat */}
              <div style={{
                marginTop: 40, padding: "16px 20px",
                border: "1px solid #1e1e1e", background: "rgba(212,245,60,0.03)",
              }}>
                <div style={{
                  fontFamily: "var(--serif)", fontSize: 32, fontWeight: 900,
                  fontStyle: "italic", color: "var(--y)",
                }}>
                  94%
                </div>
                <div style={{ fontSize: 11, color: "#555", marginTop: 4 }}>
                  of users report more interview callbacks within 30 days
                </div>
              </div>
            </div>

            {/* Right panel — form */}
            <div style={{ padding: "48px 40px" }}>
              <div style={{
                fontSize: 9, color: "var(--y)", letterSpacing: ".35em",
                textTransform: "uppercase", marginBottom: 12,
              }}>
                Create Your Account
              </div>
              <h2 style={{
                fontFamily: "var(--serif)", fontSize: 26,
                fontWeight: 900, fontStyle: "italic", marginBottom: 28, lineHeight: 1.2,
              }}>
                Access the Full Report
              </h2>

              <InputField
                icon={User}
                placeholder="Your Name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
              <InputField
                icon={Mail}
                type="email"
                placeholder="hacker@career.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
              />

              <button
                onClick={handleSubmit}
                disabled={!canSubmit || loading}
                style={{
                  width: "100%", marginTop: 8,
                  background: canSubmit && !loading ? "var(--y)" : "#1a1a1a",
                  color: canSubmit && !loading ? "#000" : "#444",
                  border: "none", padding: "16px",
                  fontSize: 12, fontWeight: 900,
                  letterSpacing: ".2em", textTransform: "uppercase",
                  cursor: canSubmit && !loading ? "pointer" : "not-allowed",
                  transition: "all .2s",
                }}
                onMouseEnter={e => { if (canSubmit && !loading) e.currentTarget.style.background = "#eeff60"; }}
                onMouseLeave={e => { if (canSubmit && !loading) e.currentTarget.style.background = "var(--y)"; }}
              >
                {loading ? "Igniting System..." : "Get My Full Roast →"}
              </button>

              <p style={{
                textAlign: "center", fontSize: 10, color: "#3a3a3a",
                marginTop: 16, letterSpacing: ".15em", textTransform: "uppercase",
              }}>
                No spam · No card · Just fire
              </p>

              {/* Divider */}
              <div style={{
                display: "flex", alignItems: "center", gap: 12,
                margin: "24px 0",
              }}>
                <div style={{ flex: 1, height: 1, background: "#1a1a1a" }} />
                <span style={{ fontSize: 10, color: "#333" }}>OR</span>
                <div style={{ flex: 1, height: 1, background: "#1a1a1a" }} />
              </div>

              {/* SSO stubs */}
              {[
                { label: "Continue with Google", emoji: "G" },
                { label: "Continue with LinkedIn", emoji: "in" },
              ].map(btn => (
                <button
                  key={btn.label}
                  style={{
                    width: "100%", background: "none", border: "1px solid #222",
                    color: "#777", padding: "13px 16px", fontSize: 12,
                    cursor: "pointer", letterSpacing: ".05em",
                    display: "flex", alignItems: "center", gap: 12,
                    transition: "all .2s", marginBottom: 8,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#444"; e.currentTarget.style.color = "#ccc"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#222"; e.currentTarget.style.color = "#777"; }}
                >
                  <span style={{
                    width: 22, height: 22, background: "#1a1a1a",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10, fontWeight: 700, color: "#888",
                  }}>
                    {btn.emoji}
                  </span>
                  {btn.label}
                </button>
              ))}
            </div>
          </>
        )}

        {/* ── STEP 2 ── */}
        {step === 2 && (
          <div style={{ padding: "60px 48px", textAlign: "center" }}>
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: "rgba(212,245,60,0.08)",
              border: "1px solid rgba(212,245,60,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 24px",
            }}>
              <Flame size={32} color="var(--y)" />
            </div>
            <div style={{
              fontSize: 9, color: "var(--y)", letterSpacing: ".35em",
              textTransform: "uppercase", marginBottom: 12,
            }}>
              Account Created
            </div>
            <h2 style={{
              fontFamily: "var(--serif)", fontSize: 40,
              fontWeight: 900, fontStyle: "italic", color: "var(--y)", marginBottom: 16,
            }}>
              You're In.
            </h2>
            <p style={{ fontSize: 13, color: "#777", lineHeight: 1.85, marginBottom: 36 }}>
              Welcome to Torched, <span style={{ color: "#fff", fontWeight: 700 }}>{name}</span>.<br />
              Your full report is dispatched to{" "}
              <span style={{ color: "#fff", textDecoration: "underline" }}>{email}</span>.
            </p>
            <button
              onClick={() => { onSuccess?.(); onClose(); }}
              style={{
                background: "var(--y)", color: "#000", border: "none",
                padding: "14px 44px", fontSize: 12, fontWeight: 900,
                letterSpacing: ".2em", textTransform: "uppercase", cursor: "pointer",
              }}
            >
              Go to Dashboard →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
