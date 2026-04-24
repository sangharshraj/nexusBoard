import { T } from "../../styles/theme";
import { avatarColor } from "../../utils/helpers";

/**
 * @param {{ users: import('../../../types').User[] }} props
 */
export default function UsersTable({ users }) {
  return (
    <div className="chart-card fade-up fade-up-3">
      <div
        style={{
          fontFamily: "Syne, sans-serif",
          fontWeight: 700,
          fontSize: 16,
          marginBottom: 18,
        }}
      >
        Recent Users
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${T.border}` }}>
            {["User", "Email", "Role", "Status", ""].map((h) => (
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
          {users.map((u) => (
            <tr key={u.id} style={{ borderBottom: `1px solid ${T.border}` }}>
              <td
                style={{
                  padding: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: avatarColor(u.avatar),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {u.avatar}
                </div>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{u.name}</span>
              </td>
              <td style={{ padding: "12px", fontSize: 13, color: T.textMuted }}>
                {u.email}
              </td>
              <td style={{ padding: "12px" }}>
                <span
                  style={{
                    background: T.surfaceHover,
                    border: `1px solid ${T.border}`,
                    borderRadius: 6,
                    padding: "3px 9px",
                    fontSize: 12,
                    fontWeight: 500,
                  }}
                >
                  {u.role}
                </span>
              </td>
              <td style={{ padding: "12px" }}>
                <span
                  style={{
                    background:
                      u.status === "Active"
                        ? "rgba(34,197,94,0.1)"
                        : "rgba(107,120,152,0.1)",
                    color: u.status === "Active" ? T.green : T.textMuted,
                    borderRadius: 6,
                    padding: "3px 9px",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {u.status}
                </span>
              </td>
              <td style={{ padding: "12px" }}>
                <button
                  style={{
                    background: "transparent",
                    border: `1px solid ${T.border}`,
                    borderRadius: 7,
                    color: T.textMuted,
                    cursor: "pointer",
                    padding: "4px 12px",
                    fontSize: 12,
                  }}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
