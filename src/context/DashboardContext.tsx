"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Types
export type TaskStatus = "todo" | "in_progress" | "review" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  assignee: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
  createdAt: string;
}

interface DashboardContextType {
  tasks: Task[];
  projects: Project[];
  currentProjectId: string; // "all" or specific project ID
  theme: "light" | "dark";
  isSidebarCollapsed: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Task Actions
  addTask: (task: Omit<Task, "id" | "createdAt">) => void;
  updateTask: (id: string, updatedFields: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  
  // Project Actions
  addProject: (project: Omit<Project, "id" | "createdAt">) => void;
  updateProject: (id: string, updatedFields: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  
  // UI Actions
  setCurrentProjectId: (id: string) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

// Initial Mock Data
const defaultProjects: Project[] = [
  {
    id: "proj-acme",
    name: "Acme Website Redesign",
    description: "Revamping the corporate website UI and admin dashboard.",
    color: "#6366f1", // Indigo
    createdAt: new Date().toISOString(),
  },
  {
    id: "proj-mobile",
    name: "Mobile App Launch",
    description: "Preparing App Store assets, beta testing, and marketing push.",
    color: "#10b981", // Emerald
    createdAt: new Date().toISOString(),
  },
  {
    id: "proj-security",
    name: "Security Audit",
    description: "Checking system compliance, dependencies, and penetration tests.",
    color: "#f43f5e", // Rose
    createdAt: new Date().toISOString(),
  },
];

const defaultTasks: Task[] = [
  {
    id: "task-1",
    projectId: "proj-acme",
    title: "Design Landing Page Mockup",
    description: "Create high-fidelity Figma designs for the new landing page.",
    status: "done",
    priority: "high",
    dueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 3 days ago
    assignee: "Sarah K.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "task-2",
    projectId: "proj-acme",
    title: "Setup Next.js Boilerplate",
    description: "Bootstrap repository with TS, CSS modules, and linting rules.",
    status: "done",
    priority: "medium",
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 1 day ago
    assignee: "Alex M.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "task-3",
    projectId: "proj-acme",
    title: "Implement Kanban visual design",
    description: "Build column headers, task cards, and quick movement dropdown actions.",
    status: "in_progress",
    priority: "high",
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 3 days from now
    assignee: "Alex M.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "task-4",
    projectId: "proj-acme",
    title: "Write integration tests",
    description: "Verify state changes, modal validations, and LocalStorage data sync.",
    status: "review",
    priority: "medium",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 5 days from now
    assignee: "Sarah K.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "task-5",
    projectId: "proj-mobile",
    title: "Draft App Store Release Notes",
    description: "Document new features and bug fixes for the v1.0 release.",
    status: "todo",
    priority: "low",
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 10 days from now
    assignee: "John D.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "task-6",
    projectId: "proj-mobile",
    title: "Deploy build to TestFlight",
    description: "Submit Apple Developer build and invite internal team qa testers.",
    status: "in_progress",
    priority: "high",
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 2 days from now
    assignee: "Emily R.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "task-7",
    projectId: "proj-security",
    title: "Resolve dependency vulnerabilities",
    description: "Audit npm packages and upgrade deprecated npm packages.",
    status: "todo",
    priority: "medium",
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 14 days from now
    assignee: "John D.",
    createdAt: new Date().toISOString(),
  },
];

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentProjectId, setCurrentProjectId] = useState<string>("all");
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  // Load from local storage
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedProjects = localStorage.getItem("dashboard_projects");
      const storedTasks = localStorage.getItem("dashboard_tasks");
      const storedTheme = localStorage.getItem("dashboard_theme") as "light" | "dark" | null;
      const storedSidebar = localStorage.getItem("dashboard_sidebar_collapsed");

      setProjects(storedProjects ? JSON.parse(storedProjects) : defaultProjects);
      setTasks(storedTasks ? JSON.parse(storedTasks) : defaultTasks);
      
      const initialTheme = storedTheme || "dark";
      setTheme(initialTheme);
      document.documentElement.setAttribute("data-theme", initialTheme);

      if (storedSidebar !== null) {
        setIsSidebarCollapsed(storedSidebar === "true");
      }
      setIsInitialized(true);
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Save to local storage when state changes
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("dashboard_projects", JSON.stringify(projects));
    }
  }, [projects, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("dashboard_tasks", JSON.stringify(tasks));
    }
  }, [tasks, isInitialized]);

  // Task Handlers
  const addTask = (newTask: Omit<Task, "id" | "createdAt">) => {
    const task: Task = {
      ...newTask,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [task, ...prev]);
  };

  const updateTask = (id: string, updatedFields: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Project Handlers
  const addProject = (newProject: Omit<Project, "id" | "createdAt">) => {
    const project: Project = {
      ...newProject,
      id: `proj-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    setProjects((prev) => [...prev, project]);
  };

  const updateProject = (id: string, updatedFields: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    // Also delete all tasks under this project
    setTasks((prev) => prev.filter((t) => t.projectId !== id));
    // Reset view if active project is deleted
    if (currentProjectId === id) {
      setCurrentProjectId("all");
    }
  };

  // Theme Toggler
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("dashboard_theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  // Sidebar Toggler
  const toggleSidebar = () => {
    const nextState = !isSidebarCollapsed;
    setIsSidebarCollapsed(nextState);
    localStorage.setItem("dashboard_sidebar_collapsed", String(nextState));
  };

  // If not hydrated yet, render children but don't perform state actions to prevent server mismatches
  return (
    <DashboardContext.Provider
      value={{
        tasks,
        projects,
        currentProjectId,
        theme,
        isSidebarCollapsed,
        searchQuery,
        setSearchQuery,
        addTask,
        updateTask,
        deleteTask,
        addProject,
        updateProject,
        deleteProject,
        setCurrentProjectId,
        toggleTheme,
        toggleSidebar,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
};
