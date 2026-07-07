"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useDashboard, Project } from "@/context/DashboardContext";
import { Button } from "@/components/UI/Button";
import { Modal } from "@/components/UI/Modal";
import { Input, Textarea } from "@/components/UI/Input";

export default function ProjectsPage() {
  const router = useRouter();
  const {
    projects,
    tasks,
    currentProjectId,
    setCurrentProjectId,
    addProject,
    updateProject,
    deleteProject,
  } = useDashboard();

  // Modal states
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deletingProject, setDeletingProject] = useState<Project | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("#6366f1");

  const colors = [
    { name: "Indigo", value: "#6366f1" },
    { name: "Emerald", value: "#10b981" },
    { name: "Rose", value: "#f43f5e" },
    { name: "Violet", value: "#8b5cf6" },
    { name: "Amber", value: "#f59e0b" },
    { name: "Cyan", value: "#06b6d4" },
  ];

  // Helper stats
  const getProjectStats = (projId: string) => {
    const projTasks = tasks.filter((t) => t.projectId === projId);
    const total = projTasks.length;
    const completed = projTasks.filter((t) => t.status === "done").length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent };
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addProject({ name: name.trim(), description: description.trim(), color });
    resetForm();
    setIsCreateOpen(false);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !name.trim()) return;
    updateProject(editingProject.id, { name: name.trim(), description: description.trim(), color });
    resetForm();
    setEditingProject(null);
  };

  const handleDelete = () => {
    if (!deletingProject) return;
    deleteProject(deletingProject.id);
    setDeletingProject(null);
  };

  const openEdit = (proj: Project) => {
    setEditingProject(proj);
    setName(proj.name);
    setDescription(proj.description);
    setColor(proj.color);
  };

  const resetForm = () => {
    setName("");
    setDescription("");
    setColor("#6366f1");
  };

  const selectProjectAndRedirect = (projId: string) => {
    setCurrentProjectId(projId);
    router.push("/kanban");
  };

  return (
    <div
      style={{
        padding: "24px",
        overflowY: "auto",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
      className="animate-fade-in"
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Project Directory</h2>
          <p style={{ fontSize: "0.85rem", color: "var(--foreground-secondary)" }}>
            Create and edit projects, view progress metrics, and transition directly to task boards.
          </p>
        </div>
        <Button variant="primary" onClick={() => { resetForm(); setIsCreateOpen(true); }}>
          New Project
        </Button>
      </div>

      {/* Projects Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "24px",
        }}
      >
        {projects.map((proj) => {
          const { total, completed, percent } = getProjectStats(proj.id);
          const isActive = currentProjectId === proj.id;
          
          return (
            <div
              key={proj.id}
              style={{
                backgroundColor: "var(--background-secondary)",
                border: isActive ? "1.5px solid var(--primary)" : "1px solid var(--border)",
                borderRadius: "var(--border-radius-lg)",
                padding: "24px",
                boxShadow: isActive ? "var(--shadow-glow)" : "var(--shadow-sm)",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                transition: "all var(--transition-fast)",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.borderColor = "var(--border-hover)";
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.borderColor = "var(--border)";
              }}
            >
              {/* Project Card Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "var(--border-radius-full)",
                      backgroundColor: proj.color,
                    }}
                  />
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--foreground)" }}>{proj.name}</h3>
                </div>

                <div style={{ display: "flex", gap: "4px" }}>
                  <button
                    onClick={() => openEdit(proj)}
                    style={{
                      color: "var(--foreground-tertiary)",
                      cursor: "pointer",
                      padding: "4px",
                      borderRadius: "var(--border-radius-xs)",
                      transition: "all var(--transition-fast)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "var(--background-tertiary)";
                      e.currentTarget.style.color = "var(--foreground)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "var(--foreground-tertiary)";
                    }}
                    title="Edit Project"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>

                  <button
                    onClick={() => setDeletingProject(proj)}
                    style={{
                      color: "var(--foreground-tertiary)",
                      cursor: "pointer",
                      padding: "4px",
                      borderRadius: "var(--border-radius-xs)",
                      transition: "all var(--transition-fast)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "var(--danger-light)";
                      e.currentTarget.style.color = "var(--danger-foreground)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "var(--foreground-tertiary)";
                    }}
                    title="Delete Project"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: "0.825rem",
                  color: "var(--foreground-secondary)",
                  lineHeight: "1.5",
                  minHeight: "40px",
                  display: "-webkit-box",
                  lineClamp: 2,
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {proj.description || "No description provided."}
              </p>

              {/* Stats & Progress Bar */}
              <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.775rem", color: "var(--foreground-secondary)" }}>
                  <span>{percent}% Completed</span>
                  <span>{completed}/{total} Tasks</span>
                </div>
                
                {/* Visual Progress Bar */}
                <div
                  style={{
                    width: "100%",
                    height: "6px",
                    backgroundColor: "var(--background-tertiary)",
                    borderRadius: "var(--border-radius-full)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${percent}%`,
                      backgroundColor: proj.color,
                      borderRadius: "var(--border-radius-full)",
                      transition: "width 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  />
                </div>
              </div>

              {/* Quick Actions */}
              <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
                <Button
                  variant={isActive ? "primary" : "secondary"}
                  onClick={() => selectProjectAndRedirect(proj.id)}
                  style={{ width: "100%", fontSize: "0.8rem", padding: "8px" }}
                >
                  View Kanban Board
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* CREATE PROJECT MODAL */}
      <Modal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} title="Create New Project">
        <form onSubmit={handleCreate}>
          <Input
            label="Project Name"
            placeholder="e.g. Mobile Design Revamp"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={35}
          />
          <Textarea
            label="Description"
            placeholder="Outline project bounds and deadlines..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={120}
          />
          
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "20px" }}>
            <label style={{ fontSize: "0.825rem", fontWeight: 500, color: "var(--foreground-secondary)" }}>
              Project Color
            </label>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
              {colors.map((colorItem) => (
                <button
                  key={colorItem.value}
                  type="button"
                  onClick={() => setColor(colorItem.value)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "var(--border-radius-full)",
                    backgroundColor: colorItem.value,
                    border: color === colorItem.value ? "3px solid var(--foreground)" : "1px solid var(--border)",
                    boxShadow: color === colorItem.value ? "var(--shadow-md)" : "none",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)",
                  }}
                  title={colorItem.name}
                />
              ))}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" }}>
            <Button type="button" variant="ghost" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={!name.trim()}>
              Create Project
            </Button>
          </div>
        </form>
      </Modal>

      {/* EDIT PROJECT MODAL */}
      <Modal isOpen={!!editingProject} onClose={() => setEditingProject(null)} title="Edit Project">
        <form onSubmit={handleUpdate}>
          <Input
            label="Project Name"
            placeholder="e.g. Mobile Design Revamp"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={35}
          />
          <Textarea
            label="Description"
            placeholder="Outline project bounds and deadlines..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={120}
          />
          
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "20px" }}>
            <label style={{ fontSize: "0.825rem", fontWeight: 500, color: "var(--foreground-secondary)" }}>
              Project Color
            </label>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
              {colors.map((colorItem) => (
                <button
                  key={colorItem.value}
                  type="button"
                  onClick={() => setColor(colorItem.value)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "var(--border-radius-full)",
                    backgroundColor: colorItem.value,
                    border: color === colorItem.value ? "3px solid var(--foreground)" : "1px solid var(--border)",
                    boxShadow: color === colorItem.value ? "var(--shadow-md)" : "none",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)",
                  }}
                  title={colorItem.name}
                />
              ))}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" }}>
            <Button type="button" variant="ghost" onClick={() => setEditingProject(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={!name.trim()}>
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* DELETE PROJECT CONFIRMATION MODAL */}
      <Modal isOpen={!!deletingProject} onClose={() => setDeletingProject(null)} title="Delete Project">
        <div>
          <p style={{ fontSize: "0.875rem", color: "var(--foreground)", marginBottom: "16px", lineHeight: "1.5" }}>
            Are you sure you want to delete the project <strong>{deletingProject?.name}</strong>?
          </p>
          <div
            style={{
              padding: "12px 16px",
              borderRadius: "var(--border-radius-md)",
              backgroundColor: "var(--danger-light)",
              color: "var(--danger-foreground)",
              fontSize: "0.8rem",
              fontWeight: 500,
              lineHeight: "1.4",
              marginBottom: "24px",
            }}
          >
            ⚠️ WARNING: Deleting this project will permanently delete all associated tasks. This action cannot be undone.
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <Button type="button" variant="ghost" onClick={() => setDeletingProject(null)}>
              Cancel
            </Button>
            <Button type="button" variant="danger" onClick={handleDelete}>
              Delete Project
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
