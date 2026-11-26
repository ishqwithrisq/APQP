import React from "react";
import { ArrowRight, CalendarClock, CheckCircle2 } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import SectionCard from "../../components/ui/SectionCard";
import StatusBadge from "../../components/ui/StatusBadge";
import ProgressSummary from "../../components/ui/ProgressSummary";
import {
  getProjectProgress,
  getOpenActions,
  getProjectRiskCount,
} from "../../utils/projectMetrics";

export default function ProjectOverview({ project, onNavigate }) {
  const progress = getProjectProgress(project);
  const open = getOpenActions(project);
  const steps = [
    [
      "01",
      "Project Information",
      "Customer, part and ownership",
      "information",
    ],
    ["02", "Process Flow", "Manufacturing operations and sequence", "process"],
    ["03", "PFMEA", "Potential failures, effects and causes", "pfmea"],
    [
      "04",
      "Pre-Launch Control Plan",
      "Planned checks, method and frequency",
      "control",
    ],
    ["05", "Review & Actions", "Owners, due dates and review status", "review"],
  ];
  return (
    <>
      <PageHeader
        title="Project Overview"
        description="Project-specific progress, records and follow-up information."
      />
      <ProgressSummary project={project} />
      <div className="project-overview-stats">
        <div className="overview-stat">
          <span>STAGE 3 RECORD PROGRESS</span>
          <strong>{progress}%</strong>
          <div className="progress-track">
            <div style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="overview-stat">
          <span>PROCESS OPERATIONS</span>
          <strong>{project.processFlow.length}</strong>
          <small>Defined operations</small>
        </div>
        <div className="overview-stat">
          <span>PFMEA RECORDS</span>
          <strong>{project.pfmea.length}</strong>
          <small>{getProjectRiskCount(project)} illustrative RPN ≥ 150</small>
        </div>
        <div className="overview-stat">
          <span>OPEN ACTIONS</span>
          <strong>{open.length}</strong>
          <small>For this project</small>
        </div>
      </div>
      <div className="dashboard-grid">
        <SectionCard
          title="Stage 3 Workflow"
          description="Choose a section to view or update its records."
        >
          <div className="workflow-links">
            {steps.map(([num, title, sub, id]) => (
              <button key={id} onClick={() => onNavigate(id)}>
                <span>{num}</span>
                <div>
                  <strong>{title}</strong>
                  <small>{sub}</small>
                </div>
                <ArrowRight size={16} />
              </button>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Project Snapshot">
          <div className="snapshot-list">
            <div>
              <span>Customer</span>
              <strong>{project.customer}</strong>
            </div>
            <div>
              <span>Project Manager</span>
              <strong>{project.projectManager || "Unassigned"}</strong>
            </div>
            <div>
              <span>Process Engineer</span>
              <strong>{project.processEngineer || "Unassigned"}</strong>
            </div>
            <div>
              <span>Quality Engineer</span>
              <strong>{project.qualityEngineer || "Unassigned"}</strong>
            </div>
            <div>
              <span>Target SOP</span>
              <strong>{project.targetSop || "Not set"}</strong>
            </div>
            <div>
              <span>Review Status</span>
              <StatusBadge status={project.reviewStatus} />
            </div>
          </div>
        </SectionCard>
      </div>
      <SectionCard
        title="Open Actions"
        description="Follow-up items for this project."
      >
        {open.length ? (
          <div className="action-preview-list">
            {open.map((a) => (
              <div key={a.id}>
                <div className="action-preview-icon">
                  <CalendarClock size={16} />
                </div>
                <div>
                  <strong>{a.title}</strong>
                  <small>
                    {a.owner} · Due {a.dueDate || "not set"}
                  </small>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">No open actions for this project.</div>
        )}
      </SectionCard>
    </>
  );
}
