import React, { useEffect, useMemo, useState } from "react";
import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectWorkspace from "./pages/ProjectWorkspace";
import { initialProjects } from "./data/initialProjects";
import { loadProjects, saveProjects } from "./utils/storage";

export default function App() {
  const [projects, setProjects] = useState(() => loadProjects(initialProjects));
  const [view, setView] = useState("dashboard");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => saveProjects(projects), [projects]);

  const selectedProject = useMemo(
    () => projects.find((item) => item.id === selectedId) || null,
    [projects, selectedId],
  );

  const updateProject = (updated) => {
    setProjects((current) =>
      current.map((item) => {
        if (item.id !== updated.id) return item;
        const changedAfterApproval =
          item.reviewStatus === "Approved" &&
          JSON.stringify({
            ...item,
            reviewStatus: undefined,
            status: undefined,
          }) !==
            JSON.stringify({
              ...updated,
              reviewStatus: undefined,
              status: undefined,
            });
        return changedAfterApproval
          ? { ...updated, reviewStatus: "In Review", status: "In Progress" }
          : updated;
      }),
    );
  };

  const createProject = (details) => {
    const id =
      details.projectId ||
      `APQP-${new Date().getFullYear()}-${String(projects.length + 1).padStart(3, "0")}`;
    const project = {
      ...details,
      id,
      projectId: id,
      status: "In Progress",
      createdAt: new Date().toISOString().slice(0, 10),
      processFlow: [],
      pfmea: [],
      controlPlan: [],
      actions: [],
      reviewStatus: "Not Started",
    };
    setProjects((current) => [project, ...current]);
    setSelectedId(id);
    setView("workspace");
  };

  const navigate = (next) => {
    setView(next);
    if (next !== "workspace") setSelectedId(null);
  };
  const openProject = (id) => {
    setSelectedId(id);
    setView("workspace");
  };

  return (
    <AppLayout
      view={view}
      onNavigate={navigate}
      projectName={selectedProject?.partName}
    >
      {view === "dashboard" && (
        <Dashboard
          projects={projects}
          onOpenProject={openProject}
          onViewProjects={() => navigate("projects")}
        />
      )}
      {view === "projects" && (
        <ProjectsPage
          projects={projects}
          onOpenProject={openProject}
          onCreateProject={createProject}
        />
      )}
      {view === "workspace" && selectedProject && (
        <ProjectWorkspace
          project={selectedProject}
          onBack={() => navigate("projects")}
          onUpdateProject={updateProject}
        />
      )}
    </AppLayout>
  );
}
