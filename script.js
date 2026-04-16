  // ======================
  // STATE
  // ======================
  let state = {
    todos: loadTodos(),
    filter: "all", // "all" | "completed" | "pending"
    editingId: null
  };


  // ======================
  // ADD TODO
  // ======================
  function addTodo(text) {
    state.todos.push({
      id: Date.now(),
      text: text,
      completed: false
    });

    render();
  }


  // ======================
  // INPUT HANDLER
  // ======================
  function handleInput() {
    const input = document.getElementById("input");

    if (!input.value.trim()) return;

    addTodo(input.value);
    input.value = "";
  }


  // ======================
  // DELETE TODO
  // ======================
  function deleteTodo(id) {
    state.todos = state.todos.filter(todo => todo.id !== id);
    render();
  }


  // ======================
  // TOGGLE TODO
  // ======================
  function toggleTodo(id) {
    state.todos = state.todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });

    render();
  }


  // ======================
  // EVENT DELEGATION (LIST)
  // ======================
  const list = document.getElementById("list");

  list.addEventListener("click", function (e) {
    const button = e.target.closest("button");
    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (!id || !action) return;

    if (action === "delete") {
      deleteTodo(id);
    }

    if (action === "toggle") {
      toggleTodo(id);
    }

    if (action === "edit") {
      state.editingId = id;
      render();
    }

    if (action === "save") {
      const input = document.querySelector(`input[data-id="${id}"]`);
      if (!input) return;

      const newText = input.value.trim();
      if (!newText) return;

      state.todos = state.todos.map(todo => {
        if (todo.id === id) {
          return { ...todo, text: newText };
        }
        return todo;
      });

      state.editingId = null;
      render();
    }
  }); 


  // ======================
  // EVENT DELEGATION (FILTER)
  // ======================
  const filterContainer = document.getElementById("filters");

  filterContainer.addEventListener("click", function (e) {
    const button = e.target.closest("button");
    if (!button) return;

    const filter = button.dataset.filter;
    if (!filter) return;

    state.filter = filter;
    render();
  });

  // ======================
  // LOAD FROM STORAGE
  // ======================
  function loadTodos(){
    const data = localStorage.getItem("todos");

    if(!data) return[];
    try{
      return JSON.parse(data)
    }catch{
      return[];
    }
  }
  // ======================
  // SAVE TO STORAGE
  // ======================
  function saveTodos(){
    localStorage.setItem("todos", JSON.stringify(state.todos));
  }

  // ======================
  // RENDER
  // ======================
  function render() {
    saveTodos(); // 🔥 persist state
    const list = document.getElementById("list");
    const filters = document.getElementById("filters");

    let filteredTodos = state.todos;

    // ----- FILTER LOGIC -----
    if (state.filter === "completed") {
      filteredTodos = state.todos.filter(todo => todo.completed);
    }

    if (state.filter === "pending") {
      filteredTodos = state.todos.filter(todo => !todo.completed);
    }

    // ----- FILTER BUTTONS UI -----
    filters.innerHTML = `
      <button data-filter="all" class="${state.filter === "all" ? "active" : ""}">
        All
      </button>
      <button data-filter="completed" class="${state.filter === "completed" ? "active" : ""}">
        Completed
      </button>
      <button data-filter="pending" class="${state.filter === "pending" ? "active" : ""}">
        Pending
      </button>
    `;

    // ----- TODO LIST UI -----
    list.innerHTML = filteredTodos.map(todo => `
      <li>
        ${
          state.editingId === todo.id
            ? `<input type="text" value="${todo.text}" data-id="${todo.id}" />`
            : `<span style="text-decoration: ${todo.completed ? "line-through" : "none"}">
                ${todo.text}
              </span>`
        }

        -
        <small>
          <span style="text-decoration: ${todo.completed ? "line-through" : "none"}">
            ${new Date(todo.id).toLocaleString()}
          </span>
        </small>

        <button data-id="${todo.id}" data-action="delete">Delete</button>

        <button data-id="${todo.id}" data-action="toggle">
          ${todo.completed ? "Undo" : "Done"}
        </button>

        ${
          state.editingId === todo.id
            ? `<button data-id="${todo.id}" data-action="save">Save</button>`
            : `<button data-id="${todo.id}" data-action="edit">Edit</button>`
        }
      </li>
    `).join("");

    // ----- COUNT -----
    document.getElementById("count").innerText =
      "Total: " + state.todos.length;
  }


  // ======================
  // INITIAL RENDER
  // ======================
  render();