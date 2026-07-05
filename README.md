# Component-Based TODO List App using Lit

## Project Overview

This project is a simple TODO List application built using **Lit**.  
The main goal of this project is to demonstrate the principles of **Component-Based Software Development** by dividing the application into small, reusable, and independent components.

The application allows the user to:

- Add a new task
- Mark a task as completed
- Delete a task
- View the total number of tasks
- View the number of completed tasks

---

## Technologies Used

- HTML
- CSS
- JavaScript
- Lit
- Vite
- Web Components

---

## Project Structure

```text
lit-todo-app/
│
├── index.html
├── README.md
├── package.json
│
└── src/
    ├── main.js
    ├── todo-app.js
    ├── todo-input.js
    ├── todo-list.js
    └── todo-item.js
```

---

## Component Architecture

```text
<todo-app>
├── <todo-input>
└── <todo-list>
    ├── <todo-item>
    ├── <todo-item>
    └── ...
```

The application is divided into four main components:

1. `<todo-app>`
2. `<todo-input>`
3. `<todo-list>`
4. `<todo-item>`

Each component has a clear responsibility, which makes the project easier to understand, maintain, and extend.

---

## Components Description

### 1. `<todo-app>`

This is the main component of the application.

It is responsible for:

- Managing the list of TODO tasks
- Adding new tasks
- Updating the completed status of a task
- Deleting tasks
- Passing data to child components
- Receiving events from child components

This component acts as the main container of the application.

---

### 2. `<todo-input>`

This component is responsible for the input area.

It contains:

- A text input field
- An Add button

The user writes a task inside the input field and clicks the Add button.  
Instead of adding the task directly, this component sends an event called `add-todo` to the parent component.

This keeps the component simple and focused only on user input.

---

### 3. `<todo-list>`

This component is responsible for displaying the list of tasks.

It receives the TODO array from `<todo-app>` and renders each task using the `<todo-item>` component.

If there are no tasks, it displays a simple message telling the user to add a new task.

---

### 4. `<todo-item>`

This component represents one single task.

It contains:

- A checkbox to mark the task as completed
- The task text
- A Delete button

When the checkbox is clicked, it sends a `toggle-todo` event.  
When the Delete button is clicked, it sends a `delete-todo` event.

The actual update or delete logic is handled by the parent component `<todo-app>`.

---

## Component-Based Software Principles

### 1. Modularity

The application is divided into separate components.  
Each component has its own file and its own responsibility.

For example:

- `todo-app.js` manages the application state
- `todo-input.js` handles user input
- `todo-list.js` displays the list of tasks
- `todo-item.js` displays a single task

This makes the code easier to read and manage.

---

### 2. Reusability

The `<todo-item>` component is reusable because it is used multiple times to display different tasks.

Instead of writing the same HTML and logic for every task, the application uses the same component for each item in the list.

---

### 3. Encapsulation

Each component contains its own structure, style, and behavior.

For example, `<todo-item>` controls how one task looks and how its buttons behave.  
The internal details of each component are hidden from the other components.

This helps prevent code conflicts and makes each component easier to modify.

---

### 4. Composition

The application is built by combining smaller components together.

The main component `<todo-app>` contains:

```html
<todo-input></todo-input>
<todo-list></todo-list>
```

The `<todo-list>` component contains multiple `<todo-item>` components.

This shows how a larger application can be created by composing smaller components.

---

### 5. Separation of Concerns

Each component has one clear responsibility.

- `<todo-app>` manages the data and state
- `<todo-input>` handles adding new tasks
- `<todo-list>` displays the list
- `<todo-item>` displays and controls one task

This separation makes the application cleaner and easier to maintain.

---

## Event Communication

The application uses custom events to communicate between child and parent components.

Examples:

- `<todo-input>` sends `add-todo`
- `<todo-item>` sends `toggle-todo`
- `<todo-item>` sends `delete-todo`

The parent component `<todo-app>` listens to these events and updates the task list.

This approach keeps the child components independent and reusable.

---

## How to Run the Project

First, install the project dependencies:

```bash
npm install
```

Then run the development server:

```bash
npm run dev
```

After that, open the local link shown in the terminal.

Example:

```text
http://localhost:5173
```

---

## How to Build the Project

To create a production build, run:

```bash
npm run build
```

---

## Features

- Add new TODO tasks
- Mark tasks as completed
- Delete tasks
- Show total number of tasks
- Show completed tasks count
- Component-based structure
- Simple and clean user interface

---

## Conclusion

This project demonstrates how Lit can be used to build a simple web application using component-based software principles.

By dividing the TODO List application into smaller components, the code becomes more organized, reusable, and easier to maintain.

The project clearly shows the main ideas of component-based development, including modularity, reusability, encapsulation, composition, and separation of concerns.