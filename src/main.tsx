import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { ProgressProvider } from './engine/store'
import './styles/index.css'

/* HashRouter, deliberately: the site is deployed as static files on
   GitHub Pages, where a path-based router 404s on refresh or on a
   shared deep link. */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <ProgressProvider>
        <App />
      </ProgressProvider>
    </HashRouter>
  </StrictMode>,
)
