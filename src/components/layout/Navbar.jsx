import React from "react";
import { Bell, CircleHelp } from "lucide-react";
import "./layout.css";

export default function Navbar({ projectName }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        Quality Management <span>/</span> APQP Stage 3{" "}
        {projectName && (
          <>
            <span>/</span>
            {projectName}
          </>
        )}
      </div>
      <div className="topbar-actions">
        <button className="icon-button" aria-label="Help">
          <CircleHelp size={18} />
        </button>
        <button className="icon-button" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <div className="user-chip">
          <div className="avatar">AD</div>
          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </header>
  );
}
