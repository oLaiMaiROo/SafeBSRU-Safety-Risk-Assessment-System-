import './demo/setup.js' // ทำงานเฉพาะโหมดเดโม ต้องมาก่อนแอปเรียก API
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
