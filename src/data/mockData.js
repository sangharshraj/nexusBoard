export const revenueData = [
  { month: "Jan", revenue: 38000, target: 35000 },
  { month: "Feb", revenue: 42000, target: 40000 },
  { month: "Mar", revenue: 49000, target: 45000 },
  { month: "Apr", revenue: 53000, target: 50000 },
  { month: "May", revenue: 65000, target: 58000 },
  { month: "Jun", revenue: 71000, target: 65000 },
  { month: "Jul", revenue: 76000, target: 70000 },
  { month: "Aug", revenue: 78000, target: 75000 },
  { month: "Sep", revenue: 82000, target: 80000 },
  { month: "Oct", revenue: 88000, target: 85000 },
  { month: "Nov", revenue: 91000, target: 88000 },
  { month: "Dec", revenue: 97000, target: 93000 },
];

export const userBreakdown = [
  { name: "Admin",     value: 15, color: "#4b7bff" },
  { name: "Editor",    value: 38, color: "#22c55e" },
  { name: "Viewer",    value: 32, color: "#a855f7" },
  { name: "Developer", value: 15, color: "#f59e0b" },
];

export const initialUsers = [
  { id: 1, name: "Aria Chen",     email: "aria@nexus.io",   role: "Admin",  status: "Active",   avatar: "AC" },
  { id: 2, name: "Luca Romano",   email: "luca@nexus.io",   role: "Editor", status: "Active",   avatar: "LR" },
  { id: 3, name: "Priya Nair",    email: "priya@nexus.io",  role: "Viewer", status: "Inactive", avatar: "PN" },
  { id: 4, name: "James Okafor",  email: "james@nexus.io",  role: "Dev",    status: "Active",   avatar: "JO" },
  { id: 5, name: "Sofia Martins", email: "sofia@nexus.io",  role: "Editor", status: "Active",   avatar: "SM" },
];

export const analyticsData = [
  { day: "Mon", pageViews: 4200, sessions: 1800, bounceRate: 42 },
  { day: "Tue", pageViews: 5100, sessions: 2200, bounceRate: 38 },
  { day: "Wed", pageViews: 4800, sessions: 2100, bounceRate: 40 },
  { day: "Thu", pageViews: 6200, sessions: 2700, bounceRate: 35 },
  { day: "Fri", pageViews: 7100, sessions: 3100, bounceRate: 33 },
  { day: "Sat", pageViews: 5300, sessions: 2300, bounceRate: 44 },
  { day: "Sun", pageViews: 3900, sessions: 1600, bounceRate: 48 },
];

export const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard",  icon: "▦" },
  { id: "users",     label: "Users",       icon: "◎" },
  { id: "analytics", label: "Analytics",   icon: "◈" },
  { id: "settings",  label: "Settings",    icon: "⚙" },
];

export const PROJECTS = [
  { id: "launch",  label: "Launch v2.0",   icon: "🚀" },
  { id: "design",  label: "Design System", icon: "🎨" },
  { id: "api",     label: "API Overhaul",  icon: "✏" },
];

export const USER_ROLES = ["Admin", "Editor", "Viewer", "Dev"];
