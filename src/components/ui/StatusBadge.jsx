import React from "react";
export default function StatusBadge({ status }) {
  const key = (status || "Not Started").toLowerCase().replaceAll(" ", "-");
  return (
    <span className={`status-badge ${key}`}>{status || "Not Started"}</span>
  );
}
