    //State
    let state ={
      todos:loadTodos(),
      filter: "all", // all | completed | pending
      edittingId: null
    };

    //Add todo
    function addTodo(text){
      state.todos.push({
        id: Date.now(),
        text: text,
        completed: false
      })
      render();
    };

    //Input handler
    function handleInput(){
      const input = document.getElementById("input");
      if(!input.value.trim()) return;
      addTodo(input.value);
      input.value = "";
    };

    //Delete todo
    function deleteTodo(id){
      state.todos = state.todos.filter(todo => todo.id !== id);
      render();
    }
    
    //Toggle 
    function toggleTodo(id){
      state.todos = state.todos.map(todo =>{
        if(todo.id === id){
          return{...todo, completed: !todo.completed}
        }
        return todo;
      });
      render();
    }

    //Event delegation
    const list = document.getElementById("list");
    list.addEventListener("click", (e) =>{
      const id = Number(e.target.dataset.id);
      const action = e.target.dataset.action;

      if(isNaN(id) || !action) return;

      if(action == "delete"){
        deleteTodo(id)
      }

      if(action == "toggle"){
        toggleTodo(id)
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
    })

    //Filter logic
    const filterContainer = document.getElementById("filters");
    filterContainer.addEventListener("click", function(e){
      const button = e.target.closest("button")
      if(!button)return;

      const filter = button.dataset.filter;
      if(!filter) return;

      state.filter = filter;
      render();
    })

  // LOAD FROM STORAGE
  function loadTodos(){
    const data = localStorage.getItem("todos");

    if(!data) return[];
    try{
      return JSON.parse(data)
    }catch{
      return[];
    }
  };

  // SAVE TO STORAGE
  function saveTodos(){
    localStorage.setItem("todos", JSON.stringify(state.todos));
  }

    //Render 
    function render(){
    saveTodos(); //persist state
      const list = document.getElementById("list");
      const filters = document.getElementById("filters");
      let filteredTodos = state.todos;

      //Filter Logic
      if(state.filter == "completed"){
        filteredTodos = state.todos.filter(todo => todo.completed);
      }

      if(state.filter == "pending"){
        filteredTodos = state.todos.filter(todo =>!todo.completed);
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

        list.innerHTML = filteredTodos.map(todo => `
        <li>
      ${
          state.editingId === todo.id
            ? `<input type="text" value="${todo.text}" data-id="${todo.id}" />`
            : `<span style="text-decoration: ${todo.completed ? "line-through" : "none"}">
                ${todo.text}
              </span>`
        }  - 
      <span>
        ${todo.id ? new Date(todo.id).toLocaleDateString() : ""}
        </span>

      <button data-id="${todo.id}" data-action="delete">Delete</button>
      <button data-id="${todo.id}" data-action="toggle">${todo.completed ? "Undo" : "Done"}</button>
      ${
          state.editingId === todo.id
            ? `<button data-id="${todo.id}" data-action="save">Save</button>`
            : `<button data-id="${todo.id}" data-action="edit">Edit</button>`
        }
      </li>

      `).join("")
    }
    render();