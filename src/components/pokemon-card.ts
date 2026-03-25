class PokemonCard extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div>
        <h3>Pokemon Card</h3>
      </div>
    `
  }
}

customElements.define('pokemon-card', PokemonCard)