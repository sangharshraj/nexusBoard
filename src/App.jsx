import { useState } from "react";
import { T } from "./styles/theme";
import { globalStyles } from "./styles/globalStyles";
import { useAuth } from "./hooks/useAuth";
import { LoginPage } from "./components/auth";
import { Sidebar, Topbar } from "./components/layout";
import { DashboardView } from "./components/dashboard";
import { UsersView } from "./components/users";
import { AnalyticsView } from "./components/analytics";
import { SettingsView } from "./components/settings";

/** Maps nav IDs → human-readable page titles */
const PAGE_TITLES = {
  dashboard: "Dashboard",
  users:     "Users",
  analytics: "Analytics",
  settings:  "Settings",
};

export default function App() {
  const { user, login, logout } = useAuth();
  const [activeNav, setActiveNav] = useState("dashboard");

  // Not authenticated — show login
  if (!user) {
    return <LoginPage onLogin={(u) => { login(u); setActiveNav("dashboard"); }} />;
  }

  const title = PAGE_TITLES[activeNav] ?? "Dashboard";

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        background: T.bg,
      }}
    >
      <style>{globalStyles}</style>

      <Sidebar
        active={activeNav}
        setActive={setActiveNav}
        user={user}
        onLogout={logout}
      />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <Topbar
          title={title}
          breadcrumb={`Home / ${title}`}
          user={user}
        />

        {activeNav === "dashboard"  && <DashboardView user={user} />}
        {activeNav === "users"      && <UsersView />}
        {activeNav === "analytics"  && <AnalyticsView />}
        {activeNav === "settings"   && <SettingsView user={user} onLogout={logout} />}
      </div>
    </div>
  );
}
