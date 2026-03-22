import { useRef, useState } from "react";
import { Flame, ArrowRight, X, ShieldCheck } from "lucide-react";
import { MOCK_ROAST, ROAST_STAGES } from "../constants";
import RoastResult from "./RoastResult";

export default function Demo({ onSignUp, onToast, demoRef }) {
  const [resumeText, setResumeText] = useState("");
  const [phase, setPhase] = useState("idle"); // idle | roasting | result
  const [roastProgress, setRoastProgress] = useState(0);

  const handleRoast = () => {
    if (!resumeText.trim()) return;
    setPhase("roasting");
    setRoastProgress(0);
    let p = 0;
    const interval = setInterval(() => {
      p++;
      setRoastProgress(p);
      if (p >= ROAST_STAGES.length) {
        clearInterval(interval);
        setTimeout(() => setPhase("result"), 700);
      }
    }, 520);
  };

  const reset = () => { setPhase("idle"); setResumeText(""); setRoastProgress(0); };

  return (
    <section ref={demoRef} style={{ padding: "0 48px 100px", maxWidth: 900, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{
          fontSize: 10, color: "var(--y)", letterSpacing: ".35em",
          textTransform: "uppercase", marginBottom: 14,
        }}>
          No signup required
        </div>
        <h2 style={{
          fontFamily: "var(--serif)", fontSize: "clamp(32px,5vw,56px)",
          fontWeight: 900, fontStyle: "italic",
        }}>
          Try it right now.
        </h2>
      </div>

      {/* Card */}
      <div style={{ border: "1px solid var(--border)", background: "var(--bg2)", padding: 40 }}>
        {/* Tab bar */}
        <div style={{ display: "flex", borderBottom: "1px solid var(--border)", marginBottom: 28 }}>
          {["Paste Text", "Describe It"].map((tab, i) => (
            <div key={i} style={{
              padding: "10px 24px", fontSize: 10, letterSpacing: ".22em",
              textTransform: "uppercase", cursor: "pointer",
              color: i === 0 ? "var(--y)" : "var(--muted2)",
              borderBottom: i === 0 ? "2px solid var(--y)" : "2px solid transparent",
              marginBottom: -1, transition: "color .2s",
            }}>
              {tab}
            </div>
          ))}
        </div>

        {/* IDLE */}
        {phase === "idle" && (
          <>
            <textarea
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
              placeholder={`Paste your resume text here...\n\nExample:\nJohn Smith\nObjective: To obtain a challenging position...\n\nSkills: Microsoft Word, Team Player, Hard Worker...\n\nExperience:\nManaged projects and leveraged synergies across stakeholder teams...`}
              style={{
                width: "100%", minHeight: 240, background: "var(--bg)",
                border: "1px solid #1e1e1e", color: "var(--text3)",
                padding: 20, fontSize: 12, lineHeight: 1.85,
                resize: "vertical", transition: "border-color .2s",
              }}
              onFocus={e => e.target.style.borderColor = "var(--y)"}
              onBlur={e => e.target.style.borderColor = "#1e1e1e"}
            />
            <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div style={{ fontSize: 10, color: "var(--muted3)" }}>
                {resumeText.split(/\s+/).filter(Boolean).length} words
              </div>
              <button
                onClick={handleRoast}
                disabled={!resumeText.trim()}
                style={{
                  background: resumeText.trim() ? "var(--y)" : "#161616",
                  color: resumeText.trim() ? "#000" : "#333",
                  border: "none", padding: "15px 36px", fontSize: 11, fontWeight: 900,
                  cursor: resumeText.trim() ? "pointer" : "not-allowed",
                  letterSpacing: ".2em", textTransform: "uppercase",
                  transition: "all .25s", display: "flex", alignItems: "center", gap: 8,
                }}
                onMouseEnter={e => { if (resumeText.trim()) e.currentTarget.style.background = "#eeff60"; }}
                onMouseLeave={e => { if (resumeText.trim()) e.currentTarget.style.background = "var(--y)"; }}
              >
                <Flame size={13} /> Torch It <ArrowRight size={13} />
              </button>
            </div>
          </>
        )}

        {/* ROASTING */}
        {phase === "roasting" && (
          <div style={{ padding: "48px 0", textAlign: "center" }}>
            <div style={{ position: "relative", width: 64, height: 64, margin: "0 auto 28px" }}>
              <Flame size={64} color="var(--y)" style={{ animation: "pulse 1s infinite" }} />
              <div style={{
                position: "absolute", inset: 0, borderRadius: "50%",
                border: "2px solid rgba(212,245,60,0.35)",
                animation: "ping 1.2s infinite",
              }} />
            </div>
            <h3 style={{
              fontFamily: "var(--serif)", fontSize: 26, fontWeight: 900,
              fontStyle: "italic", marginBottom: 32,
            }}>
              System Combustion in Progress...
            </h3>

            {/* Progress bar */}
            <div style={{ height: 2, background: "#181818", maxWidth: 320, margin: "0 auto 32px", position: "relative", overflow: "hidden" }}>
              <div style={{
                position: "absolute", left: 0, top: 0, height: "100%",
                background: "var(--y)",
                width: `${(roastProgress / ROAST_STAGES.length) * 100}%`,
                transition: "width .5s ease",
                boxShadow: "0 0 10px rgba(212,245,60,0.5)",
              }} />
            </div>

            <div style={{ maxWidth: 300, margin: "0 auto", display: "flex", flexDirection: "column", gap: 14 }}>
              {ROAST_STAGES.map((stage, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  opacity: i < roastProgress ? 1 : .2,
                  transition: "opacity .3s",
                  color: i < roastProgress ? "var(--y)" : "var(--muted)",
                }}>
                  <div style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: i < roastProgress ? "var(--y)" : "#2a2a2a",
                    flexShrink: 0, transition: "background .3s",
                  }} />
                  <span style={{
                    fontSize: 10, letterSpacing: ".22em",
                    textTransform: "uppercase", flex: 1, textAlign: "left",
                  }}>
                    {stage}
                  </span>
                  {i < roastProgress && <ShieldCheck size={12} />}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RESULT */}
        {phase === "result" && (
          <div style={{ animation: "zoomIn .45s ease both" }}>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              flexWrap: "wrap", gap: 12, marginBottom: 28,
              paddingBottom: 20, borderBottom: "1px solid var(--border)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{
                  fontFamily: "var(--serif)", fontSize: 40, fontWeight: 900,
                  fontStyle: "italic", color: "var(--red)", lineHeight: 1,
                }}>
                  3.2<span style={{ color: "#333", fontSize: 20, fontStyle: "normal", fontWeight: 400, fontFamily: "var(--mono)" }}>/10</span>
                </div>
                <div>
                  <div style={{ fontSize: 9, color: "var(--y)", letterSpacing: ".2em", textTransform: "uppercase", marginBottom: 4 }}>
                    Torched Diagnostics
                  </div>
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>
                    System integrity compromised. High fluff detected.
                  </div>
                </div>
              </div>
              <button
                onClick={reset}
                style={{
                  background: "none", border: "1px solid #2a2a2a", color: "var(--muted)",
                  padding: "8px 16px", fontSize: 10, cursor: "pointer",
                  letterSpacing: ".1em", display: "flex", alignItems: "center", gap: 6,
                  transition: "all .2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "#555"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "#2a2a2a"; }}
              >
                <X size={11} /> New Sequence
              </button>
            </div>
            <RoastResult items={MOCK_ROAST} onSave={onSignUp} onToast={onToast} />
          </div>
        )}
      </div>

      {phase === "idle" && (
        <p style={{ marginTop: 14, fontSize: 10, color: "var(--muted3)", textAlign: "center", letterSpacing: ".1em" }}>
          Processed in-session only. Nothing is stored until you sign up.
        </p>
      )}
    </section>
  );
}
