class ItemCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  set itemData(data) {
    this.item = data;
    this.render();
  }

  toggleFavorite() {
    this.item.favorited = !this.item.favorited;
    this.render();
    this.dispatchEvent(new CustomEvent('favorite-toggled', {
      detail: this.item,
      bubbles: true,
      composed: true
    }));
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: white;
          padding: 1rem;
          margin: 0.5rem 0;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        button {
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
        }

        .favorited {
          background-color: gold;
          color: black;
        }

        .not-favorited {
          background-color: #ccc;
          color: white;
        }
      </style>
      <div class="card">
        <span>${this.item.name}</span>
        <button class="${this.item.favorited ? 'favorited' : 'not-favorited'}">
          ${this.item.favorited ? '★ Favorited' : '☆ Favorite'}
        </button>
      </div>
    `;

    this.shadowRoot.querySelector('button').onclick = () => this.toggleFavorite();
  }
}

class ItemList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.items = [];
  }

  connectedCallback() {
    this.fetchData();
  }

  async fetchData() {
    // Mock data (puedes reemplazarlo por fetch real si quieres)
    const mockData = [
      { id: 1, name: 'Item Uno', favorited: false },
      { id: 2, name: 'Item Dos', favorited: false },
      { id: 3, name: 'Item Tres', favorited: false }
    ];

    // Simular delay de API
    this.items = await new Promise(res => setTimeout(() => res(mockData), 500));
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = '';
    this.items.forEach(item => {
      const card = document.createElement('item-card');
      card.itemData = item;
      card.addEventListener('favorite-toggled', (e) => this.updateItem(e.detail));
      this.shadowRoot.appendChild(card);
    });
  }

  updateItem(updatedItem) {
    const index = this.items.findIndex(i => i.id === updatedItem.id);
    this.items[index] = updatedItem;
  }
}

customElements.define('item-card', ItemCard);
customElements.define('item-list', ItemList);
