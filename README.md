# ⚡ NexusBoard

A production-ready React admin dashboard with component-based architecture.

## Stack

- **React 18** + **Vite 5**
- **Recharts** for data visualizations
- **DM Sans** + **Syne** (Google Fonts)
- JSDoc types (no TypeScript dependency, easy to migrate)

## Getting Started

```bash
npm install
npm run dev       # → http://localhost:3000
npm run build     # production build → dist/
npm run preview   # preview production build
```

> **Demo login:** any email + any password (min 6 chars)

## Project Structure

```
src/
├── styles/
│   ├── theme.js           # Design tokens (colors, etc.)
│   └── globalStyles.js    # CSS animations & shared classes
│
├── types/
│   └── index.js           # JSDoc type definitions
│
├── data/
│   └── mockData.js        # Static data + nav/role constants
│
├── utils/
│   └── helpers.js         # Pure utility functions
│
├── hooks/
│   ├── useAuth.js         # Authentication state
│   └── useUsers.js        # Users CRUD + search
│
├── components/
│   ├── auth/              # LoginPage
│   ├── layout/            # Sidebar, Topbar
│   ├── shared/            # StatCard, CustomTooltip
│   ├── dashboard/         # DashboardView + sub-components
│   ├── users/             # UsersView
│   ├── analytics/         # AnalyticsView
│   └── settings/          # SettingsView
│
├── App.jsx                # Root: auth gate + view routing
└── main.jsx               # ReactDOM entry point
```

## Architecture Principles

| Concern | Location |
|---|---|
| Design tokens | `styles/theme.js` |
| Business logic | `hooks/` |
| Static data | `data/mockData.js` |
| Pure helpers | `utils/helpers.js` |
| UI primitives | `components/shared/` |
| Page composition | `components/<view>/` |
| App wiring | `App.jsx` |

## Swapping Mock Data for a Real API

1. Replace imports from `data/mockData.js` in hooks with `fetch()` / `axios` calls
2. Update `useAuth.js` to call your auth endpoint and store a JWT
3. Update `useUsers.js` to call your users REST/GraphQL endpoint

No component files need to change.
