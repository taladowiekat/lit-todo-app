import { LitElement, html, css } from 'lit';
import './todo-input.js';
import './todo-list.js';

class TodoApp extends LitElement {
  static properties = {
    todos: { state: true },
  };

  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
      padding: 40px 16px;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
      background: #f3f5f7;
    }

    .container {
      max-width: 650px;
      margin: 0 auto;
      background: white;
      padding: 28px;
      border-radius: 18px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    h1 {
      text-align: center;
      margin: 0;
      color: #2c3e50;
    }

    .subtitle {
      text-align: center;
      color: #777;
      margin-top: 8px;
      margin-bottom: 24px;
    }

    .stats {
      margin-top: 20px;
      padding: 14px;
      border-radius: 12px;
      background: #eef3f7;
      text-align: center;
      color: #333;
      font-size: 15px;
    }
  `;

  constructor() {
    super();

    this.todos = [
      { id: 1, text: 'Study Component-Based Software', completed: false },
      { id: 2, text: 'Build TODO app with Lit', completed: true },
    ];
  }

  addTodo(event) {
    const text = event.detail.text;

    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    this.todos = [...this.todos, newTodo];
  }

  toggleTodo(event) {
    const id = event.detail.id;

    this.todos = this.todos.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    );
  }

  deleteTodo(event) {
    const id = event.detail.id;

    this.todos = this.todos.filter((todo) => todo.id !== id);
  }

  render() {
    const completedCount = this.todos.filter((todo) => todo.completed).length;

    return html`
      <div class="container">
        <h1>TODO List</h1>
        <p class="subtitle">Component-Based TODO App using Lit</p>

        <todo-input
          @add-todo=${(event) => this.addTodo(event)}
        ></todo-input>

        <todo-list
          .todos=${this.todos}
          @toggle-todo=${(event) => this.toggleTodo(event)}
          @delete-todo=${(event) => this.deleteTodo(event)}
        ></todo-list>

        <div class="stats">
          Total Tasks: ${this.todos.length} |
          Completed: ${completedCount}
        </div>
      </div>
    `;
  }
}

customElements.define('todo-app', TodoApp);