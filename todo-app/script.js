document.addEventListener('DOMContentLoaded', () => {
  const todoInput = document.getElementById('todoInput');
  const addTodoBtn = document.getElementById('addTodoBtn');
  const searchInput = document.getElementById('searchInput');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const todoList = document.getElementById('todoList');
  const todoCounter = document.getElementById('todoCounter');
  const emptyState = document.getElementById('emptyState');
  const noResultsState = document.getElementById('noResultsState');

  // Utility debounce function
  function debounce(func, delay) {
    let timer;
    return function(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  }

  // Generate unique IDs using current timestamp
  function generateId() {
    return Date.now();
  }

  // Load todos from localStorage safely
  function loadTodos() {
    try {
      const todos = JSON.parse(localStorage.getItem('todos'));
      return Array.isArray(todos) ? todos : [];
    } catch {
      return [];
    }
  }

  // Save todos to localStorage safely
  function saveTodos(todos) {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch {
      alert('Error saving todos to localStorage.');
    }
  }

  let todos = loadTodos();
  let currentFilter = 'all';
  let searchTerm = '';

  // Render todos based on filter and search
  function renderTodos() {
    let filteredTodos = todos.filter(todo => {
      if (currentFilter === 'active') return !todo.completed;
      if (currentFilter === 'completed') return todo.completed;
      return true; // all
    });

    if (searchTerm) {
      filteredTodos = filteredTodos.filter(todo =>
        todo.text.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Update counters
    const totalCount = todos.length;
    const completedCount = todos.filter(t => t.completed).length;
    todoCounter.textContent = `📝 Todo List (${totalCount} total, ${completedCount} completed)`;

    // Empty states
    emptyState.style.display = totalCount === 0 ? 'block' : 'none';
    noResultsState.style.display = filteredTodos.length === 0 && totalCount > 0 ? 'block' : 'none';

    todoList.innerHTML = '';

    filteredTodos.forEach(todo => {
      const li = document.createElement('li');
      li.dataset.id = todo.id;
      li.className = todo.completed ? 'completed' : '';

      li.innerHTML = `
        <input type="checkbox" class="toggle-complete" ${todo.completed ? 'checked' : ''}>
        <span class="todo-text">${todo.text}</span>
        <button class="delete-btn" aria-label="Delete todo">Delete</button>
      `;

      todoList.appendChild(li);
    });
  }

  // Add new todo
  addTodoBtn.addEventListener('click', () => {
    const text = todoInput.value.trim();
    if (text === '') {
      alert('Todo text cannot be empty.');
      return;
    }
    const newTodo = {
      id: generateId(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    };
    todos.push(newTodo);
    saveTodos(todos);
    todoInput.value = '';
    renderTodos();
  });

  // Event delegation for toggle complete and delete
  todoList.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;

    const id = Number(li.dataset.id);
    const todoIndex = todos.findIndex(t => t.id === id);
    if (todoIndex === -1) return;

    if (e.target.classList.contains('toggle-complete')) {
      todos[todoIndex].completed = e.target.checked;
      saveTodos(todos);
      renderTodos();
    } else if (e.target.classList.contains('delete-btn')) {
      todos.splice(todoIndex, 1);
      saveTodos(todos);
      renderTodos();
    }
  });

  // Debounced search input
  const debouncedSearch = debounce(() => {
    searchTerm = searchInput.value.trim();
    renderTodos();
  }, 400);

  searchInput.addEventListener('input', debouncedSearch);

  // Filter button handlers
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      currentFilter = button.dataset.filter;
      renderTodos();
    });
  });

  // Initial render
  renderTodos();
});
