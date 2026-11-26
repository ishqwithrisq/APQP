import React, { useMemo, useState } from "react";
import { Plus, Search, FolderOpen } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import SectionCard from "../components/ui/SectionCard";
import StatusBadge from "../components/ui/StatusBadge";
import Modal from "../components/ui/Modal";
import FormField from "../components/ui/FormField";
import ProgressSummary from "../components/ui/ProgressSummary";
import { getProjectProgress } from "../utils/projectMetrics";
import "./pages.css";

const empty = {
  projectId: "",
  customer: "",
  partName: "",
  partNumber: "",
  plant: "",
  projectManager: "",
  processEngineer: "",
  qualityEngineer: "",
  annualVolume: "",
  targetSop: "",
};

export default function ProjectsPage({
  projects,
  onOpenProject,
  onCreateProject,
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [show, setShow] = useState(false);
  const [form, setForm] = useState(empty);
  const update = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));
  const filtered = useMemo(
    () =>
      projects.filter((p) => {
        const text =
          `${p.projectId} ${p.partName} ${p.partNumber} ${p.customer}`.toLowerCase();
        return (
          text.includes(search.toLowerCase()) &&
          (filter === "All" || p.status === filter)
        );
      }),
    [projects, search, filter],
  );
  const submit = (event) => {
    event.preventDefault();
    if (
      !form.customer.trim() ||
      !form.partName.trim() ||
      !form.partNumber.trim() ||
      !form.projectManager.trim() ||
      !form.annualVolume ||
      Number(form.annualVolume) <= 0 ||
      !form.targetSop
    ) {
      window.alert(
        "Complete all required fields with a valid annual volume and target SOP date.",
      );
      return;
    }
    if (
      form.projectId.trim() &&
      projects.some(
        (p) =>
          p.projectId.toLowerCase() === form.projectId.trim().toLowerCase(),
      )
    ) {
      window.alert(
        "This Project ID already exists. Enter a unique Project ID.",
      );
      return;
    }
    onCreateProject(form);
    setForm(empty);
    setShow(false);
  };
  return (
    <>
      <PageHeader
        title="APQP Projects"
        description="Create and manage independent APQP Stage 3 projects."
        action={
          <button className="primary-button" onClick={() => setShow(true)}>
            <Plus size={16} /> Create project
          </button>
        }
      />
      <SectionCard>
        <div className="project-toolbar">
          <div className="search-box">
            <Search size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search project, part or customer"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option>All</option>
            <option>In Progress</option>
            <option>Completed</option>
            <option>On Hold</option>
          </select>
        </div>
        <div className="project-grid">
          {filtered.map((p) => (
            <article className="project-card" key={p.id}>
              <div className="project-card-top">
                <div className="project-card-icon">
                  <FolderOpen size={19} />
                </div>
                <StatusBadge status={p.status} />
              </div>
              <div className="project-code">{p.projectId}</div>
              <h3>{p.partName}</h3>
              <p>
                {p.customer} · {p.partNumber}
              </p>
              <div className="project-meta">
                <span>Project Manager</span>
                <strong>{p.projectManager || "Unassigned"}</strong>
              </div>
              <div className="project-meta">
                <span>Target SOP</span>
                <strong>{p.targetSop || "Not set"}</strong>
              </div>
              <div className="card-progress">
                <ProgressSummary project={p} compact />
              </div>
              <button
                className="open-project-button"
                onClick={() => onOpenProject(p.id)}
              >
                Open project →
              </button>
            </article>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="empty-state">No projects match your search.</div>
        )}
      </SectionCard>
      {show && (
        <Modal
          title="Create APQP Stage 3 Project"
          onClose={() => setShow(false)}
        >
          <form onSubmit={submit}>
            <div className="form-grid">
              <FormField
                label="Project ID (optional)"
                value={form.projectId}
                onChange={(v) => update("projectId", v)}
              />
              <FormField
                label="Customer"
                value={form.customer}
                onChange={(v) => update("customer", v)}
                required
              />
              <FormField
                label="Part Name"
                value={form.partName}
                onChange={(v) => update("partName", v)}
                required
              />
              <FormField
                label="Part Number"
                value={form.partNumber}
                onChange={(v) => update("partNumber", v)}
                required
              />
              <FormField
                label="Manufacturing Plant"
                value={form.plant}
                onChange={(v) => update("plant", v)}
              />
              <FormField
                label="Project Manager"
                value={form.projectManager}
                onChange={(v) => update("projectManager", v)}
                required
              />
              <FormField
                label="Process Engineer"
                value={form.processEngineer}
                onChange={(v) => update("processEngineer", v)}
              />
              <FormField
                label="Quality Engineer"
                value={form.qualityEngineer}
                onChange={(v) => update("qualityEngineer", v)}
              />
              <FormField
                label="Annual Volume"
                type="number"
                min={1}
                max={100000000}
                step="1"
                value={form.annualVolume}
                onChange={(v) => update("annualVolume", v)}
                required
              />
              <FormField
                label="Target SOP Date"
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                value={form.targetSop}
                onChange={(v) => update("targetSop", v)}
                required
              />
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShow(false)}
              >
                Cancel
              </button>
              <button className="primary-button">Create project</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
