import React from 'react' // ← Adicione esta linha
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/base/reset.css'
import './styles/base/typography.css'
import './styles/themes/light.css'
import 'boxicons/css/boxicons.min.css'

const root = createRoot(document.getElementById('root')!)
root.render(
  <React.StrictMode> {/* Agora React está definido */}
    <App />
  </React.StrictMode>
)