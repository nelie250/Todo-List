import { getProjects, addProject, addTodoToProject, removeTodoFromProject } from "./manager.js";
import { saveToLocalStorage } from "./storage.js";
import { createProject } from "./project.js";
import { createTodo } from "./todo.js";

const new_todo = document.querySelector('#new-todo');

console.log(new_todo)
    
    new_todo.addEventListener('click',()=>{
      const form = document.querySelector(".form")
      form.innerHTML = `
      <form id="todo-form">
        <input type="text" id="todo-title" placeholder="Title" required />
        <input type="text" id="todo-description" placeholder="Description" />
        <input type="date" id="todo-dueDate" required />
        <select id="todo-priority" required>
          <option value="">Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit">Add Todo</button>
      </form> `

      document.querySelector("#todo-form").addEventListener("submit", (e) => {
        e.preventDefault();
        if (!activeProject) return;

        const title = document.querySelector("#todo-title").value.trim();
        const description = document.querySelector("#todo-description").value.trim();
        const dueDate = document.querySelector("#todo-dueDate").value;
        const priority = document.querySelector("#todo-priority").value;
        if (title && dueDate && priority) {
          const todo = createTodo(title, description, dueDate, priority);
          addTodoToProject(activeProject, todo);
          saveToLocalStorage();
          renderTodos(activeProject);
          e.target.reset();
        }
        form.innerHTML = "";
      });
      
    })  
    
let activeProject = "Default";

export function renderProjects() {
  const container = document.querySelector("#project-list");
  container.innerHTML = "";

  getProjects().forEach(project => {
    const div = document.createElement("div");
    div.textContent = project.name;
    div.classList.add("project-item");
    if (project.name === activeProject) div.classList.add("active");

    div.addEventListener("click", () => {
      activeProject = project.name;
      renderProjects();
      renderTodos(activeProject);
    });

    container.appendChild(div);
  });
}

export function renderTodos(projectName) {
  const container = document.querySelector("#todo-list");
  container.innerHTML = "";

  const project = getProjects().find(p => p.name === projectName);
  if (!project) return;

  project.todos.forEach(todo => {
    const div = document.createElement("div");
    div.classList.add("todo-item", todo.priority);
    div.innerHTML = `
      <strong>${todo.title}</strong> - ${todo.dueDate}
      <p>${todo.description || ""}</p>
      <button class="delete-btn">Delete</button>
    `;

    div.querySelector(".delete-btn").addEventListener("click", () => {
      removeTodoFromProject(projectName, todo.title);
      saveToLocalStorage();
      renderTodos(projectName);
    });

    container.appendChild(div);
  });
}

export function setupUI() {

  document.querySelector("#project-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.querySelector("#project-name");
    const name = nameInput.value.trim();
    if (name) {
      addProject(createProject(name));
      saveToLocalStorage();
      renderProjects();
      nameInput.value = "";
    }
  });

}
