import { useState } from "react";
import { T } from "../../styles/theme";
import { globalStyles } from "../../styles/globalStyles";
import { getGreeting } from "../../utils/helpers";
import { useUsers } from "../../hooks/useUsers";
import StatCard from "../shared/StatCard";
import RevenueChart from "./RevenueChart";
import UserBreakdownChart from "./UserBreakdownChart";
import UsersTable from "./UsersTable";
import AddUserModal from "./AddUserModal";

/**
 * @param {{ user: import('../../../types').AuthUser }} props
 */
export default function DashboardView({ user }) {
  const greeting = getGreeting();
  const [showModal, setShowModal] = useState(false);
  const { users, addUser } = useUsers();

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "28px" }}>
      <style>{globalStyles}</style>

      {/* Header */}
      <div
        className="fade-up"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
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
            Good {greeting}, {user.name} 👋
          </h2>
          <p style={{ color: T.textMuted, fontSize: 14, marginTop: 4 }}>
            Here's what's happening across your platform today.
          </p>
        </div>
        <button
          className="btn-primary"
          style={{ width: "auto", padding: "10px 18px", fontSize: 13 }}
          onClick={() => setShowModal(true)}
        >
          + Add User
        </button>
      </div>

      {/* KPI Stat Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <StatCard
          label="TOTAL USERS"
          value="10,842"
          icon="👥"
          delta={12.4}
          deltaLabel="vs last month"
          iconBg="rgba(75,123,255,0.15)"
          delay="fade-up-1"
        />
        <StatCard
          label="REVENUE"
          value="$84.2K"
          icon="💰"
          delta={8.1}
          deltaLabel="vs last month"
          iconBg="rgba(34,197,94,0.15)"
          delay="fade-up-2"
        />
        <StatCard
          label="ACTIVE SESSIONS"
          value="3,291"
          icon="⚡"
          delta={-2.3}
          deltaLabel="vs yesterday"
          iconBg="rgba(245,158,11,0.15)"
          delay="fade-up-3"
        />
        <StatCard
          label="AVG. RESPONSE"
          value="142ms"
          icon="🚀"
          delta={0.8}
          deltaLabel="API latency"
          iconBg="rgba(168,85,247,0.15)"
          delay="fade-up-4"
        />
      </div>

      {/* Charts Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 340px",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <RevenueChart />
        <UserBreakdownChart />
      </div>

      {/* Recent Users */}
      <UsersTable users={users} />

      {/* Add User Modal */}
      {showModal && (
        <AddUserModal onAdd={addUser} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
