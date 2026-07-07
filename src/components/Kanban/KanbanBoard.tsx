"use client";

import React from "react";
import { Task, TaskStatus, useDashboard } from "@/context/DashboardContext";
import { KanbanColumn } from "./KanbanColumn";
import styles from "./Kanban.module.css";

interface KanbanBoardProps {
  onEditTask: (task: Task) => void;
  onAddTask: (status?: TaskStatus) => void;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  onEditTask,
  onAddTask,
}) => {
  const { tasks, currentProjectId, searchQuery } = useDashboard();

  // Filter tasks based on current active project and search query
  const filteredTasks = tasks.filter((task) => {
    // 1. Filter by Project
    const matchesProject = currentProjectId === "all" || task.projectId === currentProjectId;
    
    // 2. Filter by Search Query
    const matchesSearch =
      !searchQuery.trim() ||
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.assignee.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesProject && matchesSearch;
  });

  // Group tasks by their current status
  const getTasksByStatus = (status: TaskStatus) => {
    return filteredTasks.filter((t) => t.status === status);
  };

  const columns: { status: TaskStatus; title: string }[] = [
    { status: "todo", title: "To Do" },
    { status: "in_progress", title: "In Progress" },
    { status: "review", title: "In Review" },
    { status: "done", title: "Done" },
  ];

  return (
    <div className={styles.boardContainer}>
      <div className={styles.boardHeader}>
        <div className={styles.boardTitleInfo}>
          <h2 className={styles.boardTitle}>Project Board</h2>
          <p className={styles.boardDesc}>
            Drag and drop tasks between columns or use the dropdown quick actions.
          </p>
        </div>
        <button
          className="glass flex-center"
          onClick={() => onAddTask()}
          style={{
            padding: "10px 16px",
            borderRadius: "var(--border-radius-sm)",
            backgroundColor: "var(--primary)",
            color: "#ffffff",
            fontWeight: 500,
            fontSize: "0.85rem",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            border: "1px solid var(--primary-hover)",
          }}
        >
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
          Add Task
        </button>
      </div>
      
      {/* Board Columns Container */}
      <div className={styles.board}>
        {columns.map((col) => (
          <KanbanColumn
            key={col.status}
            status={col.status}
            title={col.title}
            tasks={getTasksByStatus(col.status)}
            onEdit={onEditTask}
            onAddTask={onAddTask}
          />
        ))}
      </div>
    </div>
  );
};
