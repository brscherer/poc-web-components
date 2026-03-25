type Pokemon = {
  name: string
  url: string
}

class PokemonList extends HTMLElement {
  async connectedCallback() {
    const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10')
    const data = await res.json()

    this.render(data.results)
  }

  render(pokemons: Pokemon[]) {
    this.innerHTML = pokemons.map(p =>
      `<pokemon-card name="${p.name}"></pokemon-card>`
    ).join('')
  }
}

customElements.define('pokemon-list', PokemonList)