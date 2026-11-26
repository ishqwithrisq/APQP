const KEY = "vikshana-apqp-projects";
export function loadProjects(fallback) {
  try {
    const value = localStorage.getItem(KEY);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}
export function saveProjects(projects) {
  localStorage.setItem(KEY, JSON.stringify(projects));
}
