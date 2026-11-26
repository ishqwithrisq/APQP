import React, { useMemo } from "react";
import {
  FolderKanban,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  PlusCircle,
} from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import SectionCard from "../components/ui/SectionCard";
import StatusBadge from "../components/ui/StatusBadge";
import ProgressSummary from "../components/ui/ProgressSummary";
import {
  getAllOpenActions,
  getProjectProgress,
  getProjectRiskCount,
} from "../utils/projectMetrics";
import "./pages.css";

export default function Dashboard({ projects, onOpenProject, onViewProjects }) {
  const stats = useMemo(
    () => ({
      total: projects.length,
      ongoing: projects.filter((p) => p.status === "In Progress").length,
      completed: projects.filter((p) => p.status === "Completed").length,
      actions: getAllOpenActions(projects),
      risks: projects.reduce((sum, p) => sum + getProjectRiskCount(p), 0),
    }),
    [projects],
  );
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Combined view of all APQP Stage 3 projects."
        action={
          <button className="primary-button" onClick={onViewProjects}>
            <PlusCircle size={16} /> Manage projects
          </button>
        }
      />
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <FolderKanban size={18} />
          </div>
          <span>Total Projects</span>
          <strong>{stats.total}</strong>
        </div>
        <div className="stat-card">
          <div className="stat-icon amber">
            <Clock3 size={18} />
          </div>
          <span>Ongoing Projects</span>
          <strong>{stats.ongoing}</strong>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">
            <CheckCircle2 size={18} />
          </div>
          <span>Completed Projects</span>
          <strong>{stats.completed}</strong>
        </div>
        <div className="stat-card">
          <div className="stat-icon red">
            <AlertTriangle size={18} />
          </div>
          <span>Open Actions</span>
          <strong>{stats.actions}</strong>
        </div>
      </div>
      <div className="dashboard-grid">
        <SectionCard
          title="Project Progress"
          description="Indicative completion based on the presence of key Stage 3 records."
        >
          <div className="progress-list">
            {projects.map((p) => {
              const value = getProjectProgress(p);
              return (
                <button
                  className="progress-item"
                  key={p.id}
                  onClick={() => onOpenProject(p.id)}
                >
                  <div className="progress-title">
                    <strong>{p.partName}</strong>
                    <span>{p.projectId}</span>
                  </div>
                  <small>{p.customer}</small>
                  <ProgressSummary project={p} compact />
                </button>
              );
            })}
          </div>
        </SectionCard>
        <SectionCard
          title="Attention Required"
          description="Portfolio-level follow-up indicators."
        >
          <div className="attention-list">
            <div className="attention-row">
              <div className="attention-icon amber">
                <Clock3 size={17} />
              </div>
              <div>
                <strong>{stats.actions} open actions</strong>
                <small>Across all projects</small>
              </div>
            </div>
            <div className="attention-row">
              <div className="attention-icon red">
                <AlertTriangle size={17} />
              </div>
              <div>
                <strong>{stats.risks} higher-RPN records</strong>
                <small>Illustrative RPN ≥ 150</small>
              </div>
            </div>
            <button className="link-button" onClick={onViewProjects}>
              Review project list →
            </button>
          </div>
        </SectionCard>
      </div>
      <SectionCard
        title="All Projects"
        description="Open a project to continue its own Stage 3 workflow."
      >
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Project / Part</th>
                <th>Customer</th>
                <th>Project Manager</th>
                <th>Target SOP</th>
                <th>Status</th>
                <th>Progress</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.partName}</strong>
                    <small>
                      {p.projectId} · {p.partNumber}
                    </small>
                  </td>
                  <td>{p.customer}</td>
                  <td>{p.projectManager}</td>
                  <td>{p.targetSop || "—"}</td>
                  <td>
                    <StatusBadge status={p.status} />
                  </td>
                  <td>{getProjectProgress(p)}%</td>
                  <td>
                    <button
                      className="table-link"
                      onClick={() => onOpenProject(p.id)}
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </>
  );
}
