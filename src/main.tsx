import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './auth/AuthProvider'

import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <h1>Fit Stats Viewer</h1>
      <p>Welcome to the Fit Stats Viewer! This is a placeholder for the main application content.</p>
    </AuthProvider>
  </StrictMode>,
)
