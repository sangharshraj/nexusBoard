import { T } from "../../styles/theme";
import { fmtCurrency } from "../../utils/helpers";

/**
 * Reusable Recharts tooltip.
 */
export default function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="custom-tooltip">
      <div style={{ fontWeight: 600, marginBottom: 6, color: T.textSub }}>
        {label}
      </div>
      {payload.map((p, i) => (
        <div
          key={i}
          style={{ color: p.color, display: "flex", gap: 8, alignItems: "center" }}
        >
          <span
            style={{
              width: 8, height: 8,
              borderRadius: 2,
              background: p.color,
              display: "inline-block",
            }}
          />
          {p.name}:{" "}
          <strong>
            {typeof p.value === "number" && p.value > 999
              ? fmtCurrency(p.value)
              : p.value}
          </strong>
        </div>
      ))}
    </div>
  );
}
