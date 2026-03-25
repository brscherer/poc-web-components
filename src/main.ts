import './style.css'
import './components/pokemon-card.js'
import './components/pokemon-list.js'

document.addEventListener('pokemon-click', (e) => {
  const detail = (e as CustomEvent).detail
  console.log('Clicked:', detail)
})