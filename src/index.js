import "./styles.css";
import { format, isToday, parseISO } from "date-fns";
import { es } from "date-fns/locale";

const projectsContainer = document.querySelector("[data-projects]");
const newProjectInput = document.querySelector("[data-new-project-input]");
const newProjectButton = document.querySelector("[data-new-project-button]");
const deleteProjectButton = document.querySelector(
  "[data-delete-project-button]"
);

const selectedProject = document.querySelector("#selected-project");
const selectedProjectTitle = document.querySelector("#selected-project-title");
const todoList = document.querySelector("[data-todo-list]");
const todoTemplate = document.querySelector("template");

const newTodoTitleInput = document.querySelector("[data-new-todo-title]");
const newTodoDescriptionInput = document.querySelector(
  "[data-new-todo-description]"
);
const newTodoDueDateInput = document.querySelector("[data-new-todo-duedate]");
const newTodoPriorityContainer = document.querySelector(
  "[data-new-todo-priority]"
);
const newTodoButtonComplete = document.querySelector(
  "[data-new-todo-button-complete]"
);
const clearCompletedTodosButton = document.querySelector(
  "[data-clear-completed-todos]"
);

const LOCAL_STORAGE_PROJECT_KEY = "projects";
const LOCAL_STORAGE_SELECTED_PROJECT_ID_KEY = "selectedProjectId";

let selectedProjectId = localStorage.getItem(
  LOCAL_STORAGE_SELECTED_PROJECT_ID_KEY
);
let projects =
  JSON.parse(localStorage.getItem(LOCAL_STORAGE_PROJECT_KEY)) || [];

if (projects.length === 0) {
  const defaultProject = createProject("Por Defecto");
  projects.push(defaultProject);
  selectedProjectId = defaultProject.id;
}

const newTodoSelected =
  newTodoPriorityContainer.querySelector(".select-selected");
const newTodoItems = newTodoPriorityContainer.querySelector(".select-items");
newTodoSelected.addEventListener("click", (e) => {
  newTodoItems.classList.toggle("select-hide");
});

newTodoItems.querySelectorAll("div").forEach((item) => {
  item.addEventListener("click", () => {
    const value = item.dataset.value;
    newTodoSelected.textContent = item.textContent;
    newTodoSelected.dataset.value = value;
    newTodoItems.classList.add("select-hide");
  });
});

window.addEventListener("click", (e) => {
  if (!e.target.closest("[data-new-todo-priority]")) {
    newTodoItems.classList.add("select-hide");
  }
});

todoList.addEventListener("change", (e) => {
  if (e.target.matches("input[type=checkbox]")) {
    const todoElement = e.target.closest(".todo-item");
    const todoId = todoElement.dataset.todoId;
    const selectedProject = projects.find(
      (project) => project.id === selectedProjectId
    );
    const todo = selectedProject.todos.find((t) => t.id === todoId);
    if (todo) {
      todo.completed = e.target.checked;
      saveAndRender();
    }
  }
});

clearCompletedTodosButton.addEventListener("click", (e) => {
  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );
  if (selectedProject) {
    selectedProject.todos = selectedProject.todos.filter(
      (todo) => !todo.completed
    );
    saveAndRender();
  }
});

deleteProjectButton.addEventListener("click", (e) => {
  projects = projects.filter((project) => project.id !== selectedProjectId);
  selectedProjectId = null;
  saveAndRender();
});

projectsContainer.addEventListener("click", (e) => {
  if (e.target.tagName.toLowerCase() === "li") {
    selectedProjectId = e.target.dataset.projectId;
    saveAndRender();
  }
});

newTodoButtonComplete.addEventListener("click", () => {
  const title = newTodoTitleInput.value.trim();
  const description = newTodoDescriptionInput.value.trim();
  const dueDate = newTodoDueDateInput.value;
  const priority = newTodoSelected.dataset.value || "baja";

  if (title === "") return;

  const todo = createTodo(title, description, dueDate, priority);
  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );

  if (selectedProject) {
    selectedProject.todos.push(todo);
    saveAndRender();
  }

  newTodoTitleInput.value = "";
  newTodoDescriptionInput.value = "";
  newTodoDueDateInput.value = "";
  newTodoSelected.textContent = "Baja";
  newTodoSelected.dataset.value = "baja";
});

newProjectInput.addEventListener("keydown", (e) => {
  const projectName = newProjectInput.value.trim();
  if (projectName == null || projectName === "") return;
  if (e.key === "Enter") {
    const project = createProject(projectName);
    newProjectInput.value = null;
    projects.push(project);
    saveAndRender();
  }
});

newProjectButton.addEventListener("click", (e) => {
  const projectName = newProjectInput.value.trim();
  if (projectName == null || projectName === "") return;
  const project = createProject(projectName);
  newProjectInput.value = null;
  projects.push(project);
  saveAndRender();
});

todoList.addEventListener("click", (e) => {
  if (e.target.dataset.action === "delete-todo") {
    const todoElement = e.target.closest(".todo-item");
    const todoId = todoElement.dataset.todoId;
    const selectedProject = projects.find(
      (project) => project.id === selectedProjectId
    );
    if (selectedProject) {
      selectedProject.todos = selectedProject.todos.filter(
        (todo) => todo.id !== todoId
      );
      saveAndRender();
    }
  }
});

function createProject(name) {
  return {
    id: Date.now().toString(),
    name: name,
    todos: [],
  };
}

function createTodo(name, description = "", dueDate = "", priority = "baja") {
  return {
    id: Date.now().toString(),
    name: name,
    description: description,
    dueDate: dueDate,
    priority: priority,
    completed: false,
  };
}

function saveAndRender() {
  save();
  render();
}

function save() {
  localStorage.setItem(LOCAL_STORAGE_PROJECT_KEY, JSON.stringify(projects));
  localStorage.setItem(
    LOCAL_STORAGE_SELECTED_PROJECT_ID_KEY,
    selectedProjectId
  );
}

function render() {
  clear(projectsContainer);
  renderProjects();

  const chosenProject = projects.find(
    (project) => project.id === selectedProjectId
  );
  if (selectedProjectId == null || !chosenProject) {
    selectedProject.style.display = "none";
  } else {
    selectedProject.style.display = "";
    selectedProjectTitle.innerText = chosenProject.name;
    clear(todoList);
    renderTodos(chosenProject);
  }
}

function renderTodos(chosenProject) {
  chosenProject.todos.forEach((todo) => {
    const todoElement = document.importNode(todoTemplate.content, true);
    const listItem = todoElement.querySelector(".todo-item");
    listItem.dataset.todoId = todo.id;

    const checkbox = todoElement.querySelector("input[type=checkbox]");
    checkbox.id = `todo-${todo.id}`;
    checkbox.checked = todo.completed;

    if (todo.completed) {
      listItem.classList.add("completed");
    }

    const todoTitle = todoElement.querySelector(".todo-title");
    todoTitle.textContent = todo.name;

    const descriptionSpan = todoElement.querySelector(".todo-description");
    descriptionSpan.textContent = todo.description;

    const dueDateSpan = todoElement.querySelector(".todo-duedate");
    if (todo.dueDate) {
      const date = parseISO(todo.dueDate);
      const formattedDate = format(date, "d MMM, yyyy", { locale: es });
      dueDateSpan.textContent = `Vence: ${formattedDate}`;
      if (isToday(date)) {
        dueDateSpan.classList.add("due-today");
      }
    } else {
      dueDateSpan.textContent = "";
    }

    const customSelectContainer = todoElement.querySelector(
      "[data-todo-priority-select]"
    );
    const customSelectTrigger =
      customSelectContainer.querySelector(".select-selected");
    const customOptions = customSelectContainer.querySelector(".select-items");

    customSelectTrigger.addEventListener("click", () => {
      customOptions.classList.toggle("select-hide");
    });

    customOptions.querySelectorAll("div").forEach((option) => {
      option.addEventListener("click", (e) => {
        const newPriority = e.target.dataset.value;
        todo.priority = newPriority;
        customSelectTrigger.textContent = newPriority;
        customOptions.classList.add("select-hide");
        save();
      });
    });

    window.addEventListener("click", (e) => {
      if (!e.target.closest("[data-todo-priority-select]")) {
        customOptions.classList.add("select-hide");
      }
    });

    customSelectTrigger.textContent = todo.priority;

    todoList.appendChild(todoElement);
  });
}

function renderProjects() {
  projects.forEach((project) => {
    const projectElement = document.createElement("li");
    projectElement.dataset.projectId = project.id;
    projectElement.innerHTML = project.name;
    if (project.id === selectedProjectId)
      projectElement.classList.add("active-project");
    projectsContainer.appendChild(projectElement);
  });
}

function clear(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

render();
