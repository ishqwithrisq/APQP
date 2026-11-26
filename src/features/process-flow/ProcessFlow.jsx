import React, { useState } from "react";
import { Plus, Trash2, ArrowDown } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import SectionCard from "../../components/ui/SectionCard";
import FormField from "../../components/ui/FormField";
import EmptyState from "../../components/ui/EmptyState";
import "../project/feature.css";

const blank = { number: "", name: "", machine: "", inspection: "" };
export default function ProcessFlow({ project, onChange }) {
  const [form, setForm] = useState(blank);
  const [show, setShow] = useState(false);
  const operations = project.processFlow || [];
  const add = (event) => {
    event.preventDefault();
    if (
      !form.number.trim() ||
      !form.name.trim() ||
      !Number.isInteger(Number(form.number)) ||
      Number(form.number) < 1 ||
      operations.some((item) => item.number === form.number)
    ) {
      window.alert(
        "Enter a unique positive whole-number operation number and an operation name.",
      );
      return;
    }
    onChange([...operations, { ...form, id: `op-${Date.now()}` }]);
    setForm(blank);
    setShow(false);
  };
  return (
    <>
      <PageHeader
        title="Process Flow"
        description="Define the ordered manufacturing operations for this part."
        action={
          <button className="primary-button" onClick={() => setShow(!show)}>
            <Plus size={16} /> Add operation
          </button>
        }
      />
      <SectionCard
        title="Manufacturing Sequence"
        description="Operations added here are selectable in PFMEA and Control Plan."
      >
        {operations.length ? (
          <div className="process-list">
            {operations.map((op, index) => (
              <div className="process-row" key={op.id}>
                <div className="process-number">{op.number}</div>
                <div className="process-details">
                  <strong>{op.name}</strong>
                  <span>{op.machine || "Machine not specified"}</span>
                  <small>Inspection: {op.inspection || "Not specified"}</small>
                </div>
                <button
                  className="table-icon-button danger"
                  onClick={() =>
                    onChange(operations.filter((item) => item.id !== op.id))
                  }
                >
                  <Trash2 size={16} />
                </button>
                {index < operations.length - 1 && (
                  <div className="flow-arrow">
                    <ArrowDown size={15} />
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState message="No process operations yet. Add the manufacturing sequence for this project." />
        )}
      </SectionCard>
      {show && (
        <SectionCard title="Add Process Operation">
          <form onSubmit={add}>
            <div className="form-grid">
              <FormField
                label="Operation Number"
                type="number"
                step="1"
                min={1}
                max={9999}
                value={form.number}
                onChange={(v) => setForm({ ...form, number: v })}
                required
              />
              <FormField
                label="Operation Name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                required
              />
              <FormField
                label="Machine / Workstation"
                value={form.machine}
                onChange={(v) => setForm({ ...form, machine: v })}
              />
              <FormField
                label="Inspection Point"
                value={form.inspection}
                onChange={(v) => setForm({ ...form, inspection: v })}
              />
            </div>
            <div className="form-footer">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShow(false)}
              >
                Cancel
              </button>
              <button className="primary-button">Add operation</button>
            </div>
          </form>
        </SectionCard>
      )}
    </>
  );
}
