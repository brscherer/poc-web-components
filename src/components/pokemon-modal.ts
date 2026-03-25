class PokemonModal extends HTMLElement {
  private _shadow: ShadowRoot
  private isOpen: boolean

  constructor() {
    super()
    this._shadow = this.attachShadow({ mode: 'open' })
    this.isOpen = false
  }

  connectedCallback() {
    this.render()
  }

  open() {
    this.isOpen = true
    this.render()
  }

  close() {
    this.isOpen = false
    this.render()
  }

  render() {
    const root = this._shadow

    root.innerHTML = `
      <style>
        .overlay {
          display: ${this.isOpen ? 'flex' : 'none'};
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
          align-items: center;
          justify-content: center;
        }

        .modal {
          background: white;
          padding: 20px;
          border-radius: 12px;
          min-width: 300px;
        }

        button {
          margin-top: 10px;
        }
      </style>

      <div class="overlay">
        <div class="modal">
          <slot name="content"></slot>
          <button id="close">Close</button>
        </div>
      </div>
    `

    const closeBtn = root.querySelector('#close') as HTMLElement | null
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close())
    }

    const overlay = root.querySelector('.overlay') as HTMLElement | null
    if (overlay) {
      overlay.addEventListener('click', (ev) => {
        const target = ev.target as HTMLElement | null
        if (target && target.classList.contains('overlay')) {
          this.close()
        }
      })
    }
  }
}

customElements.define('pokemon-modal', PokemonModal)