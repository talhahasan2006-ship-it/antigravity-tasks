"use client";

import React, { useState } from "react";
import { KanbanBoard } from "@/components/Kanban/KanbanBoard";
import { TaskModal } from "@/components/TaskModal/TaskModal";
import { Task, TaskStatus } from "@/context/DashboardContext";

export default function KanbanPage() {
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus | undefined>(undefined);

  const handleAddTask = (status?: TaskStatus) => {
    setDefaultStatus(status);
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
      className="animate-fade-in"
    >
      <KanbanBoard onEditTask={handleEditTask} onAddTask={handleAddTask} />

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
          setDefaultStatus(undefined);
        }}
        taskToEdit={editingTask}
        defaultStatus={defaultStatus}
      />
    </div>
  );
}
