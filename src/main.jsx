import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Importamos Bootstrap para tener estilos bonitos sin esfuerzo
import 'bootstrap/dist/css/bootstrap.min.css'

// Montamos la aplicación en el div con id="root" del index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
