const LOGO = "data:image/png;base64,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";

const REPO = "https://github.com/umerfaisal1/metron";

const TEAM = [
  ["Umer Faisal", "2024647"],
  ["Abdaal Nazar", "2024006"],
  ["Hafiz Usman Abdullah", "2024190"],
];

const FEATURES = [
  ["Spreadsheets from plain English", "Describe what you need and get columns, sample data and working formulas in an editable grid."],
  ["AI editing", "Ask the agent to add columns, calculate values, change rows or explain the data."],
  ["Editor tools", "Find and replace, multi-column sort and filter, and number, currency, percentage and date formats."],
  ["Import and export", "Open .xlsx, .xls and .csv files in the browser. Export to .xlsx or .csv."],
  ["Charts", "Bar, line, pie, area and scatter charts recommended from the sheet's data."],
  ["Presentations", "Turn data and charts into slide decks, revise single slides, pick a theme and export to PowerPoint or PDF."],
  ["Accounts and sharing", "Sign in with Supabase, save work to the cloud and share a spreadsheet through a public link."],
];

const FLOW = [
  ["You ask", "A prompt, plus the current sheet when editing."],
  ["Gemini picks a tool", "The model answers with a structured function call."],
  ["Metron runs it", "The result is validated and cleaned."],
  ["The screen updates", "The grid, charts or answer appear."],
];

const TOOLS = [
  ["create_spreadsheet", "Builds a new sheet"],
  ["modify_spreadsheet", "Edits the current sheet"],
  ["generate_charts", "Creates visualisations"],
  ["advise_or_explain", "Answers questions about the data"],
  ["recommend_spreadsheet_charts", "Suggests suitable charts"],
  ["create_presentation_deck", "Writes a slide deck"],
  ["revise_presentation_slide", "Rewrites one slide"],
];

const AI = [
  ["Subagents", "Not used. A single Metron AI agent handles spreadsheet tasks."],
  ["Tool calling", "Used. Gemini function calling drives spreadsheets, charts and slides (listed above)."],
  ["MCP", "Not used. Tools are declared directly in the application code."],
  ["Skills", "Built-in instructions and tool definitions teach the AI how to make spreadsheets and presentations. Separately, the supabase, supabase-postgres-best-practices and ui-ux-pro-max agent skills were used during development."],
  ["RAG pipeline", "Not used. There are no embeddings or vector search; sheet data goes straight into the prompt."],
  ["AI models", "Google Gemini: gemini-3.5-flash-lite, gemini-3.5-flash and gemini-3.8-flash. The main agent tries them in that order."],
  ["Fallbacks", "Rule-based logic and local templates keep core features working if the AI is unavailable."],
  ["Optional service", "Gamma API can be configured as another presentation generator."],
];

const STACK = [
  ["Framework", "Next.js (App Router), React, TypeScript"],
  ["Styling and motion", "Tailwind CSS, Framer Motion, Lottie, Lucide icons"],
  ["Spreadsheet", "Handsontable, HyperFormula, SheetJS"],
  ["Charts", "Apache ECharts"],
  ["Slides and export", "PptxGenJS, jsPDF"],
  ["State", "Zustand"],
  ["Backend", "Supabase (PostgreSQL and Auth), Next.js API routes"],
  ["AI SDK", "@google/genai"],
];

const CSS = `
.m{--bg:#f6f9f8;--card:#fff;--ink:#12241f;--soft:#4d635c;--line:#cfddd8;--green:#0f6b4f;--tint:#e4f1ec;
 background:var(--bg);color:var(--ink);font:16px/1.6 "Segoe UI",system-ui,sans-serif;min-height:100vh}
@media(prefers-color-scheme:dark){.m{--bg:#0f1a17;--card:#162420;--ink:#e8f2ee;--soft:#a3bab2;--line:#2d423b;--green:#5fd3a8;--tint:#1d332c;color-scheme:dark}}
.m *{box-sizing:border-box}
.m .wrap{max-width:860px;margin:0 auto;padding:0 20px}
.m header{padding:56px 0 24px}
.m h1{margin:0 0 16px;line-height:0}
.m .logo{width:min(400px,100%);height:auto;background:#fff;padding:14px 16px;border-radius:12px}
.m h2{font-size:1.5rem;margin:48px 0 14px;padding-bottom:8px;border-bottom:2px solid var(--green)}
.m p{margin:0 0 12px;max-width:68ch}
.m nav{display:flex;flex-wrap:wrap;gap:16px;margin-top:16px}
.m a{color:var(--green);font-weight:600}
.m .scroll{overflow-x:auto}
.m table{width:100%;border-collapse:collapse;background:var(--card)}
.m th,.m td{border:1px solid var(--line);padding:9px 12px;text-align:left;vertical-align:top}
.m th{background:var(--tint)}
.m code{font-size:.9em;overflow-wrap:anywhere}
.m ol{padding-left:20px}
.m .video{width:100%;aspect-ratio:16/9;border:1px solid var(--line);border-radius:8px}
.m footer{margin-top:48px;padding:24px 0 48px;border-top:1px solid var(--line)}
`;

function Table({ head, rows }) {
  return (
    <div className="scroll">
      <table>
        {head && <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>}
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? <strong>{c}</strong> : c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  return (
    <div className="m">
      <style>{CSS}</style>
      <div className="wrap">
        <header>
          <h1><img className="logo" src={LOGO} alt="Metron" /></h1>
          <p><strong>AI-powered spreadsheet platform.</strong> Describe it. Generate it. Use it.</p>
          <nav>
            <a href="#demo">Demo video</a>
            <a href="#team">Team</a>
            <a href="#features">Features</a>
            <a href="#ai">AI and technology</a>
            <a href={REPO} target="_blank" rel="noreferrer">GitHub repository</a>
            <a href="https://metronai.netlify.app" target="_blank" rel="noreferrer">Live project</a>
          </nav>
        </header>

        <h2 id="demo">Demo video</h2>
        <iframe className="video" src="https://drive.google.com/file/d/1hdfe6BfZax7jBdKlom7D13ryBabZ8kJq/preview" title="Metron demo video" allow="autoplay; fullscreen" allowFullScreen />
        <p><a href="https://drive.google.com/file/d/1hdfe6BfZax7jBdKlom7D13ryBabZ8kJq/view" target="_blank" rel="noreferrer">Open the video in Google Drive</a></p>

        <h2 id="team">Team members</h2>
        <Table head={["Name", "Registration number"]} rows={TEAM} />

        <h2>About the project</h2>
        <p>Building a spreadsheet by hand means setting up columns, writing formulas, making charts and then copying results into slides. Metron brings that work into one web app.</p>
        <p>You describe what you need in plain English, and an AI agent creates an interactive spreadsheet that you can edit, visualise, present, save and share.</p>

        <h2 id="features">Functionalities</h2>
        <Table rows={FEATURES} />

        <h2>How the agent works</h2>
        <ol>{FLOW.map(([t, d]) => <li key={t}><strong>{t}.</strong> {d}</li>)}</ol>

        <h2 id="ai">Tools the AI can call</h2>
        <Table head={["Tool", "Purpose"]} rows={TOOLS} />

        <h2>Agent components and AI models</h2>
        <Table rows={AI} />

        <h2>Tools and technologies</h2>
        <Table rows={STACK} />

        <footer>
          <p>Live project: <a href="https://metronai.netlify.app" target="_blank" rel="noreferrer">metronai.netlify.app</a></p>
          <p>Source code: <a href={REPO} target="_blank" rel="noreferrer">github.com/umerfaisal1/metron</a></p>
        </footer>
      </div>
    </div>
  );
}
