let projects = [];

export function getProjects() {
  return projects;
}

export function setProjects(newProjects) {
  projects = newProjects;
}

export function addProject(project) {
  projects.push(project);
}

export function findProject(name) {
  return projects.find(p => p.name === name);
}

export function addTodoToProject(projectName, todo) {
  const project = findProject(projectName);
  if (project) project.todos.push(todo);
}

export function removeTodoFromProject(projectName, todoTitle) {
  const project = findProject(projectName);
  if (project) {
    project.todos = project.todos.filter(todo => todo.title !== todoTitle);
  }
}
