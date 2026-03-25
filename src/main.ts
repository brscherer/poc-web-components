import './style.css'
import './components/pokemon-card.js'
import './components/pokemon-list.js'
import './components/pokemon-modal.js'

interface PokemonModalElement extends HTMLElement {
  open(): void
  close(): void
}

const modal = document.querySelector('#modal') as PokemonModalElement | null
const modalContent = document.querySelector('#modal-content') as HTMLElement | null

document.addEventListener('pokemon-click', async (e) => {
  const detail = (e as CustomEvent).detail
  const { name } = detail

  if (!modalContent || !modal) return

  // Fetch more details
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
  const data = await res.json()

  modalContent.innerHTML = `
    <h2>${data.name}</h2>
    <img src="${data.sprites.front_default}" />
    <p>Height: ${data.height}</p>
    <p>Weight: ${data.weight}</p>
  `

  modal.open()
})