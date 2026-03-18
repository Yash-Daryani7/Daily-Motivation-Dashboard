// main.jsx - This is the ENTRY POINT of our React app
// ReactDOM renders our App component into the HTML page

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// StrictMode helps detect problems during development
// createRoot finds the <div id="root"> in index.html and mounts our app there
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)