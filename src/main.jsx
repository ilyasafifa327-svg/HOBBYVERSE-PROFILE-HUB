import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { HobbyverseProvider } from './context/HobbyverseContext.jsx'
import './styles/App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter><HobbyverseProvider><App /></HobbyverseProvider></BrowserRouter>
  </React.StrictMode>
)