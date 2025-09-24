import { setupUI, renderProjects, renderTodos } from "./modules/dom.js";
import { loadFromLocalStorage, saveToLocalStorage } from "./modules/storage.js";
import { getProjects, addProject } from "./modules/manager.js";
import { createProject } from "./modules/project.js";
import './styles.css'

loadFromLocalStorage();

if (getProjects().length === 0) {
  addProject(createProject("Default"));
  saveToLocalStorage();
}

setupUI();
renderProjects();
renderTodos("Default");
