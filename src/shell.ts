// HTML shell + inline client JS. Preact + htm loaded from esm.sh; no build step.

export function renderShell(): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>forge dashboard</title>
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>${CSS}</style>
</head>
<body>
<div id="app"></div>
<script type="module">${CLIENT_JS}</script>
</body>
</html>`;
}

const CSS = String.raw`
:root {
  --bg: #0e0e10;
  --bg-elev: #17171a;
  --bg-elev-2: #1f1f24;
  --border: #2a2a31;
  --fg: #e5e5e7;
  --fg-dim: #9a9aa3;
  --fg-faint: #5d5d65;
  --accent: #7a9fff;
  --ok: #4ade80;
  --warn: #facc15;
  --err: #f87171;
  --info: #60a5fa;
  --magenta: #c084fc;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font: 14px/1.5 ui-sans-serif, system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--fg);
}
.app {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 24px 96px;
}
h1, h2, h3 { margin: 0; font-weight: 600; }
h1 { font-size: 18px; }
h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--fg-dim); margin-bottom: 8px; }
.muted { color: var(--fg-dim); }
.faint { color: var(--fg-faint); }
.mono { font-family: ui-monospace, "SF Mono", Menlo, monospace; }
.row { display: flex; gap: 12px; align-items: baseline; }

header.topbar {
  display: flex; justify-content: space-between; align-items: center;
  padding-bottom: 16px; border-bottom: 1px solid var(--border);
}
header.topbar .status-dot {
  display: inline-block; width: 8px; height: 8px; border-radius: 50%;
  background: var(--ok); margin-right: 6px;
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }

section.in-flight {
  margin-top: 20px;
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 16px;
}
section.in-flight .item {
  display: grid;
  grid-template-columns: 140px 1fr auto;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
}
section.in-flight .item:last-child { border-bottom: none; }
section.in-flight .empty { color: var(--fg-faint); font-style: italic; }

section.feed { margin-top: 24px; }
.card {
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: background 0.1s;
}
.card:hover { background: var(--bg-elev-2); }
.card .head {
  display: flex; justify-content: space-between; align-items: center; gap: 12px;
  margin-bottom: 8px;
}
.card .agent {
  font-weight: 600;
  color: var(--fg);
}
.card .context {
  font-size: 12px;
  color: var(--fg-dim);
}
.card .preview {
  font-size: 13px;
  color: var(--fg-dim);
  white-space: pre-wrap;
  max-height: 60px;
  overflow: hidden;
  position: relative;
}
.card .preview::after {
  content: "";
  position: absolute; bottom: 0; left: 0; right: 0; height: 24px;
  background: linear-gradient(to bottom, transparent, var(--bg-elev));
}

.badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.02em;
}
.badge.status-complete { background: rgba(74, 222, 128, 0.15); color: var(--ok); }
.badge.status-failed { background: rgba(248, 113, 113, 0.15); color: var(--err); }
.badge.status-awaiting_gate { background: rgba(250, 204, 21, 0.15); color: var(--warn); }
.badge.status-awaiting_red { background: rgba(96, 165, 250, 0.15); color: var(--info); }
.badge.status-awaiting_human_input { background: rgba(192, 132, 252, 0.15); color: var(--magenta); }
.badge.status-blocked_by_red { background: rgba(248, 113, 113, 0.15); color: var(--err); }
.badge.status-running { background: rgba(96, 165, 250, 0.15); color: var(--info); }
.badge.status-pending { background: rgba(154, 154, 163, 0.15); color: var(--fg-dim); }

.detail-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.7);
  display: flex; justify-content: center; align-items: flex-start;
  z-index: 10;
  padding: 40px 24px;
  overflow-y: auto;
}
.detail {
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: 8px;
  width: 100%; max-width: 900px;
  padding: 24px;
}
.detail .close {
  float: right; cursor: pointer; color: var(--fg-dim); font-size: 20px; line-height: 1;
}
.detail pre {
  background: var(--bg); padding: 12px; border-radius: 4px;
  overflow-x: auto; font-size: 12px;
  max-height: 400px; overflow-y: auto;
}
.detail .log { font-size: 11px; max-height: 300px; }
.detail h3 { margin: 16px 0 8px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--fg-dim); }

/* Markdown rendering inside cards. */
.md p { margin: 0 0 8px; }
.md p:last-child { margin-bottom: 0; }
.md code { background: var(--bg); padding: 1px 4px; border-radius: 3px; font-size: 12px; }
.md pre { background: var(--bg); padding: 8px; border-radius: 4px; overflow-x: auto; }
.md ul, .md ol { margin: 4px 0 8px; padding-left: 20px; }
.md a { color: var(--accent); }
.md strong { color: var(--fg); }
`;

const CLIENT_JS = String.raw`
import { h, render } from "https://esm.sh/preact@10.24.0";
import { useState, useEffect, useCallback } from "https://esm.sh/preact@10.24.0/hooks";
import htm from "https://esm.sh/htm@3.1.1";
import { marked } from "https://esm.sh/marked@14.1.4";

const html = htm.bind(h);
const POLL_MS = 2000;

function App() {
  const [feed, setFeed] = useState([]);
  const [inFlight, setInFlight] = useState([]);
  const [error, setError] = useState(null);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const poll = useCallback(async () => {
    try {
      const [feedRes, ifRes] = await Promise.all([
        fetch("/api/feed?limit=100"),
        fetch("/api/in-flight"),
      ]);
      if (feedRes.ok) setFeed(await feedRes.json());
      if (ifRes.ok) setInFlight(await ifRes.json());
      setError(null);
    } catch (e) {
      setError(String(e));
    }
  }, []);

  useEffect(() => {
    poll();
    const id = setInterval(poll, POLL_MS);
    return () => clearInterval(id);
  }, [poll]);

  return html\`
    <div class="app">
      <header class="topbar">
        <h1><span class="status-dot"></span>forge activity</h1>
        <div class="muted mono">\${new Date().toLocaleTimeString()}</div>
      </header>

      \${error ? html\`<div class="card" style="color: var(--err);">Error: \${error}</div>\` : null}

      <section class="in-flight">
        <h2>In flight</h2>
        \${inFlight.length === 0
          ? html\`<div class="empty">No live tasks. The dashboard polls every \${POLL_MS / 1000}s.</div>\`
          : inFlight.map((t) => html\`<\${InFlightItem} key=\${t.taskId} task=\${t} onClick=\${() => setSelectedTaskId(t.taskId)} />\`)
        }
      </section>

      <section class="feed">
        <h2>Recent agent outputs</h2>
        \${feed.length === 0
          ? html\`<div class="muted">No completed agent outputs yet.</div>\`
          : feed.map((e) => html\`<\${FeedCard} key=\${e.taskId} entry=\${e} onClick=\${() => setSelectedTaskId(e.taskId)} />\`)
        }
      </section>

      \${selectedTaskId ? html\`<\${TaskDetail} taskId=\${selectedTaskId} onClose=\${() => setSelectedTaskId(null)} />\` : null}
    </div>
  \`;
}

function InFlightItem({ task, onClick }) {
  const projectLabel = task.projectDir ? task.projectDir.split("/").slice(-2).join("/") : "—";
  return html\`
    <div class="item" onClick=\${onClick}>
      <span class="badge status-\${task.status}">\${task.status.replace(/_/g, " ")}</span>
      <div>
        <div><strong>\${task.agentRole}</strong> <span class="faint">·</span> <span class="muted">\${task.runTitle}</span></div>
        <div class="faint mono" style="font-size: 11px;">\${projectLabel} · \${task.phase} · \${task.taskId}</div>
      </div>
      <div class="muted mono" style="font-size: 11px;">\${formatRelativeTime(task.startedAt)}</div>
    </div>
  \`;
}

function FeedCard({ entry, onClick }) {
  const projectLabel = entry.projectDir ? entry.projectDir.split("/").slice(-2).join("/") : "—";
  const preview = renderPreview(entry);
  return html\`
    <div class="card" onClick=\${onClick}>
      <div class="head">
        <div>
          <span class="agent">\${entry.agentRole}</span>
          <span class="faint"> · </span>
          <span class="context">\${entry.runTitle}</span>
        </div>
        <div class="row">
          <span class="badge status-\${entry.status}">\${entry.status.replace(/_/g, " ")}</span>
          <span class="muted mono" style="font-size: 11px;">\${formatRelativeTime(entry.completedAt)}</span>
        </div>
      </div>
      <div class="context faint mono" style="font-size: 11px; margin-bottom: 8px;">
        \${projectLabel} · \${entry.workflow} · \${entry.phase}
      </div>
      \${preview}
    </div>
  \`;
}

function renderPreview(entry) {
  const r = entry.result;
  if (!r || typeof r !== "object") {
    return html\`<div class="preview muted">(no result)</div>\`;
  }
  // First-pass: use diff_summary, summary, notes, verdict, or stringified JSON.
  const text =
    r.diff_summary ??
    r.summary ??
    r.notes ??
    (r.verdict ? \`verdict: \${r.verdict} (confidence \${r.confidence ?? "?"})\` : null) ??
    JSON.stringify(r, null, 2);
  return html\`<div class="preview">\${text.toString().slice(0, 400)}</div>\`;
}

function TaskDetail({ taskId, onClose }) {
  const [detail, setDetail] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(\`/api/task/\${encodeURIComponent(taskId)}\`);
        if (!res.ok) { setErr("not found"); return; }
        const d = await res.json();
        if (!cancelled) setDetail(d);
      } catch (e) { if (!cancelled) setErr(String(e)); }
    })();
    return () => { cancelled = true; };
  }, [taskId]);

  return html\`
    <div class="detail-overlay" onClick=\${onClose}>
      <div class="detail" onClick=\${(e) => e.stopPropagation()}>
        <span class="close" onClick=\${onClose}>×</span>
        \${!detail ? html\`<div class="muted">\${err ?? "loading..."}</div>\` : html\`
          <h1>\${detail.task.agentRole} <span class="muted">·</span> <span class="muted">\${detail.task.runTitle}</span></h1>
          <div class="faint mono" style="font-size: 11px; margin: 8px 0 16px;">
            \${detail.task.taskId} · \${detail.task.phase} · \${detail.task.status}
          </div>

          <h3>Result</h3>
          <pre>\${JSON.stringify(detail.task.result, null, 2)}</pre>

          \${detail.verdicts.length > 0 ? html\`
            <h3>Verdicts (\${detail.verdicts.length})</h3>
            \${detail.verdicts.map((v) => html\`
              <div class="card" style="cursor: default;">
                <strong>\${v.redRole}</strong>
                <span class="badge status-\${v.verdict === "pass" ? "complete" : v.verdict === "fail" ? "failed" : "pending"}">\${v.verdict}</span>
                <span class="muted">authority: \${v.authority}</span>
                <span class="muted">confidence: \${v.confidence.toFixed(2)}</span>
                \${v.findings && v.findings.length > 0 ? html\`
                  <pre style="margin-top: 8px;">\${JSON.stringify(v.findings, null, 2)}</pre>
                \` : null}
              </div>
            \`)}
          \` : null}

          \${detail.gates.length > 0 ? html\`
            <h3>Gates (\${detail.gates.length})</h3>
            \${detail.gates.map((g) => html\`
              <div class="card" style="cursor: default;">
                <strong>\${g.decision}</strong> by \${g.decidedBy} at \${g.decidedAt}
                \${g.rationale ? html\`<div class="md" style="margin-top: 6px;">\${g.rationale}</div>\` : null}
              </div>
            \`)}
          \` : null}

          \${detail.stdoutLog ? html\`
            <h3>Container stdout (\${(detail.stdoutLog.length / 1024).toFixed(1)} KB)</h3>
            <pre class="log">\${truncate(detail.stdoutLog, 8000)}</pre>
          \` : null}

          \${detail.stderrLog && detail.stderrLog.trim().length > 0 ? html\`
            <h3>Container stderr</h3>
            <pre class="log">\${detail.stderrLog}</pre>
          \` : null}
        \`}
      </div>
    </div>
  \`;
}

function formatRelativeTime(iso) {
  if (!iso) return "—";
  const then = new Date(iso).getTime();
  const now = Date.now();
  const sec = Math.floor((now - then) / 1000);
  if (sec < 60) return \`\${sec}s ago\`;
  const min = Math.floor(sec / 60);
  if (min < 60) return \`\${min}m ago\`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return \`\${hr}h ago\`;
  const day = Math.floor(hr / 24);
  return \`\${day}d ago\`;
}

function truncate(s, max) {
  if (s.length <= max) return s;
  return s.slice(0, max) + \`\\n... (\${s.length - max} more chars)\`;
}

render(h(App), document.getElementById("app"));
`;
