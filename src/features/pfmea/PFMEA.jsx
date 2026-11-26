import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import SectionCard from "../../components/ui/SectionCard";
import FormField from "../../components/ui/FormField";
import AttachmentField from "../../components/ui/AttachmentField";
import EmptyState from "../../components/ui/EmptyState";
import "../project/feature.css";

const blank = {
  operationId: "",
  failure: "",
  effect: "",
  cause: "",
  severity: 5,
  occurrence: 3,
  detection: 4,
  action: "",
};
export default function PFMEA({ project, onChange }) {
  const [form, setForm] = useState(blank);
  const [show, setShow] = useState(false);
  const risks = project.pfmea || [];
  const operations = project.processFlow || [];
  const add = (event) => {
    event.preventDefault();
    if (
      !form.operationId ||
      !form.failure.trim() ||
      ![form.severity, form.occurrence, form.detection].every(
        (value) =>
          Number.isInteger(Number(value)) &&
          Number(value) >= 1 &&
          Number(value) <= 10,
      )
    ) {
      window.alert(
        "Select an operation, enter a failure mode and keep all ratings between 1 and 10.",
      );
      return;
    }
    onChange([
      ...risks,
      {
        ...form,
        id: `risk-${Date.now()}`,
        severity: Number(form.severity),
        occurrence: Number(form.occurrence),
        detection: Number(form.detection),
      },
    ]);
    setForm(blank);
    setShow(false);
  };
  const opName = (id) =>
    operations.find((op) => op.id === id)?.name || "Operation removed";
  return (
    <>
      <PageHeader
        title="Process FMEA"
        description="Link potential process failures to the operation where they may occur."
        action={
          <button className="primary-button" onClick={() => setShow(!show)}>
            <Plus size={16} /> Add failure mode
          </button>
        }
      />
      <div className="info-note">
        <strong>Scoring note</strong>
        <p>
          Traditional RPN is shown as Severity × Occurrence × Detection for
          demonstration. Follow the customer/company FMEA method. AIAG-VDA uses
          Action Priority; there is no universal RPN acceptance cut-off.
        </p>
      </div>
      {show && (
        <SectionCard title="New PFMEA Record">
          {operations.length ? (
            <form onSubmit={add}>
              <div className="form-grid">
                <FormField
                  label="Process Operation"
                  value={form.operationId}
                  options={operations.map((op) => ({
                    value: op.id,
                    label: `${op.number} - ${op.name}`,
                  }))}
                  onChange={(v) => setForm({ ...form, operationId: v })}
                  required
                />
                <FormField
                  label="Potential Failure Mode"
                  value={form.failure}
                  onChange={(v) => setForm({ ...form, failure: v })}
                  required
                />
                <FormField
                  label="Potential Effect"
                  value={form.effect}
                  onChange={(v) => setForm({ ...form, effect: v })}
                />
                <FormField
                  label="Potential Cause"
                  value={form.cause}
                  onChange={(v) => setForm({ ...form, cause: v })}
                />
                <FormField
                  label="Severity (1–10)"
                  type="number"
                  min={1}
                  max={10}
                  step="1"
                  required
                  value={form.severity}
                  onChange={(v) => setForm({ ...form, severity: v })}
                />
                <FormField
                  label="Occurrence (1–10)"
                  type="number"
                  min={1}
                  max={10}
                  step="1"
                  required
                  value={form.occurrence}
                  onChange={(v) => setForm({ ...form, occurrence: v })}
                />
                <FormField
                  label="Detection (1–10)"
                  type="number"
                  min={1}
                  max={10}
                  step="1"
                  required
                  value={form.detection}
                  onChange={(v) => setForm({ ...form, detection: v })}
                />
                <FormField
                  label="Recommended Action"
                  value={form.action}
                  onChange={(v) => setForm({ ...form, action: v })}
                />
              </div>
              <AttachmentField
                attachments={form.attachments || []}
                onChange={(files) => setForm({ ...form, attachments: files })}
                label="Supporting evidence (optional)"
              />
              <div className="form-footer">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShow(false)}
                >
                  Cancel
                </button>
                <button className="primary-button">Save PFMEA</button>
              </div>
            </form>
          ) : (
            <EmptyState message="Add a process operation first. PFMEA records must be linked to an operation." />
          )}
        </SectionCard>
      )}
      <SectionCard
        title="Potential Process Risks"
        description={`${risks.length} risk records for this project`}
      >
        {risks.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Operation</th>
                  <th>Failure Mode</th>
                  <th>Effect / Cause</th>
                  <th>S</th>
                  <th>O</th>
                  <th>D</th>
                  <th>RPN*</th>
                  <th>Action</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {risks.map((risk) => (
                  <tr key={risk.id}>
                    <td>{opName(risk.operationId)}</td>
                    <td>
                      <strong>{risk.failure}</strong>
                    </td>
                    <td>
                      {risk.effect}
                      <small>{risk.cause}</small>
                    </td>
                    <td>{risk.severity}</td>
                    <td>{risk.occurrence}</td>
                    <td>{risk.detection}</td>
                    <td>
                      <strong>
                        {risk.severity * risk.occurrence * risk.detection}
                      </strong>
                    </td>
                    <td>{risk.action}</td>
                    <td>
                      <button
                        className="table-icon-button danger"
                        onClick={() =>
                          onChange(risks.filter((item) => item.id !== risk.id))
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
          <EmptyState message="No PFMEA records added for this project." />
        )}
        <p className="table-footnote">
          *Traditional illustrative RPN; not a standalone approval decision.
        </p>
      </SectionCard>
    </>
  );
}
