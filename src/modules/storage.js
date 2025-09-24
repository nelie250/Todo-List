import { setProjects, getProjects } from "./manager.js";

export function saveToLocalStorage() {
  localStorage.setItem("projects", JSON.stringify(getProjects()));
}

export function loadFromLocalStorage() {
  const data = localStorage.getItem("projects");
  if (data) {
    setProjects(JSON.parse(data));
  }
}
