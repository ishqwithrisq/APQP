import React from "react";
import PageHeader from "../../components/ui/PageHeader";
import SectionCard from "../../components/ui/SectionCard";
import FormField from "../../components/ui/FormField";
import AttachmentField from "../../components/ui/AttachmentField";
import "./feature.css";

export default function ProjectInformation({ project, onChange }) {
  const update = (field, value) => onChange({ ...project, [field]: value });
  const fields = [
    ["projectId", "Project ID"],
    ["customer", "Customer"],
    ["partName", "Part Name"],
    ["partNumber", "Part Number"],
    ["plant", "Manufacturing Plant"],
    ["projectManager", "Project Manager"],
    ["processEngineer", "Process Engineer"],
    ["qualityEngineer", "Quality Engineer"],
    ["annualVolume", "Annual Volume", "number"],
    ["targetSop", "Target SOP Date", "date"],
  ];
  return (
    <>
      <PageHeader
        title="Project Information"
        description="Maintain the identity, ownership and target details for this APQP project."
      />
      <SectionCard
        title="Project & Product Details"
        description="These details identify the project across all Stage 3 records."
      >
        <div className="form-grid">
          {fields.map(([key, label, type]) => (
            <FormField
              key={key}
              label={label}
              type={type || "text"}
              value={project[key] || ""}
              onChange={(value) => update(key, value)}
              required={[
                "projectId",
                "customer",
                "partName",
                "partNumber",
                "plant",
                "projectManager",
                "annualVolume",
                "targetSop",
              ].includes(key)}
              min={
                key === "annualVolume"
                  ? 1
                  : key === "targetSop"
                    ? project.createdAt || undefined
                    : undefined
              }
              max={key === "annualVolume" ? 100000000 : undefined}
              step={key === "annualVolume" ? "1" : undefined}
            />
          ))}
        </div>
        <AttachmentField
          attachments={project.attachments || []}
          onChange={(files) => update("attachments", files)}
          label="Project documents & supporting evidence"
        />
        <p className="save-hint">
          Changes are saved automatically in this browser. Attachments are
          recorded in this prototype; file contents are not uploaded to a
          server.
        </p>
      </SectionCard>
    </>
  );
}
