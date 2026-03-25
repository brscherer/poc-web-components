class PokemonCard extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
  }

  static get observedAttributes() {
    return ['name']
  }

  attributeChangedCallback() {
    this.render()
  }

  render() {
    const name = this.getAttribute('name') || 'Unknown'

    this.shadowRoot.innerHTML = `
      <style>
        div {
          border: 1px solid #ccc;
          padding: 10px;
          border-radius: 8px;
        }
      </style>

      <div>
        <h3>${name}</h3>
      </div>
    `
  }

  connectedCallback() {
    this.render()
  }
}

customElements.define('pokemon-card', PokemonCard)