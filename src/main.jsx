import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PrimeReactProvider } from 'primereact/api'
import PerritosProvider from './providers/perritosContext.jsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrimeReactProvider>
        <PerritosProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </PerritosProvider>
    </PrimeReactProvider>
  </StrictMode>,
)