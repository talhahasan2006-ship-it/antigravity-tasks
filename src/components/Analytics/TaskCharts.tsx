"use client";

import React from "react";
import { Task } from "@/context/DashboardContext";
import styles from "./Analytics.module.css";

interface TaskChartsProps {
  tasks: Task[];
}

export const TaskCharts: React.FC<TaskChartsProps> = ({ tasks }) => {
  const totalTasks = tasks.length;

  // 1. Completion Rate calculation
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const completionPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  // Circumference of r=70 is ~439.8
  const completionCircumference = 439.8;
  const completionOffset = completionCircumference - (completionCircumference * completionPercent) / 100;

  // 2. Status distribution data
  const todoCount = tasks.filter((t) => t.status === "todo").length;
  const progressCount = tasks.filter((t) => t.status === "in_progress").length;
  const reviewCount = tasks.filter((t) => t.status === "review").length;
  const doneCount = completedTasks;

  const statuses = [
    { label: "Todo", count: todoCount, color: "var(--foreground-tertiary)" },
    { label: "In Progress", count: progressCount, color: "var(--info)" },
    { label: "Review", count: reviewCount, color: "var(--warning)" },
    { label: "Done", count: doneCount, color: "var(--success)" },
  ];

  const maxStatusCount = Math.max(...statuses.map((s) => s.count), 1);

  // 3. Priority distribution data
  const highCount = tasks.filter((t) => t.priority === "high").length;
  const mediumCount = tasks.filter((t) => t.priority === "medium").length;
  const lowCount = tasks.filter((t) => t.priority === "low").length;

  const priorityData = [
    {
      label: "High Priority",
      count: highCount,
      color: "var(--danger)",
      radius: 70,
      circumference: 439.8,
    },
    {
      label: "Medium Priority",
      count: mediumCount,
      color: "var(--warning)",
      radius: 52,
      circumference: 326.7, // 2 * pi * 52
    },
    {
      label: "Low Priority",
      count: lowCount,
      color: "var(--primary)",
      radius: 34,
      circumference: 213.6, // 2 * pi * 34
    },
  ];

  return (
    <div className={styles.chartsGrid}>
      {/* Chart 1: Completion Progress Ring */}
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div>
            <h3 className={styles.chartTitle}>Task Completion Rate</h3>
            <span className={styles.chartSubtitle}>Overall progress across filtered tasks</span>
          </div>
        </div>
        <div className={styles.chartContent}>
          <svg width="200" height="200" viewBox="0 0 200 200">
            {/* Background Ring */}
            <circle
              cx="100"
              cy="100"
              r="70"
              className={styles.ringBackground}
              strokeWidth="12"
              fill="transparent"
            />
            {/* Active Ring */}
            <circle
              cx="100"
              cy="100"
              r="70"
              className={styles.ringActive}
              stroke="var(--success)"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={completionCircumference}
              strokeDashoffset={totalTasks > 0 ? completionOffset : completionCircumference}
              transform="rotate(-90 100 100)"
            />
            {/* Text Overlay */}
            <text x="100" y="98" className={styles.ringValueText} fontSize="28">
              {completionPercent}%
            </text>
            <text x="100" y="122" className={styles.ringLabelText}>
              Completed
            </text>
          </svg>
        </div>
      </div>

      {/* Chart 2: Priority Nested Rings */}
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div>
            <h3 className={styles.chartTitle}>Priority Distribution</h3>
            <span className={styles.chartSubtitle}>Distribution of task urgency</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", flex: 1 }}>
          <div className={styles.chartContent} style={{ flex: "0 0 200px" }}>
            <svg width="200" height="200" viewBox="0 0 200 200">
              {priorityData.map((p) => {
                const percentOfTotal = totalTasks > 0 ? p.count / totalTasks : 0;
                const offset = p.circumference - p.circumference * percentOfTotal;
                
                return (
                  <g key={p.label}>
                    {/* Ring Track */}
                    <circle
                      cx="100"
                      cy="100"
                      r={p.radius}
                      className={styles.ringBackground}
                      strokeWidth="8"
                      fill="transparent"
                      opacity="0.3"
                    />
                    {/* Ring Active */}
                    <circle
                      cx="100"
                      cy="100"
                      r={p.radius}
                      className={styles.ringActive}
                      stroke={p.color}
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={p.circumference}
                      strokeDashoffset={totalTasks > 0 ? offset : p.circumference}
                      transform="rotate(-90 100 100)"
                    />
                  </g>
                );
              })}
              {/* Central counter */}
              <text x="100" y="98" className={styles.ringValueText} fontSize="22">
                {totalTasks}
              </text>
              <text x="100" y="120" className={styles.ringLabelText} fontSize="10">
                Total Tasks
              </text>
            </svg>
          </div>
          
          <div className={styles.priorityLegend}>
            {priorityData.map((p) => (
              <div key={p.label} className={styles.legendItem}>
                <span className={styles.legendColor} style={{ backgroundColor: p.color }} />
                <span>{p.label}</span>
                <span className={styles.legendValue}>
                  {p.count} ({totalTasks > 0 ? Math.round((p.count / totalTasks) * 100) : 0}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart 3: Status Bars */}
      <div className={styles.chartCard} style={{ gridColumn: "1 / -1" }}>
        <div className={styles.chartHeader}>
          <div>
            <h3 className={styles.chartTitle}>Task Distribution by Status</h3>
            <span className={styles.chartSubtitle}>Comparison of task count across stages</span>
          </div>
        </div>
        <div className={styles.chartContent} style={{ minHeight: "220px" }}>
          <svg width="100%" height="220" viewBox="0 0 500 220" preserveAspectRatio="none">
            {/* Grid Lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
              const y = 20 + ratio * 150;
              const val = Math.round(maxStatusCount * (1 - ratio));
              return (
                <g key={ratio}>
                  <line
                    x1="40"
                    y1={y}
                    x2="480"
                    y2={y}
                    className={styles.chartGridLine}
                  />
                  <text x="25" y={y + 4} fill="var(--foreground-tertiary)" fontSize="10" textAnchor="end">
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Bars */}
            {statuses.map((s, idx) => {
              const barWidth = 56;
              const spacing = 110;
              const x = 55 + idx * spacing;
              
              const maxBarHeight = 150;
              const barHeight = (s.count / maxStatusCount) * maxBarHeight;
              const y = 170 - barHeight;

              return (
                <g key={s.label}>
                  {/* Base track (subtle background fill) */}
                  <rect
                    x={x}
                    y="20"
                    width={barWidth}
                    height={maxBarHeight}
                    fill="var(--background-tertiary)"
                    rx="4"
                    opacity="0.2"
                  />
                  {/* Active fill */}
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={Math.max(barHeight, 4)} // Ensure at least a sliver shows if > 0
                    fill={s.color}
                    rx="4"
                    className={styles.bar}
                  />
                  {/* Value Text */}
                  <text x={x + barWidth / 2} y={y - 8} className={styles.barValueText}>
                    {s.count}
                  </text>
                  {/* Category Label */}
                  <text x={x + barWidth / 2} y="192" className={styles.barLabel}>
                    {s.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};
