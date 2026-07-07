"use client";

import React, { useState } from "react";
import { useDashboard, Task } from "@/context/DashboardContext";
import { KpiCard } from "@/components/Analytics/KpiCard";
import { TaskCharts } from "@/components/Analytics/TaskCharts";
import { Badge } from "@/components/UI/Badge";
import { TaskModal } from "@/components/TaskModal/TaskModal";
import { Button } from "@/components/UI/Button";

export default function DashboardPage() {
  const { tasks, projects, currentProjectId, searchQuery } = useDashboard();
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  // Filter tasks based on current project and global search query
  const filteredTasks = tasks.filter((task) => {
    const matchesProject = currentProjectId === "all" || task.projectId === currentProjectId;
    const matchesSearch =
      !searchQuery.trim() ||
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.assignee.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesProject && matchesSearch;
  });

  // Calculate Metrics
  const totalTasks = filteredTasks.length;
  const completedTasks = filteredTasks.filter((t) => t.status === "done").length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Recent / Urgent tasks: high priority or due soon, excluding done tasks
  const urgentTasks = filteredTasks
    .filter((t) => t.status !== "done")
    .sort((a, b) => {
      // Sort high priority first
      const priorityWeight = { high: 3, medium: 2, low: 1 };
      const aWeight = priorityWeight[a.priority] || 0;
      const bWeight = priorityWeight[b.priority] || 0;
      if (aWeight !== bWeight) return bWeight - aWeight;
      
      // Secondary sort: due date soonest
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    })
    .slice(0, 5); // Limit to top 5 urgent tasks

  const getProjectName = (projId: string) => {
    const project = projects.find((p) => p.id === projId);
    return project ? project.name : "Unknown Project";
  };

  const getProjectColor = (projId: string) => {
    const project = projects.find((p) => p.id === projId);
    return project ? project.color : "var(--foreground-secondary)";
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
      {/* Overview stats header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Workspace Analytics</h2>
          <p style={{ fontSize: "0.85rem", color: "var(--foreground-secondary)" }}>
            High-level metrics, task distribution, and completion rates.
          </p>
        </div>
        <Button variant="primary" onClick={() => setIsTaskModalOpen(true)}>
          Create Task
        </Button>
      </div>

      {/* KPI Cards section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        <KpiCard
          title="Total Tasks"
          value={totalTasks}
          subtext="across filtered criteria"
          trend={{ value: "+4%", isPositive: true }}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          }
        />
        <KpiCard
          title="Tasks Completed"
          value={completedTasks}
          subtext="marked as done"
          trend={{ value: "+12%", isPositive: true }}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          }
        />
        <KpiCard
          title="Pending Tasks"
          value={pendingTasks}
          subtext="in todo, progress or review"
          trend={{ value: "-8%", isPositive: true }}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          }
        />
        <KpiCard
          title="Completion Rate"
          value={`${completionRate}%`}
          subtext="overall progress ratio"
          trend={{ value: "+2.5%", isPositive: true }}
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          }
        />
      </div>

      {/* SVG Charts */}
      <TaskCharts tasks={filteredTasks} />

      {/* Actionable Urgent Tasks List */}
      <div
        className="glass"
        style={{
          padding: "24px",
          borderRadius: "var(--border-radius-lg)",
          backgroundColor: "var(--background-secondary)",
        }}
      >
        <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "16px" }}>Action Items (Urgent Tasks)</h3>
        
        {urgentTasks.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {urgentTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => setEditingTask(task)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 18px",
                  borderRadius: "var(--border-radius-md)",
                  border: "1px solid var(--border)",
                  cursor: "pointer",
                  transition: "all var(--transition-fast)",
                  backgroundColor: "var(--background-secondary)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-hover)";
                  e.currentTarget.style.transform = "translateX(4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: 0, flex: 1 }}>
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "var(--border-radius-full)",
                      backgroundColor: getProjectColor(task.projectId),
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        color: "var(--foreground)",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        marginBottom: "2px",
                      }}
                    >
                      {task.title}
                    </div>
                    <span style={{ fontSize: "0.775rem", color: "var(--foreground-tertiary)" }}>
                      {getProjectName(task.projectId)}
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "16px", flexShrink: 0 }}>
                  <Badge variant={task.priority}>{task.priority}</Badge>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      padding: "4px 8px",
                      borderRadius: "var(--border-radius-xs)",
                      backgroundColor: "var(--background-tertiary)",
                      color: "var(--foreground-secondary)",
                      textTransform: "uppercase",
                      fontWeight: 600,
                    }}
                  >
                    {task.status.replace("_", " ")}
                  </span>
                  
                  {task.dueDate && (
                    <span
                      style={{
                        fontSize: "0.775rem",
                        color:
                          new Date(task.dueDate) < new Date() && task.status !== "done"
                            ? "var(--danger-foreground)"
                            : "var(--foreground-secondary)",
                        fontWeight: 500,
                      }}
                    >
                      Due {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  )}
                  
                  {task.assignee && (
                    <div
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "var(--border-radius-full)",
                        backgroundColor: "var(--primary-light)",
                        color: "var(--primary)",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {task.assignee
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()
                        .slice(0, 2)}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              padding: "40px",
              textAlign: "center",
              color: "var(--foreground-tertiary)",
              border: "1px dashed var(--border)",
              borderRadius: "var(--border-radius-md)",
            }}
          >
            No urgent pending tasks matching your criteria. Good job!
          </div>
        )}
      </div>

      {/* Task Modal for editing / creating tasks */}
      <TaskModal
        isOpen={isTaskModalOpen || !!editingTask}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        taskToEdit={editingTask}
      />
    </div>
  );
}
