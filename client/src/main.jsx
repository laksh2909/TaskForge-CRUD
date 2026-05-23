import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { DarkModeProvider } from './context/DarkModeContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import AnimatedBackground from './components/AnimatedBackground.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DarkModeProvider>
      <AuthProvider>
        <AnimatedBackground />
        <App />
      </AuthProvider>
    </DarkModeProvider>
  </React.StrictMode>,
)
