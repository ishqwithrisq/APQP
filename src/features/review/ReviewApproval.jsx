import React, { useState } from "react";
import { Plus, Trash2, Download, CheckCircle2 } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import SectionCard from "../../components/ui/SectionCard";
import FormField from "../../components/ui/FormField";
import AttachmentField from "../../components/ui/AttachmentField";
import ProgressSummary from "../../components/ui/ProgressSummary";
import StatusBadge from "../../components/ui/StatusBadge";
import EmptyState from "../../components/ui/EmptyState";
import {
  getProjectProgress,
  getProjectProgressDetails,
} from "../../utils/projectMetrics";
import "../project/feature.css";

const blank = {
  title: "",
  owner: "",
  dueDate: "",
  status: "Open",
  source: "Review",
};
export default function ReviewApproval({ project, onChange }) {
  const [form, setForm] = useState(blank);
  const [show, setShow] = useState(false);
  const actions = project.actions || [];
  const completed = actions.filter((a) => a.status === "Completed").length;
  const updateAction = (id, field, value) =>
    onChange({
      ...project,
      actions: actions.map((a) => (a.id === id ? { ...a, [field]: value } : a)),
    });
  const add = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.owner.trim()) {
      window.alert("Action description and responsible person are required.");
      return;
    }
    if (form.dueDate && project.createdAt && form.dueDate < project.createdAt) {
      window.alert(
        "Action due date cannot be earlier than the project creation date.",
      );
      return;
    }
    onChange({
      ...project,
      actions: [...actions, { ...form, id: `act-${Date.now()}` }],
    });
    setForm(blank);
    setShow(false);
  };
  const exportProject = () => {
    const blob = new Blob([JSON.stringify(project, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${project.projectId}-stage3-records.json`;
    link.click();
    URL.revokeObjectURL(url);
  };
  const canApprove = getProjectProgressDetails(project).incomplete.every(
    (item) => item.key === "approval",
  );
  const review = (status) =>
    onChange({
      ...project,
      reviewStatus: status,
      status: status === "Approved" ? "Completed" : "In Progress",
    });
  return (
    <>
      <PageHeader
        title="Review & Actions"
        description="Track follow-up actions, review project readiness and export project records."
        // action={
        //   <button className="secondary-button" onClick={exportProject}>
        //     <Download size={16} /> Export project JSON
        //   </button>
        // }
      />
      <ProgressSummary project={project} />
      <div className="review-summary">
        <div>
          <span>STAGE 3 RECORD PROGRESS</span>
          <strong>{getProjectProgress(project)}%</strong>
        </div>
        <div>
          <span>ACTIONS COMPLETED</span>
          <strong>
            {completed}/{actions.length}
          </strong>
        </div>
        <div>
          <span>REVIEW STATUS</span>
          <StatusBadge status={project.reviewStatus} />
        </div>
      </div>
      <SectionCard
        title="Action Tracker"
        description="Actions can be raised during process, risk or control-plan reviews."
      >
        <div className="section-toolbar">
          <span>{actions.length} action items</span>
          <button className="text-button" onClick={() => setShow(!show)}>
            <Plus size={15} /> Add action
          </button>
        </div>
        {show && (
          <form onSubmit={add} className="action-form">
            <div className="form-grid">
              <FormField
                label="Action Description"
                value={form.title}
                onChange={(v) => setForm({ ...form, title: v })}
                required
              />
              <FormField
                label="Responsible Person"
                value={form.owner}
                onChange={(v) => setForm({ ...form, owner: v })}
                required
              />
              <FormField
                label="Due Date"
                type="date"
                min={project.createdAt || undefined}
                value={form.dueDate}
                onChange={(v) => setForm({ ...form, dueDate: v })}
              />
              <FormField
                label="Source"
                value={form.source}
                options={["Review", "Process Flow", "PFMEA", "Control Plan"]}
                onChange={(v) => setForm({ ...form, source: v })}
              />
            </div>
            <AttachmentField
              attachments={form.attachments || []}
              onChange={(files) => setForm({ ...form, attachments: files })}
              label="Action evidence (optional)"
            />
            <div className="form-footer">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShow(false)}
              >
                Cancel
              </button>
              <button className="primary-button">Add action</button>
            </div>
          </form>
        )}
        {actions.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Action</th>
                  <th>Source</th>
                  <th>Owner</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Update</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {actions.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <strong>{a.title}</strong>
                    </td>
                    <td>{a.source}</td>
                    <td>{a.owner}</td>
                    <td>{a.dueDate || "—"}</td>
                    <td>
                      <StatusBadge status={a.status} />
                    </td>
                    <td>
                      <select
                        className="status-select"
                        value={a.status}
                        onChange={(e) =>
                          updateAction(a.id, "status", e.target.value)
                        }
                      >
                        <option>Open</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                    </td>
                    <td>
                      <button
                        className="table-icon-button danger"
                        onClick={() =>
                          onChange({
                            ...project,
                            actions: actions.filter((item) => item.id !== a.id),
                          })
                        }
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState message="No actions recorded for this project." />
        )}
      </SectionCard>
      <SectionCard
        title="Stage 3 Review"
        description="Readiness indicators based on records present in this prototype."
      >
        <div className="review-checklist">
          <div>
            <CheckCircle2 size={17} />
            <span>Project information recorded</span>
            <StatusBadge
              status={
                project.customer && project.partNumber ? "Completed" : "Open"
              }
            />
          </div>
          <div>
            <CheckCircle2 size={17} />
            <span>Process flow documented</span>
            <StatusBadge
              status={project.processFlow.length ? "Completed" : "Open"}
            />
          </div>
          <div>
            <CheckCircle2 size={17} />
            <span>Potential process risks identified</span>
            <StatusBadge status={project.pfmea.length ? "Completed" : "Open"} />
          </div>
          <div>
            <CheckCircle2 size={17} />
            <span>Pre-launch controls planned</span>
            <StatusBadge
              status={project.controlPlan.length ? "Completed" : "Open"}
            />
          </div>
          <div>
            <CheckCircle2 size={17} />
            <span>Actions reviewed</span>
            <StatusBadge
              status={
                completed === actions.length ? "Completed" : "In Progress"
              }
            />
          </div>
        </div>
        <div className="approval-footer">
          <div>
            <strong>Review decision</strong>
            <span>
              Prototype review status only; not a formal electronic approval.
            </span>
          </div>
          <div className="approval-actions">
            <button
              className="secondary-button"
              onClick={() => review("In Review")}
            >
              Mark in review
            </button>
            <button
              className="primary-button"
              disabled={!canApprove}
              title={
                !canApprove
                  ? "Complete the required Stage 3 sections before approval"
                  : ""
              }
              onClick={() => review("Approved")}
            >
              Mark approved
            </button>
          </div>
        </div>
        {!canApprove && (
          <p className="approval-hint">
            Complete project information, process flow, PFMEA, Control Plan and
            close all review actions before marking the Stage 3 review approved.
          </p>
        )}
      </SectionCard>
    </>
  );
}
