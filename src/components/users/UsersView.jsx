import { useState } from "react";
import { T } from "../../styles/theme";
import { globalStyles } from "../../styles/globalStyles";
import { avatarColor } from "../../utils/helpers";
import { useUsers } from "../../hooks/useUsers";

export default function UsersView() {
  const [search, setSearch] = useState("");
  const { filterUsers } = useUsers();
  const filtered = filterUsers(search);

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "28px" }}>
      <style>{globalStyles}</style>

      {/* Header */}
      <div
        className="fade-up"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 22,
            }}
          >
            Users
          </h2>
          <p style={{ color: T.textMuted, fontSize: 14, marginTop: 4 }}>
            Manage all platform members.
          </p>
        </div>
        <input
          className="input-field"
          placeholder="Search…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 220 }}
        />
      </div>

      {/* Table */}
      <div className="chart-card fade-up fade-up-1">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${T.border}` }}>
              {["User", "Email", "Role", "Status"].map((h) => (
                <th
                  key={h}
                  style={{
                    textAlign: "left",
                    padding: "0 12px 10px",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: T.textMuted,
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  style={{
                    padding: "32px 12px",
                    textAlign: "center",
                    color: T.textMuted,
                    fontSize: 14,
                  }}
                >
                  No users found.
                </td>
              </tr>
            ) : (
              filtered.map((u) => (
                <tr
                  key={u.id}
                  style={{ borderBottom: `1px solid ${T.border}` }}
                >
                  <td
                    style={{
                      padding: "14px 12px",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 9,
                        background: avatarColor(u.avatar),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      {u.avatar}
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>
                      {u.name}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: "14px 12px",
                      fontSize: 13,
                      color: T.textMuted,
                    }}
                  >
                    {u.email}
                  </td>
                  <td style={{ padding: "14px 12px" }}>
                    <span
                      style={{
                        background: T.surfaceHover,
                        border: `1px solid ${T.border}`,
                        borderRadius: 6,
                        padding: "3px 9px",
                        fontSize: 12,
                      }}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td style={{ padding: "14px 12px" }}>
                    <span
                      style={{
                        color: u.status === "Active" ? T.green : T.textMuted,
                        fontSize: 13,
                      }}
                    >
                      ● {u.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
