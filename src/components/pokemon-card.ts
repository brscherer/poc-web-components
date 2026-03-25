class PokemonCard extends HTMLElement {
  private _shadow: ShadowRoot

  constructor() {
    super()
    this._shadow = this.attachShadow({ mode: 'open' })
  }

  static get observedAttributes() {
    return ['name']
  }

  attributeChangedCallback() {
    this.render()
  }

  render() {
    const name = this.getAttribute('name') || 'Unknown'

    const root = this._shadow

    root.innerHTML = `
      <style>
        div {
          border: 1px solid #ccc;
          padding: 10px;
          border-radius: 8px;
        }
      </style>

      <div id="card">
        <h3>${name}</h3>
      </div>
    `

    const card = root.querySelector('#card') as HTMLElement | null
    if (card) {
      card.addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('pokemon-click', {
          detail: { name },
          bubbles: true
        }))
      })
    }
  }

  connectedCallback() {
    this.render()
  }
}

customElements.define('pokemon-card', PokemonCard)