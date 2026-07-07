"use client";

import React from "react";
import { Sidebar } from "../Sidebar/Sidebar";
import { Header } from "../Header/Header";

interface DashboardShellProps {
  children: React.ReactNode;
}

export const DashboardShell: React.FC<DashboardShellProps> = ({ children }) => {
  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", overflow: "hidden" }}>
      {/* Sidebar navigation panel */}
      <Sidebar />
      
      {/* Workspace Area */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minWidth: 0,
          height: "100%",
          overflow: "hidden",
        }}
      >
        {/* Header toolbar */}
        <Header />
        
        {/* Active Page Area */}
        <main style={{ flex: 1, overflow: "hidden", position: "relative" }}>
          {children}
        </main>
      </div>
    </div>
  );
};
