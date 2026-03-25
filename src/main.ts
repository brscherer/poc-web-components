import './style.css'
import './components/pokemon-card.js'

document.addEventListener('pokemon-click', (e) => {
  const detail = (e as CustomEvent).detail
  console.log('Clicked:', detail)
})