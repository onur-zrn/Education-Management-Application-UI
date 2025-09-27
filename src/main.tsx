import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RoutingPage from './RoutingPage'

// Bootstrap JavaScript
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RoutingPage />
  </StrictMode>
)
