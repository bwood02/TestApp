import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* This is where the App component is rendered, which is the main component of the application */}
    <App /> 
  </StrictMode>,
) 
