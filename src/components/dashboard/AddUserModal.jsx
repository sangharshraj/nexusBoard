import { useState } from "react";
import { T } from "../../styles/theme";
import { USER_ROLES } from "../../data/mockData";

/**
 * @param {{ onAdd: (user: { name: string, email: string, role: string }) => void, onClose: () => void }} props
 */
export default function AddUserModal({ onAdd, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", role: "Editor" });

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  function handleAdd() {
    if (!form.name || !form.email) return;
    onAdd(form);
    onClose();
  }

  return (
    <div
      onClick={handleBackdropClick}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
      }}
    >
      <div
        className="fade-up"
        style={{
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
          padding: 28,
          width: 380,
        }}
      >
        <div
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 700,
            fontSize: 18,
            marginBottom: 20,
          }}
        >
          Add New User
        </div>

        {/* Name */}
        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>FULL NAME</label>
          <input
            className="input-field"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        </div>

        {/* Email */}
        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>EMAIL</label>
          <input
            className="input-field"
            type="email"
            placeholder="email@example.com"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>

        {/* Role */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>ROLE</label>
          <select
            className="input-field"
            value={form.role}
            onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
          >
            {USER_ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              background: T.surfaceHover,
              border: `1px solid ${T.border}`,
              borderRadius: 10,
              color: T.textSub,
              padding: 11,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            Cancel
          </button>
          <button
            className="btn-primary"
            style={{ flex: 1 }}
            onClick={handleAdd}
          >
            Add User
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
