# Advanced DOM & JavaScript Assignment

This repository contains two projects demonstrating advanced usage of vanilla JavaScript, DOM manipulation, event handling, form validation, and localStorage persistence.

---

## Projects Overview

### 1. Smart Contact Form

A contact form application featuring:

- Name, Email, and Message fields with **real-time debounced validation**.
- Form submission without page reload.
- Displays all submitted messages below the form with sender info and timestamps.
- Messages persist via `localStorage` and survive page refresh.
- Individual message deletion using **event delegation**.
- Displays “No messages yet” when there are no submitted messages.
- Handles localStorage errors gracefully.

**Folder:** `contact-form`

**Files:**

- `index.html` — HTML structure for the form and message history.
- `style.css` — Styles for form validation and message layout.
- `script.js` — JavaScript implementing validation, debouncing, localStorage, and event delegation.

---

### 2. Dynamic Todo List with Search

A todo list app supporting:

- Adding todos with unique IDs and timestamps.
- Persistent todos via `localStorage`.
- Marking todos as complete or active.
- Deleting todos.
- Filter options: All, Active, Completed.
- Debounced search input to filter todos on-the-fly.
- Todo completion status and counters displayed.
- Handles empty lists and no search results states.

**Folder:** `todo-app`

**Files:**

- `index.html` — HTML structure including inputs, buttons, filters, and todo list.
- `style.css` — Styles for layout, completed todos, buttons, and counters.
- `script.js` — JavaScript handling todos, filters, search, persistence, and event delegation.

---

## How to Use

1. Clone this repository.
2. Open the individual project folders (`contact-form` or `todo-app`) in your preferred code editor.
3. Open `index.html` in a web browser (double-click or use a local development server).
4. Interact with the apps to add, validate, search, and manage data.
5. All data persists in the browser’s localStorage.

---

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- DOM API
- LocalStorage API

---

## Author

Chamanpreet Kaur

---

Feel free to explore, modify, and learn from the code!

