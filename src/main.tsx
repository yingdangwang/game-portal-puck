import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@puckeditor/core/puck.css'
import './styles/tokens.css'
import './styles/portal.css'
import './styles/editor.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
