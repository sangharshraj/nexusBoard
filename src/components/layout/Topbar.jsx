import { useState } from "react";
import { T } from "../../styles/theme";

/**
 * @param {{ title: string, breadcrumb: string, user: import('../../types').AuthUser }} props
 */
export default function Topbar({ title, breadcrumb, user }) {
  const [notifs, setNotifs] = useState(3);

  return (
    <div
      style={{
        height: 56,
        display: "flex", alignItems: "center",
        padding: "0 24px",
        borderBottom: `1px solid ${T.border}`,
        background: T.bg,
        gap: 16,
        flexShrink: 0,
      }}
    >
      {/* Title */}
      <div style={{ flex: 1 }}>
        <div
          style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 17 }}
        >
          {title}
        </div>
        <div style={{ fontSize: 11, color: T.textMuted }}>{breadcrumb}</div>
      </div>

      {/* Search */}
      <div className="search-bar">
        <span style={{ color: T.textMuted, fontSize: 14 }}>🔍</span>
        <input placeholder="Search users…" />
      </div>

      {/* Theme toggle (decorative) */}
      <button
        style={{
          background: "transparent", border: "none",
          color: T.textMuted, cursor: "pointer",
          fontSize: 14, padding: "6px 10px", borderRadius: 8,
          display: "flex", alignItems: "center", gap: 6,
        }}
      >
        🌙 Dark
      </button>

      {/* Notifications */}
      <div style={{ position: "relative" }}>
        <button
          onClick={() => setNotifs(0)}
          style={{
            background: T.surface, border: `1px solid ${T.border}`,
            borderRadius: 9, width: 36, height: 36,
            cursor: "pointer", color: T.text, fontSize: 16,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          🔔
        </button>
        {notifs > 0 && <span className="notification-dot" />}
      </div>

      {/* Avatar */}
      <div
        style={{
          width: 34, height: 34,
          borderRadius: 9, background: T.accent,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: 13,
        }}
      >
        {user.name[0].toUpperCase()}
      </div>
    </div>
  );
}
