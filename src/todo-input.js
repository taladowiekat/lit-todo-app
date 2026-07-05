import { LitElement, html, css } from 'lit';

class TodoInput extends LitElement {
  static properties = {
    text: { state: true },
  };

  static styles = css`
    .input-row {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    input {
      flex: 1;
      padding: 12px;
      border: 1px solid #ccc;
      border-radius: 10px;
      font-size: 15px;
      outline: none;
    }

    input:focus {
      border-color: #2c3e50;
    }

    button {
      padding: 12px 18px;
      border: none;
      border-radius: 10px;
      background: #2c3e50;
      color: white;
      cursor: pointer;
      font-size: 15px;
    }

    button:hover {
      background: #1a252f;
    }
  `;

  constructor() {
    super();
    this.text = '';
  }

  handleInput(event) {
    this.text = event.target.value;
  }

  handleAdd() {
    const value = this.text.trim();

    if (value === '') {
      return;
    }

    this.dispatchEvent(
      new CustomEvent('add-todo', {
        detail: { text: value },
        bubbles: true,
        composed: true,
      })
    );

    this.text = '';
  }

  handleKeyDown(event) {
    if (event.key === 'Enter') {
      this.handleAdd();
    }
  }

  render() {
    return html`
      <div class="input-row">
        <input
          type="text"
          placeholder="Enter a new task..."
          .value=${this.text}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
        />

        <button @click=${this.handleAdd}>Add</button>
      </div>
    `;
  }
}

customElements.define('todo-input', TodoInput);