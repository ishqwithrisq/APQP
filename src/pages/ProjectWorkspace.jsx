import React, { useState } from "react";
import {
  ArrowLeft,
  ClipboardList,
  Workflow,
  AlertTriangle,
  ClipboardCheck,
  ClipboardSignature,
} from "lucide-react";
import ProjectOverview from "../features/project/ProjectOverview";
import ProjectInformation from "../features/project/ProjectInformation";
import ProcessFlow from "../features/process-flow/ProcessFlow";
import PFMEA from "../features/pfmea/PFMEA";
import ControlPlan from "../features/control-plan/ControlPlan";
import ReviewApproval from "../features/review/ReviewApproval";
import "./pages.css";

const tabs = [
  { id: "overview", label: "Overview", icon: ClipboardList },
  { id: "information", label: "Project Information", icon: ClipboardList },
  { id: "process", label: "Process Flow", icon: Workflow },
  { id: "pfmea", label: "PFMEA", icon: AlertTriangle },
  { id: "control", label: "Control Plan", icon: ClipboardCheck },
  { id: "review", label: "Review & Actions", icon: ClipboardSignature },
];

export default function ProjectWorkspace({ project, onBack, onUpdateProject }) {
  const [active, setActive] = useState("overview");
  const update = (field, value) =>
    onUpdateProject({ ...project, [field]: value });
  const content = {
    overview: <ProjectOverview project={project} onNavigate={setActive} />,
    information: (
      <ProjectInformation project={project} onChange={onUpdateProject} />
    ),
    process: (
      <ProcessFlow
        project={project}
        onChange={(value) => update("processFlow", value)}
      />
    ),
    pfmea: (
      <PFMEA project={project} onChange={(value) => update("pfmea", value)} />
    ),
    control: (
      <ControlPlan
        project={project}
        onChange={(value) => update("controlPlan", value)}
      />
    ),
    review: <ReviewApproval project={project} onChange={onUpdateProject} />,
  };
  return (
    <div className="workspace">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={15} /> All projects
      </button>
      <div className="workspace-heading">
        <div>
          <div className="eyebrow">{project.projectId}</div>
          <h1>{project.partName}</h1>
          <p>
            {project.customer} · {project.partNumber} · {project.plant}
          </p>
        </div>
        <div className="workspace-owner">
          <span>PROJECT MANAGER</span>
          <strong>{project.projectManager || "Unassigned"}</strong>
        </div>
      </div>
      <div className="workspace-tabs">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={active === id ? "selected" : ""}
            onClick={() => setActive(id)}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>
      <div className="workspace-content">{content[active]}</div>
    </div>
  );
}
