import { useState } from "react";
import { T } from "../../styles/theme";
import { globalStyles } from "../../styles/globalStyles";

/**
 * @param {{ user: import('../../../types').AuthUser, onLogout: () => void }} props
 */
export default function SettingsView({ user, onLogout }) {
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "28px" }}>
      <style>{globalStyles}</style>

      {/* Header */}
      <div className="fade-up" style={{ marginBottom: 24 }}>
        <h2
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 700,
            fontSize: 22,
          }}
        >
          Settings
        </h2>
        <p style={{ color: T.textMuted, fontSize: 14, marginTop: 4 }}>
          Manage your account and preferences.
        </p>
      </div>

      <div style={{ maxWidth: 520 }}>
        {/* Profile Card */}
        <div
          className="chart-card fade-up fade-up-1"
          style={{ marginBottom: 16 }}
        >
          <div
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 600,
              fontSize: 15,
              marginBottom: 16,
            }}
          >
            Profile
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>DISPLAY NAME</label>
            <input className="input-field" defaultValue={user.name} />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>EMAIL</label>
            <input
              className="input-field"
              defaultValue={user.email}
              type="email"
            />
          </div>

          {saved && (
            <div style={{ color: T.green, fontSize: 13, marginBottom: 12 }}>
              ✓ Changes saved!
            </div>
          )}

          <button
            className="btn-primary"
            style={{ width: "auto", padding: "10px 20px" }}
            onClick={handleSave}
          >
            Save Changes
          </button>
        </div>

        {/* Danger Zone */}
        <div className="chart-card fade-up fade-up-2">
          <div
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 600,
              fontSize: 15,
              marginBottom: 16,
            }}
          >
            Danger Zone
          </div>
          <button
            onClick={onLogout}
            style={{
              background: "rgba(244,63,94,0.1)",
              border: "1px solid rgba(244,63,94,0.3)",
              borderRadius: 10,
              color: T.red,
              padding: "10px 20px",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

const labelStyle = {
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.08em",
  color: "#6b7898",
  display: "block",
  marginBottom: 6,
};
