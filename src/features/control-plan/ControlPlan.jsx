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
  riskId: "",
  characteristic: "",
  specification: "",
  method: "",
  frequency: "",
  owner: "",
};
export default function ControlPlan({ project, onChange }) {
  const [form, setForm] = useState(blank);
  const [show, setShow] = useState(false);
  const controls = project.controlPlan || [];
  const operations = project.processFlow || [];
  const risks = project.pfmea || [];
  const add = (event) => {
    event.preventDefault();
    if (
      !form.operationId ||
      !form.characteristic.trim() ||
      !form.method.trim() ||
      !form.frequency.trim()
    ) {
      window.alert(
        "Select an operation and complete the characteristic, inspection method and frequency.",
      );
      return;
    }
    if (
      form.riskId &&
      !risks.some(
        (risk) =>
          risk.id === form.riskId && risk.operationId === form.operationId,
      )
    ) {
      window.alert(
        "The selected PFMEA risk must belong to the selected process operation.",
      );
      return;
    }
    onChange([...controls, { ...form, id: `cp-${Date.now()}` }]);
    setForm(blank);
    setShow(false);
  };
  const opName = (id) =>
    operations.find((op) => op.id === id)?.name || "Operation removed";
  const riskName = (id) => risks.find((risk) => risk.id === id)?.failure || "—";
  return (
    <>
      <PageHeader
        title="Pre-Launch Control Plan"
        description="Define planned checks and connect them to operations and PFMEA risks."
        action={
          <button className="primary-button" onClick={() => setShow(!show)}>
            <Plus size={16} /> Add control
          </button>
        }
      />
      <div className="info-note">
        <strong>Stage 3 planning focus</strong>
        <p>
          This page records planned pre-launch controls. Actual production
          validation and capability evidence are generated in later validation
          activities as applicable.
        </p>
      </div>
      {show && (
        <SectionCard title="Add Control Plan Characteristic">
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
                  onChange={(v) =>
                    setForm({ ...form, operationId: v, riskId: "" })
                  }
                  required
                />
                <FormField
                  label="Related PFMEA Risk (optional)"
                  value={form.riskId}
                  options={[
                    { value: "", label: "Not linked" },
                    ...risks
                      .filter((r) => r.operationId === form.operationId)
                      .map((r) => ({ value: r.id, label: r.failure })),
                  ]}
                  onChange={(v) => setForm({ ...form, riskId: v })}
                />
                <FormField
                  label="Characteristic"
                  value={form.characteristic}
                  onChange={(v) => setForm({ ...form, characteristic: v })}
                  required
                />
                <FormField
                  label="Specification"
                  value={form.specification}
                  onChange={(v) => setForm({ ...form, specification: v })}
                />
                <FormField
                  label="Inspection Method"
                  value={form.method}
                  onChange={(v) => setForm({ ...form, method: v })}
                  required
                />
                <FormField
                  label="Frequency"
                  value={form.frequency}
                  onChange={(v) => setForm({ ...form, frequency: v })}
                  required
                />
                <FormField
                  label="Responsible Person"
                  value={form.owner}
                  onChange={(v) => setForm({ ...form, owner: v })}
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
                <button className="primary-button">Save control</button>
              </div>
            </form>
          ) : (
            <EmptyState message="Add process operations before creating control plan records." />
          )}
        </SectionCard>
      )}
      <SectionCard
        title="Planned Controls"
        description={`${controls.length} control records for this project`}
      >
        {controls.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Operation</th>
                  <th>Characteristic</th>
                  <th>Related PFMEA</th>
                  <th>Specification</th>
                  <th>Method</th>
                  <th>Frequency</th>
                  <th>Owner</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {controls.map((item) => (
                  <tr key={item.id}>
                    <td>{opName(item.operationId)}</td>
                    <td>
                      <strong>{item.characteristic}</strong>
                    </td>
                    <td>{riskName(item.riskId)}</td>
                    <td>{item.specification}</td>
                    <td>{item.method}</td>
                    <td>{item.frequency}</td>
                    <td>{item.owner}</td>
                    <td>
                      <button
                        className="table-icon-button danger"
                        onClick={() =>
                          onChange(controls.filter((c) => c.id !== item.id))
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
          <EmptyState message="No control plan records added for this project." />
        )}
      </SectionCard>
    </>
  );
}
