const MESSAGES = [
  "🔥 No more mediocre resumes",
  "·",
  "Honesty is the best recruiter",
  "·",
  "Get torched, get hired",
  "·",
  "2.4M resumes destroyed",
  "·",
  "Stop submitting into the void",
  "·",
  "Evidence of failed careers",
  "·",
];

export default function Ticker() {
  const content = [...MESSAGES, ...MESSAGES].join("   ");

  return (
    <div style={{
      position: "fixed", top: 64, left: 0, right: 0, zIndex: 99,
      background: "var(--y)", height: 30,
      display: "flex", alignItems: "center", overflow: "hidden",
    }}>
      <div style={{
        display: "flex", whiteSpace: "nowrap",
        animation: "ticker 28s linear infinite",
        fontFamily: "var(--mono)", fontSize: 10, fontWeight: 700,
        letterSpacing: ".22em", color: "#000", textTransform: "uppercase",
      }}>
        {[...Array(3)].map((_, i) => (
          <span key={i} style={{ paddingRight: 80 }}>
            🔥 No more mediocre resumes &nbsp;·&nbsp; Honesty is the best recruiter &nbsp;·&nbsp;
            Get torched, get hired &nbsp;·&nbsp; 2.4M resumes destroyed &nbsp;·&nbsp;
            Stop submitting into the void &nbsp;·&nbsp; Evidence of failed careers
          </span>
        ))}
        {[...Array(3)].map((_, i) => (
          <span key={`b${i}`} style={{ paddingRight: 80 }}>
            🔥 No more mediocre resumes &nbsp;·&nbsp; Honesty is the best recruiter &nbsp;·&nbsp;
            Get torched, get hired &nbsp;·&nbsp; 2.4M resumes destroyed &nbsp;·&nbsp;
            Stop submitting into the void &nbsp;·&nbsp; Evidence of failed careers
          </span>
        ))}
      </div>
    </div>
  );
}
