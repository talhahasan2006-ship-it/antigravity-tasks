"use client";

import React, { useState } from "react";
import { Task, TaskStatus, useDashboard } from "@/context/DashboardContext";
import { KanbanCard } from "./KanbanCard";
import styles from "./Kanban.module.css";

interface KanbanColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  onEdit: (task: Task) => void;
  onAddTask: (status: TaskStatus) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  status,
  title,
  tasks,
  onEdit,
  onAddTask,
}) => {
  const { updateTask } = useDashboard();
  const [isDragOver, setIsDragOver] = useState(false);

  // Drag and Drop Column Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/plain");
    if (taskId) {
      updateTask(taskId, { status });
    }
    setIsDragOver(false);
  };

  return (
    <div
      className={`${styles.column} ${isDragOver ? styles.columnDraggingOver : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Column Title and Task Count Badge */}
      <div className={styles.columnHeader}>
        <div className={styles.columnTitleInfo}>
          <h3 className={styles.columnTitle}>{title}</h3>
          <span className={styles.columnCount}>{tasks.length}</span>
        </div>
        <button
          className={styles.columnHeaderAction}
          onClick={() => onAddTask(status)}
          title={`Add task to ${title}`}
          aria-label={`Add task to ${title}`}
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
        </button>
      </div>

      {/* Task List container */}
      <div className={styles.cardList}>
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <KanbanCard key={task.id} task={task} onEdit={onEdit} />
          ))
        ) : (
          <div className={styles.emptyColumnText}>
            No tasks here
          </div>
        )}
      </div>
    </div>
  );
};
