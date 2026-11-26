import React from "react";
import { LayoutDashboard, FolderKanban, Factory } from "lucide-react";
import "./layout.css";

const links = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "projects", label: "APQP Projects", icon: FolderKanban },
];

export default function Sidebar({ view, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <Factory size={21} />
        </div>
        <div>
          <strong>VIKSHANA</strong>
          <span>APQP WORKSPACE</span>
        </div>
      </div>
      <div className="sidebar-caption">WORKSPACE</div>
      <nav className="side-nav">
        {links.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-item ${view === id || (view === "workspace" && id === "projects") ? "active" : ""}`}
            onClick={() => onNavigate(id)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <span className="online-dot" /> APQP Stage 3 prototype
      </div>
    </aside>
  );
}
