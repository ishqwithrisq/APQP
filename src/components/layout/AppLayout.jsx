import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "./layout.css";

export default function AppLayout({ view, onNavigate, projectName, children }) {
  return (
    <div className="app-shell">
      <Sidebar view={view} onNavigate={onNavigate} />
      <div className="main-area">
        <Navbar projectName={projectName} />
        <main className="page-area">{children}</main>
      </div>
    </div>
  );
}
