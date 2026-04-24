import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { T } from "../../styles/theme";
import { globalStyles } from "../../styles/globalStyles";
import { analyticsData } from "../../data/mockData";
import StatCard from "../shared/StatCard";
import CustomTooltip from "../shared/CustomTooltip";

export default function AnalyticsView() {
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
          Analytics
        </h2>
        <p style={{ color: T.textMuted, fontSize: 14, marginTop: 4 }}>
          Detailed platform usage and performance metrics.
        </p>
      </div>

      {/* KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <StatCard
          label="PAGE VIEWS"
          value="36,400"
          delta={18.2}
          icon="📄"
          iconBg="rgba(75,123,255,0.15)"
          deltaLabel="vs last week"
        />
        <StatCard
          label="SESSIONS"
          value="15,800"
          delta={12.7}
          icon="🖥"
          iconBg="rgba(34,197,94,0.15)"
          deltaLabel="vs last week"
        />
        <StatCard
          label="BOUNCE RATE"
          value="40.0%"
          delta={-5.1}
          icon="↩"
          iconBg="rgba(244,63,94,0.15)"
          deltaLabel="vs last week"
        />
      </div>

      {/* Line Chart */}
      <div className="chart-card fade-up fade-up-1">
        <div
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 700,
            fontSize: 16,
            marginBottom: 4,
          }}
        >
          Weekly Traffic
        </div>
        <div style={{ color: T.textMuted, fontSize: 12, marginBottom: 20 }}>
          Page views &amp; sessions
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={analyticsData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={T.border}
              vertical={false}
            />
            <XAxis
              dataKey="day"
              tick={{ fill: T.textMuted, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: T.textMuted, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, color: T.textMuted }} />
            <Line
              dataKey="pageViews"
              name="Page Views"
              stroke={T.accent}
              strokeWidth={2.5}
              dot={{ r: 4, fill: T.accent }}
              type="monotone"
            />
            <Line
              dataKey="sessions"
              name="Sessions"
              stroke={T.green}
              strokeWidth={2.5}
              dot={{ r: 4, fill: T.green }}
              type="monotone"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
