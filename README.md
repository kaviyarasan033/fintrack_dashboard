# FinTrack — Sovereign Financial Experience

A premium, production-quality financial dashboard built with React + Vite, designed to mirror the "FinTrack Dashboard UI" Stitch design system.

---

## 🚀 Quick Start

```bash
cd fintrack
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

---

## 🔐 Demo Credentials

| Role   | Email                  | Password   |
|--------|------------------------|------------|
| Admin  | admin@fintrack.io      | admin123   |
| Viewer | viewer@fintrack.io     | viewer123  |

Use the **Quick Demo Access** buttons on the login screen for one-click fill.

---

## 📋 Features

### 1. Dashboard Overview
- **Summary Cards** — Total Balance, Monthly Income, Monthly Expenses, Savings Rate (with trend indicators)
- **Balance Trend** — 6-month area chart (Balance / Income / Expenses)
- **Spending Donut** — Category-wise breakdown with legends
- **Recent Transactions** — Latest 5 transactions at a glance

### 2. Transactions Section
- Paginated transaction list with 24+ static records
- **Search** — Real-time fuzzy search across name, merchant, category
- **Filter** — By category and transaction type
- **Sort** — By date, amount, or name (asc/desc toggle)
- **Add Transaction** (Admin only) — Full form modal
- **Edit Transaction** (Admin only) — Pre-filled edit modal
- **Delete Transaction** (Admin only) — Confirmation dialog
- **Export CSV** — Downloads filtered transactions as CSV

### 3. Role-Based UI
- **Admin** — Full CRUD access to transactions
- **Viewer** — Read-only mode with informational notice
- **Role Switcher** — Dropdown in the sidebar to switch roles on-the-fly (demo purposes)
- Role state persisted in localStorage

### 4. Insights Section
- **Highest Spending Category** — Computed from actual transactions
- **Savings Rate** — Income vs Expenses calculation
- **Monthly Comparison** — Bar chart (Income vs Expenses per month)
- **Category Pie** — All-time spending breakdown
- **Spending Analysis** — Progress-bar breakdown per category
- **Key Observations** — Contextual financial health notes

### 5. State Management
Uses React Context + `useReducer` pattern:
- `AppContext` — Global state (auth, transactions, filters, role, darkMode)
- All state persisted to `localStorage` for data persistence across sessions

### 6. UI/UX
- **Dark Mode** (default) with full **Light Mode** support
- **Responsive** — Desktop sidebar + mobile bottom nav
- **Empty states** — Graceful handling of no-results
- **Animations** — Hover transforms, chart transitions, gradient effects
- **Glassmorphism** & **ambient glow** effects matching the Stitch design

---

## 🏗️ Project Structure

```
src/
├── context/
│   └── AppContext.jsx       # Global state (auth, transactions, filters)
├── data/
│   └── staticData.js        # 24 transactions + chart data + users
├── pages/
│   ├── LoginPage.jsx         # Login with brand panel
│   ├── DashboardPage.jsx     # Overview with charts
│   ├── TransactionsPage.jsx  # Full CRUD table
│   └── InsightsPage.jsx      # Analytics and observations
├── components/
│   ├── AppShell.jsx          # Layout wrapper
│   ├── Sidebar.jsx           # Desktop sidebar nav
│   └── MobileNav.jsx         # Bottom nav (mobile)
├── index.css                 # Full design system CSS
└── App.jsx                   # Root router
```

---

## 🎨 Design System

Based on the **"Sovereign Financial Experience"** Stitch design:
- **Dark Surface**: `#0b1326` base with layered containers
- **Primary**: Indigo `#c0c1ff` / `#6366f1`
- **Secondary**: Emerald `#4edea3`
- **Tertiary**: Rose `#ffb2b7`
- **Typography**: Plus Jakarta Sans (headlines) + Inter (body)
- **Radius**: Consistent `8–20px` rounded corners
- **No hard borders** — Structure via background tonal shifts

---

## 🔧 Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 19 + Vite |
| State | Context API + useReducer |
| Charts | Recharts |
| Icons | Lucide React |
| Styling | Vanilla CSS with CSS Variables |
| Persistence | localStorage |

---

## ✅ Evaluation Checklist

- [x] Dashboard with summary cards + charts
- [x] Transactions with search, filter, sort
- [x] Role-based UI (Admin / Viewer)
- [x] Insights with spending analysis
- [x] State management (Context + Reducer)
- [x] Responsive design (mobile + desktop)
- [x] Dark mode + Light mode
- [x] Data persistence (localStorage)
- [x] Export functionality (CSV)
- [x] Empty state handling
- [x] Clean, modular code structure
- [x] Documentation (this README)
