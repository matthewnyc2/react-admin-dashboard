# AdminVue - React Admin Dashboard

A modern, responsive admin dashboard built with React, TypeScript, and Tailwind CSS. Features real-time KPI tracking, interactive charts, data tables, and a polished UI with dark/light mode support.

## Screenshot

![Screenshot](screenshot.png)

## Features

- **Dashboard Overview** - KPI cards with trend indicators, revenue area chart, top products, and recent orders table
- **User Management** - Searchable user table with role badges and status indicators
- **Product Catalog** - Product cards with stock level badges and sales metrics
- **Order Tracking** - Filterable order table with status badges (completed, processing, shipped, pending, cancelled)
- **Analytics** - Bar charts for visitor data, line charts for bounce rate, top pages list, and traffic source breakdown
- **Settings** - Profile form, appearance toggle, and notification preferences
- **Login Page** - Branded login with pre-filled demo credentials and loading state
- **Dark/Light Mode** - System-aware theme toggle that persists to localStorage
- **Command Palette** - Ctrl+K search with fuzzy navigation across all pages
- **Responsive Layout** - Collapsible sidebar, mobile hamburger menu, and adaptive tables
- **Notification Bell** - Badge counter UI for unread notifications

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 19](https://react.dev) | UI framework |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Vite](https://vite.dev) | Build tool and dev server |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first styling |
| [React Router v7](https://reactrouter.com) | Client-side routing |
| [Recharts](https://recharts.org) | Data visualization |
| [Lucide React](https://lucide.dev) | Icon library |
| [clsx + tailwind-merge](https://github.com/dcastil/tailwind-merge) | Conditional class merging |

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
git clone https://github.com/yourusername/react-admin-dashboard.git
cd react-admin-dashboard
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── dashboard/       # Dashboard-specific widgets
│   │   ├── kpi-cards.tsx
│   │   ├── revenue-chart.tsx
│   │   ├── recent-orders.tsx
│   │   └── top-products.tsx
│   ├── layout/          # App shell components
│   │   ├── app-layout.tsx
│   │   ├── header.tsx
│   │   ├── sidebar.tsx
│   │   └── command-palette.tsx
│   └── ui/              # Reusable UI primitives
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── avatar.tsx
├── context/
│   └── theme-context.tsx
├── data/
│   └── mock-data.ts     # All mock data (no external APIs)
├── lib/
│   └── utils.ts         # Utility functions (cn, formatCurrency, etc.)
├── pages/
│   ├── dashboard.tsx
│   ├── users.tsx
│   ├── products.tsx
│   ├── orders.tsx
│   ├── analytics.tsx
│   ├── settings.tsx
│   └── login.tsx
├── App.tsx              # Router configuration
├── main.tsx             # Entry point
└── index.css            # Tailwind + theme tokens
```

## Usage Guide

1. **Login** - Visit `/login`. Demo credentials are pre-filled; click "Sign In" to proceed.
2. **Navigate** - Use the sidebar or press `Ctrl+K` to open the command palette.
3. **Theme** - Click the sun/moon icon in the header to toggle dark/light mode.
4. **Filter Orders** - On the Orders page, use status filter buttons to narrow results.
5. **Search Users** - On the Users page, type in the search box to filter by name, email, or role.
6. **Collapse Sidebar** - Click the collapse button at the bottom of the sidebar (desktop only).

## License

MIT
