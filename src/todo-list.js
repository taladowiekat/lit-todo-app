import { LitElement, html, css } from 'lit';
import './todo-item.js';

class TodoList extends LitElement {
  static properties = {
    todos: { type: Array },
  };

  static styles = css`
    .empty {
      text-align: center;
      color: #777;
      padding: 22px;
      border: 1px dashed #ccc;
      border-radius: 12px;
      background: #fafafa;
    }
  `;

  constructor() {
    super();
    this.todos = [];
  }

  render() {
    if (this.todos.length === 0) {
      return html`
        <div class="empty">
          No tasks yet. Add your first task!
        </div>
      `;
    }

    return html`
      <div>
        ${this.todos.map(
          (todo) => html`
            <todo-item .todo=${todo}></todo-item>
          `
        )}
      </div>
    `;
  }
}

customElements.define('todo-list', TodoList);