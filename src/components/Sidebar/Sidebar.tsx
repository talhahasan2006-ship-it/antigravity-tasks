"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDashboard } from "@/context/DashboardContext";
import { Modal } from "../UI/Modal";
import { Input, Textarea } from "../UI/Input";
import { Button } from "../UI/Button";
import styles from "./Sidebar.module.css";

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const {
    projects,
    tasks,
    currentProjectId,
    setCurrentProjectId,
    isSidebarCollapsed,
    toggleSidebar,
    addProject,
  } = useDashboard();

  // Add Project Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectDesc, setProjectDesc] = useState("");
  const [projectColor, setProjectColor] = useState("#6366f1");

  const colors = [
    { name: "Indigo", value: "#6366f1" },
    { name: "Emerald", value: "#10b981" },
    { name: "Rose", value: "#f43f5e" },
    { name: "Violet", value: "#8b5cf6" },
    { name: "Amber", value: "#f59e0b" },
    { name: "Cyan", value: "#06b6d4" },
  ];

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName.trim()) return;

    addProject({
      name: projectName,
      description: projectDesc,
      color: projectColor,
    });

    // Reset Form
    setProjectName("");
    setProjectDesc("");
    setProjectColor("#6366f1");
    setIsModalOpen(false);
  };

  const getTaskCountForProject = (projId: string) => {
    if (projId === "all") return tasks.length;
    return tasks.filter((t) => t.projectId === projId).length;
  };

  return (
    <aside className={`${styles.sidebar} ${isSidebarCollapsed ? styles.collapsed : ""}`}>
      {/* Brand logo header */}
      <div className={styles.brand}>
        <div className={styles.logoIcon}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        {!isSidebarCollapsed && <span className={styles.brandText}>Antigravity Task</span>}
      </div>

      {/* Nav Section */}
      <div className={styles.navSection}>
        {!isSidebarCollapsed && <div className={styles.sectionHeader}>Menu</div>}
        
        <Link
          href="/"
          className={`${styles.navLink} ${pathname === "/" ? styles.activeNavLink : ""}`}
          title="Dashboard Analytics"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="7" height="9" />
            <rect x="14" y="3" width="7" height="5" />
            <rect x="14" y="12" width="7" height="9" />
            <rect x="3" y="16" width="7" height="5" />
          </svg>
          {!isSidebarCollapsed && <span>Dashboard</span>}
        </Link>

        <Link
          href="/kanban"
          className={`${styles.navLink} ${pathname === "/kanban" ? styles.activeNavLink : ""}`}
          title="Kanban Board"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M9 3v18M15 3v18" />
          </svg>
          {!isSidebarCollapsed && <span>Kanban Board</span>}
        </Link>

        <Link
          href="/projects"
          className={`${styles.navLink} ${pathname === "/projects" ? styles.activeNavLink : ""}`}
          title="Project Management"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
          </svg>
          {!isSidebarCollapsed && <span>Projects</span>}
        </Link>
      </div>

      {/* Projects list filter */}
      <div className={styles.projectsSection}>
        {!isSidebarCollapsed && (
          <>
            <div className={styles.sectionHeader}>Active Projects</div>
            
            {/* All Projects item */}
            <div
              className={`${styles.projectItem} ${currentProjectId === "all" ? styles.projectActive : ""}`}
              onClick={() => setCurrentProjectId("all")}
            >
              <div className={styles.projectInfo}>
                <span className={styles.projectDot} style={{ backgroundColor: "var(--foreground-secondary)" }} />
                <span className={styles.projectName}>All Projects</span>
              </div>
              <span className={styles.taskCount}>{getTaskCountForProject("all")}</span>
            </div>

            {/* Individual Project Items */}
            {projects.map((proj) => (
              <div
                key={proj.id}
                className={`${styles.projectItem} ${currentProjectId === proj.id ? styles.projectActive : ""}`}
                onClick={() => setCurrentProjectId(proj.id)}
              >
                <div className={styles.projectInfo}>
                  <span className={styles.projectDot} style={{ backgroundColor: proj.color }} />
                  <span className={styles.projectName}>{proj.name}</span>
                </div>
                <span className={styles.taskCount}>{getTaskCountForProject(proj.id)}</span>
              </div>
            ))}

            {/* Add Project Button */}
            <div className={styles.addProjectBtn} onClick={() => setIsModalOpen(true)}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>New Project</span>
            </div>
          </>
        )}
      </div>

      {/* Sidebar footer with collapse toggle */}
      <div className={styles.footer}>
        <button
          className={styles.collapseButton}
          onClick={toggleSidebar}
          aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isSidebarCollapsed ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          )}
        </button>
      </div>

      {/* Add Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Project"
      >
        <form onSubmit={handleAddProject}>
          <Input
            label="Project Name"
            placeholder="e.g. Mobile Application"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            required
            maxLength={35}
          />
          <Textarea
            label="Description"
            placeholder="Explain the project scope..."
            value={projectDesc}
            onChange={(e) => setProjectDesc(e.target.value)}
            maxLength={120}
          />
          
          <div className={styles.inputGroup} style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "20px" }}>
            <label className={styles.label} style={{ fontSize: "0.825rem", fontWeight: 500, color: "var(--foreground-secondary)" }}>
              Project Color
            </label>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
              {colors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setProjectColor(color.value)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "var(--border-radius-full)",
                    backgroundColor: color.value,
                    border: projectColor === color.value ? "3px solid var(--foreground)" : "1px solid var(--border)",
                    boxShadow: projectColor === color.value ? "var(--shadow-md)" : "none",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)",
                  }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" }}>
            <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={!projectName.trim()}>
              Create Project
            </Button>
          </div>
        </form>
      </Modal>
    </aside>
  );
};
