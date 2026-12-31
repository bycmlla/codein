import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// No site publicado, o HTML desta página já vem pronto (scripts/prerender.mjs) e o React só assume.
// Ao recarregar com um projeto aberto, a página atrás do modal pode ser outra: aí monta do zero.
const path = window.location.pathname.replace(/\/+$/, '') || '/'
if (root.dataset.path === path && !window.history.state?.background) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
