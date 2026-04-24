import {
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { T } from "../../styles/theme";
import { revenueData } from "../../data/mockData";
import CustomTooltip from "../shared/CustomTooltip";

export default function RevenueChart() {
  return (
    <div className="chart-card fade-up fade-up-1">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            Revenue Overview
          </div>
          <div style={{ color: T.textMuted, fontSize: 12, marginTop: 2 }}>
            Monthly performance
          </div>
        </div>
        <select
          style={{
            background: T.surfaceHover,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            color: T.textSub,
            padding: "5px 10px",
            fontSize: 13,
            outline: "none",
          }}
        >
          <option>2024</option>
          <option>2023</option>
        </select>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={revenueData} barGap={3}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={T.border}
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fill: T.textMuted, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: T.textMuted, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v / 1000}K`}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "rgba(255,255,255,0.03)" }}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, color: T.textMuted, paddingTop: 12 }}
          />
          <Bar
            dataKey="revenue"
            name="Revenue"
            fill={T.accent}
            radius={[4, 4, 0, 0]}
            maxBarSize={32}
          />
          <Line
            dataKey="target"
            name="Target"
            stroke={T.purple}
            strokeDasharray="5 3"
            strokeWidth={2}
            dot={false}
            type="monotone"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
