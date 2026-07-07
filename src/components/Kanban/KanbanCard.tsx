"use client";

import React, { useState, useRef, useEffect } from "react";
import { Task, TaskStatus, useDashboard } from "@/context/DashboardContext";
import { Badge } from "../UI/Badge";
import styles from "./Kanban.module.css";

interface KanbanCardProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export const KanbanCard: React.FC<KanbanCardProps> = ({ task, onEdit }) => {
  const { deleteTask, updateTask } = useDashboard();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isDropdownOpen]);

  // Drag Handlers
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("text/plain", task.id);
    e.dataTransfer.effectAllowed = "move";
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  // Status transition buttons
  const moveStatus = (newStatus: TaskStatus) => {
    updateTask(task.id, { status: newStatus });
    setIsDropdownOpen(false);
  };

  // Initials generator
  const getInitials = (name: string) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Due Date urgency calculation
  const getDueDateClass = () => {
    if (!task.dueDate) return styles.dueDate;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);
    
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0 && task.status !== "done") {
      return `${styles.dueDate} ${styles.dueDateOverdue}`;
    }
    if (diffDays <= 2 && diffDays >= 0 && task.status !== "done") {
      return `${styles.dueDate} ${styles.dueDateSoon}`;
    }
    return styles.dueDate;
  };

  const formatDueDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div
      className={`${styles.card} ${isDragging ? styles.cardDragging : ""}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {/* Card Priority Tag & Actions */}
      <div className={styles.cardHeader}>
        <Badge variant={task.priority}>{task.priority}</Badge>
        
        {/* Actions Dropdown */}
        <div ref={dropdownRef} className={styles.cardMenu}>
          <button
            className={styles.cardMenuBtn}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            title="Task Actions"
            aria-label="Open task menu"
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
              <circle cx="12" cy="12" r="1" />
              <circle cx="19" cy="12" r="1" />
              <circle cx="5" cy="12" r="1" />
            </svg>
          </button>
          
          {isDropdownOpen && (
            <div className={styles.cardDropdown}>
              <button
                className={styles.cardDropdownItem}
                onClick={() => {
                  onEdit(task);
                  setIsDropdownOpen(false);
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                Edit Task
              </button>
              
              {/* Quick Move States (Accessibility) */}
              {task.status !== "todo" && (
                <button className={styles.cardDropdownItem} onClick={() => moveStatus("todo")}>
                  Move to To Do
                </button>
              )}
              {task.status !== "in_progress" && (
                <button className={styles.cardDropdownItem} onClick={() => moveStatus("in_progress")}>
                  Move to In Progress
                </button>
              )}
              {task.status !== "review" && (
                <button className={styles.cardDropdownItem} onClick={() => moveStatus("review")}>
                  Move to Review
                </button>
              )}
              {task.status !== "done" && (
                <button className={styles.cardDropdownItem} onClick={() => moveStatus("done")}>
                  Move to Done
                </button>
              )}

              <button
                className={`${styles.cardDropdownItem} ${styles.cardDropdownItemDanger}`}
                onClick={() => {
                  deleteTask(task.id);
                  setIsDropdownOpen(false);
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
                Delete Task
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Task Details */}
      <h4 className={styles.cardTitle}>{task.title}</h4>
      {task.description && <p className={styles.cardDesc}>{task.description}</p>}

      {/* Task Footer Meta Info */}
      <div className={styles.cardFooter}>
        <div className={styles.cardMeta}>
          {task.dueDate && (
            <span className={getDueDateClass()} title="Due Date">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {formatDueDate(task.dueDate)}
            </span>
          )}
        </div>

        {task.assignee && (
          <div className={styles.assigneeAvatar} title={`Assigned to ${task.assignee}`}>
            {getInitials(task.assignee)}
          </div>
        )}
      </div>
    </div>
  );
};
