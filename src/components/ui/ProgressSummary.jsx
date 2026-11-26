import React from "react";
import { getProjectProgressDetails } from "../../utils/projectMetrics";
export default function ProgressSummary({ project, compact = false }) {
  const { progress, incomplete } = getProjectProgressDetails(project);
  return (
    <div className={`progress-summary ${compact ? "compact" : ""}`}>
      <div className="progress-title">
        <strong>Stage 3 completion</strong>
        <b>{progress}%</b>
      </div>
      <div className="progress-track">
        <div style={{ width: `${progress}%` }} />
      </div>
      {incomplete.length > 0 ? (
        <div className="progress-incomplete">
          <strong>Incomplete:</strong>{" "}
          {incomplete
            .slice(0, compact ? 2 : 4)
            .map((item) => item.reason)
            .join(" · ")}
          {incomplete.length > (compact ? 2 : 4)
            ? ` · +${incomplete.length - (compact ? 2 : 4)} more`
            : ""}
        </div>
      ) : (
        <div className="progress-complete">
          All required sections are complete and approved.
        </div>
      )}
    </div>
  );
}
