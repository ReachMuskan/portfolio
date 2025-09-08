import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'; // Or wherever you added @tailwind directives

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
