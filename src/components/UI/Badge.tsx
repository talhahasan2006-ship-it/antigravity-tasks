import React from "react";
import styles from "./UI.module.css";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "low" | "medium" | "high" | "success" | "info" | "warning" | "danger" | "primary";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "low",
  className = "",
}) => {
  const getBadgeStyle = () => {
    switch (variant) {
      case "high":
      case "danger":
        return styles.badgeHigh;
      case "medium":
      case "warning":
        return styles.badgeMedium;
      case "low":
      case "primary":
        return styles.badgeLow;
      case "success":
        return styles.badgeSuccess;
      default:
        return styles.badgeLow;
    }
  };

  return (
    <span className={`${styles.badge} ${getBadgeStyle()} ${className}`}>
      {children}
    </span>
  );
};
