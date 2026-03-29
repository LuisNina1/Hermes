import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { HermesApp } from './HermesApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HermesApp></HermesApp>
  </StrictMode>,
)
