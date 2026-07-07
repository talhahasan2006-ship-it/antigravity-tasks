"use client";

import React, { useState, useEffect } from "react";
import { Task, TaskStatus, TaskPriority, useDashboard } from "@/context/DashboardContext";
import { Modal } from "../UI/Modal";
import { Input, Textarea, Select } from "../UI/Input";
import { Button } from "../UI/Button";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskToEdit?: Task | null;
  defaultStatus?: TaskStatus;
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  taskToEdit,
  defaultStatus,
}) => {
  const { projects, currentProjectId, addTask, updateTask } = useDashboard();

  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [assignee, setAssignee] = useState("");

  const [errors, setErrors] = useState<{ title?: string; projectId?: string }>({});

  // Sync state with edit target or defaults
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (isOpen) {
      if (taskToEdit) {
        setTitle(taskToEdit.title);
        setDescription(taskToEdit.description);
        setProjectId(taskToEdit.projectId);
        setStatus(taskToEdit.status);
        setPriority(taskToEdit.priority);
        setDueDate(taskToEdit.dueDate || "");
        setAssignee(taskToEdit.assignee);
      } else {
        // Reset to defaults for a new task
        setTitle("");
        setDescription("");
        
        // Default Project: use active project context if set, otherwise first project
        const projectDefault =
          currentProjectId !== "all"
            ? currentProjectId
            : projects.length > 0
            ? projects[0].id
            : "";
        setProjectId(projectDefault);
        
        // Default Status: use column default status if provided, otherwise 'todo'
        setStatus(defaultStatus || "todo");
        setPriority("medium");
        setDueDate("");
        setAssignee("");
      }
      setErrors({});
    }
  }, [isOpen, taskToEdit, defaultStatus, currentProjectId, projects]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validations
    const newErrors: { title?: string; projectId?: string } = {};
    if (!title.trim()) {
      newErrors.title = "Task title is required";
    }
    if (!projectId) {
      newErrors.projectId = "Please select a project";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      projectId,
      status,
      priority,
      dueDate,
      assignee: assignee.trim(),
    };

    if (taskToEdit) {
      updateTask(taskToEdit.id, taskData);
    } else {
      addTask(taskData);
    }

    onClose();
  };

  const projectOptions = projects.map((p) => ({
    value: p.id,
    label: p.name,
  }));

  const statusOptions = [
    { value: "todo", label: "To Do" },
    { value: "in_progress", label: "In Progress" },
    { value: "review", label: "In Review" },
    { value: "done", label: "Done" },
  ];

  const priorityOptions = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={taskToEdit ? "Edit Task" : "Create New Task"}
    >
      <form onSubmit={handleSubmit}>
        <Input
          label="Task Title"
          placeholder="e.g. Design homepage mobile layout"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
          required
          maxLength={60}
        />
        
        <Textarea
          label="Description"
          placeholder="Describe what needs to be done..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <Select
            label="Project"
            options={projectOptions}
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            error={errors.projectId}
            required
          />
          <Select
            label="Status"
            options={statusOptions}
            value={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <Select
            label="Priority"
            options={priorityOptions}
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
          />
          <Input
            label="Due Date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <Input
          label="Assignee"
          placeholder="e.g. Sarah K."
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          maxLength={30}
        />

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "24px" }}>
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {taskToEdit ? "Save Changes" : "Create Task"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
