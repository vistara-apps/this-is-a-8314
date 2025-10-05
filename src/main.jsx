import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster 
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: 'hsl(240, 10%, 12%)',
          color: 'hsl(0, 0%, 98%)',
          border: '1px solid hsl(240, 8%, 20%)',
        },
      }}
    />
  </React.StrictMode>,
)