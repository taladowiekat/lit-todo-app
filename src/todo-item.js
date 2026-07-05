import { LitElement, html, css } from 'lit';

class TodoItem extends LitElement {
  static properties = {
    todo: { type: Object },
  };

  static styles = css`
    .item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 13px;
      margin-bottom: 10px;
      border: 1px solid #ddd;
      border-radius: 12px;
      background: #fafafa;
    }

    input {
      width: 18px;
      height: 18px;
      cursor: pointer;
    }

    .text {
      flex: 1;
      font-size: 15px;
      color: #333;
    }

    .completed {
      text-decoration: line-through;
      color: #888;
    }

    button {
      border: none;
      background: #e74c3c;
      color: white;
      padding: 8px 12px;
      border-radius: 8px;
      cursor: pointer;
    }

    button:hover {
      background: #c0392b;
    }
  `;

  toggleTodo() {
    this.dispatchEvent(
      new CustomEvent('toggle-todo', {
        detail: { id: this.todo.id },
        bubbles: true,
        composed: true,
      })
    );
  }

  deleteTodo() {
    this.dispatchEvent(
      new CustomEvent('delete-todo', {
        detail: { id: this.todo.id },
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    return html`
      <div class="item">
        <input
          type="checkbox"
          .checked=${this.todo.completed}
          @change=${this.toggleTodo}
        />

        <span class="text ${this.todo.completed ? 'completed' : ''}">
          ${this.todo.text}
        </span>

        <button @click=${this.deleteTodo}>Delete</button>
      </div>
    `;
  }
}

customElements.define('todo-item', TodoItem);