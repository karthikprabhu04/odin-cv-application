import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'

import { CVForm } from "./components/cvform"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CVForm />
  </StrictMode>
)
