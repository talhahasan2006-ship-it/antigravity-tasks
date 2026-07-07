# 🌌 Antigravity Tasks

**Antigravity Tasks** is a premium, state-of-the-art Project Management and Productivity Dashboard built with **Next.js 16**, **React 19**, and **TypeScript**. It offers a beautiful, responsive interface that combines workspace analytics, interactive Kanban boards, multi-project workflows, and modern dark-mode visuals.

---

## 🚀 Live Demo & Repository
- **GitHub Repository**: [antigravity-tasks](https://github.com/talhahasan2006-ship-it/antigravity-tasks)
- **Local Dev Endpoint**: [http://localhost:3000](http://localhost:3000)

---

## 🎨 Visual Architecture & Workflows

### 1. Application Component Hierarchy & State Flow

The following diagram illustrates how components are structured and how they subscribe to the global `DashboardProvider` context for state synchronization.

```mermaid
graph TD
    DP["DashboardProvider (Global Context)"] --> DS["DashboardShell (Layout Layout)"]
    DS --> SB["Sidebar (Project Selection / Navigation)"]
    DS --> H["Header (Theme Switcher / Global Search / User Profile)"]
    DS --> Main["Main View Container"]
    
    Main --> DP_Page["Dashboard / Analytics Page (src/app/page.tsx)"]
    Main --> KB_Page["Kanban Board Page (src/app/kanban/page.tsx)"]
    Main --> PR_Page["Projects Directory Page (src/app/projects/page.tsx)"]
    
    DP_Page --> KC["KpiCard (Metrics)"]
    DP_Page --> TC["TaskCharts (SVG Analytics)"]
    DP_Page --> UT["Urgent Tasks List"]
    
    KB_Page --> KB["KanbanBoard"]
    KB --> KC_Column["KanbanColumn (Todo, In Progress, Review, Done)"]
    KC_Column --> K_Card["KanbanCard (Individual Tasks)"]
    
    DP_Page --> TM["TaskModal (Create / Edit Task)"]
    KB_Page --> TM
```

---

### 2. Task Lifecycle & Status Transitions

Tasks move dynamically across the board based on completion stages. The diagram below details the allowed states and user interactions that trigger state updates:

```mermaid
stateDiagram-v2
    [*] --> Todo : "Task Created"
    Todo --> In_Progress : "Start Working"
    In_Progress --> Review : "Pull Request / Review"
    Review --> Done : "Approve & Complete"
    Review --> In_Progress : "Changes Requested"
    Done --> Todo : "Re-open / New Scope"
```

---

### 3. LocalStorage Synchronization Lifecycle

All project and task states persist seamlessly across browser reloads via a reactive LocalStorage sync layer.

```mermaid
sequenceDiagram
    participant User as User
    participant State as React State (Context)
    participant LS as Browser LocalStorage
    
    %% Initialization
    Note over State, LS: App Initialization
    State->>LS: getItem("dashboard_tasks") & getItem("dashboard_projects")
    LS-->>State: Return cached data (or load default seed data)
    State->>State: Initialize component state & set theme attributes
    
    %% Mutating state
    Note over User, State: Task or Project Mutation
    User->>State: Trigger action (addTask / updateTask / deleteProject)
    State->>State: Update state in memory & trigger re-render
    State->>LS: useEffect() -> setItem("dashboard_tasks", serializedData)
    Note over LS: Data Persisted Successfully
```

---

## ✨ Features

- 📊 **Workspace Analytics**: Premium SVG charts mapping tasks by priority and category, featuring 4 instant metrics KPI cards (Total, Completed, Pending, and Completion Rate).
- 📋 **Dynamic Kanban Board**: Seamless visual management of project tasks across 4 core statuses (Todo, In Progress, Review, and Done).
- 📁 **Project Directories**: Manage multiple workspaces (e.g. Acme Website Redesign, Mobile App Launch, Security Audit) with custom semantic colors.
- 🔍 **Real-Time Global Search**: Instant filtering of tasks by title, description, or assignee directly from the search bar.
- 🌓 **Aesthetic Theme System**: Sleek glassmorphism styling, Tailored dark & light modes, custom gradients, and micro-animations.
- 💾 **Persistent Session Storage**: Zero server dependency—data is automatically synced and restored from `localStorage`.

---

## 🛠️ Tech Stack & Structure

- **Core**: Next.js 16.2 (Turbopack, App Router)
- **UI & State**: React 19.2 (Context API, Hooks)
- **Styling**: Vanilla CSS Modules (CSS Variables) & Glassmorphism effects
- **Typing**: TypeScript

### Directory Layout

```bash
src/
├── app/                  # Routing & Pages
│   ├── favicon.ico
│   ├── globals.css       # Core design system configuration
│   ├── layout.tsx        # Root HTML structure
│   ├── page.tsx          # Main dashboard & metrics analytics
│   ├── kanban/           # Kanban route
│   └── projects/         # Projects directory route
├── components/           # Modular Components
│   ├── Analytics/        # KPI Cards & SVG charts
│   ├── Header/           # Global top navbar
│   ├── Kanban/           # Kanban columns & cards
│   ├── Layout/           # Sidebar-content layouts
│   ├── Sidebar/          # Project list & route controls
│   ├── TaskModal/        # Task creation/management modal
│   └── UI/               # Generic UI atoms (Badge, Button, Input, Modal)
├── context/              # Context Providers (State & Storage logic)
└── styles/               # Global CSS themes & system variables
```

---

## 🏁 Getting Started Guide

Follow these steps to run the application locally or deploy it to production.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18.x or later) and `npm` installed.

### 1. Clone the repository
```bash
git clone https://github.com/talhahasan2006-ship-it/antigravity-tasks.git
cd antigravity-tasks
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

### 4. Build for Production
To generate a production-ready build of the application:
```bash
npm run build
npm run start
```

---

## 📖 Component API & Hooks Reference

### `useDashboard` Hook
Accessible components can import this hook to query and update workspace data:
```typescript
import { useDashboard } from "@/context/DashboardContext";

const {
  tasks,
  projects,
  currentProjectId,
  theme,
  addTask,
  updateTask,
  deleteTask,
  setCurrentProjectId,
  toggleTheme
} = useDashboard();
```

---

## 🚀 Deployment

The easiest way to deploy the application is using the [Vercel Platform](https://vercel.com/new).

1. Push your code to a remote GitHub repository.
2. Link your repository inside your Vercel Dashboard.
3. Vercel will automatically configure the build settings and launch the live site.
