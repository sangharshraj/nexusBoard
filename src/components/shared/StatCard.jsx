import { T } from "../../styles/theme";

/**
 * A KPI stat card with icon, value, and delta badge.
 *
 * @param {{ label: string, value: string, icon: string, delta: number, deltaLabel: string, iconBg: string, delay?: string }} props
 */
export default function StatCard({ label, value, icon, delta, deltaLabel, iconBg, delay = "" }) {
  const isUp = delta >= 0;

  return (
    <div className={`stat-card fade-up ${delay}`}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 16,
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: T.textMuted,
          }}
        >
          {label}
        </span>
        <div
          style={{
            width: 40, height: 40,
            borderRadius: 10,
            background: iconBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
          }}
        >
          {icon}
        </div>
      </div>

      <div
        style={{
          fontFamily: "Syne, sans-serif",
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 10,
        }}
      >
        {value}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span className={isUp ? "badge-up" : "badge-down"}>
          {isUp ? "▲" : "▼"} {Math.abs(delta)}%
        </span>
        <span style={{ color: T.textMuted, fontSize: 12 }}>{deltaLabel}</span>
      </div>
    </div>
  );
}
