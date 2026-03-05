import { useState } from "react";
import "./Dashboard.css";

const NAV_MAIN = [
  { icon: "▦",  label: "Overview"               },
  { icon: "📊", label: "Analytics"              },
  { icon: "👥", label: "Users",    badge: "12"  },
  { icon: "💳", label: "Billing"                },
  { icon: "📦", label: "Projects"               },
  { icon: "🔔", label: "Alerts",   badge: "3"   },
];

const STATS = [
  { icon: "💰", cls: "purple", label: "Total Revenue", value: "$48,295", trend: "+12.4%", up: true,  sparks: [40,55,45,70,60,80,75,95] },
  { icon: "👤", cls: "blue",   label: "Active Users",  value: "3,842",   trend: "+8.1%",  up: true,  sparks: [30,50,40,60,55,70,65,80] },
  { icon: "🛒", cls: "green",  label: "Conversions",   value: "1,209",   trend: "+5.7%",  up: true,  sparks: [50,45,60,55,70,65,80,75] },
  { icon: "⚡", cls: "orange", label: "Bounce Rate",   value: "24.3%",   trend: "-2.8%",  up: false, sparks: [80,75,70,65,60,55,50,45] },
];

const BAR_DATA = [
  { label: "Jan", primary: 55, secondary: 40 },
  { label: "Feb", primary: 72, secondary: 53 },
  { label: "Mar", primary: 60, secondary: 65 },
  { label: "Apr", primary: 88, secondary: 72 },
  { label: "May", primary: 79, secondary: 60 },
  { label: "Jun", primary: 95, secondary: 80 },
  { label: "Jul", primary: 83, secondary: 70 },
];

const DONUT_DATA = [
  { label: "Direct",   pct: 38, color: "#7c5cfc" },
  { label: "Organic",  pct: 27, color: "#5b8dee" },
  { label: "Referral", pct: 21, color: "#3ecf8e" },
  { label: "Social",   pct: 14, color: "#f5a623" },
];

const ACTIVITIES = [
  { icon: "🧑‍💻", bg: "rgba(124,92,252,0.18)", text: "Alex Rivera signed up for a Pro plan",      bold: "Alex Rivera",  time: "2 min ago"  },
  { icon: "💳",  bg: "rgba(62,207,142,0.18)",  text: "$2,400 payment received from Acme Corp",    bold: "$2,400",       time: "18 min ago" },
  { icon: "⚠️",  bg: "rgba(245,166,35,0.18)",  text: "Server load exceeded 85% threshold",        bold: "85%",          time: "41 min ago" },
  { icon: "🚀",  bg: "rgba(91,141,238,0.18)",   text: "Version v3.2.1 deployed successfully",     bold: "v3.2.1",       time: "1 hr ago"   },
  { icon: "👤",  bg: "rgba(124,92,252,0.18)",   text: "Jamie Chen updated their profile",         bold: "Jamie Chen",   time: "2 hr ago"   },
];

const USERS = [
  { name: "Alex Rivera", color: "#7c5cfc", status: "active",  score: 94 },
  { name: "Jamie Chen",  color: "#5b8dee", status: "active",  score: 87 },
  { name: "Sam Torres",  color: "#3ecf8e", status: "pending", score: 63 },
  { name: "Riley Park",  color: "#f5a623", status: "offline", score: 41 },
];

const PROGRESS = [
  { label: "Sales Target",     pct: 78, color: "#7c5cfc" },
  { label: "User Acquisition", pct: 62, color: "#5b8dee" },
  { label: "Support Tickets",  pct: 44, color: "#3ecf8e" },
  { label: "Uptime",           pct: 99, color: "#f5a623" },
];

function ActivityText({ text, bold }) {
  const parts = text.split(bold);
  return <span>{parts[0]}<strong>{bold}</strong>{parts[1]}</span>;
}

function DonutChart() {
  const R = 58, cx = 76, cy = 76;
  const circ = 2 * Math.PI * R;
  let offset = 0;
  const slices = DONUT_DATA.map((d) => {
    const dash  = (d.pct / 100) * circ;
    const slice = { ...d, dash, gap: circ - dash, offset };
    offset += dash;
    return slice;
  });
  return (
    <div className="donut-wrap">
      <svg width="152" height="152" className="donut-svg">
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="20" />
        {slices.map((s, i) => (
          <circle key={i} cx={cx} cy={cy} r={R} fill="none"
            stroke={s.color} strokeWidth="20"
            strokeDasharray={`${s.dash} ${s.gap}`}
            strokeDashoffset={-s.offset + circ / 4}
          />
        ))}
        <text x={cx} y={cy - 7}  textAnchor="middle" fill="#f0f0f8" fontSize="19" fontWeight="800" fontFamily="JetBrains Mono, monospace">72%</text>
        <text x={cx} y={cx + 12} textAnchor="middle" fill="#9090b0" fontSize="10" fontFamily="Outfit, sans-serif">AVG SHARE</text>
      </svg>
      <div className="donut-legend">
        {DONUT_DATA.map((d, i) => (
          <div className="d-legend-row" key={i}>
            <span className="d-legend-left">
              <span className="d-dot" style={{ background: d.color }} />
              {d.label}
            </span>
            <span className="d-val">{d.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard({ onSignOut }) {
  const [activeNav, setActiveNav] = useState("Overview");
  const [chartRange, setChartRange] = useState("6M");

  return (
    <div className="dashboard-layout">
      {/* ── TOP NAV ── */}
      <nav className="topnav">
        <div className="nav-brand">
          <div className="brand-mark">✦</div>
          <span className="brand-name">NexusApp</span>
        </div>

        <div className="nav-links">
          {NAV_MAIN.map((item) => (
            <div
              key={item.label}
              className={`nav-link ${activeNav === item.label ? "active" : ""}`}
              onClick={() => setActiveNav(item.label)}
            >
              <span className="nav-link-icon">{item.icon}</span>
              {item.label}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          ))}
        </div>

        <div className="nav-right">
          <div className="nav-search">🔍 Search…</div>
          <div className="nav-icon-btn">
            🔔
            <span className="notif-pip" />
          </div>
          <div className="nav-icon-btn">⚙️</div>
          <div className="user-chip">
            <div className="user-chip-avatar">AR</div>
            <span className="user-chip-name">Alex</span>
          </div>
          {/* ── SIGN OUT ── */}
          <button className="signout-btn" onClick={onSignOut}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Sign out
          </button>
        </div>
      </nav>

      {/* ── PAGE CONTENT ── */}
      <div className="page-content">

        {/* HERO */}
        <div className="hero-banner">
          <div className="hero-left">
            <div className="hero-greeting">Thursday, March 5, 2026</div>
            <div className="hero-title">Good morning, <span>Alex Rivera</span> 👋</div>
            <div className="hero-meta">
              <span>Admin Dashboard</span>
              <span className="hero-meta-dot" />
              <span>Last updated: just now</span>
              <span className="hero-meta-dot" />
              <span style={{ color: "#3ecf8e" }}>● All systems operational</span>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-stat">
              <div className="hero-stat-val">$48K</div>
              <div className="hero-stat-label">Revenue</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-val">3.8K</div>
              <div className="hero-stat-label">Users</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-val">99.9%</div>
              <div className="hero-stat-label">Uptime</div>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          {STATS.map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-top">
                <div className={`stat-icon-wrap ${s.cls}`}>{s.icon}</div>
                <span className={`stat-trend ${s.up ? "up" : "down"}`}>
                  {s.up ? "▲" : "▼"} {s.trend}
                </span>
              </div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="sparkline">
                {s.sparks.map((h, i) => (
                  <div key={i} className="spark-bar"
                    style={{ height: `${h}%`, background: s.up ? "var(--accent)" : "var(--danger)", borderRadius: "3px 3px 0 0" }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CHARTS */}
        <div className="main-grid">
          <div className="card">
            <div className="card-head">
              <div>
                <div className="card-title">Revenue Overview</div>
                <div className="card-sub">Current vs Previous period</div>
              </div>
              <div className="pill-row">
                {["1M","3M","6M","1Y"].map((r) => (
                  <button key={r} className={`pill ${chartRange === r ? "active" : ""}`} onClick={() => setChartRange(r)}>{r}</button>
                ))}
              </div>
            </div>
            <div className="bar-chart">
              {BAR_DATA.map((d) => (
                <div className="bar-col" key={d.label}>
                  <div className="bar-pair">
                    <div className="bar primary"   style={{ height: `${d.primary}%` }} />
                    <div className="bar secondary" style={{ height: `${d.secondary}%` }} />
                  </div>
                  <span className="bar-lbl">{d.label}</span>
                </div>
              ))}
            </div>
            <div className="chart-legend">
              <span className="legend-pip"><span className="pip" style={{ background: "var(--accent)" }} /> Current</span>
              <span className="legend-pip"><span className="pip" style={{ background: "rgba(91,141,238,0.5)" }} /> Previous</span>
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <div>
                <div className="card-title">Traffic Sources</div>
                <div className="card-sub">Channel distribution</div>
              </div>
            </div>
            <DonutChart />
          </div>
        </div>

        {/* BOTTOM */}
        <div className="bottom-grid">
          {/* Activity */}
          <div className="card">
            <div className="card-head">
              <div>
                <div className="card-title">Recent Activity</div>
                <div className="card-sub">Latest system events</div>
              </div>
              <button className="pill">View all</button>
            </div>
            <div className="activity-feed">
              {ACTIVITIES.map((a, i) => (
                <div className="activity-row" key={i}>
                  <div className="act-icon" style={{ background: a.bg }}>{a.icon}</div>
                  <div className="act-body">
                    <div className="act-text"><ActivityText text={a.text} bold={a.bold} /></div>
                    <div className="act-time">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Users */}
          <div className="card">
            <div className="card-head">
              <div>
                <div className="card-title">Top Users</div>
                <div className="card-sub">By engagement score</div>
              </div>
              <button className="pill">Manage</button>
            </div>
            <table className="dash-table">
              <thead>
                <tr><th>User</th><th>Status</th><th>Score</th></tr>
              </thead>
              <tbody>
                {USERS.map((u, i) => (
                  <tr key={i}>
                    <td>
                      <div className="u-cell">
                        <div className="u-avatar" style={{ background: u.color + "28", color: u.color }}>
                          {u.name.slice(0,2)}
                        </div>
                        {u.name}
                      </div>
                    </td>
                    <td><span className={`badge ${u.status}`}>{u.status.charAt(0).toUpperCase()+u.status.slice(1)}</span></td>
                    <td style={{ fontWeight: 700, fontFamily: "'JetBrains Mono',monospace" }}>{u.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Progress */}
          <div className="card">
            <div className="card-head">
              <div>
                <div className="card-title">Goals Progress</div>
                <div className="card-sub">Q1 targets</div>
              </div>
            </div>
            <div className="prog-list">
              {PROGRESS.map((p, i) => (
                <div className="prog-row" key={i}>
                  <div className="prog-meta">
                    <span className="prog-name">{p.label}</span>
                    <span className="prog-pct">{p.pct}%</span>
                  </div>
                  <div className="prog-track">
                    <div className="prog-fill" style={{ width: `${p.pct}%`, background: p.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}