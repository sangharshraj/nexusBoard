import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { T } from "../../styles/theme";
import { userBreakdown } from "../../data/mockData";
import CustomTooltip from "../shared/CustomTooltip";

export default function UserBreakdownChart() {
  return (
    <div className="chart-card fade-up fade-up-2">
      <div
        style={{
          fontFamily: "Syne, sans-serif",
          fontWeight: 700,
          fontSize: 16,
          marginBottom: 4,
        }}
      >
        User Breakdown
      </div>
      <div style={{ color: T.textMuted, fontSize: 12, marginBottom: 16 }}>
        By role type
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={userBreakdown}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={75}
            paddingAngle={3}
            dataKey="value"
          >
            {userBreakdown.map((d, i) => (
              <Cell key={i} fill={d.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6px 12px",
          marginTop: 8,
        }}
      >
        {userBreakdown.map((d) => (
          <div
            key={d.name}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  background: d.color,
                  display: "inline-block",
                }}
              />
              <span style={{ color: T.textMuted, fontSize: 12 }}>{d.name}</span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600 }}>{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
