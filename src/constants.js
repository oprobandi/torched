export const ROAST_EXAMPLES = [
  { line: "5 years of experience, listed under 'Skills: Microsoft Word'", tag: "🔥 Embarrassing" },
  { line: "Objective: 'To obtain a challenging position'... buddy, that tells us nothing", tag: "💀 Generic" },
  { line: "GPA from 2009 is not a flex. Remove it immediately.", tag: "⚰️ Outdated" },
  { line: "Your font is Comic Sans. I have no words.", tag: "🚨 Critical" },
  { line: "'References available upon request' — it's 2025, we all know this", tag: "😭 Boomer" },
];

export const MOCK_ROAST = [
  {
    type: "burn",
    text: "Your 'Summary' section is just your job title written in different fonts — congratulations, you've invented the world's most useless paragraph.",
  },
  {
    type: "burn",
    text: "You have 'team player' listed as a skill. Every single recruiter's eyes just glazed over and died a little inside.",
  },
  {
    type: "burn",
    text: "Your most recent job ended in 2022 and there's a 2-year gap with zero explanation. Bold choice. Criminal choice.",
  },
  {
    type: "fix",
    text: "Replace that 'Objective' with a punchy 2-line summary that names the role, your top achievement, and a measurable number.",
  },
  {
    type: "fix",
    text: "Cut 'team player', 'hard-working', 'detail-oriented'. Add actual tools: Figma, SQL, Salesforce — things that appear in keyword searches.",
  },
  {
    type: "fix",
    text: "Address the gap. Freelancing, caregiving, learning — anything beats silence. One line is all it takes.",
  },
];

export const SCORE_BREAKDOWN = [
  { label: "Clarity",     score: 4, max: 10, color: "#ef4444" },
  { label: "Impact",      score: 2, max: 10, color: "#ef4444" },
  { label: "Keywords",    score: 5, max: 10, color: "#f97316" },
  { label: "Formatting",  score: 6, max: 10, color: "#eab308" },
  { label: "Originality", score: 1, max: 10, color: "#ef4444" },
];

export const STATS = [
  { value: "2.4M",   label: "Resumes Torched" },
  { value: "94%",    label: "Interview Rate Boost" },
  { value: "3.2s",   label: "Avg Roast Time" },
  { value: "9.8/10", label: "Brutality Score" },
];

export const ROAST_STAGES = [
  "Reading resume...",
  "Wincing...",
  "Taking notes...",
  "Collecting evidence...",
  "Writing burns...",
];

export const FEATURES = [
  {
    emoji: "🔥",
    title: "Brutal Honesty",
    desc: "No sugar-coating. Real feedback that hiring managers think but never say.",
  },
  {
    emoji: "⚡",
    title: "Instant Results",
    desc: "Paste or describe your resume. Get roasted in under 10 seconds.",
  },
  {
    emoji: "📈",
    title: "Actionable Fixes",
    desc: "Every burn comes with a concrete improvement. Not just what's wrong — how to fix it.",
  },
  {
    emoji: "🔗",
    title: "Share Your Roast",
    desc: "Your roast generates a shareable card. Commiserate with friends. Go viral.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Sarah K.",
    role: "Product Designer → Senior PM at Stripe",
    score: "2.1",
    before: "Had 'passionate self-starter' in my summary. Torched called it 'the beige wallpaper of professional language.'",
    after: "Rewrote everything. Got 3 interviews in a week.",
    avatar: "SK",
  },
  {
    name: "Marcus T.",
    role: "Dev Bootcamp Grad → SWE at Shopify",
    score: "3.8",
    before: "Listed my GPA, my high school, and 'proficient in Microsoft Word.' A trifecta of crimes.",
    after: "Cleaned it up cold. Offer in 3 weeks.",
    avatar: "MT",
  },
  {
    name: "Priya N.",
    role: "Marketing Mgr → Director at Notion",
    score: "4.5",
    before: "My resume had a 'Personal Interests' section. It said 'hiking and cooking.' It was deleted on sight.",
    after: "Landed Director-level. $40K salary bump.",
    avatar: "PN",
  },
];

export const FAQS = [
  {
    q: "Is my resume data stored anywhere?",
    a: "Not until you create an account. Everything you paste is processed in-session only — we never log or store guest submissions. Once you sign up, your roast history lives in your encrypted account.",
  },
  {
    q: "How is this different from a resume checker?",
    a: "Resume checkers tell you to 'add more action verbs.' Torched tells you your summary reads like it was written by someone who has never had a personality. We go line by line, with context, tone, and actual fixes — not checkboxes.",
  },
  {
    q: "Is it actually free?",
    a: "Yes. One full roast is free, no card required. The free tier includes your roast score, burns, and fixes. Signing up unlocks history, PDF export, a shareable card, and unlimited re-roasts.",
  },
  {
    q: "What kind of resumes does this work for?",
    a: "All of them. Tech, finance, creative, operations, entry-level, executive. The AI adapts its lens to the context of your resume — a junior dev gets different feedback than a VP of Sales.",
  },
  {
    q: "Can I use this for cover letters?",
    a: "Cover letter roasting is coming in v1.1. Sign up to get notified — and yes, we expect it to be even more devastating than resume mode.",
  },
];
