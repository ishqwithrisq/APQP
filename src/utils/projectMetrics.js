export function getProjectProgressDetails(project) {
  const infoReady = Boolean(
    project.projectId?.trim() &&
    project.customer?.trim() &&
    project.partName?.trim() &&
    project.partNumber?.trim() &&
    project.plant?.trim() &&
    project.projectManager?.trim() &&
    project.annualVolume &&
    Number(project.annualVolume) > 0 &&
    project.targetSop,
  );
  const processReady =
    (project.processFlow || []).length > 0 &&
    (project.processFlow || []).every(
      (item) => item.number?.trim() && item.name?.trim(),
    );
  const pfmeaReady =
    (project.pfmea || []).length > 0 &&
    (project.pfmea || []).every(
      (risk) =>
        risk.operationId &&
        risk.failure?.trim() &&
        [risk.severity, risk.occurrence, risk.detection].every(
          (n) => Number(n) >= 1 && Number(n) <= 10,
        ),
    );
  const controlReady =
    (project.controlPlan || []).length > 0 &&
    (project.controlPlan || []).every(
      (item) =>
        item.operationId &&
        item.characteristic?.trim() &&
        item.method?.trim() &&
        item.frequency?.trim(),
    );
  const actions = project.actions || [];
  const actionsReady = actions.every((action) => action.status === "Completed");
  const approved = project.reviewStatus === "Approved";
  const checks = [
    {
      key: "information",
      label: "Project information",
      done: infoReady,
      reason: "Complete required project details and target SOP date",
    },
    {
      key: "process",
      label: "Process flow",
      done: processReady,
      reason: "Add and complete at least one process operation",
    },
    {
      key: "pfmea",
      label: "PFMEA",
      done: pfmeaReady,
      reason: "Add PFMEA records with valid operation links and ratings",
    },
    {
      key: "control",
      label: "Control Plan",
      done: controlReady,
      reason:
        "Add controls with operation, characteristic, method and frequency",
    },
    {
      key: "actions",
      label: "Review actions",
      done: actionsReady,
      reason: `${actions.filter((a) => a.status !== "Completed").length} review action(s) still open`,
    },
    {
      key: "approval",
      label: "Final review approval",
      done: approved,
      reason:
        project.reviewStatus === "In Review"
          ? "Project is in review; approval is pending"
          : "Final Stage 3 review has not been approved",
    },
  ];
  const completed = checks.filter((item) => item.done).length;
  return {
    progress: Math.round((completed / checks.length) * 100),
    checks,
    incomplete: checks.filter((item) => !item.done),
  };
}
export function getProjectProgress(project) {
  return getProjectProgressDetails(project).progress;
}
export function getProjectRiskCount(project) {
  return (project.pfmea || []).filter(
    (risk) =>
      Number(risk.severity) *
        Number(risk.occurrence) *
        Number(risk.detection) >=
      150,
  ).length;
}
export function getOpenActions(project) {
  return (project.actions || []).filter(
    (action) => action.status !== "Completed",
  );
}
export function getAllOpenActions(projects) {
  return projects.reduce(
    (sum, project) => sum + getOpenActions(project).length,
    0,
  );
}
