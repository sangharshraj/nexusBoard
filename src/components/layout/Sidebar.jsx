import { T } from "../../styles/theme";
import { NAV_ITEMS, PROJECTS } from "../../data/mockData";

/**
 * @param {{ active: string, setActive: (id: string) => void, user: import('../../types').AuthUser, onLogout: () => void }} props
 */
export default function Sidebar({ active, setActive, user, onLogout }) {
  return (
    <div
      style={{
        width: 220,
        minWidth: 220,
        background: T.surface,
        borderRight: `1px solid ${T.border}`,
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: "20px 16px 16px",
          borderBottom: `1px solid ${T.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div
            style={{
              width: 32, height: 32,
              borderRadius: 8,
              background: "linear-gradient(135deg,#3b6bff,#60a5fa)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 15,
            }}
          >
            ⚡
          </div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 17 }}>
            Nexus<span style={{ color: T.accent }}>Board</span>
          </span>
        </div>
      </div>

      {/* Nav */}
      <div style={{ flex: 1, padding: "14px 10px", overflowY: "auto" }}>
        <p
          style={{
            fontSize: 10, fontWeight: 700,
            letterSpacing: "0.1em", color: T.textMuted,
            padding: "0 6px", marginBottom: 6,
          }}
        >
          MENU
        </p>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`sidebar-link ${active === item.id ? "active" : ""}`}
            onClick={() => setActive(item.id)}
          >
            <span style={{ fontSize: 15 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}

        <p
          style={{
            fontSize: 10, fontWeight: 700,
            letterSpacing: "0.1em", color: T.textMuted,
            padding: "14px 6px 6px",
          }}
        >
          PROJECTS
        </p>
        {PROJECTS.map((p) => (
          <button key={p.id} className="sidebar-link">
            <span>{p.icon}</span>
            {p.label}
          </button>
        ))}
      </div>

      {/* User footer */}
      <div
        style={{
          padding: "12px 14px",
          borderTop: `1px solid ${T.border}`,
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 34, height: 34,
            borderRadius: 9,
            background: T.accent,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 700, fontSize: 13, flexShrink: 0,
          }}
        >
          {user.name[0].toUpperCase()}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 13, fontWeight: 600,
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            }}
          >
            {user.name}
          </div>
          <div style={{ fontSize: 11, color: T.textMuted }}>Administrator</div>
        </div>
        <button
          onClick={onLogout}
          title="Sign out"
          style={{
            background: "transparent", border: "none",
            color: T.textMuted, cursor: "pointer", fontSize: 16, padding: 4,
          }}
        >
          →
        </button>
      </div>
    </div>
  );
}
