/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_styles_css__WEBPACK_IMPORTED_MODULE_0__);\nObject(function webpackMissingModule() { var e = new Error(\"Cannot find module 'date-fns'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }());\nObject(function webpackMissingModule() { var e = new Error(\"Cannot find module 'date-fns/locale'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }());\n\r\n\r\n\r\n\r\nconst projectsContainer = document.querySelector(\"[data-projects]\");\r\nconst newProjectInput = document.querySelector(\"[data-new-project-input]\");\r\nconst newProjectButton = document.querySelector(\"[data-new-project-button]\");\r\nconst deleteProjectButton = document.querySelector(\r\n  \"[data-delete-project-button]\"\r\n);\r\n\r\nconst selectedProject = document.querySelector(\"#selected-project\");\r\nconst selectedProjectTitle = document.querySelector(\"#selected-project-title\");\r\nconst todoList = document.querySelector(\"[data-todo-list]\");\r\nconst todoTemplate = document.querySelector(\"template\");\r\n\r\nconst newTodoTitleInput = document.querySelector(\"[data-new-todo-title]\");\r\nconst newTodoDescriptionInput = document.querySelector(\r\n  \"[data-new-todo-description]\"\r\n);\r\nconst newTodoDueDateInput = document.querySelector(\"[data-new-todo-duedate]\");\r\nconst newTodoPriorityContainer = document.querySelector(\r\n  \"[data-new-todo-priority]\"\r\n);\r\nconst newTodoButtonComplete = document.querySelector(\r\n  \"[data-new-todo-button-complete]\"\r\n);\r\nconst clearCompletedTodosButton = document.querySelector(\r\n  \"[data-clear-completed-todos]\"\r\n);\r\n\r\nconst LOCAL_STORAGE_PROJECT_KEY = \"projects\";\r\nconst LOCAL_STORAGE_SELECTED_PROJECT_ID_KEY = \"selectedProjectId\";\r\n\r\nlet selectedProjectId = localStorage.getItem(\r\n  LOCAL_STORAGE_SELECTED_PROJECT_ID_KEY\r\n);\r\nlet projects =\r\n  JSON.parse(localStorage.getItem(LOCAL_STORAGE_PROJECT_KEY)) || [];\r\n\r\nif (projects.length === 0) {\r\n  const defaultProject = createProject(\"Por Defecto\");\r\n  projects.push(defaultProject);\r\n  selectedProjectId = defaultProject.id;\r\n}\r\n\r\nconst newTodoSelected =\r\n  newTodoPriorityContainer.querySelector(\".select-selected\");\r\nconst newTodoItems = newTodoPriorityContainer.querySelector(\".select-items\");\r\nnewTodoSelected.addEventListener(\"click\", (e) => {\r\n  newTodoItems.classList.toggle(\"select-hide\");\r\n});\r\n\r\nnewTodoItems.querySelectorAll(\"div\").forEach((item) => {\r\n  item.addEventListener(\"click\", () => {\r\n    const value = item.dataset.value;\r\n    newTodoSelected.textContent = item.textContent;\r\n    newTodoSelected.dataset.value = value;\r\n    newTodoItems.classList.add(\"select-hide\");\r\n  });\r\n});\r\n\r\nwindow.addEventListener(\"click\", (e) => {\r\n  if (!e.target.closest(\"[data-new-todo-priority]\")) {\r\n    newTodoItems.classList.add(\"select-hide\");\r\n  }\r\n});\r\n\r\ntodoList.addEventListener(\"change\", (e) => {\r\n  if (e.target.matches(\"input[type=checkbox]\")) {\r\n    const todoElement = e.target.closest(\".todo-item\");\r\n    const todoId = todoElement.dataset.todoId;\r\n    const selectedProject = projects.find(\r\n      (project) => project.id === selectedProjectId\r\n    );\r\n    const todo = selectedProject.todos.find((t) => t.id === todoId);\r\n    if (todo) {\r\n      todo.completed = e.target.checked;\r\n      saveAndRender();\r\n    }\r\n  }\r\n});\r\n\r\nclearCompletedTodosButton.addEventListener(\"click\", (e) => {\r\n  const selectedProject = projects.find(\r\n    (project) => project.id === selectedProjectId\r\n  );\r\n  if (selectedProject) {\r\n    selectedProject.todos = selectedProject.todos.filter(\r\n      (todo) => !todo.completed\r\n    );\r\n    saveAndRender();\r\n  }\r\n});\r\n\r\ndeleteProjectButton.addEventListener(\"click\", (e) => {\r\n  projects = projects.filter((project) => project.id !== selectedProjectId);\r\n  selectedProjectId = null;\r\n  saveAndRender();\r\n});\r\n\r\nprojectsContainer.addEventListener(\"click\", (e) => {\r\n  if (e.target.tagName.toLowerCase() === \"li\") {\r\n    selectedProjectId = e.target.dataset.projectId;\r\n    saveAndRender();\r\n  }\r\n});\r\n\r\nnewTodoButtonComplete.addEventListener(\"click\", () => {\r\n  const title = newTodoTitleInput.value.trim();\r\n  const description = newTodoDescriptionInput.value.trim();\r\n  const dueDate = newTodoDueDateInput.value;\r\n  const priority = newTodoSelected.dataset.value || \"baja\";\r\n\r\n  if (title === \"\") return;\r\n\r\n  const todo = createTodo(title, description, dueDate, priority);\r\n  const selectedProject = projects.find(\r\n    (project) => project.id === selectedProjectId\r\n  );\r\n\r\n  if (selectedProject) {\r\n    selectedProject.todos.push(todo);\r\n    saveAndRender();\r\n  }\r\n\r\n  newTodoTitleInput.value = \"\";\r\n  newTodoDescriptionInput.value = \"\";\r\n  newTodoDueDateInput.value = \"\";\r\n  newTodoSelected.textContent = \"Baja\";\r\n  newTodoSelected.dataset.value = \"baja\";\r\n});\r\n\r\nnewProjectInput.addEventListener(\"keydown\", (e) => {\r\n  const projectName = newProjectInput.value.trim();\r\n  if (projectName == null || projectName === \"\") return;\r\n  if (e.key === \"Enter\") {\r\n    const project = createProject(projectName);\r\n    newProjectInput.value = null;\r\n    projects.push(project);\r\n    saveAndRender();\r\n  }\r\n});\r\n\r\nnewProjectButton.addEventListener(\"click\", (e) => {\r\n  const projectName = newProjectInput.value.trim();\r\n  if (projectName == null || projectName === \"\") return;\r\n  const project = createProject(projectName);\r\n  newProjectInput.value = null;\r\n  projects.push(project);\r\n  saveAndRender();\r\n});\r\n\r\ntodoList.addEventListener(\"click\", (e) => {\r\n  if (e.target.dataset.action === \"delete-todo\") {\r\n    const todoElement = e.target.closest(\".todo-item\");\r\n    const todoId = todoElement.dataset.todoId;\r\n    const selectedProject = projects.find(\r\n      (project) => project.id === selectedProjectId\r\n    );\r\n    if (selectedProject) {\r\n      selectedProject.todos = selectedProject.todos.filter(\r\n        (todo) => todo.id !== todoId\r\n      );\r\n      saveAndRender();\r\n    }\r\n  }\r\n});\r\n\r\nfunction createProject(name) {\r\n  return {\r\n    id: Date.now().toString(),\r\n    name: name,\r\n    todos: [],\r\n  };\r\n}\r\n\r\nfunction createTodo(name, description = \"\", dueDate = \"\", priority = \"baja\") {\r\n  return {\r\n    id: Date.now().toString(),\r\n    name: name,\r\n    description: description,\r\n    dueDate: dueDate,\r\n    priority: priority,\r\n    completed: false,\r\n  };\r\n}\r\n\r\nfunction saveAndRender() {\r\n  save();\r\n  render();\r\n}\r\n\r\nfunction save() {\r\n  localStorage.setItem(LOCAL_STORAGE_PROJECT_KEY, JSON.stringify(projects));\r\n  localStorage.setItem(\r\n    LOCAL_STORAGE_SELECTED_PROJECT_ID_KEY,\r\n    selectedProjectId\r\n  );\r\n}\r\n\r\nfunction render() {\r\n  clear(projectsContainer);\r\n  renderProjects();\r\n\r\n  const chosenProject = projects.find(\r\n    (project) => project.id === selectedProjectId\r\n  );\r\n  if (selectedProjectId == null || !chosenProject) {\r\n    selectedProject.style.display = \"none\";\r\n  } else {\r\n    selectedProject.style.display = \"\";\r\n    selectedProjectTitle.innerText = chosenProject.name;\r\n    clear(todoList);\r\n    renderTodos(chosenProject);\r\n  }\r\n}\r\n\r\nfunction renderTodos(chosenProject) {\r\n  chosenProject.todos.forEach((todo) => {\r\n    const todoElement = document.importNode(todoTemplate.content, true);\r\n    const listItem = todoElement.querySelector(\".todo-item\");\r\n    listItem.dataset.todoId = todo.id;\r\n\r\n    const checkbox = todoElement.querySelector(\"input[type=checkbox]\");\r\n    checkbox.id = `todo-${todo.id}`;\r\n    checkbox.checked = todo.completed;\r\n\r\n    if (todo.completed) {\r\n      listItem.classList.add(\"completed\");\r\n    }\r\n\r\n    const todoTitle = todoElement.querySelector(\".todo-title\");\r\n    todoTitle.textContent = todo.name;\r\n\r\n    const descriptionSpan = todoElement.querySelector(\".todo-description\");\r\n    descriptionSpan.textContent = todo.description;\r\n\r\n    const dueDateSpan = todoElement.querySelector(\".todo-duedate\");\r\n    if (todo.dueDate) {\r\n      const date = Object(function webpackMissingModule() { var e = new Error(\"Cannot find module 'date-fns'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }())(todo.dueDate);\r\n      const formattedDate = Object(function webpackMissingModule() { var e = new Error(\"Cannot find module 'date-fns'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }())(date, \"d MMM, yyyy\", { locale: Object(function webpackMissingModule() { var e = new Error(\"Cannot find module 'date-fns/locale'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }()) });\r\n      dueDateSpan.textContent = `Vence: ${formattedDate}`;\r\n      if (Object(function webpackMissingModule() { var e = new Error(\"Cannot find module 'date-fns'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }())(date)) {\r\n        dueDateSpan.classList.add(\"due-today\");\r\n      }\r\n    } else {\r\n      dueDateSpan.textContent = \"\";\r\n    }\r\n\r\n    const customSelectContainer = todoElement.querySelector(\r\n      \"[data-todo-priority-select]\"\r\n    );\r\n    const customSelectTrigger =\r\n      customSelectContainer.querySelector(\".select-selected\");\r\n    const customOptions = customSelectContainer.querySelector(\".select-items\");\r\n\r\n    customSelectTrigger.addEventListener(\"click\", () => {\r\n      customOptions.classList.toggle(\"select-hide\");\r\n    });\r\n\r\n    customOptions.querySelectorAll(\"div\").forEach((option) => {\r\n      option.addEventListener(\"click\", (e) => {\r\n        const newPriority = e.target.dataset.value;\r\n        todo.priority = newPriority;\r\n        customSelectTrigger.textContent = newPriority;\r\n        customOptions.classList.add(\"select-hide\");\r\n        save();\r\n      });\r\n    });\r\n\r\n    window.addEventListener(\"click\", (e) => {\r\n      if (!e.target.closest(\"[data-todo-priority-select]\")) {\r\n        customOptions.classList.add(\"select-hide\");\r\n      }\r\n    });\r\n\r\n    customSelectTrigger.textContent = todo.priority;\r\n\r\n    todoList.appendChild(todoElement);\r\n  });\r\n}\r\n\r\nfunction renderProjects() {\r\n  projects.forEach((project) => {\r\n    const projectElement = document.createElement(\"li\");\r\n    projectElement.dataset.projectId = project.id;\r\n    projectElement.innerHTML = project.name;\r\n    if (project.id === selectedProjectId)\r\n      projectElement.classList.add(\"active-project\");\r\n    projectsContainer.appendChild(projectElement);\r\n  });\r\n}\r\n\r\nfunction clear(element) {\r\n  while (element.firstChild) {\r\n    element.removeChild(element.firstChild);\r\n  }\r\n}\r\n\r\nrender();\r\n\n\n//# sourceURL=webpack://todo-list/./src/index.js?\n}");

/***/ }),

/***/ "./src/styles.css":
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
/***/ (() => {

eval("{throw new Error(\"Module parse failed: Unexpected token (1:0)\\nYou may need an appropriate loader to handle this file type, currently no loaders are configured to process this file. See https://webpack.js.org/concepts#loaders\\n> *,\\n| *::before,\\n| *::after {\");\n\n//# sourceURL=webpack://todo-list/./src/styles.css?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;