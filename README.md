# 📝 Todo App (Vanilla JavaScript)

A simple yet powerful Todo application built using **Vanilla JavaScript**, demonstrating core frontend concepts like state management, event delegation, and dynamic rendering.

---

## 🚀 Features

- ✅ Add new todos
- 🗑️ Delete todos
- ✔️ Mark todos as completed / pending
- ✏️ Edit existing todos
- 💾 Save updated todos
- 🔍 Filter todos:
  - All
  - Completed
  - Pending
- 🕒 Timestamp for each todo
- 🔢 Total count display

---

## 🧠 Core Concepts Covered

This project is designed to practice and understand:

- State-driven UI architecture
- Event delegation
- DOM manipulation
- Immutable data updates (`map`, `filter`)
- Conditional rendering
- Separation of concerns

---

## Full Application Flow
START
│
├── Initial Load
│ └── render()
│ ├── Read state
│ ├── Apply filter
│ ├── Generate HTML
│ └── Update DOM
│
├── Add Todo
│ └── handleInput()
│ ├── Read input value
│ ├── Validate (not empty)
│ ├── addTodo(text)
│ │ ├── Push into state.todos
│ │ └── render()
│ └── Clear input
│
├── Button Click (Event Delegation)
│ └── list.addEventListener("click")
│ ├── Identify button
│ ├── Extract id & action
│ │
│ ├── delete
│ │ ├── filter() remove todo
│ │ └── render()
│ │
│ ├── toggle
│ │ ├── map() flip completed
│ │ └── render()
│ │
│ ├── edit
│ │ ├── state.editingId = id
│ │ └── render()
│ │
│ └── save
│ ├── Read input value
│ ├── Validate text
│ ├── map() update text
│ ├── state.editingId = null
│ └── render()
│
├── Filter Click
│ └── filters.addEventListener("click")
│ ├── Get filter type
│ ├── Update state.filter
│ └── render()
│
└── render() (Core Engine)
├── Read state.todos
├── Apply filter
│ ├── all
│ ├── completed
│ └── pending
│
├── Render filter buttons
├── Render todos
│ ├── If editing → input + save
│ └── Else → text + edit
│
├── Apply styles (line-through)
└── Update DOM


1. ✅ UI Upgrade — What changed
The app is now called Taskr with a dark, editorial aesthetic. Key improvements over your original:

Live stats panel (Total / Done / Left)
Animated progress bar showing completion %
Circular checkbox with a smooth check animation instead of a plain "Done" button
Edit mode highlights with a glowing border; supports Enter to save, Escape to cancel
Date badge on each task (formatted nicely)
Empty state messages per filter
XSS-safe rendering via escHtml() — your original had an injection risk
Smooth slide-in animation on task add, hover lift effect